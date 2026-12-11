// src/components/Navbar.jsx
import { useState } from 'react';

const MENU_ITEMS = [
  { id: 'about', idLabel: 'About', enLabel: 'About' },
  { id: 'experience', idLabel: 'Experience', enLabel: 'Experience' },
  { id: 'project', idLabel: 'Project', enLabel: 'Projects' },
  { id: 'sertifikasi', idLabel: 'Sertifikasi', enLabel: 'Certifications' },
  { id: 'kontak', idLabel: 'Kontak', enLabel: 'Contact' },
];

export default function Navbar({ lang, setLang }) {
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      {/* [BAGIAN 1] Wadah Kapsul Glassmorphism Hangat */}
      <nav className="mx-auto max-w-3xl rounded-full border border-amber-200/15 bg-[#140c08]/75 px-4 py-2.5 backdrop-blur-md shadow-lg shadow-black/40 flex items-center justify-between gap-4">
        {/* Nama Singkat / Brand di Kiri */}
        <a
          href="#about"
          className="pl-2 text-sm font-semibold tracking-wide text-stone-100 hover:text-amber-300 transition"
        >
          Sulthan<span className="text-orange-500">.</span>
        </a>

        {/* [BAGIAN 2] Daftar 5 Menu (Tampil di Laptop/Desktop) */}
        <ul className="hidden md:flex items-center gap-1">
          {MENU_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="px-3.5 py-1.5 rounded-full text-sm text-stone-300 hover:text-amber-100 hover:bg-orange-500/15 transition"
              >
                {lang === 'id' ? item.idLabel : item.enLabel}
              </a>
            </li>
          ))}
        </ul>

        {/* [BAGIAN 3] Tombol Pilihan Bahasa ID | EN + Tombol Menu HP */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-full border border-amber-200/15 bg-white/5 p-0.5 text-xs font-medium"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                lang === 'id'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-sm'
                  : 'text-stone-400 hover:text-stone-100'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-sm'
                  : 'text-stone-400 hover:text-stone-100'
              }`}
            >
              EN
            </button>
          </div>

          {/* Tombol Garis Tiga Khusus Layar HP */}
          <button
            type="button"
            onClick={() => setMenuTerbuka((prev) => !prev)}
            className="md:hidden p-2 rounded-full text-stone-300 hover:text-white hover:bg-orange-500/15 transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuTerbuka ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* [BAGIAN 4] Dropdown Menu Khusus Layar HP */}
      {menuTerbuka && (
        <div className="md:hidden mx-auto mt-2 max-w-3xl rounded-2xl border border-amber-200/15 bg-[#140c08]/95 p-3 backdrop-blur-md shadow-xl">
          <ul className="flex flex-col gap-1">
            {MENU_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuTerbuka(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm text-stone-200 hover:bg-orange-500/15 transition"
                >
                  {lang === 'id' ? item.idLabel : item.enLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}