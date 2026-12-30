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
website-prm-kelompok/
├── backend/
│   ├── config/
│   ├── core/
│   ├── manage.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── nginx.conf
│   └── Dockerfile
│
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

Perintah tersebut akan membangun dan menjalankan tiga container:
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

Aktifkan virtual environment, lalu instal dependensi:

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

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan pada:

```text
http://localhost:5173/
```

## API Endpoint

Backend menyediakan beberapa endpoint API, antara lain:

| Endpoint | Keterangan |
|---|---|
| `/api/profil/` | Data profil PRM |
| `/api/pengurus/` | Data pengurus |
| `/api/layanan/` | Data kegiatan dan program |
| `/api/berita/` | Data berita |
| `/api/agenda/` | Data agenda |
| `/api/pesan/` | Pesan masyarakat |
| `/api/token/` | Autentikasi JWT |
| `/api/token/refresh/` | Refresh token |

Dokumentasi API dapat diakses melalui `/api/docs/`.

## Deployment

Project menggunakan pemisahan layanan frontend dan backend:
- Frontend di-deploy melalui Vercel.
- Backend di-deploy melalui Railway.
- Docker Compose digunakan untuk menjalankan frontend, backend, dan PostgreSQL dalam lingkungan lokal.

Database Docker bersifat terpisah dari database deployment online. Data yang dimasukkan secara lokal tidak otomatis masuk ke database online, begitu juga sebaliknya.

## Pengembang

Project ini dikembangkan sebagai tugas pembangunan website PRM/AUM menggunakan Django REST Framework dan React.

Repository GitHub:

https://github.com/verajenivertika-boop/website-prm-mojosongoutara
