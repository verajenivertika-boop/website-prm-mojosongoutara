import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';

export default function BeritaDetail() {
  const { slug } = useParams();
  const [berita, setBerita] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.get(`/berita/${slug}/`)
      .then((res) => setBerita(res.data))
      .catch((err) => {
        console.error('Gagal memuat detail berita:', err);
        setError('Berita tidak ditemukan atau gagal dimuat.');
      })
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/berita" className="inline-block text-sm font-semibold text-emerald-700 hover:underline mb-6">
        ← Kembali ke Berita
      </Link>

      {loading ? (
        <p className="text-slate-500">Memuat artikel...</p>
      ) : error || !berita ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-600">
          {error || 'Artikel tidak tersedia.'}
        </div>
      ) : (
        <article className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          {berita.gambar && (
            <div className="bg-slate-100 flex justify-center">
              <img
                src={berita.gambar}
                alt={berita.judul}
                className="w-full max-h-[380px] object-contain"
              />
            </div>
          )}
          <div className="p-6 md:p-8">
            <p className="text-xs text-emerald-700 font-semibold mb-2">
              {new Date(berita.tanggal_publikasi || berita.created_at).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
            <h1 className="text-2xl md:text-3xl font-extrabold text-emerald-950 mb-4">{berita.judul}</h1>
            <div className="text-slate-700 whitespace-pre-line leading-relaxed">
              {berita.konten || berita.ringkasan}
            </div>
          </div>
        </article>
      )}
    </div>
  );
}