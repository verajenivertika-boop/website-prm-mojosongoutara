import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Profil() {
  const [profil, setProfil] = useState(null);
  const [pengurus, setPengurus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfil() {
      try {
        const [profilRes, pengurusRes] = await Promise.all([
          api.get('/profil/'),
          api.get('/pengurus/'),
        ]);
        const pData = Array.isArray(profilRes.data) ? profilRes.data[0] : profilRes.data.results?.[0];
        const listPengurus = Array.isArray(pengurusRes.data) ? pengurusRes.data : pengurusRes.data.results || [];
        setProfil(pData);
        setPengurus(listPengurus);
      } catch (err) {
        console.error('Gagal memuat profil:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProfil();
  }, []);

  if (loading) {
    return <div className="max-w-6xl mx-auto px-4 py-16 text-center text-slate-600">Memuat profil dan struktur pengurus...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-emerald-950 mb-6">Profil PRM Mojosongo Utara</h1>

      {profil && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm mb-12 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-emerald-800 mb-2">Sejarah & Gambaran Umum</h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">{profil.sejarah}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="bg-emerald-50/70 p-5 rounded-xl">
              <h3 className="font-bold text-emerald-900 mb-2">Visi</h3>
              <p className="text-slate-700 text-sm leading-relaxed">{profil.visi}</p>
            </div>
            <div className="bg-amber-50/70 p-5 rounded-xl">
              <h3 className="font-bold text-amber-900 mb-2">Misi</h3>
              <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">{profil.misi}</p>
            </div>
          </div>
        </div>
      )}

      <h2 className="text-2xl font-bold text-slate-800 mb-2">Susunan Pimpinan & Pengurus</h2>
      <p className="text-slate-600 text-sm mb-6">Periode Musyawarah Ranting 2023–2027</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {pengurus.map((orang) => (
          <div key={orang.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0">
              {orang.nama?.charAt(0) || 'P'}
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">{orang.nama}</h3>
              <p className="text-xs font-semibold text-emerald-700">{orang.jabatan}</p>
              {orang.bidang && <p className="text-xs text-slate-500 mt-0.5">{orang.bidang}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}