// src/components/Certifications.jsx
import { useEffect, useRef, useState } from 'react';

// =========================================================================
// [BAGIAN 1] DATA 9 SERTIFIKAT A4 LANDSCAPE
// Taruh 9 foto sertifikatmu di folder `public/assets/certifications/`
// dengan nama `cert-1.jpg` sampai `cert-9.jpg`.
// =========================================================================
const DAFTAR_SERTIFIKAT = [
  {
    id: 'cert-1',
    judul: 'Data Analytics Essentials',
    penerbit: 'Cisco Networking Academy',
    tahun: '2026',
    image: '/assets/certifications/cert-1.jpg',
    credentialUrl: null,
  },
  {
    id: 'cert-2',
    judul: 'Intro to Data Analytics',
    penerbit: 'RevoU Mini Course',
    tahun: '2025',
    image: '/assets/certifications/cert-2.jpg',
    credentialUrl: null,
  },
  {
    id: 'cert-3',
    judul: 'AIESEC Future Leader',
    penerbit: 'AIESEC in UIN Jakarta',
    tahun: '2025',
    image: '/assets/certifications/cert-3.jpg',
    credentialUrl: null,
  },
  {
    id: 'cert-4',
    judul: 'Sertifikat 4',
    penerbit: 'Nama Penyelenggara',
    tahun: '2025',
    image: '/assets/certifications/cert-4.jpg',
    credentialUrl: null,
  },
  {
    id: 'cert-5',
    judul: 'Sertifikat 5',
    penerbit: 'Nama Penyelenggara',
    tahun: '2025',
    image: '/assets/certifications/cert-5.jpg',
    credentialUrl: null,
  },
  {
    id: 'cert-6',
    judul: 'Sertifikat 6',
    penerbit: 'Nama Penyelenggara',
    tahun: '2025',
    image: '/assets/certifications/cert-6.jpg',
    credentialUrl: null,
  },
  {
    id: 'cert-7',
    judul: 'Sertifikat 7',
    penerbit: 'Nama Penyelenggara',
    tahun: '2025',
    image: '/assets/certifications/cert-7.jpg',
    credentialUrl: null,
  },
  {
    id: 'cert-8',
    judul: 'Sertifikat 8',
    penerbit: 'Nama Penyelenggara',
    tahun: '2025',
    image: '/assets/certifications/cert-8.jpg',
    credentialUrl: null,
  },
  {
    id: 'cert-9',
    judul: 'Sertifikat 9',
    penerbit: 'Nama Penyelenggara',
    tahun: '2025',
    image: '/assets/certifications/cert-9.jpg',
    credentialUrl: null,
  },
];

// =========================================================================
// [BAGIAN 2] PREVIEW GAMBAR SERTIFIKAT (Otomatis rapi jika file belum diisi)
// =========================================================================
function CertThumb({ cert }) {
  const [gagalMuat, setGagalMuat] = useState(false);
  const namaFile = cert.image.split('/').pop();

  if (gagalMuat) {
    return (
      <div className="w-full aspect-[1.414/1] flex flex-col items-center justify-center bg-gradient-to-br from-[#1f130c] to-[#120a06] border-b border-amber-200/10 p-4 text-center select-none">
        <span className="text-xs font-mono text-amber-200/80">{namaFile}</span>
        <span className="text-[11px] text-stone-500 mt-1">
          public/assets/certifications/
        </span>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[1.414/1] overflow-hidden bg-[#120a06]">
      <img
        src={cert.image}
        alt={cert.judul}
        loading="lazy"
        draggable={false}
        onError={() => setGagalMuat(true)}
        className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}

// =========================================================================
// [BAGIAN 3] KOMPONEN UTAMA CERTIFICATIONS (Auto-Scroll + Manual Swipe)
// =========================================================================
export default function Certifications({ lang }) {
  const sliderRef = useRef(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const movedRef = useRef(false);

  const [selectedCert, setSelectedCert] = useState(null);
  const [modalImgError, setModalImgError] = useState(false);

  // Gandakan daftar agar looping geser otomatis mulus tanpa mentok
  const itemsLoop = [...DAFTAR_SERTIFIKAT, ...DAFTAR_SERTIFIKAT];

  // Auto-scroll pelan dengan penampung angka desimal (fix bug macet di Chrome)
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    let rafId;
    let lastTime = performance.now();
    let pos = el.scrollLeft;
    const kecepatan = 40; // Pixel per detik (makin kecil = makin pelan)

    const jalan = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isPausedRef.current && !isDraggingRef.current && !selectedCert) {
        // Sinkronkan jika user baru saja menggeser manual
        if (Math.abs(el.scrollLeft - pos) > 2) {
          pos = el.scrollLeft;
        }
        pos += kecepatan * dt;

        const setengah = el.scrollWidth / 2;
        if (setengah > 0 && pos >= setengah) {
          pos -= setengah;
        }
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }

      rafId = requestAnimationFrame(jalan);
    };

    rafId = requestAnimationFrame(jalan);
    return () => cancelAnimationFrame(rafId);
  }, [selectedCert]);

  // Tutup pop-up zoom saat tekan ESC
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && selectedCert) setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  // Fitur drag manual pakai mouse di laptop
  const onMouseDown = (e) => {
    const el = sliderRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    movedRef.current = false;
    dragStartXRef.current = e.pageX - el.offsetLeft;
    dragStartScrollRef.current = el.scrollLeft;
  };

  const onMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const el = sliderRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragStartXRef.current;
    if (Math.abs(walk) > 6) movedRef.current = true;
    el.scrollLeft = dragStartScrollRef.current - walk;
  };

  const stopDrag = () => {
    isDraggingRef.current = false;
  };

  const bukaSertifikat = (cert) => {
    if (movedRef.current) return;
    setModalImgError(false);
    setSelectedCert(cert);
  };

  return (
    <section
      id="sertifikasi"
      className="relative w-full py-24 scroll-mt-16 overflow-hidden"
    >
      {/* Header Section (Tetap rapi sejajar max-w-6xl di tengah) */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 mb-8">
        <div className="space-y-3 max-w-xl">
          <span className="inline-block px-3.5 py-1 text-xs font-medium rounded-full bg-orange-500/10 border border-amber-400/30 text-amber-200">
            {lang === 'id' ? 'Lisensi & Sertifikasi' : 'Licenses & Certifications'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-50">
            {lang === 'id' ? 'Sertifikat' : 'My'}{' '}
            <span className="bg-gradient-to-r from-amber-200 via-orange-400 to-amber-500 bg-clip-text text-transparent">
              {lang === 'id' ? '& Penghargaan' : 'Certifications'}
            </span>
          </h2>
          <p className="text-stone-400 text-sm md:text-base">
            {lang === 'id'
              ? 'Geser ke samping untuk menjelajahi semua sertifikat, lalu klik untuk memperbesar.'
              : 'Swipe sideways to browse all certificates, and click any to view full-size.'}
          </p>
        </div>
      </div>

      {/* Jalur Galeri Full-Width dengan Efek Pudar Halus di Tepi Kiri & Kanan */}
      <div
        className="relative w-full"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        }}
      >
        <div
          ref={sliderRef}
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
            stopDrag();
          }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onTouchStart={() => {
            isPausedRef.current = true;
          }}
          onTouchEnd={() => {
            isPausedRef.current = false;
          }}
          className="no-scrollbar flex gap-5 overflow-x-auto py-6 px-6 md:px-12 cursor-grab active:cursor-grabbing select-none"
        >
          {itemsLoop.map((cert, idx) => (
            <article
              key={`${cert.id}-${idx}`}
              onClick={() => bukaSertifikat(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  bukaSertifikat(cert);
                }
              }}
              className="card-premium group shrink-0 w-[82vw] sm:w-[340px] md:w-[380px] rounded-2xl border border-amber-200/15 bg-[#140c08]/80 backdrop-blur-md flex flex-col cursor-pointer"
            >
              <CertThumb cert={cert} />

              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm md:text-base font-semibold text-stone-100 group-hover:text-amber-200 transition truncate">
                    {cert.judul}
                  </h3>
                  <p className="text-xs text-stone-400 truncate mt-0.5">
                    {cert.penerbit}
                  </p>
                </div>
                <span className="text-xs font-mono text-amber-300/80 shrink-0">
                  {cert.tahun}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* POP-UP ZOOM SERTIFIKAT A4 LANDSCAPE                               */}
      {/* ================================================================= */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl border border-amber-200/20 bg-[#140c08] p-5 md:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-orange-500/30 border border-amber-200/20 text-stone-200 hover:text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Close certificate"
            >
              ✕
            </button>

            <div className="w-full aspect-[1.414/1] rounded-2xl overflow-hidden border border-amber-200/15 bg-[#1c120c] flex items-center justify-center">
              {modalImgError ? (
                <div className="text-center p-6 space-y-2">
                  <p className="text-sm font-mono text-amber-200/80">
                    {selectedCert.image}
                  </p>
                  <p className="text-xs text-stone-400">
                    {lang === 'id'
                      ? 'Simpan file gambar sertifikat di folder public/assets/certifications/'
                      : 'Place the certificate image inside public/assets/certifications/'}
                  </p>
                </div>
              ) : (
                <img
                  src={selectedCert.image}
                  alt={selectedCert.judul}
                  onError={() => setModalImgError(true)}
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-stone-50">
                  {selectedCert.judul}
                </h3>
                <p className="text-sm text-amber-300/85">
                  {selectedCert.penerbit} •{' '}
                  <span className="font-mono text-stone-400">
                    {selectedCert.tahun}
                  </span>
                </p>
              </div>

              {selectedCert.credentialUrl && (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full text-xs font-medium bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white transition"
                >
                  {lang === 'id' ? 'Lihat Kredensial ↗' : 'Verify Credential ↗'}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}