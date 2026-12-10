import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  KeyRound,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import {
  FALLBACK_DOWNLOAD_URL,
  FALLBACK_SHA256,
  FALLBACK_SIZE_MB,
  FALLBACK_VERSION_TAG,
  ParsedReleaseInfo,
  WHATSAPP_COMERCIAL_URL,
  parseGitHubRelease,
} from '../utils/releaseLogic';

interface DownloadPageProps {
  onNavigate: (path: '/' | '/download') => void;
}

export const DownloadPage: React.FC<DownloadPageProps> = ({ onNavigate }) => {
  const [releaseInfo, setReleaseInfo] = useState<ParsedReleaseInfo>({
    versionTag: FALLBACK_VERSION_TAG,
    downloadUrl: FALLBACK_DOWNLOAD_URL,
    sizeMb: FALLBACK_SIZE_MB,
    sha256: FALLBACK_SHA256,
    virusTotalUrl: `https://www.virustotal.com/gui/file/${FALLBACK_SHA256}`,
    isFallback: false,
  });
  const [isLoadingRelease, setIsLoadingRelease] = useState<boolean>(true);
  const [copiedSha, setCopiedSha] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    fetch(
      'https://api.github.com/repos/jgabrielmd100-art/vertice-ia-bot-releases/releases/latest',
      {
        signal: controller.signal,
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP status ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setReleaseInfo(parseGitHubRelease(data));
          setIsLoadingRelease(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setReleaseInfo(parseGitHubRelease(null));
          setIsLoadingRelease(false);
        }
      });

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  const handleCopySha256 = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(releaseInfo.sha256).catch(() => {});
    }
    setCopiedSha(true);
    window.setTimeout(() => {
      setCopiedSha(false);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-[#0B1120] bg-tech-grid-dark text-white py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 1. LINK DISCRETO NO TOPO */}
        <div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white tactile-transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#06B6D4] rounded"
          >
            <ArrowLeft className="w-4 h-4 text-[#06B6D4]" strokeWidth={1.75} />
            <span>Voltar ao site</span>
          </button>
        </div>

        {/* 2. HERO DE DOWNLOAD LIMPO */}
        <section aria-labelledby="download-heading">
          <div className="border-beam-wrapper rounded-2xl p-[1px] bg-[#1E293B]">
            <div className="relative z-10 rounded-2xl bg-[#111C33] p-6 sm:p-10 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-400">
                    <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" strokeWidth={2} />
                    <span>Instalador Oficial Verificado SHA-256</span>
                  </div>

                  <h1
                    id="download-heading"
                    className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white"
                  >
                    Baixar Vértice IA Bot para Windows
                  </h1>

                  {/* Meta informações limpas em 1 linha */}
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300 font-mono tabular-nums pt-1">
                    <span>Versão {releaseInfo.versionTag}</span>
                    <span aria-hidden="true">•</span>
                    <span>{isLoadingRelease ? 'Verificando tamanho...' : releaseInfo.sizeMb}</span>
                    <span aria-hidden="true">•</span>
                    <span>Windows 10 e 11 (64 bits)</span>
                  </div>
                </div>

                {/* Botão Emerald grande */}
                <div className="shrink-0">
                  <a
                    href={releaseInfo.downloadUrl}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-base font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl shadow-lg shadow-[#059669]/25 tactile-transition active:scale-[0.97] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                  >
                    <Download className="w-5 h-5 shrink-0" strokeWidth={2} />
                    <span>Baixar Instalador Oficial (.exe)</span>
                  </a>
                </div>
              </div>

              {/* Caixa compacta de integridade SHA-256 */}
              <div className="rounded-xl bg-[#0B1120] border border-[#1E293B] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-slate-300">
                    Código SHA-256
                  </span>

                  <a
                    href={releaseInfo.virusTotalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#38BDF8] hover:text-white tactile-transition whitespace-nowrap"
                  >
                    <span>Verificar no VirusTotal (70+ antivírus)</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#111C33] border border-[#1E293B] rounded-lg px-3.5 py-2.5">
                  <code className="font-mono text-xs text-slate-200 break-all select-all tabular-nums">
                    {releaseInfo.sha256}
                  </code>

                  <button
                    type="button"
                    onClick={handleCopySha256}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#0B1120] hover:bg-[#1E293B] text-slate-200 border border-[#334155] tactile-transition active:scale-[0.97] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedSha ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" strokeWidth={2} />
                        <span className="text-emerald-400">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#06B6D4]" strokeWidth={1.75} />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. GUIA RÁPIDO DE INSTALAÇÃO (3 cards curtos e leves) */}
        <section aria-labelledby="install-guide-heading" className="space-y-6">
          <div className="space-y-3 max-w-3xl">
            <h2
              id="install-guide-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-white"
            >
              Guia rápido de instalação no Windows
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Por ser uma automação local com IA que opera integrada ao navegador e ao certificado digital, computadores com configuração padrão do Windows (fora de redes corporativas gerenciadas por TI) exibem uma confirmação automática antes da primeira instalação.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Passo 1 */}
            <article className="rounded-2xl bg-[#111C33] border border-[#1E293B] p-7 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0B1120] border border-[#1E293B] flex items-center justify-center">
                <Download className="w-5 h-5 text-[#06B6D4]" strokeWidth={1.75} />
              </div>
              <h3 className="text-lg font-bold text-white">
                Passo 1: Confirmar no navegador (Chrome ou Edge)
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Clique nos três pontinhos ao lado do arquivo em Downloads e selecione{' '}
                <strong className="text-white">Manter</strong> e depois{' '}
                <strong className="text-emerald-400">Manter assim mesmo</strong>.
              </p>
            </article>

            {/* Passo 2 */}
            <article className="rounded-2xl bg-[#111C33] border border-[#1E293B] p-7 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0B1120] border border-[#1E293B] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#059669]" strokeWidth={1.75} />
              </div>
              <h3 className="text-lg font-bold text-white">
                Passo 2: Liberar no aviso padrão do Windows
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Se aparecer a tela azul de proteção padrão do Windows para aplicativos especializados fora da Microsoft Store, clique em{' '}
                <strong className="text-white">Mais informações</strong> e depois em{' '}
                <strong className="text-emerald-400">Executar assim mesmo</strong>.
              </p>
            </article>

            {/* Passo 3 */}
            <article className="rounded-2xl bg-[#111C33] border border-[#1E293B] p-7 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0B1120] border border-[#1E293B] flex items-center justify-center">
                <KeyRound className="w-5 h-5 text-[#38BDF8]" strokeWidth={1.75} />
              </div>
              <h3 className="text-lg font-bold text-white">
                Passo 3: Ativar seu teste grátis no app
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Abra o aplicativo, clique em{' '}
                <strong className="text-white">Iniciar Teste Grátis</strong> (5 CNPJs por 3 dias, sem cartão), selecione seu certificado digital e rode seu primeiro lote.
              </p>
            </article>
          </div>
        </section>

        {/* 4. BLOCO FINAL DE CONFIANÇA E SUPORTE */}
        <section aria-label="Confiança e requisitos do sistema" className="space-y-6">
          {/* Banner limpo */}
          <div className="rounded-2xl bg-[#111C33] border border-[#059669]/40 p-6 flex items-start gap-4">
            <ShieldCheck
              className="w-6 h-6 text-[#059669] shrink-0 mt-0.5"
              strokeWidth={1.75}
            />
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Seu Windows Defender ou antivírus permanece 100% ativo o tempo todo. Se preferir, confira o código SHA-256 no VirusTotal acima ou teste primeiro em um computador secundário.
            </p>
          </div>

          {/* Requisitos em 1 linha limpa + Botão WhatsApp */}
          <div className="rounded-2xl bg-[#111C33] border border-[#1E293B] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-300">
              Compatível com Windows 10, Windows 11 e Windows Server (64 bits) • Mínimo 4 GB de RAM e certificado A1 ou A3 instalado.
            </p>

            <a
              href={WHATSAPP_COMERCIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0B1120] hover:bg-[#1E293B] border border-[#334155] tactile-transition active:scale-[0.97] whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4 text-[#059669]" strokeWidth={1.75} />
              <span>Precisa de ajuda na instalação? Falar no WhatsApp</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};
