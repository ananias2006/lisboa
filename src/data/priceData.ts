export type PriceTabId = 'hair' | 'estetica' | 'todos';

export interface PriceEntry {
  name: string;
  price: string;
  subgroup?: string;
}

export interface PriceCategory {
  id: string;
  title: string;
  items: PriceEntry[];
  note?: string;
  fullWidth?: boolean;
}

export const HAIR_PRICES: PriceCategory[] = [
  {
    id: 'cortes',
    title: 'Cortes',
    items: [
      { name: 'Corte feminino', price: 'a partir de €25' },
      { name: 'Corte masculino', price: 'a partir de €15' },
      { name: 'Corte infantil', price: 'a partir de €12' },
      { name: 'Corte + finalização', price: 'a partir de €35' },
    ],
  },
  {
    id: 'coloracao',
    title: 'Coloração',
    items: [
      { name: 'Coloração raiz', price: 'a partir de €35' },
      { name: 'Coloração global', price: 'a partir de €50' },
      { name: 'Tonalização', price: 'a partir de €25' },
      { name: 'Correção de cor', price: 'sob avaliação' },
    ],
  },
  {
    id: 'mechas',
    title: 'Mechas & Iluminação',
    items: [
      { name: 'Luzes parciais', price: 'a partir de €45' },
      { name: 'Luzes completas', price: 'a partir de €70' },
      { name: 'Balayage', price: 'a partir de €90' },
      { name: 'Morena iluminada', price: 'a partir de €100' },
    ],
  },
  {
    id: 'tratamentos',
    title: 'Tratamentos',
    items: [
      { name: 'Hidratação', price: 'a partir de €15' },
      { name: 'Nutrição', price: 'a partir de €20' },
      { name: 'Reconstrução', price: 'a partir de €25' },
      { name: 'Cronograma capilar', price: 'a partir de €60' },
    ],
  },
  {
    id: 'finalizacao',
    title: 'Finalização',
    items: [
      { name: 'Brushing', price: 'a partir de €15' },
      { name: 'Ondas / Babyliss', price: 'a partir de €25' },
      { name: 'Penteado', price: 'a partir de €40' },
    ],
  },
  {
    id: 'tratamento-forma',
    title: 'Tratamento de Forma',
    items: [
      { name: 'Alisamento progressiva orgânica', price: 'a partir de €80' },
      { name: 'Alisamento progressivo com formol', price: 'a partir de €100' },
    ],
  },
  {
    id: 'extensao-capilar',
    title: 'Extensão Capilar (Mega Hair)',
    fullWidth: true,
    items: [
      { name: 'Cápsula de queratina', price: 'sob avaliação' },
      { name: 'Ponto americano', price: 'sob avaliação' },
    ],
    note: 'Os valores dos serviços de extensão capilar são personalizados de acordo com a técnica e a necessidade da cliente.',
  },
];

export const ESTETICA_PRICES: PriceCategory[] = [
  {
    id: 'unhas',
    title: 'Unhas',
    items: [
      { name: 'Manicure express (sem esmaltação)', price: '€12' },
      { name: 'Manicure simples com esmaltação normal', price: '€15' },
      { name: 'Manicure gelinho', price: '€18' },
      { name: 'Troca de verniz normal (mãos)', price: '€12' },
      { name: 'Alongamento de unhas em gel', price: '€30' },
      { name: 'Alongamento de unhas em acrigel', price: '€35' },
      { name: 'Manutenção de alongamento', price: '€25' },
      { name: 'Nail arts', price: 'a partir de €3' },
    ],
  },
  {
    id: 'pes',
    title: 'Pés',
    items: [
      { name: 'Pedicure express (sem esmaltação)', price: '€16' },
      { name: 'Pedicure simples com esmaltação normal', price: '€19' },
      { name: 'Pedicure gelinho', price: '€21' },
      { name: 'Pedicure premium', price: '€21' },
      { name: 'Esfoliação dos pés', price: '€30' },
      { name: 'Pedicure premium (com spa)', price: '€25' },
      { name: 'Troca de verniz normal (pés)', price: '€12' },
    ],
  },
  {
    id: 'depilacao-cera',
    title: 'Depilação a Cera',
    items: [
      { name: 'Perna completa', price: '€25' },
      { name: 'Meia perna', price: '€15' },
      { name: 'Virilha completa', price: '€27' },
      { name: 'Virilha simples', price: '€20' },
      { name: 'Buço', price: '€5' },
      { name: 'Axila', price: '€12' },
      { name: 'Sobrancelha', price: '€12' },
      { name: 'Design de sobrancelha', price: '€10' },
      { name: 'Sobrancelha com henna', price: '€18' },
    ],
  },
  {
    id: 'depilacao-laser',
    title: 'Depilação a Laser',
    items: [
      { name: 'Rosto completo', price: '€25', subgroup: 'Rosto' },
      { name: 'Buço', price: '€10', subgroup: 'Rosto' },
      { name: 'Barba (masculino)', price: '€25', subgroup: 'Rosto' },
      { name: 'Axila — Mulher', price: '€15', subgroup: 'Corpo' },
      { name: 'Axila — Homem', price: '€20', subgroup: 'Corpo' },
      { name: 'Braço (M ou H)', price: '€25', subgroup: 'Corpo' },
      { name: 'Perna — Canela', price: '€20', subgroup: 'Corpo' },
      { name: 'Perna completa — Mulher', price: '€35', subgroup: 'Corpo' },
      { name: 'Perna completa — Homem', price: '€45', subgroup: 'Corpo' },
      { name: 'Costas', price: '€30', subgroup: 'Corpo' },
      { name: 'Tórax', price: '€30', subgroup: 'Corpo' },
    ],
  },
  {
    id: 'cilios',
    title: 'Extensão de Cílios',
    items: [
      { name: 'Fio a Fio — Efeito Molhado', price: '€35', subgroup: 'Fio a Fio — Efeito Molhado' },
      { name: 'Volume Brasileiro', price: '€35', subgroup: 'Fio a Fio — Efeito Molhado' },
      { name: 'Volume Egípcio / Capping Brasileiro', price: '€40', subgroup: 'Fio a Fio — Efeito Molhado' },
      { name: 'Volume 8D & Fox Eyes', price: '€45', subgroup: 'Fio a Fio — Efeito Molhado' },
      { name: 'Fio a Fio / Volume Brasileiro', price: '€30', subgroup: 'Manutenção (até 21 dias)' },
      { name: 'Volume Egípcio / Capping', price: '€35', subgroup: 'Manutenção (até 21 dias)' },
      { name: 'Volume 8D & Fox Eyes', price: '€40', subgroup: 'Manutenção (até 21 dias)' },
      { name: 'Remoção de Extensão', price: '€10', subgroup: 'Serviços Adicionais' },
    ],
  },
  {
    id: 'massagens',
    title: 'Massagens',
    items: [
      { name: 'Drenagem linfática', price: 'a partir de €40' },
      { name: 'Massagem modeladora', price: 'a partir de €40' },
      { name: 'Massagem pós-operatório', price: 'sob avaliação' },
    ],
  },
  {
    id: 'tratamentos-pele',
    title: 'Tratamentos de Pele',
    items: [
      { name: 'Microagulhamento', price: '€60' },
      { name: 'Limpeza de pele', price: 'a partir de €30' },
      { name: 'Fototerapia', price: '€50' },
      { name: 'Peeling', price: 'a partir de €60' },
      { name: 'Tratamento de reflux (rosto completo)', price: '€130' },
    ],
  },
  {
    id: 'hifu',
    title: 'HIFU (Ultrassom Microfocado)',
    items: [
      { name: 'HIFU de papada', price: '€90' },
      { name: 'HIFU — Abdómen (área completa)', price: '€230' },
      { name: 'HIFU — Colo', price: '€120' },
      { name: 'HIFU — Culote', price: '€150' },
      { name: 'HIFU — Vagina', price: '€85' },
    ],
  },
];

export const PRICE_NOTES = [
  'Valores podem variar conforme comprimento, volume, avaliação e necessidades individuais.',
  'Serviços técnicos exigem avaliação prévia.',
  'Agendamentos mediante confirmação.',
  'Trabalhamos com produtos de alta qualidade e tecnologia avançada.',
  'Atendimento apenas com hora marcada. Pontualidade garante melhor resultado.',
] as const;
