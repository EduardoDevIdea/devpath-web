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
    dica: 'Você gosta da ideia de construir a parte visual de sites e aplicativos? É tudo aquilo que a gente vê na tela e interage: botões, cores, menus, animações e o visual das páginas.',
  },
  'BACK-END': {
    icone: 'server',
    bgBadge: 'bg-indigo-50',
    textBadge: 'text-indigo-700',
    borderBadge: 'border-indigo-200',
    dica: 'Você tem curiosidade de saber como as coisas funcionam por dentro? Aqui você constrói o "cérebro" dos sites e aplicativos: faz o login funcionar, salva as informações com segurança e processa pagamentos e dados sem que o usuário veja.',
  },
  'FULL STACK': {
    icone: 'layers',
    bgBadge: 'bg-violet-50',
    textBadge: 'text-violet-700',
    borderBadge: 'border-violet-200',
    dica: 'Quer aprender a construir um site ou aplicativo inteiro por conta própria? Aqui você une o melhor dos dois mundos: cria tanto as telas que o usuário vê quanto o "cérebro" que faz tudo funcionar nos bastidores.',
  },
  MOBILE: {
    icone: 'smartphone',
    bgBadge: 'bg-emerald-50',
    textBadge: 'text-emerald-700',
    borderBadge: 'border-emerald-200',
    dica: ' Já imaginou criar seus próprios aplicativos? Essa área é para você colocar suas ideias na palma da mão das pessoas, criando apps práticos e rápidos para qualquer smartphone ou tablet.',
  },
  DESKTOP: {
    icone: 'monitor',
    bgBadge: 'bg-fuchsia-50',
    textBadge: 'text-fuchsia-700',
    borderBadge: 'border-fuchsia-200',
    dica: 'Quer criar os programas que a gente instala e usa direto no computador ou notebook? Essa área é para quem quer desenvolver programas instalados direto no computador, muito usados em empresas, escritórios, comércios e no dia a dia.',
  },
  'DADOS, IA E MACHINE LEARNING': {
    icone: 'database',
    bgBadge: 'bg-amber-50',
    textBadge: 'text-amber-700',
    borderBadge: 'border-amber-200',
    dica: 'Ensine computadores a pensar e prever resultados! Se você gosta de analisar informações, encontrar padrões e criar inteligências artificiais, esse é o seu caminho.',
  },
  'DEVOPS E DEVSECOPS': {
    icone: 'infinity',
    bgBadge: 'bg-cyan-50',
    textBadge: 'text-cyan-700',
    borderBadge: 'border-cyan-200',
    dica: 'Já pensou no que faz um site gigante nunca sair do ar, mesmo com milhões de pessoas usando ao mesmo tempo? Aqui você cuida dos servidores na nuvem, automatiza atualizações e protege o sistema contra falhas e invasões.',
  },
  'QA (QUALITY ASSURANCE) E TESTES': {
    icone: 'check-circle',
    bgBadge: 'bg-teal-50',
    textBadge: 'text-teal-700',
    borderBadge: 'border-teal-200',
    dica: 'Você é daquelas pessoas que sempre reparam quando um botão não funciona ou quando um aplicativo trava? Aqui você atua como um "detetive", testando sites e apps para encontrar erros e garantir que tudo funcione perfeitamente antes de chegar ao usuário.',
  },
  'SISTEMAS EMBARCADOS E IOT': {
    icone: 'cpu',
    bgBadge: 'bg-orange-50',
    textBadge: 'text-orange-700',
    borderBadge: 'border-orange-200',
    dica: 'Aqui você escreve códigos que dão vida a objetos físicos, ligando sensores, placas e aparelhos à internet. Se você quer unir código, sensores e objetos do dia a dia para criar dispositivos inteligentes, esse é o seu caminho.',
  },
  'JOGOS DIGITAIS': {
    icone: 'gamepad-2',
    bgBadge: 'bg-purple-50',
    textBadge: 'text-purple-700',
    borderBadge: 'border-purple-200',
    dica: 'Crie seus próprios jogos do zero! Se você quer programar personagens, fases, regras e transformar sua criatividade em diversão para celular, PC ou console, esse é o seu caminho.',
  },
  'SEGURANÇA DA INFORMAÇÃO': {
    icone: 'shield-check',
    bgBadge: 'bg-rose-50',
    textBadge: 'text-rose-700',
    borderBadge: 'border-rose-200',
    dica: 'Proteja sites, sistemas e dados contra invasores! Se você quer descobrir brechas de segurança, evitar golpes digitais e manter a internet mais segura, esse é o seu caminho.',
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
