```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Profil from './pages/Profil';
import Program from './pages/Program';
import Berita from './pages/Berita';
import BeritaDetail from './pages/BeritaDetail';
import Agenda from './pages/Agenda';
import Kontak from './pages/Kontak';
import VisiMisi from './pages/VisiMisi';

import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-50 via-white to-amber-50/60 text-slate-900">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/visi-misi" element={<VisiMisi />} />
            <Route path="/profil" element={<Profil />} />
            <Route path="/program" element={<Program />} />
            <Route path="/berita" element={<Berita />} />
            <Route path="/berita/:slug" element={<BeritaDetail />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/kontak" element={<Kontak />} />

            <Route path="/kelola" element={<Login />} />
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
```