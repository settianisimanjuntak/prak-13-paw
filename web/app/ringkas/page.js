"use client";
import { useRef, useState } from "react";

// TODO 3 (selesai): textarea, tombol Ringkas (mati saat memuat), teks status
// dengan perkiraan waktu, tombol Batal (AbortController), hasil berlabel
// "Dibuat AI" yang bisa diedit, dan pesan galat untuk 502.
const API = "http://localhost:8000";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [status, setStatus] = useState("");
  const [hasil, setHasil] = useState(null);
  const [galat, setGalat] = useState("");
  const [umpan, setUmpan] = useState("");
  const pengendali = useRef(null);

  async function ringkas() {
    setGalat("");
    setHasil(null);
    setUmpan("");
    setMemuat(true);
    setStatus("Meringkas… perkiraan waktu sekitar 5 detik.");
    pengendali.current = new AbortController();
    try {
      const r = await fetch(`${API}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: pengendali.current.signal,
      });
      if (!r.ok) {
        if (r.status === 502) throw new Error("Layanan AI sedang bermasalah (502). Coba lagi sebentar lagi.");
        if (r.status === 422) throw new Error("Teks terlalu pendek atau terlalu panjang (minimal 50, maksimal 4500 karakter).");
        if (r.status === 429) throw new Error("Terlalu banyak permintaan (batas 5 per menit). Tunggu sebentar.");
        throw new Error(`Gagal meringkas (kode ${r.status}).`);
      }
      const data = await r.json();
      setHasil({ ...data, poin: data.poin.join("\n") });
      setStatus("Selesai.");
    } catch (e) {
      if (e.name === "AbortError") {
        setStatus("Peringkasan dibatalkan.");
      } else {
        setGalat(e.message || "Gagal meringkas. Coba lagi.");
        setStatus("");
      }
    } finally {
      setMemuat(false);
    }
  }

  function batal() {
    pengendali.current?.abort();
  }

  async function kirimUmpanBalik(berguna) {
    await fetch(`${API}/umpan-balik`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ berguna, fitur: "ringkas" }),
    });
    setUmpan(berguna ? "Terima kasih, umpan balikmu tersimpan." : "Terima kasih, kami catat masukannya.");
  }

  return (
    <main>
      <h1>Ringkas pengumuman</h1>
      <label htmlFor="teks">Tempel pengumuman (50–4500 karakter)</label>
      <textarea id="teks" rows={8} value={teks} onChange={(e) => setTeks(e.target.value)} placeholder="Tempel pengumuman ITERA di sini…" />
      <div>
        <button onClick={ringkas} disabled={memuat || teks.trim().length < 50}>Ringkas</button>
        {memuat && <button onClick={batal}>Batal</button>}
      </div>
      {status && <p role="status">{status}</p>}
      {galat && <p className="galat" role="alert">{galat}</p>}
      {hasil && (
        <section>
          <p><span className="badge">Dibuat AI</span> — periksa sebelum dipakai. Kategori: <b>{hasil.kategori}</b></p>
          <label htmlFor="hasil">Hasil ringkasan (bisa diedit)</label>
          <textarea id="hasil" rows={5} value={hasil.poin} onChange={(e) => setHasil({ ...hasil, poin: e.target.value })} />
          <p>Apakah ringkasan ini berguna?</p>
          <button onClick={() => kirimUmpanBalik(true)}>Berguna</button>
          <button onClick={() => kirimUmpanBalik(false)}>Tidak berguna</button>
          {umpan && <p role="status">{umpan}</p>}
        </section>
      )}
    </main>
  );
}
