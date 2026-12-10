import React from 'react';
import { WHATSAPP_COMERCIAL_URL, WHATSAPP_DISPLAY_PHONE } from '../utils/releaseLogic';

interface FooterProps {
  onNavigate: (path: '/' | '/download', anchorId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0B1120] border-t border-[#1E293B] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <svg
            width="22"
            height="22"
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
          </svg>
          <p className="text-xs sm:text-sm text-slate-400">
            © 2026 Vértice IA Bot. Automação contábil local para Windows.
          </p>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium text-slate-300"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-white tactile-transition whitespace-nowrap"
          >
            Início
          </a>
          <a
            href="/download"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/download');
            }}
            className="hover:text-white tactile-transition whitespace-nowrap"
          >
            Download Oficial
          </a>
          <a
            href={WHATSAPP_COMERCIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] tactile-transition whitespace-nowrap"
          >
            WhatsApp: {WHATSAPP_DISPLAY_PHONE}
          </a>
        </nav>
      </div>
    </footer>
  );
};
