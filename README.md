# Website PRM Mojosongo Utara

Website resmi Pimpinan Ranting Muhammadiyah (PRM) Mojosongo Utara yang dikembangkan untuk menyediakan informasi organisasi, profil, pengurus, kegiatan, berita, agenda, dan layanan masyarakat secara online.

## Teknologi yang Digunakan

### Frontend
- React
- Vite
- JavaScript
- Axios
- Tailwind CSS

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT
- drf-spectacular

### Database
- PostgreSQL untuk lingkungan Docker
- SQLite untuk pengembangan lokal tanpa Docker

### Deployment
- Vercel untuk frontend
- Railway untuk backend
- Docker dan Docker Compose untuk menjalankan aplikasi secara lokal

## Fitur Website

- Halaman Beranda
- Profil PRM
- Visi dan Misi
- Struktur Pengurus
- Kegiatan dan Program
- Berita dan detail berita
- Agenda kegiatan
- Formulir pesan masyarakat
- Autentikasi administrator melalui backend

## Struktur Project

```text
website-prm-mojosongoutara/
├── backend/
│   ├── config/
│   ├── core/
│   ├── manage.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── nginx.conf
│   └── Dockerfile
├── compose.yaml
└── README.md
```

## Menjalankan Project dengan Docker

### Persyaratan
- Docker Desktop
- Docker Compose

### 1. Clone repository

```bash
git clone https://github.com/verajenivertika-boop/website-prm-mojosongoutara.git
cd website-prm-mojosongoutara
```

### 2. Jalankan Docker

```bash
docker compose up --build -d
```

Perintah tersebut akan menjalankan tiga container:
- Frontend React dengan Nginx
- Backend Django
- Database PostgreSQL

### 3. Akses aplikasi

| Komponen | Alamat |
|---|---|
| Website | http://localhost:3000 |
| Backend API | http://localhost:8000/api/ |
| API Documentation | http://localhost:8000/api/docs/ |
| Django Admin | http://localhost:8000/admin/ |

### 4. Memeriksa container

```bash
docker compose ps
```

### 5. Melihat log aplikasi

```bash
docker compose logs
```

### 6. Menghentikan aplikasi

```bash
docker compose down
```

Untuk menghapus container sekaligus volume database lokal:

```bash
docker compose down -v
```

**Catatan:** Perintah `docker compose down -v` akan menghapus data PostgreSQL lokal. Jangan gunakan jika data lokal ingin dipertahankan.

## Menjalankan Project Tanpa Docker

### Backend Django

Masuk ke folder backend:

```bash
cd backend
```

Instal dependensi:

```bash
pip install -r requirements.txt
```

Jalankan migrasi:

```bash
python manage.py migrate
```

Jalankan server:

```bash
python manage.py runserver
```

Backend berjalan pada:

```text
http://127.0.0.1:8000/
```

### Frontend React