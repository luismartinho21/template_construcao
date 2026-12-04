export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Construção Civil' | 'Remodelações' | 'Armazéns & Coberturas';
  location: string;
  area: string;
  duration: string;
  summary: string;
  specs: string[];
  image: string;
}

export interface SiteData {
  company: {
    name: string;
    shortName: string;
    heroBadge: string;
    tagline: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappBase: string;
    email: string;
    website: string;
    instagram: string;
    instagramHref: string;
    address: string;
    postalCode: string;
    region: string;
  };
  simulatorRates: {
    Residencial: { Remodelação: [number, number]; Construção: [number, number] };
    Comercial: { Remodelação: [number, number]; Construção: [number, number] };
    Armazém: { Remodelação: [number, number]; Construção: [number, number] };
  };
  services: ServiceItem[];
  projects: ProjectItem[];
}

export const METRICS = [
  { value: '+15', label: 'Anos de Experiência', key: 'experience' },
  { value: '35+', label: 'Especialistas em Obra', key: 'team' },
  { value: '480+', label: 'Obras Entregues', key: 'projects' },
  { value: '99%', label: 'Clientes Satisfeitos', key: 'clients' },
  { value: 'Todo o País', label: 'Cobertura Nacional', key: 'coverage' },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Briefing & Visita ao Local',
    description:
      'Ouvimos os seus objetivos, analisamos o terreno ou imóvel e levantamos todas as necessidades técnicas.',
  },
  {
    step: '02',
    title: 'Orçamento & Cronograma',
    description:
      'Entregamos um caderno de encargos transparente com mapa de quantidades, materiais e datas de entrega.',
  },
  {
    step: '03',
    title: 'Gestão & Execução de Obra',
    description:
      'Acompanhamento semanal com direção de obra dedicada, controlo de qualidade e comunicação direta.',
  },
  {
    step: '04',
    title: 'Chave-na-Mão & Garantia',
    description:
      'Vistoria final rigorosa, entrega pronta a habitar ou operar e garantia contratual pós-obra.',
  },
];

export const DEFAULT_SITE_DATA: SiteData = {
  company: {
    name: 'Vértice Obra & Construções, Lda.',
    shortName: 'Vértice Obra',
    heroBadge: 'CONSTRUÇÃO MODERNA & EFICIENTE',
    tagline: 'Arquitetura funcional, execução rigorosa e prazos cumpridos em cada metro quadrado.',
    phoneDisplay: '+351 910 000 000',
    phoneHref: 'tel:+351910000000',
    whatsappBase: 'https://wa.me/351910000000',
    email: 'geral@verticeobra.pt',
    website: 'www.verticeobra.pt',
    instagram: '@verticeobra.pt',
    instagramHref: 'https://instagram.com/verticeobra.pt',
    address: 'Av. da Boavista, N.º 450',
    postalCode: '4100-126 Porto',
    region: 'Atuação Nacional — Porto, Lisboa, Centro e Algarve',
  },
  simulatorRates: {
    Residencial: {
      Remodelação: [520, 840],
      Construção: [1150, 1650],
    },
    Comercial: {
      Remodelação: [480, 790],
      Construção: [980, 1450],
    },
    Armazém: {
      Remodelação: [260, 420],
      Construção: [490, 760],
    },
  },
  services: [
    {
      id: 'construcao-civil',
      badge: 'Arquitetura & Obra',
      title: 'Moradias Contemporâneas',
      subtitle: 'Construção de Raiz Chave-na-Mão',
      description:
        'Projetamos e construímos habitações modernas de elevada eficiência energética, com linhas limpas, grandes vãos envidraçados e acompanhamento integral.',
      highlights: [
        'Estruturas em betão armado ou LSF certificadas',
        'Eficiência energética classe A+ e pré-instalação solar',
        'Acompanhamento de licenciamentos e especialidades',
        'Relatórios semanais de progresso de obra',
      ],
      image: './images/hero-roof.jpg',
    },
    {
      id: 'remodelacoes',
      badge: 'Design & Renovação',
      title: 'Remodelações Residenciais & Lojas',
      subtitle: 'Apartamentos, Escritórios & Showrooms',
      description:
        'Transformamos interiores antigos em espaços luminosos, ergonómicos e atualizados, combinando carpintaria à medida, iluminação técnica e materiais nobres.',
      highlights: [
        'Cozinhas open-space e casas de banho minimalistas',
        'Pavimentos vinílicos, madeira natural e microcimento',
        'Adaptação de espaços comerciais e clínicas',
        'Isolamento acústico e térmico interior/exterior',
      ],
      image: './images/service-renovation.jpg',
    },
    {
      id: 'reabilitacao',
      badge: 'Eficiência Térmica',
      title: 'Coberturas, Fachadas & Impermeabilização',
      subtitle: 'Proteção Estrutural & Capoto (ETICS)',
      description:
        'Soluções definitivas contra infiltrações e perdas térmicas em edifícios habitacionais e condomínios, valorizando o imóvel e reduzindo custos energéticos.',
      highlights: [
        'Revestimento térmico exterior (ETICS / Capoto)',
        'Substituição de coberturas com isolamento de alta densidade',
        'Impermeabilização de terraços e fachadas',
        'Garantia técnica de estanquidade',
      ],
      image: './images/service-sandwich.jpg',
    },
    {
      id: 'armazens',
      badge: 'Logística & Indústria',
      title: 'Espaços Industriais & Logísticos',
      subtitle: 'Naves, Oficinas & Escritórios Integrados',
      description:
        'Execução rápida de pavilhões industriais e zonas técnicas com estruturas metálicas otimizadas, cais de carga e áreas administrativas modernas.',
      highlights: [
        'Estruturas metálicas de grande vão livre',
        'Coberturas preparadas para painéis fotovoltaicos',
        'Pavimentos industriais de alta resistência',
        'Cumprimento rigoroso de prazos de operação',
      ],
      image: './images/project-pavilion.jpg',
    },
  ],
  projects: [
    {
      id: 'moradia-porto',
      title: 'Villa Horizonte — Moradia T4 Contemporânea',
      category: 'Construção Civil',
      location: 'Foz do Douro, Porto',
      area: '310 m²',
      duration: '11 Meses',
      summary:
        'Construção de raiz com fachada ventilada branca, grandes vãos em alumínio de corte térmico, piscina exterior e certificação energética A+.',
      specs: ['Classe A+', 'Chave-na-Mão', '310 m²'],
      image: './images/hero-roof.jpg',
    },
    {
      id: 'hub-aveiro',
      title: 'Centro Logístico & Showroom Modular',
      category: 'Armazéns & Coberturas',
      location: 'Aveiro',
      area: '1.850 m²',
      duration: '12 Semanas',
      summary:
        'Nave industrial com estrutura metálica galvanizada, cobertura preparada para energia solar, cais niveladores e zona de showroom envidraçada.',
      specs: ['Estrutura Metálica', 'Pronto a Solar', '1.850 m²'],
      image: './images/project-pavilion.jpg',
    },
    {
      id: 'apartamento-lisboa',
      title: 'Apartamento T3 Open-Space & Terraço',
      category: 'Remodelações',
      location: 'Parque das Nações, Lisboa',
      area: '145 m²',
      duration: '7 Semanas',
      summary:
        'Remodelação integral com demolição de divisórias, cozinha com ilha em pedra natural, iluminação LED embutida e pavimento em carvalho.',
      specs: ['Open-Space', 'Carpintaria à Medida', '7 Semanas'],
      image: './images/service-renovation.jpg',
    },
    {
      id: 'cobertura-braga',
      title: 'Renovação Térmica de Cobertura & Fachada',
      category: 'Armazéns & Coberturas',
      location: 'Braga',
      area: '960 m²',
      duration: '5 Semanas',
      summary:
        'Substituição integral de cobertura industrial com painel isolado de 60mm, substituição de caleiras e tratamento térmico de fachada.',
      specs: ['Isolamento 60mm', 'Estanquidade Total', '5 Semanas'],
      image: './images/service-sandwich.jpg',
    },
  ],
};

// Backwards-compatible named exports
export const COMPANY_INFO = DEFAULT_SITE_DATA.company;
export const SERVICES = DEFAULT_SITE_DATA.services;
export const PROJECTS = DEFAULT_SITE_DATA.projects;
