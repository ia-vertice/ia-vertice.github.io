export interface SimulationRow {
  id: string;
  company: string;
  cnpj: string;
  statusText: 'Guia salva na pasta' | 'Sem movimento' | 'Pendência identificada';
  state: 'saved' | 'zero_movement' | 'alert_queued';
}

export const FGTS_SIMULATION_ROWS: SimulationRow[] = [
  {
    id: 'fgts-1',
    company: 'Horizonte Metalúrgica Ltda',
    cnpj: '01.234.567/0001-89',
    statusText: 'Guia salva na pasta',
    state: 'saved',
  },
  {
    id: 'fgts-2',
    company: 'Clínica São Lucas S/S',
    cnpj: '01.234.567/0001-89',
    statusText: 'Sem movimento',
    state: 'zero_movement',
  },
  {
    id: 'fgts-3',
    company: 'Comércio Automotivo Real Ltda',
    cnpj: '01.234.567/0001-89',
    statusText: 'Pendência identificada',
    state: 'alert_queued',
  },
];

export const DCTFWEB_SIMULATION_ROWS: SimulationRow[] = [
  {
    id: 'dctf-1',
    company: 'Horizonte Metalúrgica Ltda',
    cnpj: '01.234.567/0001-89',
    statusText: 'Guia salva na pasta',
    state: 'saved',
  },
  {
    id: 'dctf-2',
    company: 'Consultoria Digital Vértice Ltda',
    cnpj: '01.234.567/0001-89',
    statusText: 'Sem movimento',
    state: 'zero_movement',
  },
  {
    id: 'dctf-3',
    company: 'Logística Expressa Brasil Ltda',
    cnpj: '01.234.567/0001-89',
    statusText: 'Pendência identificada',
    state: 'alert_queued',
  },
];

export const RELATORIO_FISCAL_ROWS: SimulationRow[] = [
  {
    id: 'rf-1',
    company: 'Horizonte Metalúrgica Ltda',
    cnpj: '01.234.567/0001-89',
    statusText: 'Guia salva na pasta',
    state: 'saved',
  },
  {
    id: 'rf-2',
    company: 'Clínica São Lucas S/S',
    cnpj: '01.234.567/0001-89',
    statusText: 'Sem movimento',
    state: 'zero_movement',
  },
  {
    id: 'rf-3',
    company: 'Comércio Automotivo Real Ltda',
    cnpj: '01.234.567/0001-89',
    statusText: 'Pendência identificada',
    state: 'alert_queued',
  },
];

export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
}

export const MAIN_FEATURES: FeatureCardItem[] = [
  {
    id: 'fgts-digital',
    title: 'FGTS Digital em lote',
    description:
      'Emite guias por competência com troca automática de procuração e alerta de pendências anteriores.',
  },
  {
    id: 'dctfweb-darf',
    title: 'DCTFWeb e DARF',
    description:
      'Acessa a Receita Federal, identifica empresas sem movimento e emite as guias DARF automaticamente.',
  },
  {
    id: 'das-mei',
    title: 'DAS MEI',
    description:
      'Seleciona a competência no PGMEI e baixa as guias em PDF direto para as pastas.',
  },
  {
    id: 'relatorio-fiscal',
    title: 'Relatório Fiscal',
    description:
      'Consulta dívidas e pendências na Receita Federal em lote e salva o PDF completo de cada empresa.',
  },
  {
    id: 'area-transferencia',
    title: 'Área de Transferência Inteligente',
    description:
      'Busque qualquer cliente pelo nome e cole CNPJ, CPF ou inscrições usando um atalho configurável no aplicativo.',
  },
  {
    id: 'atualizacao-automatica',
    title: 'Atualização automática de portais',
    description:
      'Quando o governo muda algum portal, o próprio aplicativo recebe o ajuste sem custo extra.',
  },
];

export interface SecurityItem {
  id: string;
  title: string;
  description: string;
}

export const SECURITY_ITEMS: SecurityItem[] = [
  {
    id: 'local-windows',
    title: '100% local no Windows',
    description:
      'Certificados A1 e A3, senhas e procurações ficam apenas na sua máquina.',
  },
  {
    id: 'antivirus-ativo',
    title: 'Antivírus sempre ativo',
    description:
      'Funciona com o Windows Defender e sua proteção ligados normalmente.',
  },
  {
    id: 'verificacao-independente',
    title: 'Verificação independente',
    description:
      'Cada versão publicada traz código SHA-256 e conferência pública no VirusTotal.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'O sistema envia meu certificado digital para a nuvem?',
    answer:
      'Não. O aplicativo roda 100% no seu computador e usa o certificado A1 ou A3 instalado no Windows, sem enviar senhas para servidores externos.',
  },
  {
    id: 'faq-2',
    question: 'Preciso trocar a Domínio, Questor ou Alterdata?',
    answer:
      'Não. Você mantém o seu sistema contábil atual e nós automatizamos apenas a emissão e o download manual dentro dos portais do governo.',
  },
  {
    id: 'faq-3',
    question: 'E quando os portais do governo mudarem de layout?',
    answer:
      'Nossa equipe atualiza a leitura dos portais e o próprio aplicativo recebe o ajuste automaticamente ao abrir, sem custo adicional.',
  },
  {
    id: 'faq-4',
    question: 'Como funciona o teste grátis de 5 CNPJs?',
    answer:
      'Baixe o instalador, abra o aplicativo e ative o teste em um clique para rodar todos os módulos em 5 CNPJs por 3 dias, sem cartão.',
  },
  {
    id: 'faq-5',
    question: 'Quais versões do Windows são compatíveis?',
    answer:
      'Funciona em Windows 10, Windows 11 e Windows Server de 64 bits com pelo menos 4 GB de memória RAM e certificado A1 ou A3 instalado.',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  price: string;
  period: string;
  comparisonNote?: string;
  description: string;
  ctaLabel: string;
  checkoutUrl: string;
  highlighted?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'mensal',
    name: 'Mensal',
    price: 'R$ 147',
    period: '/mês',
    description:
      'Acesso completo a todos os módulos, atualizações automáticas e suporte no WhatsApp.',
    ctaLabel: 'Assinar Mensal',
    checkoutUrl: 'https://invoice.infinitepay.io/plans/vertice_ia/50VwSIJd2w',
    highlighted: false,
  },
  {
    id: 'trimestral',
    name: 'Trimestral',
    badge: 'Mais escolhido',
    price: 'R$ 397',
    period: '/trimestre',
    comparisonNote: 'Equivale a R$ 132 por mês',
    description:
      'Acesso completo, atualizações contínuas e suporte prioritário no WhatsApp.',
    ctaLabel: 'Assinar Trimestral',
    checkoutUrl: 'https://invoice.infinitepay.io/plans/vertice_ia/Rkz8tJtTe9',
    highlighted: true,
  },
  {
    id: 'anual',
    name: 'Anual',
    badge: '2 meses grátis',
    price: 'R$ 1.470',
    period: '/ano',
    description:
      'Economia máxima com cobertura de atualizações de portais durante todo o ano.',
    ctaLabel: 'Assinar Anual',
    checkoutUrl: 'https://invoice.infinitepay.io/plans/vertice_ia/eWEv86jyQq',
    highlighted: false,
  },
];
