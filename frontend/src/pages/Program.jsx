import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const PROGRAM_DEFAULT = [
  {
    kode: 'A',
    kategori: 'dakwah',
    labelKategori: 'Dakwah & Umat',
    judul: 'Dakwah dan Kajian Keislaman',
    ringkasan: 'Pengajian rutin, kajian Al-Qur’an & Hadis, serta syiar Islam membumi.',
    deskripsi:
      "Kegiatan dakwah menjadi salah satu pilar utama gerakan PRM Mojosongo Utara. Melalui pengajian rutin, kajian Al-Qur'an dan Hadis, serta kegiatan keislaman lainnya, organisasi berupaya meningkatkan pemahaman dan pengamalan agama di tengah masyarakat.",
    poin: ['Pengajian rutin warga', 'Kajian Al-Qur’an & Hadis', 'Syiar keislaman tematik'],
    featured: true,
    headerClass: 'from-emerald-900 via-emerald-800 to-teal-800',
    badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    pillClass: 'bg-emerald-100/80 text-emerald-900',
    ringClass: 'hover:border-emerald-300/90',
    icon: 'mosque',
  },
  {
    kode: 'B',
    kategori: 'dakwah',
    labelKategori: 'Dakwah & Umat',
    judul: 'Pendidikan dan Pembinaan Umat',
    ringkasan: 'Budaya literasi, pembinaan keagamaan, dan peningkatan kualitas SDM.',
    deskripsi:
      'Mendorong tumbuhnya semangat belajar, pembinaan keagamaan, serta peningkatan kualitas sumber daya manusia. Pendidikan dipandang sebagai salah satu sarana penting dalam mewujudkan masyarakat yang berilmu dan berkemajuan.',
    poin: ['Pembinaan keagamaan', 'Penguatan literasi & belajar', 'Peningkatan kualitas SDM'],
    featured: true,
    headerClass: 'from-emerald-800 via-emerald-700 to-emerald-600',
    badgeClass: 'bg-teal-50 text-teal-900 border-teal-200',
    pillClass: 'bg-teal-100/80 text-teal-900',
    ringClass: 'hover:border-teal-300/90',
    icon: 'book',
  },
  {
    kode: 'C',
    kategori: 'sosial',
    labelKategori: 'Sosial & Kader',
    judul: 'Sosial dan Kemanusiaan',
    ringkasan: 'Santunan, bantuan sosial, dan kepedulian nyata bagi warga sekitar.',
    deskripsi:
      'Mengembangkan kepedulian terhadap sesama melalui kegiatan santunan, bantuan sosial, penggalangan kepedulian, serta berbagai bentuk pelayanan kemasyarakatan sesuai kemampuan dan kebutuhan lingkungan.',
    poin: ['Santunan & bantuan sosial', 'Gerakan kepedulian warga', 'Pelayanan kemasyarakatan'],
    featured: false,
    headerClass: 'from-amber-700 via-amber-600 to-orange-500',
    badgeClass: 'bg-amber-50 text-amber-950 border-amber-200',
    pillClass: 'bg-amber-100/90 text-amber-950',
    ringClass: 'hover:border-amber-300',
    icon: 'heart',
  },
  {
    kode: 'D',
    kategori: 'sosial',
    labelKategori: 'Sosial & Kader',
    judul: 'Pembinaan Kader dan Generasi Muda',
    ringkasan: 'Regenerasi kepemimpinan, ruang berkarya, dan semangat berorganisasi.',
    deskripsi:
      'Mendorong keterlibatan generasi muda dalam kegiatan dakwah dan organisasi. Pembinaan kader menjadi bagian penting untuk menjaga keberlanjutan perjuangan Muhammadiyah dari generasi ke generasi.',
    poin: ['Kaderisasi pemuda', 'Ruang partisipasi dakwah', 'Estafet kepemimpinan'],
    featured: false,
    headerClass: 'from-emerald-950 via-emerald-900 to-emerald-800',
    badgeClass: 'bg-emerald-50 text-emerald-950 border-emerald-200',
    pillClass: 'bg-emerald-100/80 text-emerald-950',
    ringClass: 'hover:border-emerald-300',
    icon: 'users',
  },
  {
    kode: 'E',
    kategori: 'sosial',
    labelKategori: 'Sosial & Kader',
    judul: 'Silaturahmi dan Kemasyarakatan',
    ringkasan: 'Musyawarah, gotong royong, dan merawat kerukunan antarwarga.',
    deskripsi:
      'Mempererat hubungan antarwarga melalui kegiatan silaturahmi, musyawarah, gotong royong, serta kegiatan bersama yang membangun kerukunan dan kebersamaan di lingkungan masyarakat.',
    poin: ['Silaturahmi & musyawarah', 'Gotong royong lingkungan', 'Kerukunan warga'],
    featured: false,
    headerClass: 'from-amber-600 via-amber-500 to-yellow-500',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    pillClass: 'bg-amber-100/80 text-amber-900',
    ringClass: 'hover:border-amber-300',
    icon: 'handshake',
  },
  {
    kode: 'F',
    kategori: 'organisasi',
    labelKategori: 'Tata Kelola',
    judul: 'Penguatan Organisasi',
    ringkasan: 'Tertib administrasi, pengelolaan aset, dan pemanfaatan teknologi informasi.',
    deskripsi:
      'Meningkatkan kualitas pengelolaan organisasi melalui musyawarah, koordinasi, tertib administrasi, pengelolaan aset, serta pemanfaatan teknologi informasi untuk mendukung kegiatan dakwah.',
    poin: ['Tertib administrasi', 'Pengelolaan aset', 'Digitalisasi & TI dakwah'],
    featured: false,
    headerClass: 'from-slate-900 via-emerald-950 to-emerald-900',
    badgeClass: 'bg-slate-100 text-slate-900 border-slate-200',
    pillClass: 'bg-slate-200/80 text-slate-900',
    ringClass: 'hover:border-slate-300',
    icon: 'shield',
  },
];

const FILTER_TABS = [
  { id: 'semua', label: 'Semua Program (6)' },
  { id: 'dakwah', label: 'Dakwah & Umat' },
  { id: 'sosial', label: 'Sosial & Kader' },
  { id: 'organisasi', label: 'Tata Kelola' },
];

function ProgramIcon({ name, className = 'w-5 h-5' }) {
  switch (name) {
    case 'book':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'handshake':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M11 17l-2.5 2.5a2.12 2.12 0 0 1-3-3L8 14" />
          <path d="m14 7 3-3a2.12 2.12 0 0 1 3 3l-3 3" />
          <path d="m9 15 6-6" />
          <path d="M7.5 10.5 12 6l4.5 4.5" />
          <path d="m16.5 13.5-4.5 4.5-4.5-4.5" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M12 3 4 9v12h16V9l-8-6z" />
          <path d="M9 21v-6h6v6" />
          <path d="M12 3v3" />
        </svg>
      );
  }
}

export default function Program() {
  const [items, setItems] = useState(PROGRAM_DEFAULT);
  const [activeFilter, setActiveFilter] = useState('semua');
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadProgram() {
      try {
        const res = await api.get('/layanan/');
        const raw = Array.isArray(res.data)
          ? res.data
          : res.data?.results || [];

        if (active && raw.length > 0) {
          const mapped = raw.map((item, idx) => {
            const base = PROGRAM_DEFAULT[idx % PROGRAM_DEFAULT.length];
            return {
              ...base,
              id: item.id ?? idx,
              kode: item.kode || base.kode,
              judul: item.judul || item.nama || base.judul,
              deskripsi: item.deskripsi || item.keterangan || base.deskripsi,
              gambar: item.gambar || null,
              jadwal: item.jadwal || null,
              lokasi: item.lokasi || null,
            };
          });
          setItems(mapped);
        }
      } catch (err) {
        console.warn('Memakai data default kegiatan & program:', err);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProgram();
    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'semua') return items;
    return items.filter((item) => item.kategori === activeFilter);
  }, [items, activeFilter]);

  return (
    <div className="bg-[#f8f9f5] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-14 space-y-10">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 text-white p-8 md:p-12 shadow-lg">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-400/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-emerald-400/15 blur-2xl" />

          <div className="relative grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-amber-200">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                PRM Mojosongo Utara • Gerakan Dakwah Berkemajuan
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Kegiatan &amp; Program Kerja
              </h1>

              <p className="text-emerald-100/90 text-sm sm:text-base max-w-2xl leading-relaxed">
                Sebagai organisasi dakwah dan kemasyarakatan, PRM Mojosongo Utara
                mengembangkan enam pilar kegiatan yang mencakup keagamaan,
                pendidikan, sosial kemanusiaan, kaderisasi, silaturahmi, dan
                penguatan organisasi.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#daftar-program"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300"
                >
                  Jelajahi Program
                </a>
                <Link
                  to="/profil"
                  className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Lihat Visi, Misi &amp; Pengurus
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3.5">
                <p className="text-2xl font-extrabold text-amber-300">6 Pilar</p>
                <p className="text-xs text-emerald-100/85">Bidang kegiatan utama</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3.5">
                <p className="text-2xl font-extrabold text-white">A – F</p>
                <p className="text-xs text-emerald-100/85">Cakupan terstruktur</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3.5">
                <p className="text-2xl font-extrabold text-emerald-200">2023–2027</p>
                <p className="text-xs text-emerald-100/85">Periode kepengurusan</p>
              </div>
            </div>
          </div>
        </section>

        {/* FILTER & DAFTAR PROGRAM */}
        <section id="daftar-program" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-emerald-950">
                Peta Layanan &amp; Bidang Gerak
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Klik salah satu kartu untuk membaca uraian lengkap program.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-emerald-900 text-white shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-300 hover:text-emerald-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-64 rounded-2xl bg-white border border-slate-200 p-6 animate-pulse space-y-4"
                >
                  <div className="h-4 w-24 rounded bg-slate-200" />
                  <div className="h-6 w-3/4 rounded bg-slate-200" />
                  <div className="h-20 w-full rounded bg-slate-100" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <article
                  key={`${item.id ?? item.kode}-${item.judul}`}
                  className={`group rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${item.ringClass}`}
                >
                  <div
                    className={`bg-gradient-to-r ${item.headerClass} px-6 py-4 text-white flex items-center justify-between`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm font-extrabold text-base">
                        {item.kode}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
                        {item.labelKategori}
                      </span>
                    </div>
                    <div className="rounded-lg bg-white/10 p-2 text-white">
                      <ProgramIcon name={item.icon} className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      {item.gambar && (
                        <img
                          src={item.gambar}
                          alt={item.judul}
                          className="w-full h-36 object-cover rounded-xl"
                        />
                      )}

                      <h3 className="text-lg font-extrabold text-emerald-950 group-hover:text-emerald-800 transition-colors">
                        {item.judul}
                      </h3>

                      {(item.jadwal || item.lokasi) && (
                        <p className="text-xs text-slate-500">
                          {[item.jadwal, item.lokasi && `📍 ${item.lokasi}`]
                            .filter(Boolean)
                            .join(' • ')}
                        </p>
                      )}

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.deskripsi}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.poin.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${item.pillClass}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-400">
                        Pilar {item.kode}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProgram(item)}
                        className="text-xs font-bold text-emerald-800 hover:text-amber-700 transition-colors cursor-pointer"
                      >
                        Lihat Detail →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* CTA PENUTUP */}
        <section className="rounded-3xl bg-white border border-emerald-900/15 p-7 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Kolaborasi &amp; Partisipasi Warga
            </p>
            <h2 className="text-xl md:text-2xl font-extrabold text-emerald-950">
              Punya usulan kegiatan atau ingin terlibat dalam program?
            </h2>
            <p className="text-sm text-slate-600">
              Sampaikan aspirasi, dukungan dakwah, atau rencana kolaborasi
              bersama PRM Mojosongo Utara.
            </p>
          </div>
          <Link
            to="/kontak"
            className="shrink-0 inline-flex items-center justify-center rounded-xl bg-emerald-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
          >
            Kontak &amp; Aspirasi
          </Link>
        </section>
      </div>

      {/* MODAL DETAIL PROGRAM */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`bg-gradient-to-r ${selectedProgram.headerClass} px-6 py-5 text-white flex items-start justify-between gap-4`}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/80">
                  Pilar {selectedProgram.kode} • {selectedProgram.labelKategori}
                </p>
                <h3 className="text-xl font-extrabold mt-1">
                  {selectedProgram.judul}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="rounded-lg bg-white/15 px-2.5 py-1 text-sm font-bold hover:bg-white/25 cursor-pointer"
                aria-label="Tutup modal"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-5">
              {selectedProgram.gambar && (
                <img
                  src={selectedProgram.gambar}
                  alt={selectedProgram.judul}
                  className="w-full h-48 object-cover rounded-2xl"
                />
              )}

              {(selectedProgram.jadwal || selectedProgram.lokasi) && (
                <p className="text-xs font-medium text-slate-500">
                  {[
                    selectedProgram.jadwal,
                    selectedProgram.lokasi && `📍 ${selectedProgram.lokasi}`,
                  ]
                    .filter(Boolean)
                    .join(' • ')}
                </p>
              )}

              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedProgram.deskripsi}
              </p>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                  Fokus Pelaksanaan
                </p>
                <ul className="space-y-2">
                  {selectedProgram.poin.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
                    >
                      <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}