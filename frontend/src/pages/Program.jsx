
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Program() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProgram, setSelectedProgram] = useState(null);

  useEffect(() => {
    api.get('/layanan/')
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.results || [];
        setPrograms(data);
      })
      .catch((err) => console.error('Gagal memuat program:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">

      {selectedProgram ? (
        <div>
          <button
            onClick={() => setSelectedProgram(null)}
            className="text-emerald-700 font-semibold hover:underline mb-8"
          >
            ← Kembali ke Program Kerja
          </button>

          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">

            {selectedProgram.gambar && (
              <img
                src={selectedProgram.gambar}
                alt={selectedProgram.nama}
                className="w-full max-h-[300px] object-cover rounded-xl mb-6"
              />
            )}

            <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
              {selectedProgram.jadwal || 'Berkala'}
            </span>

            <h1 className="text-3xl font-extrabold text-emerald-950 mt-5 mb-3">
              {selectedProgram.nama}
            </h1>

            <p className="text-slate-500 mb-8">
              📍 {selectedProgram.lokasi || 'Mojosongo Utara'}
            </p>

            <h2 className="text-xl font-bold text-slate-800 mb-3">
              Tentang Program
            </h2>

            <p className="text-slate-600 leading-relaxed whitespace-pre-line">
              {selectedProgram.deskripsi || 'Belum ada deskripsi program.'}
            </p>
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-extrabold text-emerald-950 mb-2">
            Layanan & Program Kerja
          </h1>

          <p className="text-slate-600 mb-8">
            Rencana strategis dan layanan dakwah, pendidikan, serta sosial kemasyarakatan.
          </p>

          {loading ? (
            <p className="text-slate-500">Memuat daftar program kerja...</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedProgram(item)}
                  className="text-left bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-emerald-400 transition"
                >

                  {item.gambar && (
                    <img
                      src={item.gambar}
                      alt={item.nama}
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                      {item.jadwal || 'Berkala'}
                    </span>

                    <span className="text-xs text-slate-500">
                      📍 {item.lokasi || 'Mojosongo Utara'}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-800 mb-2">
                    {item.nama}
                  </h2>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.deskripsi}
                  </p>

                  <p className="mt-5 text-sm font-semibold text-emerald-700">
                    Lihat Detail Program →
                  </p>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
