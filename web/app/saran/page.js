"use client";
import { useRef, useState } from "react";

// Bagian 4: saran kategori destinasi UTS (Jelajah Lampung).
// Pola antarmuka sama seperti /ringkas: memuat, Batal, label AI,
// hasil yang bisa diedit, dan pesan galat untuk 502.
const API = "http://localhost:8000";

export default function Saran() {
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [status, setStatus] = useState("");
  const [hasil, setHasil] = useState(null);
  const [galat, setGalat] = useState("");
  const pengendali = useRef(null);

  async function mintaSaran() {
    setGalat("");
    setHasil(null);
    setMemuat(true);
    setStatus("Meminta saran kategori… perkiraan waktu sekitar 5 detik.");
    pengendali.current = new AbortController();
    try {
      const r = await fetch(`${API}/saran-kategori`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ judul, deskripsi }),
        signal: pengendali.current.signal,
      });
      if (!r.ok) {
        if (r.status === 502) throw new Error("Layanan AI sedang bermasalah (502). Coba lagi sebentar lagi.");
        if (r.status === 422) throw new Error("Judul minimal 3 karakter dan deskripsi minimal 10 karakter.");
        if (r.status === 429) throw new Error("Terlalu banyak permintaan (batas 5 per menit). Tunggu sebentar.");
        throw new Error(`Gagal meminta saran (kode ${r.status}).`);
      }
      const data = await r.json();
      setHasil(data);
      setStatus("Selesai.");
    } catch (e) {
      if (e.name === "AbortError") {
        setStatus("Permintaan dibatalkan.");
      } else {
        setGalat(e.message || "Gagal meminta saran. Coba lagi.");
        setStatus("");
      }
    } finally {
      setMemuat(false);
    }
  }

  return (
    <main>
      <h1>Saran kategori destinasi</h1>
      <p>Fitur AI untuk website UTS Jelajah Lampung: model menyarankan kategori dari judul dan deskripsi destinasi.</p>
      <label htmlFor="judul">Judul destinasi</label>
      <input id="judul" value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="cth. Pantai Mutun" />
      <label htmlFor="deskripsi">Deskripsi</label>
      <textarea id="deskripsi" rows={5} value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} placeholder="Tulis deskripsi singkat destinasi…" />
      <div>
        <button onClick={mintaSaran} disabled={memuat || judul.trim().length < 3 || deskripsi.trim().length < 10}>Minta saran</button>
        {memuat && <button onClick={() => pengendali.current?.abort()}>Batal</button>}
      </div>
      {status && <p role="status">{status}</p>}
      {galat && <p className="galat" role="alert">{galat}</p>}
      {hasil && (
        <section>
          <p><span className="badge">Dibuat AI</span> — periksa sebelum dipakai.</p>
          <label htmlFor="kategori">Kategori yang disarankan (bisa diedit)</label>
          <input id="kategori" value={hasil.kategori} onChange={(e) => setHasil({ ...hasil, kategori: e.target.value })} />
          <p>Keyakinan model: {(hasil.keyakinan * 100).toFixed(0)}% — {hasil.alasan}</p>
          {hasil.perlu_verifikasi_manual && (
            <p className="galat">Keyakinan model rendah. Pilih kategori secara manual dari daftar sebelum menyimpan.</p>
          )}
        </section>
      )}
    </main>
  );
}
