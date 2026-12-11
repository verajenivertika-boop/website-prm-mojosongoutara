import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Berita() {
  const [beritaList, setBeritaList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/berita/')
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.results || [];
        setBeritaList(data);
      })
      .catch((err) => console.error('Gagal memuat berita:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-emerald-950 mb-2">Berita & Kabar Ranting</h1>
      <p className="text-slate-600 mb-8">Informasi kegiatan terbaru Pimpinan Ranting Muhammadiyah Mojosongo Utara.</p>

      {loading ? (
        <p className="text-slate-500">Memuat berita...</p>
      ) : beritaList.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500">
          Belum ada artikel berita yang diterbitkan. Admin dapat menambahkannya melalui panel admin Django.
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {beritaList.map((item) => (
            <article key={item.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col">
              {item.gambar && (
                <img src={item.gambar} alt={item.judul} className="w-full h-48 object-cover" />
              )}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-emerald-700 font-semibold mb-1">
                  {new Date(item.tanggal_publikasi || item.created_at).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <h2 className="text-lg font-bold text-slate-800 mb-2">{item.judul}</h2>
                <p className="text-sm text-slate-600 line-clamp-4 flex-1">{item.isi}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}