# Fitur ML website UTS — saran kategori destinasi (B1.2, B1.3)

## Jenis tugas, masukan, keluaran (B1.2)

- **Jenis tugas:** klasifikasi teks (satu label dari daftar).
- **Masukan:** judul destinasi dan deskripsi singkatnya, misalnya
  judul "Pantai Mutun" dan deskripsi "Pantai berpasir putih di Pesawaran
  dengan air jernih, cocok untuk berenang dan snorkeling."
- **Keluaran:** satu kategori dari daftar
  (Pantai, Pulau, Wisata Bahari, Wisata Budaya, Wisata Alam, Air Terjun,
  Wisata Rekreasi, Puncak Mas), skor keyakinan 0 sampai 1, dan satu kalimat
  alasan.

## Bila keyakinan model rendah (B1.3)

Aplikasi menampilkan kategori yang disarankan **tetapi** dengan peringatan
"Keyakinan model rendah. Pilih kategori secara manual dari daftar sebelum
menyimpan." dan menandai hasil dengan `perlu_verifikasi_manual: true`.
Pengguna wajib memilih kategori sendiri; aplikasi tidak pernah menyimpan
kategori yang tidak yakin begitu saja. Batas yang saya pakai: keyakinan
di bawah 0,6 dianggap rendah.
