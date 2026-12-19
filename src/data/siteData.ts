export type ServiceIconKey = 'scissors' | 'strands' | 'diamond' | 'brush' | 'star';

export interface ServiceItem {
  id: string;
  shortLabel: string;
  title: string;
  icon: ServiceIconKey;
  description: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  objectPosition?: string;
}

export interface SpecialtyPillar {
  id: string;
  kicker: string;
  title: string;
  description: string;
  details: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const BRAND = {
  name: 'Espaço Gilmara Sena',
  shortName: 'Gilmara Sena',
  specialty: 'Hair Stylist',
  location: 'Alameda, Lisboa, Portugal',
  appointmentNote: 'Atendimento com hora marcada',
  heroKicker: 'Beleza · Elegância · Transformação',
  heroSubheadline:
    'Transformações personalizadas que revelam sua melhor versão. Beleza, elegância e cuidado em cada detalhe.',
  signaturePhrase: 'Mais do que transformar cabelos, valorizamos a sua essência.',
  videoSrc: '/assets/aistudio/sem_dar_zoom_00185e3c_3706cf1b.mp4',
  heroPoster: '/assets/site/hero-poster.jpg',
  salonImage: '/assets/site/salon.jpg',
  portraitImage: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.57_7b38c129.jpeg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'servicos', label: 'Serviços', href: '#servicos' },
  { id: 'sobre', label: 'Sobre', href: '#sobre' },
  { id: 'galeria', label: 'Galeria', href: '#galeria' },
  { id: 'especialidades', label: 'Especialidades', href: '#especialidades' },
  { id: 'contato', label: 'Contato', href: '#contato' },
];

export const HERO_FEATURES = [
  {
    id: 'atendimento',
    icon: 'diamond' as const,
    label: 'Atendimento Exclusivo',
  },
  {
    id: 'tecnicas',
    icon: 'scissors' as const,
    label: 'Mega Hair & Loiros',
  },
  {
    id: 'lisboa',
    icon: 'star' as const,
    label: 'Alameda, Lisboa',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'loiros',
    shortLabel: 'Loiros de Luxo',
    title: 'Loiros de Luxo',
    icon: 'scissors',
    description:
      'Técnicas sob medida para iluminar o visual com sofisticação, respeitando a saúde e a harmonia de cada fio.',
    highlights: [
      'Loiros dourados',
      'Loiros de mel',
      'Loiros bege',
      'Raiz esfumada',
      'Loiro global',
      'Morena iluminada',
      'Mechas personalizadas',
    ],
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação para Loiros de Luxo no Espaço Gilmara Sena em Lisboa.',
  },
  {
    id: 'mega-hair',
    shortLabel: 'Mega Hair Premium',
    title: 'Mega Hair Premium',
    icon: 'strands',
    description:
      'Transformações capilares com foco em naturalidade, elegância, harmonia e acabamento sofisticado.',
    highlights: [
      'Avaliação personalizada',
      'Integração natural',
      'Volume e comprimento',
      'Acabamento sofisticado',
    ],
    whatsappMessage:
      'Olá! Gostaria de informações e agendamento para Mega Hair Premium no Espaço Gilmara Sena.',
  },
  {
    id: 'cabelo',
    shortLabel: 'Cabelo & Mechas',
    title: 'Cabelo & Cuidados',
    icon: 'diamond',
    description:
      'Serviços capilares pensados para preservar brilho, movimento e elegância em todas as ocasiões.',
    highlights: ['Cabelo', 'Morena iluminada', 'Mechas personalizadas', 'Raiz esfumada'],
    whatsappMessage:
      'Olá! Gostaria de marcar um horário para cuidados de cabelo no Espaço Gilmara Sena.',
  },
  {
    id: 'olhar',
    shortLabel: 'Sobrancelhas & Pestanas',
    title: 'Sobrancelhas & Pestanas',
    icon: 'brush',
    description:
      'Cuidado delicado para valorizar a expressão natural do rosto com precisão e leveza.',
    highlights: ['Sobrancelhas', 'Pestanas'],
    whatsappMessage:
      'Olá! Gostaria de saber disponibilidade para Sobrancelhas e Pestanas no Espaço Gilmara Sena.',
  },
  {
    id: 'estetica',
    shortLabel: 'Unhas, Laser & Massagem',
    title: 'Estética & Bem-Estar',
    icon: 'star',
    description:
      'Um espaço completo na Alameda para cuidar de si dos cabelos ao bem-estar em um só lugar.',
    highlights: ['Unhas', 'Depilação', 'Laser', 'Massagem'],
    whatsappMessage:
      'Olá! Gostaria de informações sobre Unhas, Depilação, Laser e Massagem no Espaço Gilmara Sena.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    image:
      '/assets/aistudio/SaveClip.App_906940217_18651974782031795_1579233664008079735_n_1e123baf.jpg',
    alt: 'Loiro de Luxo com ondas volumosas no Espaço Gilmara Sena',
    title: 'Loiro de Luxo',
    subtitle: 'Luminosidade, movimento e acabamento sofisticado',
    objectPosition: '50% 18%',
  },
  {
    id: 'g2',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.58_01d39976.jpeg',
    alt: 'Morena iluminada com ondas douradas marcadas',
    title: 'Morena Iluminada',
    subtitle: 'Contraste suave em tons dourados e mel',
    objectPosition: '50% 18%',
  },
  {
    id: 'g3',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.58__2__787df5e9.jpeg',
    alt: 'Cabelo longo iluminado com mechas em tom de mel',
    title: 'Loiro de Mel',
    subtitle: 'Mechas personalizadas com transição natural',
    objectPosition: '50% 35%',
  },
  {
    id: 'g4',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.58__1__518d6597.jpeg',
    alt: 'Unhas em gel pretas com detalhe prateado',
    title: 'Unhas em Gel',
    subtitle: 'Acabamento elegante e cuidado nos detalhes',
    objectPosition: '50% 50%',
  },
  {
    id: 'g5',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.59_b645b90e.jpeg',
    alt: 'Unhas em gel vermelhas com brilho e nail art delicada',
    title: 'Nail Art Exclusiva',
    subtitle: 'Design delicado e acabamento impecável',
    objectPosition: '50% 50%',
  },
  {
    id: 'g6',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.59__1__67338f10.jpeg',
    alt: 'Paleta de Mega Hair Premium em tons loiros B10/613, B6/10, B10/61 e B3/9',
    title: 'Mega Hair — Tons Loiros',
    subtitle: 'Seleção personalizada em B10/613 · B6/10 · B10/61 · B3/9',
    objectPosition: '50% 42%',
  },
  {
    id: 'g7',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.59__2__77720fa4.jpeg',
    alt: 'Paleta de Mega Hair Premium em tons castanhos iluminados P1B/4, P2/5, P2/9, P2/6 e 6/10',
    title: 'Mega Hair — Castanhos',
    subtitle: 'Nuances naturais em P1B/4 · P2/5 · P2/9 · P2/6 · 6/10',
    objectPosition: '50% 48%',
  },
];

export const SPECIALTY_PILLARS: SpecialtyPillar[] = [
  {
    id: 'loiros-luxo',
    kicker: 'Especialidade',
    title: 'Loiros de Luxo',
    description:
      'Loiros dourados, de mel, bege, raiz esfumada, loiro global, morena iluminada e mechas personalizadas.',
    details: ['Dourados · Mel · Bege', 'Raiz esfumada · Loiro global'],
    ctaLabel: 'Converse com nossa equipe',
    whatsappMessage:
      'Olá! Gostaria de conversar sobre Loiros de Luxo no Espaço Gilmara Sena em Lisboa.',
  },
  {
    id: 'mega-hair-premium',
    kicker: 'Assinatura',
    title: 'Mega Hair Premium',
    description:
      'Transformações capilares com foco em naturalidade, elegância, harmonia e acabamento sofisticado.',
    details: ['Naturalidade e harmonia', 'Acabamento sofisticado'],
    ctaLabel: 'Agende sua transformação',
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação de Mega Hair Premium no Espaço Gilmara Sena.',
  },
  {
    id: 'outros-servicos',
    kicker: 'Beleza Completa',
    title: 'Cuidado em Cada Detalhe',
    description:
      'Atendimento completo em um ambiente exclusivo na Alameda, Lisboa, para realçar sua beleza por inteiro.',
    details: ['Cabelo · Sobrancelhas · Pestanas', 'Unhas · Depilação · Laser · Massagem'],
    ctaLabel: 'Marque seu horário',
    whatsappMessage:
      'Olá! Gostaria de marcar um horário no Espaço Gilmara Sena na Alameda, Lisboa.',
  },
];
