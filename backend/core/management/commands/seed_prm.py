from django.core.management.base import BaseCommand
from core.models import ProfilPRM, Pengurus, LayananProgram


class Command(BaseCommand):
    help = "Mengisi data awal resmi PRM Mojosongo Utara dari dokumen profil"

    def handle(self, *args, **options):
        # 1. Seed Profil PRM
        profil_obj, created = ProfilPRM.objects.update_or_create(
            nama_organisasi="Pimpinan Ranting Muhammadiyah Mojosongo Utara",
            defaults={
                "sejarah": (
                    "Muhammadiyah merupakan gerakan Islam yang didirikan oleh K.H. Ahmad Dahlan di "
                    "Yogyakarta pada tahun 1912. Sejak awal berdirinya, Muhammadiyah membawa semangat "
                    "pembaruan Islam melalui dakwah, pendidikan, pelayanan sosial, dan pemberdayaan masyarakat.\n\n"
                    "Semangat tersebut juga menjadi inspirasi berkembangnya gerakan Muhammadiyah di berbagai "
                    "wilayah, termasuk di kawasan Mojosongo, Surakarta. Pimpinan Ranting Muhammadiyah Mojosongo Utara "
                    "merupakan bagian dari perjalanan dakwah Muhammadiyah di lingkungan masyarakat Mojosongo. "
                    "Kehadirannya menjadi wadah bagi warga Muhammadiyah untuk mengembangkan dakwah, mempererat "
                    "persaudaraan, serta membangun kehidupan masyarakat yang berlandaskan nilai-nilai Islam.\n\n"
                    "Perjalanan organisasi ini tentu tidak terlepas dari kontribusi para pendahulu, tokoh masyarakat, "
                    "kader, dan seluruh warga Muhammadiyah yang telah meluangkan waktu, tenaga, pikiran, serta sumber daya "
                    "untuk menjaga keberlangsungan dakwah. Setiap periode kepengurusan merupakan bagian dari mata rantai "
                    "perjuangan yang saling melengkapi."
                ),
                "visi": (
                    "Menjadi gerakan dakwah Islam yang berkemajuan, berlandaskan Al-Qur'an dan As-Sunnah, "
                    "serta berkontribusi dalam mewujudkan masyarakat Islam yang sebenar-benarnya, berilmu, "
                    "berakhlak mulia, dan berkemajuan."
                ),
                "misi": (
                    "1. Mengembangkan Dakwah Islam: Menyelenggarakan kegiatan dakwah dan kajian keislaman untuk meningkatkan pemahaman, keimanan, dan pengamalan ajaran Islam dalam kehidupan masyarakat.\n"
                    "2. Meningkatkan Kualitas Keagamaan: Membina warga dan masyarakat agar semakin dekat dengan Al-Qur'an dan As-Sunnah melalui kegiatan pengajian, pendidikan, dan pembinaan keagamaan.\n"
                    "3. Memperkuat Ukhuwah dan Persaudaraan: Membangun hubungan yang harmonis, saling peduli, dan saling membantu di antara anggota, simpatisan, dan masyarakat.\n"
                    "4. Mengembangkan Kepedulian Sosial: Mendorong kegiatan sosial dan kemanusiaan sebagai wujud nyata ajaran Islam yang membawa rahmat bagi seluruh alam.\n"
                    "5. Membangun Kader dan Generasi Penerus: Mendorong pembinaan generasi muda agar memiliki pemahaman agama, akhlak, wawasan, dan semangat berorganisasi.\n"
                    "6. Memperkuat Tata Kelola Organisasi: Mewujudkan organisasi yang aktif, amanah, tertib administrasi, transparan, dan mampu mengikuti perkembangan zaman."
                ),
                "alamat": "Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah",
                "telepon": "",
                "email": "",
            },
        )
        self.stdout.write(self.style.SUCCESS("Berhasil menyimpan Profil PRM Mojosongo Utara."))

        # 2. Seed Susunan Pengurus Periode 2023-2027
        daftar_pengurus = [
            {"urutan": 1, "nama": "Bani Mutakhir, S.Kom", "jabatan": "Ketua", "bidang": "Pimpinan Harian (2023-2027)"},
            {"urutan": 2, "nama": "Sumanto, S.Kep., M.Kes., Ners", "jabatan": "Ketua", "bidang": "Pimpinan Harian (2023-2027)"},
            {"urutan": 3, "nama": "Joko Santoso, M.Pd", "jabatan": "Ketua", "bidang": "Pimpinan Harian (2023-2027)"},
            {"urutan": 4, "nama": "Romansyah", "jabatan": "Sekretaris", "bidang": "Pimpinan Harian (2023-2027)"},
            {"urutan": 5, "nama": "Sutejo", "jabatan": "Sekretaris", "bidang": "Pimpinan Harian (2023-2027)"},
            {"urutan": 6, "nama": "Witono", "jabatan": "Bendahara", "bidang": "Pimpinan Harian (2023-2027)"},
            {"urutan": 7, "nama": "Sugeng Aldarojat", "jabatan": "Bendahara", "bidang": "Pimpinan Harian (2023-2027)"},
            {"urutan": 8, "nama": "Suparno, S.Pd", "jabatan": "Anggota / Pembantu Pimpinan", "bidang": "Anggota Pimpinan (2023-2027)"},
            {"urutan": 9, "nama": "Ardianto Bondan", "jabatan": "Anggota / Pembantu Pimpinan", "bidang": "Anggota Pimpinan (2023-2027)"},
            {"urutan": 10, "nama": "Mufti Jaya", "jabatan": "Anggota / Pembantu Pimpinan", "bidang": "Anggota Pimpinan (2023-2027)"},
            {"urutan": 11, "nama": "Muh. Arif, S.T", "jabatan": "Anggota / Pembantu Pimpinan", "bidang": "Anggota Pimpinan (2023-2027)"},
            {"urutan": 12, "nama": "Adi Nugroho", "jabatan": "Anggota / Pembantu Pimpinan", "bidang": "Anggota Pimpinan (2023-2027)"},
            {"urutan": 13, "nama": "Tri Wahono", "jabatan": "Anggota / Pembantu Pimpinan", "bidang": "Anggota Pimpinan (2023-2027)"},
        ]

        for p in daftar_pengurus:
            Pengurus.objects.update_or_create(
                nama=p["nama"],
                defaults={
                    "jabatan": p["jabatan"],
                    "bidang": p["bidang"],
                    "urutan": p["urutan"],
                },
            )
        self.stdout.write(self.style.SUCCESS(f"Berhasil menyimpan {len(daftar_pengurus)} data Pengurus."))

        # 3. Seed Kegiatan dan Program
        daftar_program = [
            {
                "nama": "Dakwah dan Kajian Keislaman",
                "deskripsi": "Kegiatan dakwah menjadi salah satu pilar utama gerakan PRM Mojosongo Utara melalui pengajian rutin, kajian Al-Qur'an dan Hadis, serta kegiatan keislaman lainnya untuk meningkatkan pemahaman dan pengamalan agama di tengah masyarakat.",
                "jadwal": "Rutin Pekanan & Bulanan",
                "lokasi": "Mojosongo Utara, Surakarta",
            },
            {
                "nama": "Pendidikan dan Pembinaan Umat",
                "deskripsi": "Mendorong tumbuhnya semangat belajar, pembinaan keagamaan, serta peningkatan kualitas sumber daya manusia sebagai sarana mewujudkan masyarakat yang berilmu dan berkemajuan.",
                "jadwal": "Berkala",
                "lokasi": "Mojosongo Utara, Surakarta",
            },
            {
                "nama": "Sosial dan Kemanusiaan",
                "deskripsi": "Mengembangkan kepedulian terhadap sesama melalui kegiatan santunan, bantuan sosial, penggalangan kepedulian, serta berbagai bentuk pelayanan kemasyarakatan sesuai kebutuhan lingkungan.",
                "jadwal": "Insidental & Terjadwal",
                "lokasi": "Mojosongo Utara, Surakarta",
            },
            {
                "nama": "Pembinaan Kader dan Generasi Muda",
                "deskripsi": "Mendorong keterlibatan generasi muda dalam kegiatan dakwah dan organisasi untuk menjaga keberlanjutan perjuangan Muhammadiyah dari generasi ke generasi.",
                "jadwal": "Berkala",
                "lokasi": "Mojosongo Utara, Surakarta",
            },
            {
                "nama": "Silaturahmi dan Kemasyarakatan",
                "deskripsi": "Mempererat hubungan antarwarga melalui kegiatan silaturahmi, musyawarah, gotong royong, serta kegiatan bersama yang membangun kerukunan dan kebersamaan di lingkungan masyarakat.",
                "jadwal": "Berkala",
                "lokasi": "Mojosongo Utara, Surakarta",
            },
            {
                "nama": "Penguatan Organisasi",
                "deskripsi": "Meningkatkan kualitas pengelolaan organisasi melalui musyawarah, koordinasi, tertib administrasi, pengelolaan aset, serta pemanfaatan teknologi informasi untuk mendukung kegiatan dakwah.",
                "jadwal": "Rutin Pengurus",
                "lokasi": "Sekretariat PRM Mojosongo Utara",
            },
        ]

        for prog in daftar_program:
            LayananProgram.objects.update_or_create(
                nama=prog["nama"],
                defaults={
                    "deskripsi": prog["deskripsi"],
                    "jadwal": prog["jadwal"],
                    "lokasi": prog["lokasi"],
                },
            )
        self.stdout.write(self.style.SUCCESS(f"Berhasil menyimpan {len(daftar_program)} data Kegiatan & Program."))