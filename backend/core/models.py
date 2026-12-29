from django.db import models
from django.utils import timezone


class ProfilPRM(models.Model):
    nama_organisasi = models.CharField(
        max_length=200,
        default="Pimpinan Ranting Muhammadiyah Mojosongo Utara",
    )
    sejarah = models.TextField()
    visi = models.TextField()
    misi = models.TextField()
    alamat = models.TextField()
    telepon = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Profil PRM"

    def __str__(self):
        return self.nama_organisasi


class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=100)
    bidang = models.CharField(max_length=100, blank=True)
    foto = models.ImageField(upload_to="pengurus/", blank=True, null=True)
    urutan = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name_plural = "Pengurus"

    def __str__(self):
        return f"{self.nama} - {self.jabatan}"


class LayananProgram(models.Model):
    nama = models.CharField(max_length=150)
    deskripsi = models.TextField()
    jadwal = models.CharField(max_length=150, blank=True)
    lokasi = models.CharField(max_length=150, blank=True)
    gambar = models.ImageField(upload_to="layanan/", blank=True, null=True)

    class Meta:
        verbose_name_plural = "Layanan & Program"

    def __str__(self):
        return self.nama


class Berita(models.Model):
    judul = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    ringkasan = models.TextField(blank=True)
    konten = models.TextField()
    gambar = models.ImageField(upload_to="berita/", blank=True, null=True)
    tanggal_kegiatan = models.DateField(blank=True, null=True)
    tanggal_publikasi = models.DateTimeField(default=timezone.now)
    is_published = models.BooleanField(default=True)

    class Meta:
        ordering = ["-tanggal_kegiatan", "-tanggal_publikasi"]
        verbose_name_plural = "Berita"

    def __str__(self):
        return self.judul


class Agenda(models.Model):
    judul = models.CharField(max_length=200)
    deskripsi = models.TextField(blank=True)
    gambar = models.ImageField(upload_to="agenda/", blank=True, null=True)
    tanggal_mulai = models.DateTimeField()
    tanggal_selesai = models.DateTimeField(blank=True, null=True)
    lokasi = models.CharField(max_length=200)

    class Meta:
        ordering = ["tanggal_mulai"]
        verbose_name_plural = "Agenda"

    def __str__(self):
        return self.judul


class PesanMasyarakat(models.Model):
    nama_pengirim = models.CharField(max_length=150)
    email_atau_wa = models.CharField(max_length=100)
    subjek = models.CharField(max_length=200)
    isi_pesan = models.TextField()
    dikirim_pada = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-dikirim_pada"]
        verbose_name_plural = "Pesan Masyarakat"

    def __str__(self):
        return f"{self.nama_pengirim} - {self.subjek}"