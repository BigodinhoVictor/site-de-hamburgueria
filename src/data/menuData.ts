import petComboBoxImg from '../assets/images/pet_combo_box_1796748651945.jpg';
import petExpBoutiqueImg from '../assets/images/pet_exp_boutique_1796748650551.jpg';
import petExpGroomingImg from '../assets/images/pet_exp_grooming_1796748650596.jpg';
import petHeroSpaImg from '../assets/images/pet_hero_spa_1796748649654.jpg';
import petItemCollarImg from '../assets/images/pet_item_collar_1796748651512.jpg';

export type MenuCategory =
  | 'Todos os Destaques'
  | 'Banho & Spa'
  | 'Boutique & Enxoval'
  | 'Nutrição Natural'
  | 'Saúde & Bem-Estar';

export type MenuBadge =
  | 'Mais Pedido'
  | 'Assinatura da Casa'
  | 'Edição Limitada';

export interface MenuAddon {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Todos os Destaques'>;
  price: number;
  description: string;
  ingredients: string[];
  addons: MenuAddon[];
  image?: string;
  imageAlt?: string;
  artVariant?: 'elixir' | 'vet' | 'cama';
  badge?: MenuBadge;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Todos os Destaques',
  'Banho & Spa',
  'Boutique & Enxoval',
  'Nutrição Natural',
  'Saúde & Bem-Estar',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'banho-ozonio',
    name: 'Banho Terapêutico de Ozônio',
    category: 'Banho & Spa',
    price: 165.0,
    description:
      'Imersão em água ozonizada morna com xampu botânico de aveia e calêndula, hidratação de seda e secagem silenciosa sem gaiolas.',
    ingredients: [
      'Água purificada com ozônio calmante para pele sensível',
      'Xampu vegano de aveia coloidal e camomila',
      'Hidratação profunda com óleos vegetais prensados a frio',
      'Secagem manual de baixo ruído e corte higiênico das patas',
    ],
    addons: [
      { id: 'escovacao-dental', name: 'Escovação Dental Enzimática', price: 32.0 },
      { id: 'tosa-higienica', name: 'Acabamento Higiênico Completo', price: 45.0 },
      { id: 'leva-traz', name: 'Leva & Traz Climatizado (Ida e Volta)', price: 38.0 },
    ],
    image: petExpGroomingImg,
    imageAlt:
      'Profissional escovando cuidadosamente um cão Maltês branco com pente de latão em spa silencioso',
    badge: 'Assinatura da Casa',
  },
  {
    id: 'tosa-tesoura',
    name: 'Tosa na Tesoura & Visagismo',
    category: 'Banho & Spa',
    price: 220.0,
    description:
      'Corte autoral executado 100% na tesoura japonesa respeitando a anatomia da raça, o caimento dos fios e o conforto postural.',
    ingredients: [
      'Banho preparatório com desembaraçador de proteínas da seda',
      'Modelagem artesanal fio a fio sem uso de máquina',
      'Acabamento suave ao redor dos olhos e focinho',
      'Perfumação sutil com hidrolato natural sem álcool',
    ],
    addons: [
      { id: 'mascara-queratina', name: 'Máscara de Queratina Botânica', price: 48.0 },
      { id: 'unhas-patas', name: 'Corte & Lixamento de Unhas + Hidratação de Coxins', price: 28.0 },
      { id: 'ofuro-pet', name: 'Sessão Extra de Ofurô Relaxante (20 min)', price: 65.0 },
    ],
    image: petHeroSpaImg,
    imageAlt:
      'Poodle miniatura apricot recém-tosado na tesoura em estúdio escuro de iluminação quente',
    badge: 'Mais Pedido',
  },
  {
    id: 'coleira-couro-italiano',
    name: 'Coleira & Guia Couro Italiano',
    category: 'Boutique & Enxoval',
    price: 289.0,
    description:
      'Conjunto confeccionado à mão em couro bovino legítimo café com ferragens em latão maciço escovado e costura encerada de alta tração.',
    ingredients: [
      'Couro legítimo macio tratado com ceras vegetais',
      'Fivela e mosquetão em latão maciço antioxidante',
      'Guia trançada manualmente para pegada ergonômica',
      'Argola extra para pingente de identificação',
    ],
    addons: [
      { id: 'gravacao-medalha', name: 'Medalha em Latão com Gravação do Nome', price: 35.0 },
      { id: 'porta-saquinhos', name: 'Porta-Saquinhos em Couro Combinando', price: 58.0 },
      { id: 'caixa-presente', name: 'Embalagem Presente Atelier com Cartão', price: 22.0 },
    ],
    image: petItemCollarImg,
    imageAlt:
      'Coleira e guia trançada de couro legítimo café com fivelas em latão escovado sobre pedra escura',
    badge: 'Assinatura da Casa',
  },
  {
    id: 'bowl-salmao-funcional',
    name: 'Bowl Salmão, Mirtilo & Abóbora',
    category: 'Nutrição Natural',
    price: 49.9,
    description:
      'Refeição natural cozida a vapor sob formulação veterinária: lascas de salmão selvagem, abóbora cabotiá, mirtilos antioxidantes e ervas.',
    ingredients: [
      '180g de salmão rico em Ômega-3 natural',
      'Cubos de abóbora cabotiá cozidos lentamente no vapor',
      'Mirtilos frescos e salsa para saúde renal e pelagem',
      'Zero conservantes, corantes ou subprodutos industriais',
    ],
    addons: [
      { id: 'caldo-ossos', name: 'Caldo Funcional de Ossos (250ml)', price: 19.0 },
      { id: 'biscoitos-salmao', name: 'Pacote Biscoitos de Salmão Assados (150g)', price: 28.0 },
      { id: 'oleo-salmao', name: 'Dose Extra de Óleo de Salmão Prensado', price: 14.0 },
    ],
    image: petExpBoutiqueImg,
    imageAlt:
      'Tigela de cerâmica preta com salmão fresco cozido, mirtilos orgânicos e abóbora para cães',
    badge: 'Mais Pedido',
  },
  {
    id: 'elixir-botanico-seda',
    name: 'Elixir Botânico Lavanda & Seda',
    category: 'Boutique & Enxoval',
    price: 138.0,
    description:
      'Bruma finalizadora sem álcool em vidro âmbar com lavanda francesa, extrato de calêndula e pró-vitamina B5 para brilho imediato.',
    ingredients: [
      'Frasco em vidro âmbar 150ml com válvula névoa fina',
      'Fórmula 100% vegana testada dermatologicamente',
      'Neutralizador natural de odores sem parabenos',
      'Seguro para cães e gatos de pelagem sensível',
    ],
    addons: [
      { id: 'escova-faia', name: 'Escova de Madeira Faia & Pinos de Latão', price: 94.0 },
      { id: 'refil-botanico', name: 'Refil Econômico 200ml', price: 82.0 },
    ],
    artVariant: 'elixir',
    badge: 'Edição Limitada',
  },
  {
    id: 'checkup-preventivo-vet',
    name: 'Check-up Preventivo & Vacinas',
    category: 'Saúde & Bem-Estar',
    price: 260.0,
    description:
      'Consulta clínica integrativa em consultório silencioso livre de odores hospitalares, com avaliação nutricional e protocolo vacinal importado.',
    ingredients: [
      'Atendimento sem pressa (50 min) com médica-veterinária',
      'Avaliação cardiológica, dermatológica e odontológica',
      'Revisão completa da carteira de vacinação e vermífugo',
      'Plano alimentar personalizado entregue impresso e digital',
    ],
    addons: [
      { id: 'painel-exames', name: 'Hemograma & Perfil Bioquímico Completo', price: 145.0 },
      { id: 'microchip-iso', name: 'Microchipagem Padrão Internacional ISO', price: 110.0 },
    ],
    artVariant: 'vet',
  },
];

export const COMBO_RITUAL: MenuItem = {
  id: 'kit-spa-enxoval',
  name: 'Kit Spa & Enxoval Atelier Completo',
  category: 'Boutique & Enxoval',
  price: 349.0,
  description:
    '1 Sessão de Banho Terapêutico de Ozônio + Elixir Botânico Lavanda & Seda + Manta em Cashmere Touch + Biscoitos de Salmão + Medalha Gravada.',
  ingredients: [
    'Voucher completo de Banho Terapêutico de Ozônio',
    'Elixir Botânico em vidro âmbar (150ml)',
    'Manta hipoalergênica + Biscoitos artesanais + Medalha em latão',
  ],
  addons: [
    { id: 'upgrade-tosa-kit', name: 'Upgrade para Tosa na Tesoura', price: 55.0 },
    { id: 'leva-traz-kit', name: 'Incluir Leva & Traz Climatizado', price: 38.0 },
  ],
  image: petComboBoxImg,
  imageAlt:
    'Caixa presenteável Atelier Paw com manta macia, bruma botânica em vidro âmbar, petiscos de salmão e medalha em latão',
};

export const EXPERIENCE_PILLARS = [
  {
    index: '01.',
    title: 'SPA LIVRE DE GAIOLAS',
    description:
      'Salas individuais com acústica suave, iluminação amena e manejo sem contenções.',
  },
  {
    index: '02.',
    title: 'BOTÂNICA & NUTRIÇÃO',
    description:
      'Cosméticos veganos de grau dermatológico e refeições naturais formuladas por nutrólogos.',
  },
  {
    index: '03.',
    title: 'LEVA & TRAZ CLIMATIZADO',
    description:
      'Transporte exclusivo com caixas esterilizadas, ar-condicionado e aviso ao tutor.',
  },
];

export const RITUAL_STEPS = [
  {
    numeral: '01',
    title: 'Acolhimento Silencioso',
    description:
      'Recebemos cada cão ou gato em sala tranquila para avaliar pele, pelagem e humor antes de iniciar o ritual de cuidados.',
  },
  {
    numeral: '02',
    title: 'Água Ozonizada & Botânica',
    description:
      'Imersão em água morna purificada com ozônio e ativos naturais de aveia e calêndula, livres de sulfatos e fragrâncias artificiais.',
  },
  {
    numeral: '03',
    title: 'Acabamento na Tesoura',
    description:
      'Secagem de baixa vibração seguida por modelagem manual fio a fio para preservar a saúde da pele e o caimento da pelagem.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'O Bento costumava voltar estressado de outros pet shops, mas no Atelier Paw ele entra abanando o rabo. A pelagem fica sedosa por semanas e o banho sem gaiolas muda tudo.',
    author: 'Mariana Cavalcanti',
    source: 'Tutora do Bento (Maltês) · Jardins',
  },
  {
    quote:
      'A dieta natural de salmão melhorou visivelmente o brilho do pelo da Amora, e o conjunto de coleira e guia em couro italiano tem acabamento impecável.',
    author: 'Rafael Nogueira',
    source: 'Tutor da Amora (Golden Retriever) · Google',
  },
  {
    quote:
      'A tosa na tesoura respeitou perfeitamente o caimento natural do Oliver e o atendimento veterinário sem odores de clínica deixou ele super calmo.',
    author: 'Helena Vasques',
    source: 'Tutora do Oliver (Poodle Toy) · Google',
  },
];

export const MARQUEE_ITEMS = [
  'BANHO DE OZÔNIO',
  '100% SEM GAIOLAS',
  'TOSA NA TESOURA',
  'NUTRIÇÃO NATURAL',
  'BOUTIQUE EM COURO',
  'CUIDADO INTEGRATIVO',
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
