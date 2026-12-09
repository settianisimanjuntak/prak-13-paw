# Prak 13 PAW — AI pada Aplikasi Web

**Settiani Simanjuntak — NIM 124140055** (A = 5, B = 5)
Repo: https://github.com/settianisimanjuntak/prak-13-paw

Fitur: endpoint FastAPI `POST /ringkas` yang memanggil model bahasa lewat API
(Ollama lokal) dengan kunci aman di `.env`, keluaran JSON divalidasi Pydantic
menjadi `Ringkasan`, lalu antarmuka Next.js dengan keadaan memuat, tombol Batal,
label "Dibuat AI", dan hasil yang bisa diedit. Pengayaan: pembatas 5 permintaan
per menit per IP (429) dan tombol umpan balik ke `POST /umpan-balik` yang
disimpan di tabel PostgreSQL P12 (`krs_124140055`).

## Menjalankan

```bash
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
cp .env.example .env   # isi LLM_MODE=tiruan bila belum ada model
.venv/bin/fastapi dev app/main.py --port 8000
cd web && npm install && npm run build && npm run start -- -p 3000
```

Dengan Ollama: jalankan `ollama serve`, lalu `ollama pull llama3.2:1b`,
isi `.env` dengan `LLM_MODE=sungguhan`, `LLM_BASE_URL=http://localhost:11434/v1`,
`LLM_MODEL=llama3.2:1b`.

## Bagian 1 — Dua fitur website UTS (Jelajah Lampung)

| Fitur | Cocok untuk | Alasan |
| --- | --- | --- |
| Saran kategori destinasi dari judul + deskripsi | Machine learning (klasifikasi teks) | Aturannya tidak bisa ditulis satu per satu: deskripsi wisata ditulis bebas, kosakatanya banyak, dan kategori baru bisa muncul. Model belajar pola kata dari contoh. |
| Filter destinasi berdasarkan kabupaten dan harga tiket | Aturan biasa | Aturannya pasti dan bisa ditulis langsung: `kabupaten == pilihan` dan `harga_tiket <= batas`. Tidak ada yang perlu dipelajari dari data. |

Untuk fitur ML (saran kategori), lihat `docs/fitur-ml.md`. Bila keyakinan model
rendah, aplikasi menampilkan peringatan dan meminta pengguna memilih kategori
secara manual (lihat `web/app/saran/page.js`).

## Bagian 4 — Fitur AI untuk UTS

Fitur yang dipilih: **saran kategori destinasi** (lihat `docs/fitur-uts.md`).
Endpoint: `POST /saran-kategori` di `app/main.py`. Tampilan React:
`web/app/saran/page.js` (memuat, Batal, label AI, hasil bisa diedit).
Alasan memilih alat (Ollama lokal) dengan tiga pertanyaan: `docs/alat.md`.

## Bukti uji

Lihat `TESTS.md` dan berkas di `bukti/`. PDF pengumpulan ada di
`docs/124140055_TUGAS4_PEMWEB.pdf`.
