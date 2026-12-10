import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clipboard,
  Download,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  HardDrive,
  KeyRound,
  Layers,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { InteractiveAppPreview } from '../components/InteractiveAppPreview';
import { WorkflowBeam } from '../components/WorkflowBeam';
import {
  FAQ_ITEMS,
  MAIN_FEATURES,
  PRICING_PLANS,
  SECURITY_ITEMS,
} from '../utils/appData';
import { WHATSAPP_COMERCIAL_URL } from '../utils/releaseLogic';

interface LandingPageProps {
  onNavigate: (path: '/' | '/download', anchorId?: string) => void;
}

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  'fgts-digital': <FolderKanban className="w-5 h-5 text-[#059669]" strokeWidth={1.75} />,
  'dctfweb-darf': <FileText className="w-5 h-5 text-[#06B6D4]" strokeWidth={1.75} />,
  'das-mei': <FileSpreadsheet className="w-5 h-5 text-[#0F172A]" strokeWidth={1.75} />,
  'relatorio-fiscal': <Layers className="w-5 h-5 text-[#0F172A]" strokeWidth={1.75} />,
  'area-transferencia': <Clipboard className="w-5 h-5 text-[#06B6D4]" strokeWidth={1.75} />,
  'atualizacao-automatica': <RefreshCw className="w-5 h-5 text-[#059669]" strokeWidth={1.75} />,
};

const SECURITY_ICONS: Record<string, React.ReactNode> = {
  'local-windows': <KeyRound className="w-5 h-5 text-[#06B6D4]" strokeWidth={1.75} />,
  'antivirus-ativo': <HardDrive className="w-5 h-5 text-[#059669]" strokeWidth={1.75} />,
  'verificacao-independente': <ShieldCheck className="w-5 h-5 text-[#38BDF8]" strokeWidth={1.75} />,
};

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const scrollToWorkflow = () => {
    const el = document.getElementById('como-funciona');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="w-full overflow-x-hidden">
      {/* =====================================================================
          SEÇÃO 1: HERO (Midnight Navy #0B1120)
         ===================================================================== */}
      <section className="relative bg-[#0B1120] bg-tech-grid-dark border-b border-[#1E293B] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Coluna Esquerda */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#111C33] border border-[#1E293B] text-xs font-medium text-slate-300">
                Para escritórios contábeis no Windows
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                Automatize FGTS Digital, DCTFWeb e DAS MEI em lote.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Funciona 100% local no seu computador com seu certificado digital já instalado. Menos trabalho repetitivo no fechamento, zero dados na nuvem.
              </p>

              {/* 2 Botões limpos */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/download')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-xl shadow-lg shadow-[#059669]/15 tactile-transition active:scale-[0.97] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                >
                  <Download className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span>Testar grátis em 5 CNPJs</span>
                </button>

                <button
                  type="button"
                  onClick={scrollToWorkflow}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-slate-200 bg-transparent hover:bg-[#111C33] border border-[#334155] hover:border-slate-500 rounded-xl tactile-transition active:scale-[0.97] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                >
                  <span>Ver na prática</span>
                  <ArrowRight className="w-4 h-4 text-[#06B6D4] shrink-0" strokeWidth={1.75} />
                </button>
              </div>

              {/* 1 única linha discreta em fonte sans limpa */}
              <p className="text-xs sm:text-sm text-slate-400">
                3 dias grátis, sem cartão de crédito e ativação imediata no app.
              </p>
            </div>

            {/* Coluna Direita */}
            <div className="lg:col-span-6">
              <InteractiveAppPreview />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 2: FAIXA CURTA DE ERP (Fundo branco #FFFFFF, altura compacta)
         ===================================================================== */}
      <section className="bg-white border-b border-[#E2E8F0] py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
            Trabalha junto com a Domínio, Questor ou Alterdata.
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Você mantém o seu sistema contábil. Nós automatizamos a etapa manual dentro dos portais do governo.
          </p>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 3: COMO FUNCIONA (3 passos visuais limpos, fundo #F8FAFC)
         ===================================================================== */}
      <WorkflowBeam />

      {/* =====================================================================
          SEÇÃO 4: RECURSOS PRINCIPAIS (Bento Grid limpo, fundo #F1F5F9)
         ===================================================================== */}
      <section
        id="recursos"
        className="py-24 bg-[#F1F5F9] border-b border-[#E2E8F0] text-[#0F172A]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Feito para a rotina real do DP e do Fiscal
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {MAIN_FEATURES.map((feature, index) => {
              const colSpanClass =
                index === 0 || index === 3 || index === 4
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5';

              return (
                <article
                  key={feature.id}
                  className={`${colSpanClass} bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#06B6D4]/70 tactile-transition p-8 flex flex-col justify-between shadow-xs`}
                >
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
                      {FEATURE_ICONS[feature.id]}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                      {feature.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 5: SEGURANÇA LOCAL (compacta e direta, fundo Midnight Navy #0B1120)
         ===================================================================== */}
      <section
        id="seguranca"
        className="py-24 bg-[#0B1120] bg-tech-grid-dark border-b border-[#1E293B] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Seu certificado digital nunca sai do escritório
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SECURITY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#1E293B] bg-[#111C33]/90 p-8 space-y-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0B1120] border border-[#1E293B] flex items-center justify-center">
                  {SECURITY_ICONS[item.id]}
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 6: PLANOS (visual limpo e consolidado, fundo #FFFFFF)
         ===================================================================== */}
      <section
        id="planos"
        className="py-24 bg-white border-b border-[#E2E8F0] text-[#0F172A]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Preço fixo por computador, sem limite de CNPJs
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Comece com o teste grátis de 5 CNPJs por 3 dias no aplicativo ou escolha o plano ideal para sua equipe.
            </p>
          </div>

          {/* 3 Cards Limpos */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-2xl p-8 flex flex-col justify-between tactile-transition ${
                  plan.highlighted
                    ? 'bg-white border-2 border-[#06B6D4] shadow-lg'
                    : 'bg-[#F8FAFC] border border-[#E2E8F0]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 min-h-[28px]">
                    <h3 className="text-xl font-bold text-[#0F172A]">{plan.name}</h3>
                    {plan.badge && (
                      <span className="text-xs font-semibold text-[#06B6D4]">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                      <span className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
                        {plan.price}
                      </span>
                      <span className="text-sm font-medium text-slate-500">
                        {plan.period}
                      </span>
                    </div>
                    {plan.comparisonNote && (
                      <p className="mt-1 text-xs font-medium text-[#059669]">
                        {plan.comparisonNote}
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-2">
                    {plan.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/80">
                  <a
                    href={plan.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold tactile-transition active:scale-[0.97] whitespace-nowrap ${
                      plan.highlighted
                        ? 'bg-[#0B1120] hover:bg-[#111C33] text-white'
                        : 'bg-white hover:bg-slate-100 text-[#0F172A] border border-slate-300'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* 2 linhas discretas abaixo dos cards + botão discreto de dúvida */}
          <div className="mt-10 pt-8 border-t border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 text-sm text-slate-600">
              <p className="font-medium text-[#0F172A]">
                Computador adicional no mesmo escritório: R$ 97 por mês por máquina.
              </p>
              <p>
                Pagamento via Pix ou cartão pela InfinitePay. Após concluir, envie o comprovante no nosso WhatsApp para liberação da licença.
              </p>
            </div>

            <a
              href={WHATSAPP_COMERCIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F172A] bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-xl tactile-transition active:scale-[0.97] whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4 text-[#059669]" strokeWidth={1.75} />
              <span>Tirar dúvidas no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 7: FAQ CURTO (Accordion com 5 perguntas objetivas, fundo #F8FAFC)
         ===================================================================== */}
      <section
        id="duvidas"
        className="py-24 bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#0F172A]"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Perguntas frequentes sobre o aplicativo
          </h2>

          <div className="mt-10 divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 tactile-transition cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#06B6D4]"
                  >
                    <span className="text-base font-semibold text-[#0F172A]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 tactile-transition ${
                        isOpen ? 'rotate-180 text-[#06B6D4]' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 8: CTA FINAL LIMPO (Fundo #0B1120)
         ===================================================================== */}
      <section className="py-24 bg-[#0B1120] bg-tech-grid-dark text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Teste agora em 5 CNPJs da sua carteira.
          </h2>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('/download')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-xl shadow-lg shadow-[#059669]/20 tactile-transition active:scale-[0.97] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
            >
              <Download className="w-5 h-5" strokeWidth={2} />
              <span>Ir para a página de download</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
