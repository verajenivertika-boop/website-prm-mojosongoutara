import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function formatTanggalBerita(item) {
  const raw = item.tanggal_kegiatan || item.tanggal_publikasi || item.created_at;
  if (!raw) return '';

  // Jika bertipe YYYY-MM-DD (DateField), parse lokal agar tidak bergeser hari akibat timezone
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(raw).trim());
  const date = dateOnlyMatch
    ? new Date(
        Number(dateOnlyMatch[1]),
        Number(dateOnlyMatch[2]) - 1,
        Number(dateOnlyMatch[3])
      )
    : new Date(raw);

  if (Number.isNaN(date.getTime())) return String(raw);

  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(dateOnlyMatch ? {} : { timeZone: 'Asia/Jakarta' }),
  });
}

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
                <Link to={`/berita/${item.slug}`} className="block overflow-hidden">
                  <img
                    src={item.gambar}
                    alt={item.judul}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>
              )}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-emerald-700 font-semibold mb-1">
                  {formatTanggalBerita(item)}
                </p>
                <h2 className="text-lg font-bold text-slate-800 mb-2">
                  <Link to={`/berita/${item.slug}`} className="hover:text-emerald-700 transition-colors">
                    {item.judul}
                  </Link>
                </h2>
                <p className="text-sm text-slate-600 line-clamp-4 flex-1">
                  {item.ringkasan || item.konten}
                </p>
                <Link
                  to={`/berita/${item.slug}`}
                  className="mt-4 inline-flex items-center text-sm font-semibold text-emerald-700 hover:underline"
                >
                  Baca selengkapnya →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}