import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Agenda() {
  const [agendas, setAgendas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/agenda/')
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.results || [];
        setAgendas(data);
      })
      .catch((err) => console.error('Gagal memuat agenda:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-emerald-950 mb-2">Agenda & Jadwal Kegiatan</h1>
      <p className="text-slate-600 mb-8">Kalender pengajian rutin, rapat pimpinan, dan kegiatan sosial warga.</p>

      {loading ? (
        <p className="text-slate-500">Memuat jadwal agenda...</p>
      ) : agendas.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500">
          Belum ada agenda terdekat yang dijadwalkan.
        </div>
      ) : (
        <div className="space-y-4">
          {agendas.map((item) => (
            <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-block text-xs font-bold bg-amber-100 text-amber-800 px-3 py-1 rounded mb-2">
                  📅 {item.tanggal} {item.waktu ? `• ${item.waktu}` : ''}
                </span>
                <h2 className="text-xl font-bold text-slate-800">{item.judul}</h2>
                <p className="text-sm text-slate-600 mt-1">{item.deskripsi}</p>
              </div>
              <div className="text-sm font-medium text-emerald-800 bg-emerald-50 px-4 py-2 rounded-lg shrink-0">
                📍 {item.lokasi}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}