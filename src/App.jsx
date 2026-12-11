// src/App.jsx
import { useState } from 'react';
import InteractiveBg from './components/InteractiveBg';
import Navbar from './components/Navbar';
import LanyardCard from './components/LanyardCard';
import ToolsMarquee from './components/ToolsMarquee';
import Experience from './components/Experience';

// [KAMUS TEKS BAGIAN ABOUT] -> Nanti bisa kamu ubah kata-katanya di sini
const TEKS_ABOUT = {
  id: {
    badge: 'Selamat Datang di Portofolio Saya',
    peran: 'Mahasiswa Sistem Informasi • Data & Project Enthusiast',
    deskripsi:
      'Saya menggabungkan pengolahan data, koordinasi tim, dan pemecahan masalah untuk membangun proyek yang rapi dan berdampak. Silakan jelajahi pengalaman, proyek, dan sertifikasi saya di bawah ini.',
    tombolProjek: 'Lihat Project →',
    tombolKontak: 'Hubungi Saya',
  },
  en: {
    badge: 'Welcome to My Portfolio',
    peran: 'Information Systems Student • Data & Project Enthusiast',
    deskripsi:
      'I combine data processing, team coordination, and structured problem-solving to build clear and impactful projects. Explore my experiences, projects, and certifications below.',
    tombolProjek: 'View Projects →',
    tombolKontak: 'Contact Me',
  },
};

export default function App() {
  const [lang, setLang] = useState('id');
  const [heroContainer, setHeroContainer] = useState(null);

  const t = TEKS_ABOUT[lang];

  return (
    <div className="relative min-h-screen text-stone-100 selection:bg-orange-500/30">
      {/* 1. Lapisan Background Interaktif Opsi B (Partikel Bintang Hangat) */}
      <InteractiveBg />

      {/* 2. Navbar Melayang (5 Menu + Tombol ID / EN) */}
      <Navbar lang={lang} setLang={setLang} />

      {/* 3. Isi Utama Website */}
      <main className="relative">
        {/* === BAGIAN 1: ABOUT (Tampilan Awal + ID Card di Kanan) === */}
        <section
          id="about"
          ref={setHeroContainer}
          className="relative min-h-screen w-full overflow-hidden flex flex-col md:flex-row items-center px-6 md:px-16 lg:px-24 pt-28 pb-12"
        >
          {/* Penjelasan Singkat Tentang Kamu di Kiri */}
          <div className="relative z-10 w-full md:w-1/2 max-w-xl space-y-5 text-center md:text-left">
            <span className="inline-block px-3.5 py-1 text-xs font-medium rounded-full bg-orange-500/10 border border-amber-400/30 text-amber-200">
              {t.badge}
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight text-stone-50">
              Sulthan Farrel <br />
              <span className="bg-gradient-to-r from-amber-200 via-orange-400 to-amber-600 bg-clip-text text-transparent">
                Aditya Rahman
              </span>
            </h1>

            <p className="text-sm md:text-base font-medium text-amber-200/90">
              {t.peran}
            </p>

            <p className="text-stone-400 text-sm md:text-base leading-relaxed">
              {t.deskripsi}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
              <a
                href="#project"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-sm font-medium transition shadow-lg shadow-orange-900/40"
              >
                {t.tombolProjek}
              </a>
              <a
                href="#kontak"
                className="px-6 py-2.5 rounded-full bg-amber-100/5 hover:bg-amber-100/10 border border-amber-200/20 text-stone-200 text-sm font-medium transition"
              >
                {t.tombolKontak}
              </a>
            </div>
          </div>

          {/* ID Card 3D Kamu */}
          {heroContainer && <LanyardCard eventSource={heroContainer} />}
        </section>
        {/* === PITA LOGO TOOLS BERJALAN === */}
        <ToolsMarquee lang={lang} />
        {/* === BAGIAN 2: EXPERIENCE === */}
        <Experience lang={lang} />
      </main>
    </div>
  );
}

