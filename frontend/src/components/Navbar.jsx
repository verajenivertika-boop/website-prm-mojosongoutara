import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Beranda' },
    { to: '/profil', label: 'Profil & Pengurus' },
    { to: '/program', label: 'Program Kerja' },
    { to: '/berita', label: 'Berita' },
    { to: '/agenda', label: 'Agenda' },
    { to: '/kontak', label: 'Kontak & Aspirasi' },
  ];

  return (
    <header className="bg-emerald-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-400 text-emerald-950 font-bold flex items-center justify-center text-lg shadow">
            M
          </div>
          <div>
            <p className="font-bold text-base leading-tight">PRM Mojosongo Utara</p>
            <p className="text-xs text-emerald-200">Pimpinan Ranting Muhammadiyah</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? 'text-amber-300 border-b-2 border-amber-300 pb-1'
                  : 'text-emerald-100 hover:text-amber-300 transition'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded hover:bg-emerald-800 focus:outline-none"
          aria-label="Toggle Menu"
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-emerald-800 px-4 pb-4 flex flex-col gap-2 text-sm">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? 'text-amber-300 font-semibold py-1' : 'text-emerald-100 py-1'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}