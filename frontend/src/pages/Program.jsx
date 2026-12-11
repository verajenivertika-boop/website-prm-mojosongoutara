import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Program() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/layanan-program/')
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.results || [];
        setPrograms(data);
      })
      .catch((err) => console.error('Gagal memuat program:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-emerald-950 mb-2">Layanan & Program Kerja</h1>
      <p className="text-slate-600 mb-8">Rencana strategis dan layanan dakwah, pendidikan, serta sosial kemasyarakatan.</p>

      {loading ? (
        <p className="text-slate-500">Memuat daftar program kerja...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {programs.map((item) => (
            <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                  {item.jadwal || 'Berkala'}
                </span>
                <span className="text-xs text-slate-500">📍 {item.lokasi || 'Mojosongo Utara'}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">{item.nama}</h2>
              <p className="text-slate-600 text-sm leading-relaxed">{item.deskripsi}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}