// src/components/InteractiveBg.jsx
import { useEffect, useRef } from 'react';

// =========================================================================
// [PANEL PENGATURAN BACKGROUND] -> Ubah keramaian & kecepatan bintang di sini
// =========================================================================
const PENGATURAN_BG = {
  jumlahBintangLaptop: 110,    // Makin besar = makin ramai di laptop
  jumlahBintangHP: 45,         // Lebih ringan biar HP tetap mulus
  kecepatanMelayang: 0.35,     // Kecepatan gerak pelan partikel
  radiusReaksiKursor: 130,     // Jarak reaksi bintang saat didekati kursor
  kekuatanDorongKursor: 1.4,   // Seberapa kuat bintang sedikit bergeser saat dilewati mouse
};

export default function InteractiveBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const mouse = { x: -9999, y: -9999 };

    // Palet warna partikel disesuaikan dengan warna kilau ID Card (emas, tembaga, putih hangat)
    const warnaBintang = [
      { r: 255, g: 247, b: 237 }, // Putih gading hangat
      { r: 253, g: 224, b: 140 }, // Emas lembut
      { r: 251, g: 146, b: 60 },  // Oranye hangat
      { r: 234, g: 88, b: 12 },   // Tembaga / burnt orange
    ];

    let stars = [];

    // [BAGIAN 1] Membuat posisi & ukuran acak tiap bintang
    const initStars = () => {
      const isMobile = width < 768;
      const total = isMobile
        ? PENGATURAN_BG.jumlahBintangHP
        : PENGATURAN_BG.jumlahBintangLaptop;

      stars = Array.from({ length: total }, () => {
        const isBigStar = Math.random() > 0.82; // 18% bintang agak besar & punya pendaran cahaya
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          // Gerak melayang pelan sedikit ke atas-kanan seperti debu bintang / bara lembut
          vx: (Math.random() - 0.45) * PENGATURAN_BG.kecepatanMelayang * 2,
          vy: (Math.random() - 0.6) * PENGATURAN_BG.kecepatanMelayang * 2,
          radius: isBigStar ? Math.random() * 1.6 + 1.4 : Math.random() * 1.1 + 0.5,
          glow: isBigStar,
          color: warnaBintang[Math.floor(Math.random() * warnaBintang.length)],
          alpha: Math.random() * 0.65 + 0.25,
          twinkleSpeed: Math.random() * 0.015 + 0.004,
        };
      });
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    // [BAGIAN 2] Animasi melayang, kedip halus, dan reaksi kursor
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Gerak melayang otomatis
        s.x += s.vx;
        s.y += s.vy;

        // Efek kelap-kelip pelan
        s.alpha += s.twinkleSpeed;
        if (s.alpha > 0.95 || s.alpha < 0.2) {
          s.twinkleSpeed *= -1;
        }

        // Jika keluar dari tepi layar, muncul lagi dari sisi seberangnya
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;
        if (s.y < -10) s.y = height + 10;
        if (s.y > height + 10) s.y = -10;

        // Reaksi halus saat kursor lewat di dekat bintang
        let extraAlpha = 0;
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (dist < PENGATURAN_BG.radiusReaksiKursor) {
          const force =
            (PENGATURAN_BG.radiusReaksiKursor - dist) /
            PENGATURAN_BG.radiusReaksiKursor;
          s.x += (dx / (dist || 1)) * force * PENGATURAN_BG.kekuatanDorongKursor;
          s.y += (dy / (dist || 1)) * force * PENGATURAN_BG.kekuatanDorongKursor;
          extraAlpha = force * 0.4; // Sedikit lebih terang saat dilewati kursor
        }

        const finalAlpha = Math.min(1, s.alpha + extraAlpha);
        const { r, g, b } = s.color;

        // Pendaran cahaya lembut untuk bintang yang lebih besar
        if (s.glow || extraAlpha > 0.1) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${finalAlpha * 0.16})`;
          ctx.fill();
        }

        // Titik inti bintang
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${finalAlpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        // Latar gelap espresso dengan gradasi hangat tipis agar serasi dengan ID Card
        background:
          'radial-gradient(ellipse 80% 60% at 75% 35%, rgba(154, 52, 18, 0.22), transparent 65%), radial-gradient(ellipse 65% 55% at 15% 80%, rgba(120, 53, 15, 0.16), transparent 60%), #090605',
      }}
    >
      {/* Kanvas Partikel Bintang Melayang (Opsi B) */}
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}