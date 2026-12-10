import React, { useState } from 'react';
import { CheckCircle2, FileCheck, AlertCircle } from 'lucide-react';
import {
  DCTFWEB_SIMULATION_ROWS,
  FGTS_SIMULATION_ROWS,
  RELATORIO_FISCAL_ROWS,
  SimulationRow,
} from '../utils/appData';

type PreviewTabId = 'fgts' | 'dctfweb' | 'fiscal';

interface TabDefinition {
  id: PreviewTabId;
  label: string;
  progressPercent: number;
  processedCount: string;
}

const PREVIEW_TABS: TabDefinition[] = [
  {
    id: 'fgts',
    label: 'FGTS Digital',
    progressPercent: 82,
    processedCount: '41 de 50 empresas concluídas',
  },
  {
    id: 'dctfweb',
    label: 'DCTFWeb',
    progressPercent: 90,
    processedCount: '45 de 50 empresas concluídas',
  },
  {
    id: 'fiscal',
    label: 'Relatório Fiscal',
    progressPercent: 74,
    processedCount: '37 de 50 empresas concluídas',
  },
];

export const InteractiveAppPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PreviewTabId>('fgts');

  const currentTabMeta =
    PREVIEW_TABS.find((t) => t.id === activeTab) || PREVIEW_TABS[0];

  const getRowsForTab = (tab: PreviewTabId): SimulationRow[] => {
    if (tab === 'dctfweb') return DCTFWEB_SIMULATION_ROWS;
    if (tab === 'fiscal') return RELATORIO_FISCAL_ROWS;
    return FGTS_SIMULATION_ROWS;
  };

  return (
    <div
      className="w-full rounded-2xl bg-[#111C33] border border-[#1E293B] shadow-2xl overflow-hidden text-slate-100 select-none"
      aria-label="Simulador interativo da interface do Vértice IA Bot"
    >
      {/* Barra superior limpa */}
      <div className="px-5 py-3.5 bg-[#0B1120] border-b border-[#1E293B] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-[#111C33] border border-[#1E293B] flex items-center justify-center shrink-0">
            <span className="text-xs font-extrabold text-[#06B6D4]">V</span>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-slate-100">
            Vértice IA Bot
          </span>
        </div>
      </div>

      {/* 3 Abas curtas sem truncamento */}
      <div
        role="tablist"
        aria-label="Módulos do Vértice IA Bot"
        className="px-4 pt-3 bg-[#0B1120]/50 border-b border-[#1E293B] grid grid-cols-3 gap-2"
      >
        {PREVIEW_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-t-lg tactile-transition active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${
                isActive
                  ? 'text-white bg-[#111C33] border-t border-x border-[#1E293B]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#111C33]/40'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 left-3 right-3 h-[2px] bg-[#06B6D4] rounded-full" />
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Corpo Limpo da Janela */}
      <div className="p-5 space-y-4">
        {/* Barra de Progresso Limpa */}
        <div className="p-4 rounded-xl bg-[#0B1120] border border-[#1E293B] space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="text-slate-200 font-medium">
              {currentTabMeta.processedCount}
            </span>
            <span className="font-mono text-xs text-[#38BDF8] tabular-nums font-semibold">
              {currentTabMeta.progressPercent}%
            </span>
          </div>
          <div className="w-full h-2 bg-[#111C33] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#059669] tactile-transition"
              style={{ width: `${currentTabMeta.progressPercent}%` }}
            />
          </div>
        </div>

        {/* 3 Linhas Visuais de Empresas Fictícias */}
        <div className="divide-y divide-[#1E293B] rounded-xl border border-[#1E293B] bg-[#0B1120]/80 overflow-hidden">
          {getRowsForTab(activeTab).map((row) => (
            <div
              key={row.id}
              className="p-3.5 sm:px-4 hover:bg-[#111C33]/60 tactile-transition flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="space-y-0.5">
                <p className="text-xs sm:text-sm font-semibold text-slate-100">
                  {row.company}
                </p>
                <p className="text-xs text-slate-400 font-mono tabular-nums">
                  {row.cnpj}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {row.state === 'saved' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" strokeWidth={2} />
                    <span>{row.statusText}</span>
                  </span>
                )}
                {row.state === 'zero_movement' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                    <FileCheck className="w-4 h-4 text-[#059669] shrink-0" strokeWidth={1.75} />
                    <span>{row.statusText}</span>
                  </span>
                )}
                {row.state === 'alert_queued' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" strokeWidth={1.75} />
                    <span>{row.statusText}</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
