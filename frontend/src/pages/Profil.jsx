import { useEffect, useState } from 'react';
import api from '../services/api';

const VISI_DEFAULT =
  "Menjadi gerakan dakwah Islam yang berkemajuan, berlandaskan Al-Qur'an dan As-Sunnah, serta berkontribusi dalam mewujudkan masyarakat Islam yang sebenar-benarnya, berilmu, berakhlak mulia, dan berkemajuan.";

const MISI_ITEMS = [
  {
    title: 'Mengembangkan Dakwah Islam',
    description:
      'Menyelenggarakan kegiatan dakwah dan kajian keislaman untuk meningkatkan pemahaman, keimanan, dan pengamalan ajaran Islam dalam kehidupan masyarakat.',
  },
  {
    title: 'Meningkatkan Kualitas Keagamaan',
    description:
      'Membina warga dan masyarakat agar semakin dekat dengan Al-Qur\'an dan As-Sunnah melalui kegiatan pengajian, pendidikan, dan pembinaan keagamaan.',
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
  sekretaris: [
    'Romansyah',
    'Sutejo',
  ],
  bendahara: [
    'Witono',
    'Sugeng Aldarojat',
  ],
  anggota: [
    'Suparno, S.Pd',
    'Ardianto Bondan',
    'Mufti Jaya',
    'Muh. Arif S.T',
    'Adi Nugroho',
    'Tri Wahono',
  ],
};

function KartuPengurus({ judul, daftar, warna, subjudul }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

      {/* HEADER KARTU */}
      <div className={`${warna} px-6 py-6 text-center`}>
        <h3 className="text-xl font-extrabold text-white">
          {judul}
        </h3>

        {subjudul && (
          <p className="text-white/80 text-sm mt-2">
            {subjudul}
          </p>
        )}
      </div>

      {/* DAFTAR NAMA */}
      <div className="p-5 md:p-7">
        <div className="space-y-4">
          {daftar.map((nama, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-slate-50 border border-slate-100 rounded-xl px-4 py-4"
            >
              <div className="w-11 h-11 shrink-0 rounded-full bg-emerald-100 flex items-center justify-center">
                <span className="text-emerald-800 font-extrabold">
                  {index + 1}
                </span>
              </div>

              <p className="text-slate-700 font-semibold">
                {nama}
              </p>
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

  useEffect(() => {
    async function loadProfil() {
      try {
        const profilRes = await api.get('/profil/');

        const pData = Array.isArray(profilRes.data)
          ? profilRes.data[0]
          : profilRes.data.results?.[0] || profilRes.data;

        setProfil(pData);
      } catch (err) {
        console.error('Gagal memuat profil:', err);
      } finally {
        setLoading(false);
      }
    }

    loadProfil();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center text-slate-600">
        Memuat profil organisasi...
      </div>
    );
  }

  const visiText = profil?.visi?.trim() || VISI_DEFAULT;
  const misiText = profil?.misi?.trim();

  return (
    <div className="bg-[#f8f9f5] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* PROFIL ORGANISASI */}
        <h1 className="text-3xl font-extrabold text-emerald-950 mb-8">
          Profil PRM Mojosongo Utara
        </h1>

        {profil && (
          <div className="bg-white rounded-2xl border border-slate-200 p-7 md:p-8 shadow-sm mb-16 space-y-6">

            <div>
              <h2 className="text-xl font-bold text-emerald-800 mb-3">
                Sejarah & Gambaran Umum
              </h2>

              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {profil.sejarah}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 pt-5 border-t border-slate-100">

              <div className="bg-emerald-50/70 p-5 rounded-xl">
                <h3 className="font-bold text-emerald-900 mb-2">
                  Visi
                </h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {visiText}
                </p>
              </div>

              <div className="bg-amber-50/70 p-5 rounded-xl">
                <h3 className="font-bold text-amber-900 mb-2">
                  Misi
                </h3>
                {misiText ? (
                  <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                    {misiText}
                  </p>
                ) : (
                  <ol className="space-y-3 text-sm text-slate-700">
                    {MISI_ITEMS.map((item, idx) => (
                      <li key={item.title} className="flex gap-2.5">
                        <span className="font-bold text-amber-900 shrink-0">
                          {idx + 1}.
                        </span>
                        <div>
                          <p className="font-semibold text-slate-900">
                            {item.title}
                          </p>
                          <p className="text-slate-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

            </div>
          </div>
        )}

        {/* JUDUL STRUKTUR */}
        <div className="text-center mb-10">
          <p className="text-emerald-700 font-bold text-sm tracking-widest uppercase mb-3">
            Periode 2023–2027
          </p>

          <h2 className="text-2xl md:text-3xl font-extrabold text-emerald-950">
            Susunan Pimpinan & Pengurus
          </h2>

          <p className="text-slate-600 mt-3">
            Pimpinan Ranting Muhammadiyah Mojosongo Utara
          </p>

          <div className="flex h-1.5 max-w-xs mx-auto mt-6 rounded-full overflow-hidden">
            <div className="w-3/5 bg-emerald-800"></div>
            <div className="w-2/5 bg-amber-500"></div>
          </div>
        </div>

        {/* KETUA */}
        <div className="mb-6">
          <KartuPengurus
            judul="Ketua"
            daftar={strukturPengurus.ketua}
            warna="bg-emerald-800"
          />
        </div>

        {/* SEKRETARIS DAN BENDAHARA */}
        <div className="grid md:grid-cols-2 gap-6 mb-7">

          <KartuPengurus
            judul="Sekretaris"
            daftar={strukturPengurus.sekretaris}
            warna="bg-emerald-700"
          />

          <KartuPengurus
            judul="Bendahara"
            daftar={strukturPengurus.bendahara}
            warna="bg-amber-500"
          />

        </div>

        {/* ANGGOTA */}
        <KartuPengurus
          judul="Anggota / Pembantu Pimpinan"
          daftar={strukturPengurus.anggota}
          warna="bg-emerald-950"
          subjudul="Unsur pendukung pimpinan ranting"
        />

      </div>
    </div>
  );
}