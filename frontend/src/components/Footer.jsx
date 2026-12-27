export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-200 mt-16 border-t border-emerald-800">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-[1.35fr_1fr_0.9fr] gap-8 text-sm">
        <div className="flex items-start gap-4">
          <img
            src="/Logo_Muhammadiyah.png"
            alt="Logo Muhammadiyah"
            className="h-28 w-auto shrink-0 object-contain drop-shadow"
          />
          <div>
            <h3 className="text-white font-bold text-base mb-2">PRM Mojosongo Utara</h3>
            <p className="text-emerald-300 leading-relaxed">
              Pimpinan Ranting Muhammadiyah Mojosongo Utara, Cabang Jebres, Daerah Kota Surakarta.
              Gerakan dakwah Islam berkemajuan untuk kemaslahatan umat.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold text-base mb-2">Sekretariat</h3>
          <p className="text-emerald-300">
            Kelurahan Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold text-base mb-2">Tautan Cepat</h3>
          <ul className="space-y-1 text-emerald-300">
            <li><a href="/profil" className="hover:text-amber-300">Profil & Struktur Pengurus</a></li>
            <li><a href="/program" className="hover:text-amber-300">Layanan & Program Kerja</a></li>
            <li><a href="/kontak" className="hover:text-amber-300">Kirim Aspirasi Masyarakat</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-900 px-4 py-5 text-center">
        <p className="text-xs text-emerald-400 mb-2">
          © {new Date().getFullYear()} Pimpinan Ranting Muhammadiyah Mojosongo Utara.
          All rights reserved.
        </p>
        <p className="text-xs text-emerald-500 leading-relaxed max-w-3xl mx-auto">
          Website ini dibuat sebagai bagian dari tugas perkuliahan dan
          hanya digunakan untuk keperluan akademik, bukan merupakan
          website resmi Pimpinan Ranting Muhammadiyah Mojosongo Utara.
        </p>
        <p className="text-[11px] text-emerald-500/90 mt-1">
          Atribusi: Logo Muhammadiyah digunakan untuk keperluan identifikasi akademik.
        </p>
      </div>
    </footer>
  );
}