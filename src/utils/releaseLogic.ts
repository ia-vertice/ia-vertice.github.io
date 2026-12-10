export interface GitHubReleaseAsset {
  name?: string;
  browser_download_url?: string;
  size?: number;
}

export interface GitHubReleasePayload {
  tag_name?: string;
  body?: string;
  published_at?: string;
  assets?: GitHubReleaseAsset[];
}

export interface ParsedReleaseInfo {
  versionTag: string;
  downloadUrl: string;
  sizeMb: string;
  sha256: string;
  virusTotalUrl: string;
  isFallback: boolean;
}

export const FALLBACK_DOWNLOAD_URL =
  'https://github.com/jgabrielmd100-art/vertice-ia-bot-releases/releases/latest/download/Instalador_Vertice_IA_Bot_Completo.exe';

export const FALLBACK_SHA256 =
  'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

export const FALLBACK_VERSION_TAG = 'v2.0.16';
export const FALLBACK_SIZE_MB = '78,4 MB';

export const WHATSAPP_COMERCIAL_URL =
  'https://wa.me/556492241993?text=Ol%C3%A1!%20Vim%20pelo%20site%20do%20V%C3%A9rtice%20IA%20Bot%20e%20quero%20tirar%20uma%20d%C3%BAvida.';

export const WHATSAPP_DISPLAY_PHONE = '(64) 9224-1993';

export function formatBytesToMb(bytes?: number): string {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) {
    return FALLBACK_SIZE_MB;
  }
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1).replace('.', ',')} MB`;
}

export function extractSha256FromBody(body?: string): string | null {
  if (typeof body !== 'string' || !body.trim()) {
    return null;
  }
  const match = body.match(/([a-fA-F0-9]{64})/);
  return match ? match[1].toLowerCase() : null;
}

export function parseGitHubRelease(payload: unknown): ParsedReleaseInfo {
  if (!payload || typeof payload !== 'object') {
    return {
      versionTag: FALLBACK_VERSION_TAG,
      downloadUrl: FALLBACK_DOWNLOAD_URL,
      sizeMb: FALLBACK_SIZE_MB,
      sha256: FALLBACK_SHA256,
      virusTotalUrl: `https://www.virustotal.com/gui/file/${FALLBACK_SHA256}`,
      isFallback: true,
    };
  }

  const data = payload as GitHubReleasePayload;
  const versionTag =
    typeof data.tag_name === 'string' && data.tag_name.trim().length > 0
      ? data.tag_name.trim()
      : FALLBACK_VERSION_TAG;

  const assets = Array.isArray(data.assets) ? data.assets : [];
  const exeAsset = assets.find(
    (asset) =>
      typeof asset?.name === 'string' &&
      asset.name.toLowerCase().endsWith('.exe') &&
      typeof asset?.browser_download_url === 'string'
  );

  const downloadUrl = exeAsset?.browser_download_url || FALLBACK_DOWNLOAD_URL;
  const sizeMb = exeAsset?.size ? formatBytesToMb(exeAsset.size) : FALLBACK_SIZE_MB;
  const extractedSha = extractSha256FromBody(data.body);
  const sha256 = extractedSha || FALLBACK_SHA256;

  return {
    versionTag,
    downloadUrl,
    sizeMb,
    sha256,
    virusTotalUrl: `https://www.virustotal.com/gui/file/${sha256}`,
    isFallback: !exeAsset && !extractedSha,
  };
}

const BANNED_TERMS = [
  'revolucione',
  'desbloqueie',
  'potencialize',
  'eleve seu negócio',
  'solução definitiva',
  'mágica',
  'próximo nível',
  'otimize sua jornada',
  'transforme',
  'brasilapi',
  'windows certstore',
  'guias atrasadas.txt',
  'relatorio_execucao',
  'seletores e-cac',
  'ano / mês',
  'ano/mês',
  'rpa',
  'modo leve',
  'tray',
  'fundador',
  '10 primeiros',
  '10 primeiras',
  '197',
  'certificado pago',
  'ainda sem assinatura paga',
  "ctrl + '",
];

export interface CopyAuditResult {
  isValid: boolean;
  violations: string[];
}

export function validateAntiSlopCopy(texts: string[]): CopyAuditResult {
  const violations: string[] = [];
  const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

  texts.forEach((text, idx) => {
    if (text.includes('—')) {
      violations.push(`Item ${idx} contém travessão longo (—): "${text}"`);
    }
    if (text.includes('–')) {
      violations.push(`Item ${idx} contém travessão curto (–): "${text}"`);
    }
    if (text.includes(' - ')) {
      violations.push(`Item ${idx} contém hífen solto com espaços ( - ): "${text}"`);
    }
    if (emojiRegex.test(text)) {
      violations.push(`Item ${idx} contém emoji proibido: "${text}"`);
    }
    const lower = text.toLowerCase();
    for (const word of BANNED_TERMS) {
      if (lower.includes(word)) {
        violations.push(`Item ${idx} contém termo proibido ("${word}"): "${text}"`);
      }
    }
  });

  return {
    isValid: violations.length === 0,
    violations,
  };
}
