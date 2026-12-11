// src/components/ToolsMarquee.jsx

// =========================================================================
// [BAGIAN 1] DAFTAR 9 LOGO TOOLS (Vektor SVG — Gampang ditambah/dihapus)
// =========================================================================
const TOOLS = [
  {
    name: 'Microsoft Word',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="10" y="4" width="18" height="24" rx="2" fill="#2B579A" />
        <path d="M10 4h16a2 2 0 0 1 2 2v4H10V4z" fill="#41A5EE" />
        <rect x="10" y="10" width="18" height="6" fill="#2B7CD3" />
        <rect x="10" y="16" width="18" height="6" fill="#185ABD" />
        <rect x="4" y="8" width="16" height="16" rx="2.5" fill="#185ABD" />
        <path
          d="M7.2 11.8h1.8l.9 5.5 1.2-5.5h1.8l1.2 5.5.9-5.5h1.8l-1.6 8.4h-1.9l-1.3-5.6-1.3 5.6H8.8l-1.6-8.4z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Microsoft Excel',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="10" y="4" width="18" height="24" rx="2" fill="#185C37" />
        <path d="M10 4h9v8h-9V4z" fill="#21A366" />
        <path d="M19 4h7a2 2 0 0 1 2 2v6h-9V4z" fill="#33C481" />
        <rect x="10" y="12" width="9" height="8" fill="#107C41" />
        <rect x="19" y="12" width="9" height="8" fill="#21A366" />
        <rect x="4" y="8" width="16" height="16" rx="2.5" fill="#107C41" />
        <path
          d="M8.3 11.6h2.2l1.5 2.7 1.5-2.7h2.2l-2.6 4.4 2.7 4.4h-2.2l-1.6-2.8-1.6 2.8H8.2l2.7-4.4-2.6-4.4z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Canva',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00C4CC" />
            <stop offset="55%" stopColor="#2B7BE9" />
            <stop offset="100%" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="13" fill="url(#canvaGrad)" />
        <path
          d="M21 12.2c-1-1.5-2.6-2.3-4.6-2.2-3.4.1-6.1 3-6.1 6.3 0 3.2 2.2 5.6 5.4 5.6 2.2 0 4.1-1.1 5.2-2.9"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Tableau',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        {/* Tengah Oranye */}
        <path d="M15 11.5h2v9h-2zM11.5 15h9v2h-9z" fill="#E97627" />
        {/* Atas & Bawah Biru */}
        <path d="M15.2 3.5h1.6v6h-1.6zM13 5.7h6v1.6h-6z" fill="#5B87A8" />
        <path d="M15.2 22.5h1.6v6h-1.6zM13 24.7h6v1.6h-6z" fill="#5B87A8" />
        {/* Kiri Merah & Kanan Navy */}
        <path d="M5.7 13h1.6v6H5.7zM3.5 15.2h6v1.6h-6z" fill="#C72035" />
        <path d="M24.7 13h1.6v6h-1.6zM22.5 15.2h6v1.6h-6z" fill="#1F4E79" />
        {/* Empat Sudut Diagonal */}
        <path d="M8.9 7h1.4v4.6H8.9zM7.3 8.6h4.6V10H7.3z" fill="#E97627" />
        <path d="M21.7 7h1.4v4.6h-1.4zM20.1 8.6h4.6V10h-4.6z" fill="#76B7B2" />
        <path d="M8.9 20.4h1.4V25H8.9zM7.3 22h4.6v1.4H7.3z" fill="#1F4E79" />
        <path d="M21.7 20.4h1.4V25h-1.4zM20.1 22h4.6v1.4h-4.6z" fill="#C72035" />
      </svg>
    ),
  },
  {
    name: 'Data Studio',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="4" y="6" width="13" height="5" rx="2.5" fill="#669DF6" />
        <circle cx="23" cy="8.5" r="2.7" fill="#4285F4" />
        <circle cx="6.7" cy="16" r="2.7" fill="#669DF6" />
        <rect x="12" y="13.5" width="16" height="5" rx="2.5" fill="#4285F4" />
        <rect x="4" y="21" width="15" height="5" rx="2.5" fill="#1A73E8" />
        <circle cx="24.5" cy="23.5" r="2.7" fill="#669DF6" />
      </svg>
    ),
  },
  {
    name: 'MySQL',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <ellipse cx="16" cy="8.5" rx="10" ry="4" fill="#00758F" />
        <path
          d="M6 8.5v6c0 2.2 4.5 4 10 4s10-1.8 10-4v-6c0 2.2-4.5 4-10 4s-10-1.8-10-4z"
          fill="#006177"
        />
        <path
          d="M6 15.5v7c0 2.2 4.5 4 10 4s10-1.8 10-4v-7c0 2.2-4.5 4-10 4s-10-1.8-10-4z"
          fill="#004E61"
        />
        <path
          d="M7.5 14.2c2.2 1.4 5.2 2.1 8.5 2.1 3.3 0 6.3-.7 8.5-2.1"
          fill="none"
          stroke="#F29111"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="22.5" cy="8.5" r="1.5" fill="#F29111" />
      </svg>
    ),
  },
  {
    name: 'Python',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M15.9 4c-6.1 0-5.7 2.6-5.7 2.6v2.7h5.8v.8H7.9S4 9.7 4 15.8s3.4 5.9 3.4 5.9h2v-2.8s-.1-3.4 3.3-3.4h5.7s3.2.1 3.2-3.1V7.2S22.1 4 15.9 4zm-3.2 1.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"
          fill="#3776AB"
        />
        <path
          d="M16.1 28c6.1 0 5.7-2.6 5.7-2.6v-2.7H16v-.8h8.1s3.9.4 3.9-5.7-3.4-5.9-3.4-5.9h-2v2.8s.1 3.4-3.3 3.4h-5.7s-3.2-.1-3.2 3.1v5.2S9.9 28 16.1 28zm3.2-1.9a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
          d="M12.6 22.8c.3.6.7 1.1 1.4 1.1.7 0 1.2-.3 1.2-1.5v-7.1h2.3v7.2c0 2.3-1.3 3.4-3.3 3.4-1.7 0-2.7-.9-3.2-1.9l1.6-1.2zm6.6-.2c.5.8 1.2 1.4 2.4 1.4 1 0 1.6-.5 1.6-1.2 0-.8-.6-1.1-1.7-1.6l-.6-.3c-1.7-.7-2.8-1.6-2.8-3.5 0-1.8 1.3-3.1 3.4-3.1 1.5 0 2.6.5 3.3 1.9l-1.8 1.1c-.4-.7-.8-1-1.5-1-.7 0-1.1.4-1.1 1 0 .7.4 1 1.5 1.4l.6.3c2 .9 3.1 1.7 3.1 3.7 0 2.1-1.6 3.3-3.8 3.3-2.1 0-3.5-1-4.2-2.3l1.6-1.1z"
          fill="#1C1917"
        />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 fill-stone-100" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

// =========================================================================
// [BAGIAN 2] KOMPONEN PITA BERJALAN (MARQUEE)
// =========================================================================
function ToolTrack({ prefix }) {
  return (
    <div className="flex items-center gap-4 pr-4 shrink-0">
      {TOOLS.map((tool) => (
        <div
          key={`${prefix}-${tool.name}`}
          className="group flex items-center gap-3 rounded-2xl border border-amber-200/15 bg-[#140c08]/75 px-5 py-3 backdrop-blur-md transition duration-300 hover:border-orange-500/50 hover:bg-[#1f120b]/90 hover:-translate-y-0.5 shadow-md shadow-black/30"
        >
          <div className="transition-transform duration-300 group-hover:scale-110">
            {tool.icon}
          </div>
          <span className="text-sm font-medium text-stone-200 group-hover:text-amber-100 whitespace-nowrap">
            {tool.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ToolsMarquee({ lang }) {
  return (
    <section className="relative w-full py-10 border-y border-amber-200/10 bg-[#0d0806]/50 backdrop-blur-xs">
      {/* Label Kecil di Atas Pita */}
      <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-amber-200/60 mb-6 px-4">
        {lang === 'id' ? 'Tools & Teknologi yang Digunakan' : 'Tools & Technologies'}
      </p>

      {/* Wadah dengan Efek Pudar Halus di Ujung Kiri & Kanan */}
      <div
        className="overflow-hidden w-full"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        {/* 2 Jalur Identik agar Looping Mulus Tanpa Patah */}
        <div className="animate-marquee">
          <ToolTrack prefix="a" />
          <ToolTrack prefix="b" />
        </div>
      </div>
    </section>
  );
}