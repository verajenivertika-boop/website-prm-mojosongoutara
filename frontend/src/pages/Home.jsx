import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const HERO_IMAGE = '/hero.jpg';

// Efek tombol & kartu: naik halus saat di-hover, menyusut saat ditekan.
const smooth =
  'transition-all duration-300 ease-out hover:-translate-y-1 active:translate-y-0 active:scale-95 motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/70';

const ringkasan = [
  { nilai: 'Pimpinan', ket: 'Struktur & Majelis', warna: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200/70' },
  { nilai: 'Dakwah', ket: 'Kajian & Pembinaan', warna: 'bg-amber-100 text-amber-800 hover:bg-amber-200/70' },
  { nilai: 'AUM', ket: 'Sosial & Pendidikan', warna: 'bg-teal-100 text-teal-800 hover:bg-teal-200/70' },
  { nilai: 'Surakarta', ket: 'Kec. Jebres', warna: 'bg-sky-100 text-sky-800 hover:bg-sky-200/70' },
];

const formatTanggal = (nilai) =>
  new Date(nilai).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  });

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
          api.get('/layanan/'),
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
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-emerald-50 px-4">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-emerald-900 text-sm font-medium">Memuat informasi PRM Mojosongo Utara...</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-emerald-50 via-white to-amber-50/60 text-slate-800">
      {/* Hero */}
      <section className="relative min-h-[560px] flex items-center text-white overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Pengukuhan Pimpinan Ranting Muhammadiyah se-Cabang Jebres"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Overlay lebih tipis dan lebih hijau-cerah supaya foto tetap terlihat */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-700/85 via-emerald-600/60 to-teal-400/15"></div>

        {/* pt-32 memberi ruang agar badge tidak tertutup navbar */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-amber-300 text-emerald-950 text-sm font-bold px-4 py-1.5 rounded-full mb-5 shadow-md">
              ✦ PRM Mojosongo Utara • Surakarta
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4 drop-shadow-sm">
              {profil?.nama || 'Pimpinan Ranting Muhammadiyah Mojosongo Utara'}
            </h1>

            <p className="text-white/95 text-base sm:text-lg leading-relaxed mb-8">
              {profil?.visi ||
                'Meneguhkan gerakan dakwah Islam berkemajuan, mencerahkan masyarakat, dan menguatkan amal usaha di wilayah Mojosongo Utara.'}
            </p>

            <div className="flex flex-wrap gap-3.5">
              <Link
                to="/profil"
                className={`${smooth} inline-flex items-center justify-center bg-amber-300 hover:bg-amber-200 hover:shadow-lg hover:shadow-amber-500/30 text-emerald-950 font-bold text-sm px-6 py-3 rounded-xl shadow-md`}
              >
                Profil & Pengurus
              </Link>
              <Link
                to="/program"
                className={`${smooth} inline-flex items-center justify-center bg-white/20 hover:bg-white/35 hover:shadow-lg backdrop-blur-sm border border-white/50 text-white font-semibold text-sm px-6 py-3 rounded-xl`}
              >
                Program Kerja
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ringkasan */}
      <section className="max-w-6xl mx-auto px-6 -mt-10 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {ringkasan.map((item) => (
            <div
              key={item.nilai}
              className={`${smooth} cursor-pointer rounded-2xl p-4 sm:p-5 shadow-md hover:shadow-xl text-center ${item.warna}`}
            >
              <p className="text-lg sm:text-xl font-extrabold">{item.nilai}</p>
              <p className="text-xs opacity-80 mt-0.5">{item.ket}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Program kerja */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-emerald-600 mb-1">Layanan umat</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Program Kerja Unggulan</h2>
          </div>
          <Link
            to="/program"
            className={`${smooth} text-sm font-semibold text-emerald-700 hover:text-emerald-500 px-3 py-1.5 rounded-lg hover:bg-emerald-100`}
          >
            Lihat semua program
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((item) => (
            <div
              key={item.id}
              className={`${smooth} cursor-pointer bg-white border-t-4 border-emerald-400 hover:border-amber-400 rounded-2xl p-6 shadow-md hover:shadow-xl flex flex-col justify-between`}
            >
              <div>
                <span className="inline-block text-xs font-semibold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full mb-3">
                  {item.jadwal || 'Terjadwal'}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.nama}</h3>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{item.deskripsi}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Agenda */}
      <section className="bg-gradient-to-br from-amber-50 via-white to-emerald-50 border-t border-amber-100 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-amber-600 mb-1">Jadwal kegiatan</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Agenda Terdekat</h2>
            </div>
            <Link
              to="/agenda"
              className={`${smooth} text-sm font-semibold text-emerald-700 hover:text-emerald-500 px-3 py-1.5 rounded-lg hover:bg-emerald-100`}
            >
              Lihat semua agenda
            </Link>
          </div>

          {agendas.length === 0 ? (
            <div className="bg-white/80 p-8 rounded-2xl border border-amber-100 text-center text-slate-500 text-sm">
              Belum ada agenda kegiatan terbaru.
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {agendas.map((agenda) => (
                <div
                  key={agenda.id}
                  className={`${smooth} cursor-pointer bg-white border-l-4 border-amber-400 hover:border-emerald-400 rounded-2xl p-6 shadow-md hover:shadow-xl`}
                >
                  <p className="text-xs font-bold text-amber-700 mb-1.5">{formatTanggal(agenda.tanggal_mulai)}</p>
                  <h3 className="text-lg font-bold text-slate-900 mb-1.5">{agenda.judul}</h3>
                  <p className="text-xs font-semibold text-emerald-700 mb-2">{agenda.lokasi}</p>
                  <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{agenda.deskripsi}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}