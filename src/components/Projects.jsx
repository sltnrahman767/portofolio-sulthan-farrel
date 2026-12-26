// src/components/Projects.jsx
import { useEffect, useState } from 'react';

// =========================================================================
// [BAGIAN 1] DATA 4 PROYEK (Gampang diedit teks, link, & ditambah nanti!)
// Catatan gambar: Buat folder `public/assets/projects/` lalu taruh screenshot
// dashboard atau cover slide PPT sesuai nama file di bawah.
// Catatan link: Isi `null` kalau asetnya memang tidak ada (tombol otomatis hilang).
// =========================================================================
const DAFTAR_PROYEK = [
  {
    id: 'tracer-study',
    kategoriKey: 'data',
    tahun: '2025',
    jenis: { id: 'Proyek Data & Pelaporan', en: 'Data & Reporting Project' },
    judul: {
      id: 'Dashboard & Analisis Tracer Study Alumni',
      en: 'Alumni Tracer Study Dashboard & Analysis',
    },
    ringkasan: {
      id: 'Visualisasi interaktif dan laporan presentasi untuk memetakan masa tunggu kerja, kesesuaian bidang studi, dan profil karier alumni.',
      en: 'Interactive visualization and presentation report mapping graduate employment waiting time, major relevance, and career profiles.',
    },
    tujuan: {
      id: 'Mengolah data survei alumni menjadi dashboard interaktif di Looker Studio serta slide laporan naratif agar pemangku kepentingan dapat mengevaluasi serapan lulusan secara cepat.',
      en: 'Transformed alumni survey responses into an interactive Looker Studio dashboard and narrative slide deck to help stakeholders evaluate graduate outcomes.',
    },
    insights: {
      id: [
        'Menyusun indikator utama serapan kerja, masa tunggu lulusan, dan tingkat kesesuaian bidang studi.',
        'Menyederhanakan data survei mentah dari Google Sheets menjadi grafik interaktif yang mudah difilter.',
        'Dilengkapi presentasi (PPT) yang merangkum temuan kunci untuk kebutuhan evaluasi akademik.',
      ],
      en: [
        'Structured key metrics covering employment rate, waiting time, and field-of-study alignment.',
        'Streamlined raw Google Sheets survey data into filterable interactive charts.',
        'Paired with a slide deck summarizing key findings for academic evaluation.',
      ],
    },
    tools: ['Looker Studio', 'Google Sheets', 'Data Storytelling', 'PowerPoint'],
    thumbnail: '/assets/projects/tracer-study.jpg',
    links: {
      dashboard: 'https://datastudio.google.com/reporting/83b1b68f-2317-43a6-b5b5-d336ae421fbf',
      dashboardLabel: 'Link Dashboard',
      ppt: 'https://drive.google.com/file/d/1JfutbXt847JyTXQ80qbEpbzUlNYVpFaO/view?usp=sharing',
      dataset: null,
    },
  },
  {
    id: 'pitchdeck-business-plan',
    kategoriKey: 'business',
    tahun: '2025',
    jenis: { id: 'Kompetisi Business Plan', en: 'Business Plan Competition' },
    judul: {
      id: 'Pitch Deck Kompetisi Business Plan',
      en: 'Business Plan Competition Pitch Deck',
    },
    ringkasan: {
      id: 'Presentasi strategi bisnis mencakup identifikasi masalah, analisis pasar, model pendapatan, hingga proyeksi pengembangan produk.',
      en: 'Business strategy deck covering problem validation, market sizing, revenue model, and product growth roadmap.',
    },
    tujuan: {
      id: 'Merancang konsep bisnis yang terstruktur dan menyajikannya dalam bentuk pitch deck yang ringkas, persuasif, dan berbasis data untuk keperluan lomba.',
      en: 'Designed a structured business concept and packaged it into a concise, data-backed pitch deck for competition judging.',
    },
    insights: {
      id: [
        'Memetakan pain point target audiens serta keunggulan kompetitif dibanding solusi yang sudah ada.',
        'Menyusun skema bisnis (Business Model Canvas / proyeksi finansial) yang realistis dan terukur.',
        'Fokus pada alur storytelling visual agar juri langsung menangkap nilai utama bisnis dalam waktu singkat.',
      ],
      en: [
        'Mapped target audience pain points and key differentiators against existing alternatives.',
        'Structured a clear business model and measurable financial assumptions.',
        'Built a visual narrative flow so judges quickly grasp the core value proposition.',
      ],
    },
    tools: ['Business Strategy', 'Market Analysis', 'Pitch Deck', 'Storytelling'],
    thumbnail: '/assets/projects/pitchdeck-bp.jpg',
    links: {
      dashboard: null,
      dashboardLabel: null,
      ppt: 'https://drive.google.com/file/d/1HSYR9nlxdi9lQ3akdS4SGTKoGEGdp6XN/view?usp=sharing',
      dataset: null,
    },
  },
  {
    id: 'credit-risk-analysis',
    kategoriKey: 'data',
    tahun: '2025',
    jenis: { id: 'Studi Kasus Mandiri', en: 'Personal Case Study' },
    judul: {
      id: 'Analisis Risiko Kredit & Karakteristik Nasabah Bank',
      en: 'Credit Risk & Bank Customer Profile Analysis',
    },
    ringkasan: {
      id: 'Eksplorasi pola gagal bayar (default) dan profil demografi nasabah bank untuk membantu identifikasi segmen berisiko tinggi.',
      en: 'Explored default patterns and bank customer demographics to identify high-risk lending segments.',
    },
    tujuan: {
      id: 'Menganalisis faktor-faktor yang memengaruhi risiko kredit nasabah menggunakan dataset publik Kaggle, lalu menyajikannya dalam dashboard Tableau dan deck rekomendasi.',
      en: 'Analyzed key drivers of customer credit risk using a public Kaggle dataset, presented via a Tableau dashboard and recommendation deck.',
    },
    insights: {
      id: [
        'Membandingkan rasio kredit lancar vs gagal bayar berdasarkan kelompok usia, pendapatan, dan riwayat pinjaman.',
        'Mengidentifikasi profil segmen nasabah dengan tingkat risiko tertinggi sebagai dasar mitigasi.',
        'Menyajikan alur dari eksplorasi dataset mentah hingga rekomendasi bisnis di slide presentasi.',
      ],
      en: [
        'Compared repayment vs. default rates across age groups, income tiers, and credit history.',
        'Highlighted high-risk customer profiles to support risk mitigation strategies.',
        'Documented the end-to-end process from raw dataset exploration to business recommendations.',
      ],
    },
    tools: ['Tableau', 'Risk Analysis', 'EDA', 'Kaggle Dataset'],
    thumbnail: '/assets/projects/credit-risk.jpg',
    links: {
      dashboard: 'https://public.tableau.com/views/ANALISISRESIKOPEMINJAMAN/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
      dashboardLabel: 'Tableau',
      ppt: 'https://drive.google.com/file/d/1ipDy5Iw1LYLEWuVi43knfnmCEpgfroh-/view?usp=sharing',
      dataset: 'https://www.kaggle.com/datasets/udaymalviya/bank-loan-data',
    },
  },
  {
    id: 'marvel-box-office',
    kategoriKey: 'data',
    tahun: '2025',
    jenis: { id: 'Studi Kasus Mandiri', en: 'Personal Case Study' },
    judul: {
      id: 'Anatomi Box Office Marvel: Efisiensi Anggaran hingga Dominasi Studio',
      en: 'Marvel Box Office Anatomy: Budget Efficiency to Studio Dominance',
    },
    ringkasan: {
      id: 'Membedah performa finansial film Marvel dengan membandingkan anggaran produksi, pendapatan global, dan tingkat ROI antar fase.',
      en: 'Dissected Marvel film financial performance by comparing production budgets, global gross, and ROI across phases.',
    },
    tujuan: {
      id: 'Mengukur seberapa efisien anggaran produksi film Marvel dalam menghasilkan pendapatan box office global serta melihat tren dominasi studio dari waktu ke waktu.',
      en: 'Evaluated how efficiently Marvel production budgets translate into global box office revenue and studio dominance over time.',
    },
    insights: {
      id: [
        'Menganalisis hubungan antara besarnya anggaran produksi dengan tingkat pengembalian (ROI) tiap judul.',
        'Memetakan perbandingan performa pendapatan domestik vs internasional lintas fase perilisan.',
        'Mengemas temuan data industri hiburan menjadi dashboard interaktif Tableau dan deck analisis.',
      ],
      en: [
        'Analyzed the relationship between production budgets and Return on Investment (ROI) per title.',
        'Compared domestic vs. international box office performance across release phases.',
        'Packaged entertainment industry metrics into an interactive Tableau dashboard and slide deck.',
      ],
    },
    tools: ['Tableau', 'ROI Analysis', 'Data Storytelling', 'Kaggle Dataset'],
    thumbnail: '/assets/projects/marvel-boxoffice.jpg',
    links: {
      dashboard: 'https://public.tableau.com/views/Dashboard_Marvel_Box_Office/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
      dashboardLabel: 'Tableau',
      ppt: 'https://drive.google.com/file/d/1KwrAajPGdI_9w1UpIeTIBg-uQHMHFwhV/view?usp=sharing',
      dataset: 'https://docs.google.com/spreadsheets/d/1WrTsSEmxqNLjZN3JO7S5fZc4TnwtOxzwXOLqY4vyxq8/edit?usp=sharing',
    },
  },
];

// =========================================================================
// [BAGIAN 2] KOMPONEN PREVIEW THUMBNAIL (Otomatis rapi jika gambar belum diisi)
// =========================================================================
function ProjectThumb({ src, alt, className = '' }) {
  const [gagalMuat, setGagalMuat] = useState(false);
  const namaFile = src.split('/').pop();

  if (gagalMuat) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1f130c] to-[#120a06] border-b border-amber-200/10 text-stone-400 p-4 text-center select-none ${className}`}
      >
        <svg
          className="w-7 h-7 text-amber-400/50 mb-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
          />
        </svg>
        <span className="text-xs font-mono text-amber-200/75">{namaFile}</span>
        <span className="text-[11px] text-stone-500 mt-1">
          public/assets/projects/
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#120a06] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setGagalMuat(true)}
        className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#140c08] via-transparent to-transparent opacity-60" />
    </div>
  );
}

// =========================================================================
// [BAGIAN 3] KOMPONEN UTAMA PROJECTS (Filter + Grid 2x2 + Modal Studi Kasus)
// =========================================================================
export default function Projects({ lang }) {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  // Tutup modal saat tombol ESC ditekan
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProject) setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const proyekTampil =
    filter === 'all'
      ? DAFTAR_PROYEK
      : DAFTAR_PROYEK.filter((p) => p.kategoriKey === filter);

  const tabs = [
    { key: 'all', label: lang === 'id' ? 'Semua Proyek' : 'All Projects' },
    { key: 'data', label: lang === 'id' ? 'Visualisasi Data' : 'Data Visualization' },
    { key: 'business', label: lang === 'id' ? 'Business Plan' : 'Business Plan' },
  ];

  return (
    <section
      id="project"
      className="relative w-full max-w-6xl mx-auto px-6 md:px-10 py-24 scroll-mt-16"
    >
      {/* Judul Section */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <span className="inline-block px-3.5 py-1 text-xs font-medium rounded-full bg-orange-500/10 border border-amber-400/30 text-amber-200">
          {lang === 'id' ? 'Karya & Studi Kasus' : 'Works & Case Studies'}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-50">
          {lang === 'id' ? 'Proyek' : 'Featured'}{' '}
          <span className="bg-gradient-to-r from-amber-200 via-orange-400 to-amber-500 bg-clip-text text-transparent">
            {lang === 'id' ? 'Pilihan' : 'Projects'}
          </span>
        </h2>
        <p className="text-stone-400 text-sm md:text-base">
          {lang === 'id'
            ? 'Kumpulan dashboard interaktif, analisis data, dan presentasi bisnis. Klik kartu untuk membaca detail studi kasus.'
            : 'A collection of interactive dashboards, data analyses, and business decks. Click any card to read the full case study.'}
        </p>
      </div>

      {/* Tombol Filter Kategori */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {tabs.map((tab) => {
          const aktif = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition cursor-pointer border ${
                aktif
                  ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white border-transparent shadow-md shadow-orange-900/40'
                  : 'bg-[#140c08]/70 text-stone-300 border-amber-200/15 hover:border-orange-400/40 hover:text-amber-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grid 2x2 Kartu Proyek */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {proyekTampil.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelectedProject(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedProject(item);
              }
            }}
            className="card-premium group rounded-3xl overflow-hidden border border-amber-200/15 bg-[#140c08]/80 backdrop-blur-md flex flex-col shadow-xl shadow-black/30 transition duration-300 hover:border-orange-500/45 hover:-translate-y-1 cursor-pointer"
          >
            {/* Preview Gambar Dashboard / Cover PPT */}
            <div className="relative">
              <ProjectThumb
                src={item.thumbnail}
                alt={item.judul[lang]}
                className="aspect-[16/9] w-full"
              />
              <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#140c08]/85 backdrop-blur-md border border-amber-300/25 text-amber-200">
                  {item.jenis[lang]}
                </span>
              </div>
              
            </div>

            {/* Isi Kartu */}
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-stone-50 group-hover:text-amber-200 transition leading-snug">
                {item.judul[lang]}
              </h3>

              <p className="text-stone-400 text-sm leading-relaxed mt-2.5 line-clamp-2">
                {item.ringkasan[lang]}
              </p>

        

              {/* Garis Pemisah & Tombol Akses Cepat */}
              <div className="mt-auto pt-5 mt-5 border-t border-amber-200/10 flex flex-wrap items-center justify-between gap-2">
                <div
                  className="flex flex-wrap items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  {item.links.dashboard && (
                    <a
                      href={item.links.dashboard}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white transition"
                    >
                      {item.links.dashboardLabel || 'Dashboard'} ↗
                    </a>
                  )}
                  {item.links.ppt && (
                    <a
                      href={item.links.ppt}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-amber-100/5 hover:bg-amber-100/15 border border-amber-200/20 text-stone-200 transition"
                    >
                      {lang === 'id' ? 'Slide PPT ↗' : 'Slides ↗'}
                    </a>
                  )}
                  {item.links.dataset && (
                    <a
                      href={item.links.dataset}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 hover:bg-white/10 border border-stone-600/40 text-stone-300 transition"
                    >
                      Kaggle ↗
                    </a>
                  )}
                </div>

                <span className="text-xs font-medium text-orange-400 group-hover:text-amber-300 transition">
                  {lang === 'id' ? 'Detail →' : 'Details →'}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* ================================================================= */}
      {/* POP-UP DETAIL STUDI KASUS SAAT KARTU DIKLIK                       */}
      {/* ================================================================= */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-amber-200/20 bg-[#140c08] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tombol Tutup */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-orange-500/30 border border-amber-200/20 text-stone-200 hover:text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Close modal"
            >
              ✕
            </button>

            {/* Gambar Preview Atas */}
            <ProjectThumb
              src={selectedProject.thumbnail}
              alt={selectedProject.judul[lang]}
              className="aspect-[16/9] w-full"
            />

            <div className="p-6 md:p-7 space-y-5">
              {/* Badge & Judul */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-500/15 border border-orange-400/30 text-amber-200">
                    {selectedProject.jenis[lang]}
                  </span>
                  <span className="text-xs font-mono text-stone-400">
                    {selectedProject.tahun}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-stone-50 leading-snug">
                  {selectedProject.judul[lang]}
                </h3>
              </div>

              {/* Tujuan Proyek */}
              <div className="space-y-1.5">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-amber-300/90">
                  {lang === 'id' ? 'Latar Belakang & Tujuan' : 'Objective'}
                </h4>
                <p className="text-stone-300 text-sm md:text-base leading-relaxed">
                  {selectedProject.tujuan[lang]}
                </p>
              </div>

              {/* Temuan Utama / Key Insights */}
              <div className="space-y-2">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-amber-300/90">
                  {lang === 'id' ? 'Poin & Temuan Utama' : 'Key Highlights & Insights'}
                </h4>
                <ul className="space-y-2">
                  {selectedProject.insights[lang].map((poin, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-stone-300 leading-relaxed"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                      <span>{poin}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-amber-100/5 border border-amber-200/15 text-amber-100/90"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* Tombol Link Lengkap */}
              <div className="pt-4 border-t border-amber-200/10 flex flex-wrap gap-3">
                {selectedProject.links.dashboard && (
                  <a
                    href={selectedProject.links.dashboard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full text-sm font-medium bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white transition shadow-lg shadow-orange-900/30"
                  >
                    {lang === 'id'
                      ? `Buka Dashboard (${selectedProject.links.dashboardLabel}) ↗`
                      : `Open ${selectedProject.links.dashboardLabel} Dashboard ↗`}
                  </a>
                )}
                {selectedProject.links.ppt && (
                  <a
                    href={selectedProject.links.ppt}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full text-sm font-medium bg-amber-100/10 hover:bg-amber-100/20 border border-amber-200/25 text-stone-100 transition"
                  >
                    {lang === 'id' ? 'Lihat Presentasi (PPT) ↗' : 'View Presentation ↗'}
                  </a>
                )}
                {selectedProject.links.dataset && (
                  <a
                    href={selectedProject.links.dataset}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full text-sm font-medium bg-white/5 hover:bg-white/10 border border-stone-600/40 text-stone-300 transition"
                  >
                    {lang === 'id' ? 'Sumber Dataset (Kaggle) ↗' : 'Kaggle Dataset ↗'}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}