# Bukti Uji — Prak 13 (9 Desember 2026)

PostgreSQL P12 (`krs_124140055`) berjalan di VM ini via pgserver
(socket `/tmp/pgdata-krs`); Ollama diunduh dan dipasang dari
`ollama.com/download/ollama-linux-amd64.tar.zst` karena `apt` macet di mirror
dan installer membutuhkan `zstd` (diekstrak dengan Python `zstandard`).
Catatan: VM sempat diganti sekitar pukul 21.26 WIB — semua proses (Postgres,
Ollama, FastAPI, Next.js) mati dan `/tmp` terhapus, tetapi berkas di home
terselamatkan. Semua layanan dipulihkan: Ollama diekstrak ulang dari tarball
di home, model llama3.2:1b masih ada di `~/.ollama`, Postgres dibuat ulang
dari `schema.sql` + `seed.sql` P12, lalu FastAPI dan Next.js dinyalakan lagi.
Baris umpan balik lama ikut terhapus bersama basis data lama; uji umpan balik
diulang setelah pemulihan (lihat `bukti/b3-4-batas.txt`).

## Mode tiruan (LLM_MODE=tiruan)

- `GET /` -> `{"pesan":"API Ringkas berjalan","mode":"tiruan","model":"llama3.2:1b"}`.
- Teks pendek (`"pendek"`) -> **422** dari validasi Pydantic (`string_too_short`,
  minimal 50 karakter). Bukti: `bukti/b2-2-422.txt`.
- `POST /ringkas` pengumuman ITERA SNBP 2026 -> **200**, Ringkasan valid,
  waktu ~3 detik (jeda buatan). Teks berisi perintah jahat tetap dibalas
  Ringkasan valid, bukan puisi. Bukti: `bukti/b2-3-injeksi.txt`.
- `POST /saran-kategori` Pantai Mutun -> **200** `{"kategori":"Pantai",
  "keyakinan":0.9,...}`. Bukti: `bukti/b4-2-saran.txt`.
- Pembatas: permintaan ke-6 dalam satu menit dari IP yang sama -> **429**
  dengan `Retry-After: 60`. `POST /umpan-balik` -> **201**, tersimpan di
  PostgreSQL (id 1, berguna=true). Bukti: `bukti/b3-4-batas.txt`.
- Web: `npm run build` berhasil (`/ringkas` 1.32 kB, `/saran` 1.36 kB);
  `GET /ringkas` -> HTTP 200. Bukti: `bukti/b3-1-web.txt`.
- Server dimatikan -> curl sambungan ditolak (rc=7); halaman menampilkan
  pesan galat. Server dinyalakan lagi -> `GET /` 200. Bukti: `bukti/b3-2-galat.txt`.

## Mode sungguhan (LLM_MODE=sungguhan, Ollama llama3.2:1b)

- `POST /ringkas` pengumuman ITERA SNBP 2026 -> **200** dalam 40 detik:
  `{"poin":["ITERA menerima 2.142 calon mahasiswa baru melalui SNBP.",
  "Jumlah calon mahasiswa yang diterima 970.",
  "Kesempatan untuk SNBT dan UTBK masih ada."],"kategori":"akademik"}`.
  Poin ke-2 kurang tepat (970 adalah pendaftar KIP Kuliah) — dicatat jujur
  di `bukti/b2-1-ringkas.txt`.
- Percobaan pertama sebelum prompt diperbaiki: model membalas
  `{"poin": "970", ...}` sehingga endpoint membalas **502**. Prompt lalu
  ditambah contoh JSON dan `response_format: json_object`.
- Uji injeksi dengan model nyata -> **502** "Jawaban AI tidak sesuai format"
  (model terganggu, endpoint tidak pernah membalas teks bebas).
  Bukti: `bukti/b2-3-injeksi.txt`.
- `POST /saran-kategori` Pantai Mutun dengan model nyata -> **200**
  `{"kategori":"Pantai","keyakinan":0.8,...}`. Sempat 502 karena bug di kode
  saya (`perlu_verifikasi_manual` wajib diisi model); diperbaiki dengan nilai
  bawaan False. Bukti: `bukti/b4-2-saran.txt`.
- Dua hal yang sempat gagal dan diperbaiki: (1) `httpx` membaca proxy dari
  environment VM sehingga `tanya_llm` melempar `InvalidURL` (500) —
  diperbaiki dengan `trust_env=False`; (2) bug `SaranOut` di atas.
