import React from 'react';
import { Download } from 'lucide-react';

interface NavbarProps {
  currentPath?: '/' | '/download';
  onNavigate: (path: '/' | '/download', anchorId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, anchorId: string) => {
    e.preventDefault();
    onNavigate('/', anchorId);
  };

  return (
    <header className="sticky top-0 z-50 h-16 w-full bg-[#0B1120]/95 backdrop-blur-md border-b border-[#1E293B]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2.5 text-white font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#06B6D4] rounded"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1"
              y="1"
              width="30"
              height="30"
              rx="7"
              fill="#111C33"
              stroke="#1E293B"
              strokeWidth="1.5"
            />
            <path
              d="M8.5 10L16 23L23.5 10"
              stroke="#06B6D4"
              strokeWidth="2.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12.5 10L16 16.2L19.5 10"
              stroke="#38BDF8"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
            />
          </svg>
          <span className="text-sm sm:text-base font-extrabold tracking-tight text-white">
            VÉRTICE IA BOT
          </span>
        </a>

        {/* Zone 2: 3 Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
        >
          <a
            href="#recursos"
            onClick={(e) => handleAnchorClick(e, 'recursos')}
            className="hover:text-white tactile-transition whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-[#06B6D4] rounded"
          >
            Recursos
          </a>
          <a
            href="#seguranca"
            onClick={(e) => handleAnchorClick(e, 'seguranca')}
            className="hover:text-white tactile-transition whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-[#06B6D4] rounded"
          >
            Segurança
          </a>
          <a
            href="#planos"
            onClick={(e) => handleAnchorClick(e, 'planos')}
            className="hover:text-white tactile-transition whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-[#06B6D4] rounded"
          >
            Planos
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('/download')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg tactile-transition active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
          >
            <Download className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>Baixar grátis</span>
          </button>
        </div>
      </div>
    </header>
  );
};
