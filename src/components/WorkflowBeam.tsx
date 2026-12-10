import React from 'react';
import { Cpu, FileSpreadsheet, FolderCheck } from 'lucide-react';

export const WorkflowBeam: React.FC = () => {
  return (
    <section
      id="como-funciona"
      className="py-24 bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#0F172A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Do cadastro às guias prontas em 3 etapas
          </h2>
        </div>

        {/* Diagrama com Animated Beam SVG conectando as 3 etapas */}
        <div className="mt-14 relative">
          {/* SVG Animated Beam Desktop (visível em lg+) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 pointer-events-none z-0 px-24">
            <svg
              className="w-full h-16"
              viewBox="0 0 900 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M 20 32 L 880 32"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d="M 20 32 L 880 32"
                stroke="url(#cyanBeamGradient)"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <animate
                  attributeName="stroke-dasharray"
                  values="0, 900; 180, 900; 0, 900"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="stroke-dashoffset"
                  values="0; -450; -900"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
              </path>
              <defs>
                <linearGradient id="cyanBeamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity="0" />
                  <stop offset="50%" stopColor="#06B6D4" stopOpacity="1" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Passo 1 */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 flex flex-col justify-between shadow-xs">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center">
                  <FileSpreadsheet className="w-5 h-5 text-[#0F172A]" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  1. Importe sua carteira
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Suba sua planilha de clientes em segundos e organize lotes por etiquetas.
                </p>
              </div>
            </div>

            {/* Passo 2 */}
            <div className="bg-[#0B1120] text-white rounded-2xl border border-[#1E293B] p-8 flex flex-col justify-between shadow-md">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-[#111C33] border border-[#1E293B] flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-[#06B6D4]" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-bold text-white">
                  2. Ligue o lote no seu PC
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  O robô usa seu certificado A1 ou A3 local e navega nos portais automaticamente.
                </p>
              </div>
            </div>

            {/* Passo 3 */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 flex flex-col justify-between shadow-xs">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center">
                  <FolderCheck className="w-5 h-5 text-[#059669]" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  3. Receba tudo organizado
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Guias e relatórios salvos automaticamente nas pastas certas, com resumo final do lote.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
