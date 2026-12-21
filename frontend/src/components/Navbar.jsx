
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/visi-misi', label: 'Visi & Misi' },
  { to: '/profil', label: 'Profil & Pengurus' },
  { to: '/program', label: 'Program Kerja' },
  { to: '/berita', label: 'Berita' },
  { to: '/agenda', label: 'Agenda' },
  { to: '/kontak', label: 'Kontak & Aspirasi' },
];

const linkBase =
  'rounded-full px-3.5 py-1.5 transition-all duration-300 ease-out active:scale-95 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/70';

const linkClass = ({ isActive }) =>
  `${linkBase} ${
    isActive
      ? 'bg-emerald-100 text-emerald-800 font-semibold'
      : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white/90 backdrop-blur-md text-slate-800 shadow-md shadow-emerald-900/5 border-b border-emerald-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl transition-transform duration-300 hover:-translate-y-0.5 active:scale-95 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/70"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-amber-400 text-emerald-950 font-bold flex items-center justify-center text-lg shadow">
            M
          </div>
          <div>
            <p className="font-bold text-base leading-tight text-emerald-800">PRM Mojosongo Utara</p>
            <p className="text-xs text-emerald-700">Pimpinan Ranting Muhammadiyah</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-10 h-10 rounded-full text-emerald-800 hover:bg-emerald-50 transition-all duration-300 active:scale-90 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/70"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-emerald-100 px-4 py-3 flex flex-col gap-1 text-sm font-medium">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
