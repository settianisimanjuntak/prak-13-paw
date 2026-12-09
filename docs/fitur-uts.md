# Fitur AI untuk website UTS — saran kategori destinasi (B4.1)

Tema UTS saya: Destinasi Wisata Lampung (Jelajah Lampung).

**Fitur yang dipilih: saran kategori destinasi.** Saat pengelola menambah
destinasi baru, ia menulis judul dan deskripsi, lalu model menyarankan
kategori (Pantai, Pulau, Wisata Bahari, Wisata Budaya, Wisata Alam,
Air Terjun, Wisata Rekreasi, atau Puncak Mas) beserta keyakinan dan alasan.
Saya memilih fitur ini karena pengelola UTS menambah destinasi dengan
deskripsi bebas, jadi aturan kata kunci saja sering salah — misalnya
"Teluk Kiluan" yang tidak menyebut kata "pantai" tetapi sebenarnya pantai.
Model klasifikasi membaca keseluruhan deskripsi, bukan satu kata.

Alternatif yang saya pertimbangkan: ringkasan deskripsi item. Saya tidak
memilihnya sebagai fitur utama karena deskripsi di UTS sudah singkat,
jadi ringkasan kurang terasa manfaatnya. (Ringkasan tetap ada sebagai
fitur `POST /ringkas` dari Bagian 2.)

Endpoint: `POST /saran-kategori` di `app/main.py` (kunci di `.env`,
keluaran divalidasi Pydantic menjadi `SaranOut`). Tampilan React:
`web/app/saran/page.js`.
