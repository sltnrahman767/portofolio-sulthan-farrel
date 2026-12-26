// src/App.jsx
import { useEffect, useState } from 'react'; // [1] Tambah useEffect
import InteractiveBg from './components/InteractiveBg';
import Navbar from './components/Navbar';
import Lanyard from './components/Lanyard';
import ToolsMarquee from './components/ToolsMarquee';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';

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

  // [2] Deteksi apakah dibuka di layar laptop/tablet (>= 768px) atau HP
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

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
          className="relative min-h-screen w-full overflow-hidden flex flex-col md:flex-row items-center px-6 md:px-16 lg:px-24 pt-28 pb-12"
        >
          {/* [3] Penjelasan Singkat di Kiri (pointer-events-none agar tidak menghalangi ayunan kartu) */}
          <div className="relative z-20 md:pointer-events-none w-full md:w-1/2 max-w-xl space-y-5 text-center md:text-left">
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

            {/* pointer-events-auto agar 2 tombol ini tetap bisa diklik normal */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2 pointer-events-auto">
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

          {/* [4] ID Card 3D — Meluas penuh di area Hero agar tali tembus atas & ayunan tidak kepotong */}
          <div className="w-full h-[560px] md:h-full md:absolute md:inset-0 md:z-10">
            <Lanyard
              frontImage="/assets/idcard-front.png"
              backImage="/assets/idcard-back.png"
              imageFit="cover"
              cardColor="#140c08"               // Warna frame kartu (espresso gelap)
              finish="glossy"                   // Pilihan: 'glossy' | 'matte' | 'holographic' | 'metallic'
              metal="silver"                    // Warna klip & ring: 'gold' | 'silver' | 'graphite'
              strapColor="#1c120c"              // Warna dasar tali lanyard
              strapWidth={0.75}                 // Lebar tali agar tulisan & logo R terbaca jelas
              strapLength={0.42}                // Panjang gantung tali dari atas layar
              size={0.58}                       // Ukuran kartu relatif ke tinggi layar
              anchor={isDesktop ? 'right' : 'center'} // Kanan di laptop, tengah di HP
              cornerRadius={0.22}               // Kelengkungan sudut kartu
              breeze={0.4}                      // Angin pelan biar kartu tetap goyang tipis
              interactive={true}                // Bisa ditarik, dilempar, dan diklik untuk dibalik
              intro={true}                      // Animasi jatuh dari samping saat baru dibuka
            />
          </div>
        </section>

        {/* === PITA LOGO TOOLS BERJALAN === */}
        <ToolsMarquee lang={lang} />

        {/* === BAGIAN 2: EXPERIENCE === */}
        <Experience lang={lang} />
        {/* === BAGIAN 3: PROJECT === */}
        <Projects lang={lang} />
        {/* === BAGIAN 4: SERTIFIKASI === */}
        <Certifications lang={lang} />
      </main>
    </div>
  );
}