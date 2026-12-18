export interface AreaUiMeta {
  icone: string;
  bgBadge: string;
  textBadge: string;
  borderBadge: string;
  dica: string;
}

const AREA_UI_DEFAULTS: Record<string, AreaUiMeta> = {
  'FRONT-END': {
    icone: 'layout',
    bgBadge: 'bg-sky-50',
    textBadge: 'text-sky-700',
    borderBadge: 'border-sky-200',
    dica: 'Deseja criar interfaces visuais e da interação com o usuário em sites e sistemas?',
  },
  'BACK-END': {
    icone: 'server',
    bgBadge: 'bg-indigo-50',
    textBadge: 'text-indigo-700',
    borderBadge: 'border-indigo-200',
    dica: 'Deseja focar nas regras de negócio, na lógica por detrás dos panos que faz um sistema solucionar algum problema?',
  },
  'FULL STACK': {
    icone: 'layers',
    bgBadge: 'bg-violet-50',
    textBadge: 'text-violet-700',
    borderBadge: 'border-violet-200',
    dica: 'Quer dominar tanto a interface visual quanto a lógica do servidor e banco de dados, construindo aplicações completas de ponta a ponta?',
  },
  MOBILE: {
    icone: 'smartphone',
    bgBadge: 'bg-emerald-50',
    textBadge: 'text-emerald-700',
    borderBadge: 'border-emerald-200',
    dica: 'Tem interesse em criar aplicativos nativos ou multiplataforma para smartphones e tablets Android e iOS?',
  },
  DESKTOP: {
    icone: 'monitor',
    bgBadge: 'bg-fuchsia-50',
    textBadge: 'text-fuchsia-700',
    borderBadge: 'border-fuchsia-200',
    dica: 'Quer desenvolver aplicativos desktop nativos ou multiplataforma para Windows, macOS e Linux?',
  },
  'DADOS, IA E MACHINE LEARNING': {
    icone: 'database',
    bgBadge: 'bg-amber-50',
    textBadge: 'text-amber-700',
    borderBadge: 'border-amber-200',
    dica: 'Gosta de analisar informações, construir pipelines de dados ou criar modelos inteligentes de Machine Learning e IA?',
  },
  'DEVOPS E DEVSECOPS': {
    icone: 'infinity',
    bgBadge: 'bg-cyan-50',
    textBadge: 'text-cyan-700',
    borderBadge: 'border-cyan-200',
    dica: 'Quer automatizar entregas, gerenciar servidores na nuvem, containers e garantir que sistemas rodem com alta disponibilidade?',
  },
  'QA (QUALITY ASSURANCE) E TESTES': {
    icone: 'check-circle',
    bgBadge: 'bg-teal-50',
    textBadge: 'text-teal-700',
    borderBadge: 'border-teal-200',
    dica: 'Tem olhar crítico para encontrar falhas, automatizar testes e garantir a qualidade e confiabilidade do software?',
  },
  'SISTEMAS EMBARCADOS E IOT': {
    icone: 'cpu',
    bgBadge: 'bg-orange-50',
    textBadge: 'text-orange-700',
    borderBadge: 'border-orange-200',
    dica: 'Quer programar dispositivos conectados, sensores, microcontroladores e integrar software diretamente com hardware?',
  },
  'JOGOS DIGITAIS': {
    icone: 'gamepad-2',
    bgBadge: 'bg-purple-50',
    textBadge: 'text-purple-700',
    borderBadge: 'border-purple-200',
    dica: 'Sonha em desenvolver mecânicas, física, mundos interativos e experiências envolventes para videogames?',
  },
  'SEGURANÇA DA INFORMAÇÃO': {
    icone: 'shield-check',
    bgBadge: 'bg-rose-50',
    textBadge: 'text-rose-700',
    borderBadge: 'border-rose-200',
    dica: 'Deseja proteger sistemas, redes e dados contra ataques cibernéticos, analisando vulnerabilidades e garantindo a defesa digital?',
  },
};

export function normalizeText(value: string): string {
  return (value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .trim();
}

export function getAreaUi(nome: string, descricao: string): AreaUiMeta {
  const normalized = normalizeText(nome);

  if (normalized.includes('FRONT')) return AREA_UI_DEFAULTS['FRONT-END'];
  if (normalized.includes('BACK')) return AREA_UI_DEFAULTS['BACK-END'];
  if (normalized.includes('FULL')) return AREA_UI_DEFAULTS['FULL STACK'];
  if (normalized.includes('MOBILE')) return AREA_UI_DEFAULTS['MOBILE'];
  if (normalized.includes('DESKTOP') || normalized.includes('WPF') || normalized.includes('WINUI')) {
    return AREA_UI_DEFAULTS['DESKTOP'];
  }
  if (
    normalized.includes('DADOS') ||
    normalized.includes('MACHINE') ||
    normalized.includes('LEARNING') ||
    normalized.includes('IA')
  ) {
    return AREA_UI_DEFAULTS['DADOS, IA E MACHINE LEARNING'];
  }
  if (normalized.includes('DEVOPS') || normalized.includes('DEVSECOPS')) {
    return AREA_UI_DEFAULTS['DEVOPS E DEVSECOPS'];
  }
  if (normalized.includes('QA') || normalized.includes('QUALITY') || normalized.includes('TESTE')) {
    return AREA_UI_DEFAULTS['QA (QUALITY ASSURANCE) E TESTES'];
  }
  if (normalized.includes('EMBARCAD') || normalized.includes('IOT')) {
    return AREA_UI_DEFAULTS['SISTEMAS EMBARCADOS E IOT'];
  }
  if (normalized.includes('JOGO') || normalized.includes('GAME')) {
    return AREA_UI_DEFAULTS['JOGOS DIGITAIS'];
  }
  if (
    normalized.includes('SEGURANCA') ||
    normalized.includes('APPSEC') ||
    normalized.includes('CIBER')
  ) {
    return AREA_UI_DEFAULTS['SEGURANÇA DA INFORMAÇÃO'];
  }

  return {
    icone: 'layers',
    bgBadge: 'bg-indigo-50',
    textBadge: 'text-indigo-700',
    borderBadge: 'border-indigo-200',
    dica: descricao,
  };
}
