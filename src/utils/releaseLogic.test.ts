import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  extractSha256FromBody,
  formatBytesToMb,
  parseGitHubRelease,
  validateAntiSlopCopy,
  FALLBACK_DOWNLOAD_URL,
  FALLBACK_SHA256,
  WHATSAPP_COMERCIAL_URL,
  WHATSAPP_DISPLAY_PHONE,
} from './releaseLogic';
import {
  FAQ_ITEMS,
  MAIN_FEATURES,
  PRICING_PLANS,
  SECURITY_ITEMS,
  FGTS_SIMULATION_ROWS,
  DCTFWEB_SIMULATION_ROWS,
  RELATORIO_FISCAL_ROWS,
} from './appData';

test('extractSha256FromBody extracts 64-char hex hash accurately', () => {
  const body =
    'Release v2.0.16\nSHA-256: A3F5B8C90123456789ABCDEF0123456789ABCDEF0123456789ABCDEF01234567\nInstalador Windows';
  assert.equal(
    extractSha256FromBody(body),
    'a3f5b8c90123456789abcdef0123456789abcdef0123456789abcdef01234567'
  );
  assert.equal(extractSha256FromBody('Sem hash aqui'), null);
});

test('parseGitHubRelease handles valid release payload and fallback safely', () => {
  const samplePayload = {
    tag_name: 'v2.1.0',
    body: 'Hash oficial: 1111222233334444555566667777888899990000aaaabbbbccccddddeeeeffff',
    assets: [
      {
        name: 'Instalador_Vertice_IA_Bot_Completo.exe',
        browser_download_url: 'https://example.com/Instalador_Vertice_IA_Bot_Completo.exe',
        size: 88700000,
      },
    ],
  };

  const parsed = parseGitHubRelease(samplePayload);
  assert.equal(parsed.versionTag, 'v2.1.0');
  assert.equal(
    parsed.downloadUrl,
    'https://example.com/Instalador_Vertice_IA_Bot_Completo.exe'
  );
  assert.equal(parsed.sizeMb, formatBytesToMb(88700000));
  assert.equal(
    parsed.sha256,
    '1111222233334444555566667777888899990000aaaabbbbccccddddeeeeffff'
  );
  assert.equal(parsed.isFallback, false);

  const fallback = parseGitHubRelease(null);
  assert.equal(fallback.downloadUrl, FALLBACK_DOWNLOAD_URL);
  assert.equal(fallback.sha256, FALLBACK_SHA256);
  assert.equal(fallback.isFallback, true);
});

test('all simulation rows display the standardized CNPJ 01.234.567/0001-89', () => {
  const allRows = [
    ...FGTS_SIMULATION_ROWS,
    ...DCTFWEB_SIMULATION_ROWS,
    ...RELATORIO_FISCAL_ROWS,
  ];
  for (const row of allRows) {
    assert.equal(row.cnpj, '01.234.567/0001-89');
  }
});

test('official WhatsApp contact URL and formatted phone are configured', () => {
  assert.equal(
    WHATSAPP_COMERCIAL_URL,
    'https://wa.me/556492241993?text=Ol%C3%A1!%20Vim%20pelo%20site%20do%20V%C3%A9rtice%20IA%20Bot%20e%20quero%20tirar%20uma%20d%C3%BAvida.'
  );
  assert.equal(WHATSAPP_DISPLAY_PHONE, '(64) 9224-1993');
});

test('validateAntiSlopCopy enforces zero banned terms, dashes, and buzzwords across all data and TSX files', () => {
  const allStructuredTexts: string[] = [
    ...MAIN_FEATURES.flatMap((f) => [f.title, f.description]),
    ...SECURITY_ITEMS.flatMap((s) => [s.title, s.description]),
    ...FAQ_ITEMS.flatMap((f) => [f.question, f.answer]),
    ...PRICING_PLANS.flatMap((p) => [
      p.name,
      p.badge || '',
      p.price,
      p.period,
      p.comparisonNote || '',
      p.description,
      p.ctaLabel,
    ]),
    ...FGTS_SIMULATION_ROWS.flatMap((r) => [r.company, r.statusText]),
    ...DCTFWEB_SIMULATION_ROWS.flatMap((r) => [r.company, r.statusText]),
    ...RELATORIO_FISCAL_ROWS.flatMap((r) => [r.company, r.statusText]),
  ];

  const audit = validateAntiSlopCopy(allStructuredTexts);
  assert.equal(audit.isValid, true, `Violações encontradas: ${audit.violations.join('; ')}`);

  // Check TSX files for banned terms and truncate classes
  const tsxFiles = [
    'src/components/Navbar.tsx',
    'src/components/Footer.tsx',
    'src/components/InteractiveAppPreview.tsx',
    'src/components/WorkflowBeam.tsx',
    'src/pages/LandingPage.tsx',
    'src/pages/DownloadPage.tsx',
  ];

  for (const relPath of tsxFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
    assert.equal(
      content.includes('truncate'),
      false,
      `Arquivo ${relPath} não pode usar classe 'truncate' (...)`
    );
    const fileAudit = validateAntiSlopCopy([content]);
    assert.equal(
      fileAudit.isValid,
      true,
      `Violações em ${relPath}: ${fileAudit.violations.join('; ')}`
    );
  }
});
