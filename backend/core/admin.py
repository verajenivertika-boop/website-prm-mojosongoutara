from django.contrib import admin
from .models import ProfilPRM, Pengurus, LayananProgram, Berita, Agenda, PesanMasyarakat

@admin.register(ProfilPRM)
class ProfilPRMAdmin(admin.ModelAdmin):
    list_display = ('nama_organisasi', 'telepon', 'email', 'updated_at')

@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = ('urutan', 'nama', 'jabatan', 'bidang')
    list_display_links = ('nama',)
    list_editable = ('urutan',)
    search_fields = ('nama', 'jabatan')

@admin.register(LayananProgram)
class LayananProgramAdmin(admin.ModelAdmin):
    list_display = ('nama', 'jadwal', 'lokasi')
    search_fields = ('nama',)
    fields = ('nama', 'deskripsi', 'jadwal', 'lokasi', 'gambar')

@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ('judul', 'tanggal_publikasi', 'is_published')
    list_filter = ('is_published', 'tanggal_publikasi')
    search_fields = ('judul', 'konten')
    prepopulated_fields = {'slug': ('judul',)}

@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ('judul', 'tanggal_mulai', 'lokasi')
    list_filter = ('tanggal_mulai',)
    search_fields = ('judul', 'lokasi')

@admin.register(PesanMasyarakat)
class PesanMasyarakatAdmin(admin.ModelAdmin):
    list_display = ('nama_pengirim', 'subjek', 'email_atau_wa', 'dikirim_pada', 'sudah_dibaca')
    list_filter = ('sudah_dibaca', 'dikirim_pada')
    search_fields = ('nama_pengirim', 'subjek', 'isi_pesan')