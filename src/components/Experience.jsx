// src/components/Experience.jsx
import { useEffect, useState } from 'react';

// =========================================================================
// [BAGIAN 1] DATA PENGALAMAN (Gampang ditambah, dikurangi, atau diedit!)
// Catatan foto: Nanti buat folder `public/assets/experience/` lalu taruh
// foto-fotomu di sana sesuai nama file di bawah (boleh .jpg atau .png).
// =========================================================================

// --- A. 3 PENGALAMAN UTAMA (Tampil Besar dengan Kolase 3 Foto) ---
const PENGALAMAN_UTAMA = [
  {
    id: 'intern-data',
    tahun: '2026',
    kategori: { id: 'Magang', en: 'Internship' },
    judul: { id: 'Data Specialist Intern', en: 'Data Specialist Intern' },
    instansi: 'Nama Perusahaan / Instansi',
    deskripsi: {
      id: 'Mengolah dan merapikan dataset operasional, menyusun visualisasi laporan, serta membantu tim mengambil keputusan berbasis data secara akurat.',
      en: 'Processed and cleaned operational datasets, built visual reports, and supported the team with accurate data-driven insights.',
    },
    photos: [
      '/assets/experience/intern-1.jpg',
      '/assets/experience/intern-2.jpg',
      '/assets/experience/intern-3.jpg',
    ],
  },
  {
    id: 'himsi-uin',
    tahun: '2024 – 2025',
    kategori: { id: 'Organisasi', en: 'Organization' },
    judul: { id: 'HIMSI UIN Jakarta', en: 'HIMSI UIN Jakarta' },
    instansi: 'Himpunan Mahasiswa Sistem Informasi',
    deskripsi: {
      id: 'Aktif berkontribusi dalam program kerja himpunan, koordinasi antar-divisi, serta pengembangan kegiatan mahasiswa di lingkungan Sistem Informasi.',
      en: 'Actively contributed to student association programs, cross-division coordination, and student development initiatives in Information Systems.',
    },
    photos: [
      '/assets/experience/himsi-1.jpg',
      '/assets/experience/himsi-2.jpg',
      '/assets/experience/himsi-3.jpg',
    ],
  },
  {
    id: 'mc-event',
    tahun: '2025',
    kategori: { id: 'Public Speaking', en: 'Public Speaking' },
    judul: { id: 'Master of Ceremony (MC)', en: 'Master of Ceremony (MC)' },
    instansi: 'Nama Acara Besar',
    deskripsi: {
      id: 'Memandu jalannya acara berskala besar dari pembukaan hingga penutupan, menjaga antusiasme audiens, dan berkoordinasi langsung dengan tim acara.',
      en: 'Hosted a large-scale event from opening to closing, kept audience engagement high, and coordinated closely with the event crew.',
    },
    photos: [
      '/assets/experience/lomba-1.jpg',
      '/assets/experience/lomba-2.jpg',
      '/assets/experience/lomba-3.jpg',
    ],
  },
];

// --- B. PENGALAMAN LAINNYA (Tampil sebagai Grid Kartu Ringkas + Pop-up) ---
// Mau nambah pengalaman baru nanti? Cukup copy 1 blok { ... } di bawah ini!
const PENGALAMAN_LAINNYA = [
  {
    id: 'pbak-si',
    tahun: '2025',
    kategori: { id: 'Kepanitiaan', en: 'Committee' },
    judul: { id: 'PBAK SI', en: 'PBAK SI' },
    peran: { id: 'Divisi Acara / Panitia', en: 'Event Division / Committee' },
    deskripsi: {
      id: 'Terlibat dalam penyambutan dan pengenalan kehidupan kampus bagi mahasiswa baru Program Studi Sistem Informasi.',
      en: 'Involved in welcoming and introducing campus life to incoming Information Systems freshmen.',
    },
    photos: [
      '/assets/experience/pbak-1.jpg',
      '/assets/experience/pbak-2.jpg',
      '/assets/experience/pbak-3.jpg',
    ],
  },
  {
    id: 'sharing-center',
    tahun: '2025',
    kategori: { id: 'Kepanitiaan', en: 'Committee' },
    judul: { id: 'Sharing Center', en: 'Sharing Center' },
    peran: { id: 'Panitia Pelaksana', en: 'Organizing Committee' },
    deskripsi: {
      id: 'Menyelenggarakan sesi diskusi dan berbagi pengalaman akademik maupun karier bersama narasumber dan mahasiswa.',
      en: 'Organized discussion and knowledge-sharing sessions covering academic and career topics with speakers and students.',
    },
    photos: [
      '/assets/experience/sharing-1.jpg',
      '/assets/experience/sharing-2.jpg',
      '/assets/experience/sharing-3.jpg',
    ],
    id: 'hitlab',
    tahun: '2025',
    kategori: { id: 'Kepanitiaan', en: 'Committee' },
    judul: { id: 'Hitlab', en: 'Hitlab' },
    peran: { id: 'Panitia Pelaksana', en: 'Organizing Committee' },
    deskripsi: {
      id: 'Membantu kelancaran acara dan koordinasi tim pada kegiatan pengembangan wawasan teknologi dan kolaborasi.',
      en: 'Supported event execution and team coordination for technology and collaboration workshops.',
    },
    photos: [
      '/assets/experience/hitlab-1.jpg',
      '/assets/experience/hitlab-2.jpg',
      '/assets/experience/hitlab-3.jpg',
    ],
  },
  {
    id: 'MC',
    tahun: '2025',
    kategori: { id: 'Kepanitiaan', en: 'Committee' },
    judul: { id: 'MC', en: 'MC' },
    peran: { id: 'Panitia Pelaksana', en: 'Organizing Committee' },
    deskripsi: {
      id: 'Memfasilitasi kegiatan temu akrab dan kolaborasi antar-mahasiswa untuk mempererat relasi di lingkungan jurusan.',
      en: 'Facilitated networking and gathering activities to strengthen collaboration among students.',
    },
    photos: [
      '/assets/experience/MC-1.jpg',
      '/assets/experience/MC-2.jpg',
      '/assets/experience/MC-3.jpg',
    ],
  },
  {
    id: 'tc',
    tahun: '2025',
    kategori: { id: 'Kepanitiaan', en: 'Committee' },
    judul: { id: 'Training Center (TC)', en: 'Training Center (TC)' },
    peran: { id: 'Panitia Pelaksana', en: 'Organizing Committee' },
    deskripsi: {
      id: 'Mendukung pelaksanaan pelatihan peningkatan kompetensi dan kepemimpinan bagi peserta kegiatan.',
      en: 'Supported training sessions focused on building practical skills and leadership for participants.',
    },
    photos: [
      '/assets/experience/tc-1.jpg',
      '/assets/experience/tc-2.jpg',
      '/assets/experience/tc-3.jpg',
    ],
  },
  {
    id: 'milad',
    tahun: '2025',
    kategori: { id: 'Kepanitiaan', en: 'Committee' },
    judul: { id: 'Milad', en: 'Milad Anniversary' },
    peran: { id: 'Panitia Pelaksana', en: 'Organizing Committee' },
    deskripsi: {
      id: 'Berperan dalam rangkaian acara perayaan hari jadi jurusan/himpunan bersama mahasiswa, dosen, dan alumni.',
      en: 'Contributed to the anniversary celebration event bringing together students, lecturers, and alumni.',
    },
    photos: [
      '/assets/experience/milad-1.jpg',
      '/assets/experience/milad-2.jpg',
      '/assets/experience/milad-3.jpg',
    ],
  },
  {
    id: 'hec',
    tahun: '2025',
    kategori: { id: 'Kepanitiaan', en: 'Committee' },
    judul: { id: 'HEC', en: 'HEC' },
    peran: { id: 'Panitia Pelaksana', en: 'Organizing Committee' },
    deskripsi: {
      id: 'Berpartisipasi dalam pengelolaan teknis dan koordinasi peserta selama rangkaian acara berlangsung.',
      en: 'Participated in operational coordination and participant management throughout the event.',
    },
    photos: [
      '/assets/experience/hec-1.jpg',
      '/assets/experience/hec-2.jpg',
      '/assets/experience/hec-3.jpg',
    ],
  },
  {
    id: 'pengmas',
    tahun: '2025',
    kategori: { id: 'Pengabdian', en: 'Community Service' },
    judul: { id: 'Pengmas', en: 'Community Service (Pengmas)' },
    peran: { id: 'Panitia / Relawan', en: 'Committee / Volunteer' },
    deskripsi: {
      id: 'Terjun langsung dalam kegiatan pengabdian masyarakat untuk memberikan edukasi dan manfaat sosial bagi warga sekitar.',
      en: 'Directly engaged in community service programs delivering education and social impact to local communities.',
    },
    photos: [
      '/assets/experience/pengmas-1.jpg',
      '/assets/experience/pengmas-2.jpg',
      '/assets/experience/pengmas-3.jpg',
    ],
  },
  {
     id: 'sharing-center',
    tahun: '2025',
    kategori: { id: 'Kepanitiaan', en: 'Committee' },
    judul: { id: 'Sharing Center', en: 'Sharing Center' },
    peran: { id: 'Panitia Pelaksana', en: 'Organizing Committee' },
    deskripsi: {
      id: 'Menyelenggarakan sesi diskusi dan berbagi pengalaman akademik maupun karier bersama narasumber dan mahasiswa.',
      en: 'Organized discussion and knowledge-sharing sessions covering academic and career topics with speakers and students.',
    },
    photos: [
      '/assets/experience/sharing-1.jpg',
      '/assets/experience/sharing-2.jpg',
      '/assets/experience/sharing-3.jpg',
    ],
  },
];

// =========================================================================
// [BAGIAN 2] KOMPONEN BINGKAI FOTO (Otomatis rapi meski foto belum di-upload)
// =========================================================================
function PhotoBox({ src, alt, className = '', onClick }) {
  const [gagalMuat, setGagalMuat] = useState(false);
  const namaFile = src.split('/').pop();

  if (gagalMuat) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-amber-200/20 bg-[#1a100a]/80 text-stone-400 p-3 text-center select-none ${className}`}
      >
        <svg
          className="w-6 h-6 text-amber-400/50 mb-1.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
          />
        </svg>
        <span className="text-[11px] font-mono text-amber-200/70 break-all">
          {namaFile}
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl border border-amber-200/15 bg-[#140c08] cursor-zoom-in block w-full ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setGagalMuat(true)}
        className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
    </button>
  );
}

// =========================================================================
// [BAGIAN 3] KOMPONEN UTAMA EXPERIENCE (3 Sorotan + Grid Lainnya + Pop-up)
// =========================================================================
export default function Experience({ lang }) {
  const [selectedExp, setSelectedExp] = useState(null); // Untuk Pop-up detail grid
  const [zoomPhoto, setZoomPhoto] = useState(null);     // Untuk Zoom foto layar penuh

  // Tutup Pop-up / Zoom jika user menekan tombol ESC di keyboard
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (zoomPhoto) setZoomPhoto(null);
        else if (selectedExp) setSelectedExp(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomPhoto, selectedExp]);

  return (
    <section
      id="experience"
      className="relative w-full max-w-6xl mx-auto px-6 md:px-10 py-24 scroll-mt-16"
    >
      {/* Judul Section */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="inline-block px-3.5 py-1 text-xs font-medium rounded-full bg-orange-500/10 border border-amber-400/30 text-amber-200">
          {lang === 'id' ? 'Perjalanan & Aktivitas' : 'Journey & Activities'}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-50">
          {lang === 'id' ? 'Pengalaman' : 'Experience'}{' '}
          <span className="bg-gradient-to-r from-amber-200 via-orange-400 to-amber-500 bg-clip-text text-transparent">
            {lang === 'id' ? '& Dokumentasi' : '& Highlights'}
          </span>
        </h2>
        <p className="text-stone-400 text-sm md:text-base">
          {lang === 'id'
            ? 'Rangkuman momen dari magang, organisasi, hingga kepanitiaan lintas bidang. Klik foto atau kartu untuk melihat lebih dekat.'
            : 'Highlights from internships, student organizations, and cross-functional events. Click any photo or card to view closer.'}
        </p>
      </div>

      {/* ================================================================= */}
      {/* [SUB-BAGIAN A] 3 PENGALAMAN UTAMA (KOLASE 3 FOTO LANGSUNG TERLIHAT) */}
      {/* ================================================================= */}
      <div className="space-y-10 mb-20">
        {PENGALAMAN_UTAMA.map((item, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={item.id}
              className={`card-premium rounded-3xl border border-amber-200/15 bg-[#140c08]/75 backdrop-blur-md p-6 md:p-8 shadow-xl shadow-black/30 flex flex-col ${
                isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
              } gap-8 items-center transition duration-300 hover:border-orange-500/35`}
            >
              {/* Kolase 3 Foto: 1 Besar di Atas + 2 Berdampingan di Bawah */}
              <div className="w-full lg:w-[54%] space-y-3">
                <PhotoBox
                  src={item.photos[0]}
                  alt={`${item.judul[lang]} 1`}
                  className="aspect-[16/9]"
                  onClick={() =>
                    setZoomPhoto({ src: item.photos[0], title: item.judul[lang] })
                  }
                />
                <div className="grid grid-cols-2 gap-3">
                  <PhotoBox
                    src={item.photos[1]}
                    alt={`${item.judul[lang]} 2`}
                    className="aspect-[4/3]"
                    onClick={() =>
                      setZoomPhoto({ src: item.photos[1], title: item.judul[lang] })
                    }
                  />
                  <PhotoBox
                    src={item.photos[2]}
                    alt={`${item.judul[lang]} 3`}
                    className="aspect-[4/3]"
                    onClick={() =>
                      setZoomPhoto({ src: item.photos[2], title: item.judul[lang] })
                    }
                  />
                </div>
              </div>

              {/* Detail Teks Pengalaman Utama */}
              <div className="w-full lg:w-[46%] space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-500/15 border border-orange-400/30 text-amber-200">
                    {item.kategori[lang]}
                  </span>
                  <span className="text-xs font-mono text-stone-400">
                    {item.tahun}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-stone-50">
                    {item.judul[lang]}
                  </h3>
                  <p className="text-sm font-medium text-amber-300/80 mt-1">
                    {item.instansi}
                  </p>
                </div>

                <p className="text-stone-300/90 text-sm md:text-base leading-relaxed">
                  {item.deskripsi[lang]}
                </p>

                <p className="text-xs text-stone-500 pt-1">
                  {lang === 'id'
                    ? 'Tip: Klik salah satu foto untuk memperbesar.'
                    : 'Tip: Click any photo to enlarge.'}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* [SUB-BAGIAN B] GRID KARTU RINGKAS (KEPANITIAAN & ACARA LAINNYA)   */}
      {/* ================================================================= */}
      <div>
        <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
          <h3 className="text-xl md:text-2xl font-bold text-stone-100">
            {lang === 'id'
              ? 'Kepanitiaan & Acara Lainnya'
              : 'Committees & Other Events'}
          </h3>
          <span className="text-xs text-stone-400">
            {lang === 'id'
              ? `${PENGALAMAN_LAINNYA.length} kegiatan • Klik kartu untuk lihat 3 foto`
              : `${PENGALAMAN_LAINNYA.length} events • Click card to view 3 photos`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PENGALAMAN_LAINNYA.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedExp(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedExp(item);
                }
              }}
              className= "card-premium group rounded-2xl border border-amber-200/15 bg-[#140c08]/75 backdrop-blur-md p-3.5 transition duration-300 hover:border-orange-500/45 hover:bg-[#1d110b]/90 hover:-translate-y-1 cursor-pointer flex flex-col shadow-lg shadow-black/25"
            >
              {/* Foto Cover Utama */}
              <div className="pointer-events-none mb-3">
                <PhotoBox
                  src={item.photos[0]}
                  alt={item.judul[lang]}
                  className="aspect-[4/3]"
                />
              </div>

              {/* Informasi Ringkas Kartu */}
              <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                <span className="text-amber-300/90 font-medium">
                  {item.kategori[lang]}
                </span>
                <span className="text-stone-500 font-mono">{item.tahun}</span>
              </div>

              <h4 className="text-base font-bold text-stone-100 group-hover:text-amber-200 transition">
                {item.judul[lang]}
              </h4>
              <p className="text-xs text-stone-400 mt-0.5 line-clamp-1">
                {item.peran[lang]}
              </p>

              <div className="mt-auto pt-3 flex items-center text-xs font-medium text-orange-400 group-hover:text-amber-300 transition">
                <span>
                  {lang === 'id' ? 'Lihat momen' : 'View moments'}
                </span>
                <span className="ml-1 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* [SUB-BAGIAN C] POP-UP DETAIL SAAT KARTU GRID DIKLIK               */}
      {/* ================================================================= */}
      {selectedExp && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedExp(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-amber-200/20 bg-[#140c08] p-6 md:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tombol Tutup */}
            <button
              type="button"
              onClick={() => setSelectedExp(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 hover:bg-orange-500/20 border border-amber-200/15 text-stone-300 hover:text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-2 pr-10">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-500/15 border border-orange-400/30 text-amber-200">
                {selectedExp.kategori[lang]}
              </span>
              <span className="text-xs font-mono text-stone-400">
                {selectedExp.tahun}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-stone-50">
              {selectedExp.judul[lang]}
            </h3>
            <p className="text-sm text-amber-300/80 mt-0.5 mb-4">
              {selectedExp.peran[lang]}
            </p>
            <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-6">
              {selectedExp.deskripsi[lang]}
            </p>

            {/* Kolase 3 Foto di Dalam Pop-up */}
            <div className="space-y-3">
              <PhotoBox
                src={selectedExp.photos[0]}
                alt={`${selectedExp.judul[lang]} 1`}
                className="aspect-[16/9]"
                onClick={() =>
                  setZoomPhoto({
                    src: selectedExp.photos[0],
                    title: selectedExp.judul[lang],
                  })
                }
              />
              <div className="grid grid-cols-2 gap-3">
                <PhotoBox
                  src={selectedExp.photos[1]}
                  alt={`${selectedExp.judul[lang]} 2`}
                  className="aspect-[4/3]"
                  onClick={() =>
                    setZoomPhoto({
                      src: selectedExp.photos[1],
                      title: selectedExp.judul[lang],
                    })
                  }
                />
                <PhotoBox
                  src={selectedExp.photos[2]}
                  alt={`${selectedExp.judul[lang]} 3`}
                  className="aspect-[4/3]"
                  onClick={() =>
                    setZoomPhoto({
                      src: selectedExp.photos[2],
                      title: selectedExp.judul[lang],
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* [SUB-BAGIAN D] ZOOM FOTO LAYAR PENUH (LIGHTBOX)                   */}
      {/* ================================================================= */}
      {zoomPhoto && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setZoomPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setZoomPhoto(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-orange-500/30 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="Close photo"
          >
            ✕
          </button>
          <img
            src={zoomPhoto.src}
            alt={zoomPhoto.title}
            className="max-w-full max-h-[85vh] rounded-2xl border border-amber-200/20 shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}