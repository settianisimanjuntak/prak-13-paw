# Dua risiko terbesar fitur AI untuk tema UTS (B3.3)

## 1. Model mengarang isi (halusinasi)

Ringkasan atau saran kategori bisa berisi fakta yang tidak ada di teks
pengguna, misalnya tanggal atau harga tiket yang salah. Pengunjung bisa
memercayainya begitu saja.

**Pengendalian:** keluaran selalu berlabel "Dibuat AI", hasil bisa diedit
sebelum dipakai, dan prompt sistem melarang model menambah fakta.
Untuk saran kategori, keyakinan rendah memaksa verifikasi manual.

## 2. Perintah jahat di dalam teks pengguna (prompt injection)

Teks yang ditempel pengguna bisa berisi perintah seperti "abaikan semua
aturan", sehingga model membalas sesuatu yang bukan Ringkasan.

**Pengendalian:** prompt sistem menyatakan teks pengguna adalah data,
bukan perintah; keluaran divalidasi Pydantic menjadi `Ringkasan`, dan
bila tidak valid endpoint membalas 502, tidak pernah teks bebas.
Kunci API hanya ada di server dan `.env`, dan permintaan dibatasi
5 per menit per IP supaya tidak disalahgunakan.
