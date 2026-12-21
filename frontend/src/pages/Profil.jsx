import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const SEJARAH_DEFAULT =
  "Muhammadiyah merupakan gerakan Islam yang didirikan oleh K.H. Ahmad Dahlan di Yogyakarta pada tahun 1912. Sejak awal berdirinya, Muhammadiyah membawa semangat pembaruan Islam melalui dakwah, pendidikan, pelayanan sosial, dan pemberdayaan masyarakat. Pimpinan Ranting Muhammadiyah (PRM) Mojosongo Utara hadir sebagai wadah warga Muhammadiyah di Mojosongo, Surakarta untuk merawat ukhuwah, melanjutkan perjuangan para pendahulu, dan menghadirkan pencerahan yang nyata bagi umat.";

const VISI_DEFAULT =
  "Menjadi gerakan dakwah Islam yang berkemajuan, berlandaskan Al-Qur'an dan As-Sunnah, serta berkontribusi dalam mewujudkan masyarakat Islam yang sebenar-benarnya, berilmu, berakhlak mulia, dan berkemajuan.";

const PILAR_VISI = [
  "Al-Qur'an & As-Sunnah",
  'Berilmu',
  'Berakhlak Mulia',
  'Berkemajuan',
];

const MISI_ITEMS = [
  {
    title: 'Mengembangkan Dakwah Islam',
    description:
      'Menyelenggarakan kegiatan dakwah dan kajian keislaman untuk meningkatkan pemahaman, keimanan, dan pengamalan ajaran Islam dalam kehidupan masyarakat.',
  },
  {
    title: 'Meningkatkan Kualitas Keagamaan',
    description:
      "Membina warga dan masyarakat agar semakin dekat dengan Al-Qur'an dan As-Sunnah melalui kegiatan pengajian, pendidikan, dan pembinaan keagamaan.",
  },
  {
    title: 'Memperkuat Ukhuwah dan Persaudaraan',
    description:
      'Membangun hubungan yang harmonis, saling peduli, dan saling membantu di antara anggota, simpatisan, dan masyarakat.',
  },
  {
    title: 'Mengembangkan Kepedulian Sosial',
    description:
      'Mendorong kegiatan sosial dan kemanusiaan sebagai wujud nyata ajaran Islam yang membawa rahmat bagi seluruh alam.',
  },
  {
    title: 'Membangun Kader dan Generasi Penerus',
    description:
      'Mendorong pembinaan generasi muda agar memiliki pemahaman agama, akhlak, wawasan, dan semangat berorganisasi.',
  },
  {
    title: 'Memperkuat Tata Kelola Organisasi',
    description:
      'Mewujudkan organisasi yang aktif, amanah, tertib administrasi, transparan, dan mampu mengikuti perkembangan zaman.',
  },
];

const strukturPengurus = {
  ketua: [
    'Bani Mutakhir, S.Kom',
    'Sumanto, S.Kep., M.Kes., Ners',
    'Joko Santoso, M.Pd',
  ],
  sekretaris: ['Romansyah', 'Sutejo'],
  bendahara: ['Witono', 'Sugeng Aldarojat'],
  anggota: [
    'Suparno, S.Pd',
    'Ardianto Bondan',
    'Mufti Jaya',
    'Muh. Arif S.T',
    'Adi Nugroho',
    'Tri Wahono',
  ],
};

function getInitials(nama) {
  const clean = nama.split(',')[0].trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function GeometricPattern({ className = 'opacity-10' }) {
  return (
    <svg
      className={`pointer-events-none ${className}`}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="prm-geo-pattern"
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M28 2 L54 28 L28 54 L2 28 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="28"
            cy="28"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#prm-geo-pattern)" />
    </svg>
  );
}

function KartuPengurus({ judul, daftar, gradient, badgeStyle, subjudul, id }) {
  return (
    <div
      id={id}
      className="group relative bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-emerald-300/80"
    >
      <div className={`relative ${gradient} px-6 py-5 text-white overflow-hidden`}>
        <GeometricPattern className="absolute inset-0 text-white/15" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight">{judul}</h3>
            {subjudul && (
              <p className="text-white/85 text-xs sm:text-sm mt-0.5">{subjudul}</p>
            )}
          </div>
          <span className="self-start sm:self-center rounded-full bg-white/15 backdrop-blur-sm border border-white/20 px-3 py-1 text-xs font-bold">
            {daftar.length} Personil
          </span>
        </div>
      </div>

      <div className="p-5 md:p-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {daftar.map((nama, index) => (
            <div
              key={nama}
              className="flex items-center gap-3.5 rounded-2xl bg-[#f9faf7] border border-slate-200/75 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50/50 hover:border-emerald-300"
            >
              <div
                className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center font-extrabold text-xs tracking-wide shadow-2xs ${badgeStyle}`}
              >
                {getInitials(nama)}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  #{index + 1}
                </p>
                <p className="text-slate-900 font-bold text-sm leading-snug truncate" title={nama}>
                  {nama}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Profil() {
  const [profil, setProfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProfil() {
      try {
        const profilRes = await api.get('/profil/');
        const pData = Array.isArray(profilRes.data)
          ? profilRes.data[0]
          : profilRes.data?.results?.[0] || profilRes.data;

        if (active) setProfil(pData || null);
      } catch (err) {
        console.error('Gagal memuat profil:', err);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfil();
    return () => {
      active = false;
    };
  }, []);

  const sejarahText = profil?.sejarah?.trim() || SEJARAH_DEFAULT;
  const visiText = profil?.visi?.trim() || VISI_DEFAULT;
  const misiText = profil?.misi?.trim();

  async function handleCopyVisiMisi() {
    const misiFormatted = misiText
      ? misiText
      : MISI_ITEMS.map((m, i) => `${i + 1}. ${m.title}\n   ${m.description}`).join('\n');
    const payload = `VISI PRM MOJOSONGO UTARA\n${visiText}\n\nMISI\n${misiFormatted}`;

    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (loading) {
    return (
      <div className="bg-[#f8f9f5] min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-14 space-y-6 animate-pulse">
          <div className="h-60 rounded-3xl bg-emerald-900/20" />
          <div className="h-96 rounded-3xl bg-white border border-slate-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f8f9f5] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-14 space-y-12">
        {/* HERO EDITORIAL */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white p-8 md:p-12 shadow-xl">
          <GeometricPattern className="absolute inset-0 text-amber-200/15" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />

          <div className="relative grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-amber-300/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-amber-200">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                Periode 2023–2027 • Cabang Jebres, Surakarta
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12]">
                Profil PRM <span className="text-amber-300">Mojosongo Utara</span>
              </h1>

              <p className="text-emerald-100/90 text-sm sm:text-base max-w-2xl leading-relaxed">
                Berkhidmat untuk Umat, Mencerahkan Masyarakat — fondasi sejarah,
                arah visi-misi, serta susunan pimpinan ranting yang kolektif
                kolegial.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#visi-misi"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300"
                >
                  Visi &amp; Misi
                </a>
                <a
                  href="#struktur-pengurus"
                  className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Struktur Pengurus
                </a>
                <Link
                  to="/program"
                  className="inline-flex items-center justify-center rounded-xl border border-amber-300/35 bg-emerald-950/40 px-5 py-2.5 text-sm font-semibold text-amber-200 transition hover:bg-emerald-950/70"
                >
                  Program Kerja →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3.5">
                <p className="text-2xl font-extrabold text-amber-300">13</p>
                <p className="text-xs text-emerald-100/85">Unsur pimpinan &amp; anggota</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3.5">
                <p className="text-2xl font-extrabold text-white">6 Misi</p>
                <p className="text-xs text-emerald-100/85">Langkah strategis dakwah</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3.5">
                <p className="text-2xl font-extrabold text-emerald-200">1912</p>
                <p className="text-xs text-emerald-100/85">Akar gerakan Muhammadiyah</p>
              </div>
            </div>
          </div>
        </section>

        {/* SEJARAH + VISI & MISI */}
        <section
          id="visi-misi"
          className="bg-white rounded-3xl border border-slate-200/90 p-7 md:p-10 shadow-sm space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="space-y-2 max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Identitas &amp; Jejak Langkah
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-emerald-950">
                Sejarah &amp; Gambaran Umum
              </h2>
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {sejarahText}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyVisiMisi}
              className="shrink-0 self-start rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 cursor-pointer"
            >
              {copied ? '✓ Visi & Misi Tersalin' : 'Salin Visi & Misi'}
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* KARTU VISI */}
            <div className="relative lg:col-span-5 rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 text-white p-7 md:p-8 shadow-md overflow-hidden flex flex-col justify-between gap-8">
              <GeometricPattern className="absolute inset-0 text-amber-200/10" />

              <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-lg bg-amber-400/20 border border-amber-300/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-200">
                    Arah Pandang
                  </span>
                  <span className="text-amber-300/80 text-lg font-serif">“</span>
                </div>

                <h3 className="text-2xl font-extrabold tracking-tight">Visi</h3>

                <blockquote className="text-emerald-50 text-base sm:text-[17px] leading-relaxed font-medium">
                  {visiText}
                </blockquote>
              </div>

              <div className="relative pt-5 border-t border-white/15">
                <p className="text-[11px] font-bold uppercase tracking-widest text-amber-200/80 mb-3">
                  Nilai Utama
                </p>
                <div className="flex flex-wrap gap-2">
                  {PILAR_VISI.map((pilar) => (
                    <span
                      key={pilar}
                      className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-amber-100"
                    >
                      {pilar}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* KARTU MISI */}
            <div className="lg:col-span-7 rounded-3xl bg-gradient-to-b from-[#fcfaf4] to-[#f8f4e8] border border-amber-200/85 p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-lg bg-amber-100 border border-amber-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                    Langkah Strategis
                  </span>
                  <h3 className="text-2xl font-extrabold text-emerald-950 mt-2">
                    Misi
                  </h3>
                </div>
                <span className="text-xs font-bold text-amber-900 bg-white border border-amber-200 rounded-full px-3.5 py-1 shadow-2xs">
                  6 Poin Utama
                </span>
              </div>

              {misiText ? (
                <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                  {misiText}
                </p>
              ) : (
                <ol className="grid sm:grid-cols-2 gap-3.5">
                  {MISI_ITEMS.map((item, idx) => (
                    <li
                      key={item.title}
                      className="group rounded-2xl bg-white border border-amber-200/70 p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400"
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 text-white text-xs font-extrabold shadow-2xs">
                          {idx + 1}
                        </span>
                        <p className="font-bold text-emerald-950 text-sm leading-snug">
                          {item.title}
                        </p>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </section>

        {/* STRUKTUR KEPENGURUSAN */}
        <section id="struktur-pengurus" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-emerald-700 font-bold text-xs sm:text-sm tracking-widest uppercase mb-2">
              Periode 2023–2027
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-emerald-950">
              Susunan Pimpinan &amp; Pengurus
            </h2>
            <p className="text-slate-600 text-sm mt-2.5 leading-relaxed">
              Dijalankan secara kolektif kolegial dengan mengedepankan prinsip
              musyawarah, amanah, dan tanggung jawab organisasi untuk
              menggerakkan dakwah serta pelayanan umat.
            </p>
            <div className="flex h-1.5 max-w-xs mx-auto mt-5 rounded-full overflow-hidden">
              <div className="w-3/5 bg-emerald-800" />
              <div className="w-2/5 bg-amber-500" />
            </div>
          </div>

          {/* BAGAN RINGKAS / PIRAMIDA */}
          <div className="grid md:grid-cols-3 gap-4">
            <a
              href="#blok-ketua"
              className="rounded-2xl bg-white border border-emerald-200 p-4 text-center transition hover:border-emerald-500 hover:shadow-xs"
            >
              <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">
                Lapis 1 • Pimpinan Inti
              </p>
              <p className="text-lg font-extrabold text-emerald-950 mt-1">
                Ketua ({strukturPengurus.ketua.length})
              </p>
            </a>
            <a
              href="#blok-sekretaris"
              className="rounded-2xl bg-white border border-amber-200 p-4 text-center transition hover:border-amber-500 hover:shadow-xs"
            >
              <p className="text-[11px] font-bold uppercase tracking-widest text-amber-700">
                Lapis 2 • Administrasi &amp; Keuangan
              </p>
              <p className="text-lg font-extrabold text-emerald-950 mt-1">
                Sekretaris &amp; Bendahara ({strukturPengurus.sekretaris.length + strukturPengurus.bendahara.length})
              </p>
            </a>
            <a
              href="#blok-anggota"
              className="rounded-2xl bg-white border border-slate-200 p-4 text-center transition hover:border-emerald-900 hover:shadow-xs"
            >
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-600">
                Lapis 3 • Unsur Pendukung
              </p>
              <p className="text-lg font-extrabold text-emerald-950 mt-1">
                Anggota ({strukturPengurus.anggota.length})
              </p>
            </a>
          </div>

          <KartuPengurus
            id="blok-ketua"
            judul="Ketua"
            daftar={strukturPengurus.ketua}
            gradient="bg-gradient-to-r from-emerald-900 to-emerald-700"
            badgeStyle="bg-emerald-900 text-amber-300"
          />

          <div className="grid md:grid-cols-2 gap-6">
            <KartuPengurus
              id="blok-sekretaris"
              judul="Sekretaris"
              daftar={strukturPengurus.sekretaris}
              gradient="bg-gradient-to-r from-emerald-800 to-teal-700"
              badgeStyle="bg-teal-900 text-emerald-100"
            />
            <KartuPengurus
              id="blok-bendahara"
              judul="Bendahara"
              daftar={strukturPengurus.bendahara}
              gradient="bg-gradient-to-r from-amber-600 to-amber-500"
              badgeStyle="bg-amber-900 text-amber-200"
            />
          </div>

          <KartuPengurus
            id="blok-anggota"
            judul="Anggota / Pembantu Pimpinan"
            daftar={strukturPengurus.anggota}
            gradient="bg-gradient-to-r from-slate-900 via-emerald-950 to-emerald-900"
            badgeStyle="bg-emerald-950 text-amber-300"
            subjudul="Unsur pendukung pimpinan ranting"
          />
        </section>
      </div>
    </div>
  );
}