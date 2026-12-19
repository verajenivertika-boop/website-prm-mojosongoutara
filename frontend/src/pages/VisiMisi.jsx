export default function VisiMisi() {
  const misi = [
    {
      nomor: '01',
      judul: 'Mengembangkan Dakwah Islam',
      isi: 'Menyelenggarakan kegiatan dakwah dan kajian keislaman untuk meningkatkan pemahaman, keimanan, dan pengamalan ajaran Islam dalam kehidupan masyarakat.',
    },
    {
      nomor: '02',
      judul: 'Meningkatkan Kualitas Keagamaan',
      isi: "Membina warga dan masyarakat agar semakin dekat dengan Al-Qur'an dan As-Sunnah melalui kegiatan pengajian, pendidikan, dan pembinaan keagamaan.",
    },
    {
      nomor: '03',
      judul: 'Memperkuat Ukhuwah dan Persaudaraan',
      isi: 'Membangun hubungan yang harmonis, saling peduli, dan saling membantu di antara anggota, simpatisan, dan masyarakat.',
    },
    {
      nomor: '04',
      judul: 'Mengembangkan Kepedulian Sosial',
      isi: 'Mendorong kegiatan sosial dan kemanusiaan sebagai wujud nyata ajaran Islam yang membawa rahmat bagi seluruh alam.',
    },
    {
      nomor: '05',
      judul: 'Membangun Kader dan Generasi Penerus',
      isi: 'Mendorong pembinaan generasi muda agar memiliki pemahaman agama, akhlak, wawasan, dan semangat berorganisasi.',
    },
    {
      nomor: '06',
      judul: 'Memperkuat Tata Kelola Organisasi',
      isi: 'Mewujudkan organisasi yang aktif, amanah, tertib administrasi, transparan, dan mampu mengikuti perkembangan zaman.',
    },
  ];

  return (
    <div className="bg-gradient-to-b from-emerald-50 via-white to-amber-50/60 text-slate-800 min-h-screen">
      <section className="max-w-6xl mx-auto px-6 py-16">

        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-emerald-600 mb-1">
            Arah Gerakan Organisasi
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Visi dan Misi
          </h1>
          <p className="text-slate-500 mt-3">
            Pimpinan Ranting Muhammadiyah Mojosongo Utara
          </p>
        </div>

        {/* Visi */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-2xl p-7 sm:p-9 shadow-lg mb-10 text-white">
          <h2 className="text-2xl font-bold mb-4">
            ✦ Visi
          </h2>
          <p className="text-white/95 leading-relaxed text-base sm:text-lg">
            Menjadi gerakan dakwah Islam yang berkemajuan, berlandaskan
            Al-Qur'an dan As-Sunnah, serta berkontribusi dalam mewujudkan
            masyarakat Islam yang sebenar-benarnya, berilmu, berakhlak
            mulia, dan berkemajuan.
          </p>
        </div>

        {/* Misi */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
            Misi
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {misi.map((item) => (
              <div
                key={item.nomor}
                className="bg-white border border-emerald-100 border-l-4 border-l-amber-400 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 font-extrabold flex items-center justify-center">
                    {item.nomor}
                  </span>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">
                      {item.judul}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.isi}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>
    </div>
  );
}
