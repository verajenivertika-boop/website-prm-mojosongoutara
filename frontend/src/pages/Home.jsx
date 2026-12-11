import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Home() {
  const [profil, setProfil] = useState(null);
  const [programs, setPrograms] = useState([]);
  const [agendas, setAgendas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHomeData() {
      try {
        const [profilRes, programRes, agendaRes] = await Promise.all([
          api.get('/profil/'),
          api.get('/layanan-program/'),
          api.get('/agenda/'),
        ]);
        const profilData = Array.isArray(profilRes.data) ? profilRes.data[0] : profilRes.data.results?.[0];
        const programData = Array.isArray(programRes.data) ? programRes.data : programRes.data.results || [];
        const agendaData = Array.isArray(agendaRes.data) ? agendaRes.data : agendaRes.data.results || [];

        setProfil(profilData);
        setPrograms(programData.slice(0, 3));
        setAgendas(agendaData.slice(0, 3));
      } catch (err) {
        console.error('Gagal memuat data beranda:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchHomeData();
  }, []);

  if (loading) {
    return <div className="max-w-6xl mx-auto px-4 py-20 text-center text-emerald-800">Memuat informasi PRM Mojosongo Utara...</div>;
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-amber-400 text-emerald-950 text-xs font-bold px-3 py-1 rounded-full mb-4">
            Muhammadiyah Ranting Mojosongo Utara • Surakarta
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold max-w-3xl leading-tight mb-4">
            {profil?.nama || 'Pimpinan Ranting Muhammadiyah Mojosongo Utara'}
          </h1>
          <p className="text-emerald-100 max-w-2xl text-base md:text-lg mb-8 leading-relaxed">
            {profil?.visi || 'Meneguhkan gerakan dakwah Islam berkemajuan, mencerahkan masyarakat, dan menguatkan amal usaha di wilayah Mojosongo Utara.'}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/profil" className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold px-6 py-3 rounded-lg shadow transition">
              Kenali Profil & Pengurus
            </Link>
            <Link to="/program" className="border border-emerald-300 hover:bg-emerald-800 text-white font-semibold px-6 py-3 rounded-lg transition">
              Lihat Program Kerja
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Program Kerja & Layanan</h2>
            <p className="text-slate-600 text-sm">Bidang gerakan dan pelayanan umat PRM Mojosongo Utara</p>
          </div>
          <Link to="/program" className="text-emerald-700 font-semibold text-sm hover:underline">
            Semua Program →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((item) => (
            <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
                {item.jadwal || 'Terjadwal'}
              </span>
              <h3 className="text-lg font-bold text-slate-800 mt-3 mb-2">{item.nama}</h3>
              <p className="text-slate-600 text-sm line-clamp-3">{item.deskripsi}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Agenda Kegiatan</h2>
              <p className="text-slate-600 text-sm">Jadwal pengajian, musyawarah, dan kegiatan sosial</p>
            </div>
            <Link to="/agenda" className="text-emerald-700 font-semibold text-sm hover:underline">
              Lihat Semua Agenda →
            </Link>
          </div>

          {agendas.length === 0 ? (
            <p className="text-slate-500 text-sm bg-white p-6 rounded-xl border border-slate-200">
              Belum ada jadwal agenda terbaru yang dipublikasikan.
            </p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {agendas.map((agenda) => (
                <div key={agenda.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-xs font-bold text-amber-600 mb-1">{agenda.tanggal}</p>
                  <h3 className="font-bold text-slate-800 text-lg mb-2">{agenda.judul}</h3>
                  <p className="text-sm text-slate-600 mb-2">📍 {agenda.lokasi}</p>
                  <p className="text-sm text-slate-500 line-clamp-2">{agenda.deskripsi}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}