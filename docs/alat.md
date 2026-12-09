# Alasan memilih alat — Ollama lokal (B4.4)

Saya memilih **Ollama dengan model llama3.2:1b yang berjalan lokal** untuk
memanggil model, bukan penyedia berbayar. Tiga pertanyaan yang saya pakai
saat memilih:

1. **Apakah data pengguna boleh keluar dari server?**
   Pengumuman dan deskripsi destinasi bukan data rahasia, tetapi saya tetap
   ingin data tidak dikirim ke pihak ketiga bila tidak perlu. Ollama lokal
   menjawab "tidak perlu keluar": teks hanya diproses di mesin sendiri.

2. **Berapa biayanya bila dipakai berulang kali?**
   Penyedia berbayar menagih per pemakaian, dan satu orang bisa menekan
   tombol berkali-kali atas biaya saya. Ollama lokal tidak menagih per
   pemakaian, jadi biayanya nol setelah model diunduh. Ditambah pembatas
   5 permintaan per menit per IP, biaya dan beban tetap terkendali.

3. **Apakah jawabannya harus cepat dan selalu tersedia?**
   Model lokal tidak bergantung pada internet atau antrean penyedia, jadi
   selalu tersedia saat server menyala. Kelemahannya: di mesin ini model
   1b berjalan di CPU sehingga menjawabnya lebih lambat (puluhan detik)
   daripada penyedia berbayar. Karena fitur ini bukan darurat, saya terima
   trade-off ini; halaman web menampilkan perkiraan waktu dan tombol Batal
   supaya pengguna tidak menunggu tanpa kepastian.
