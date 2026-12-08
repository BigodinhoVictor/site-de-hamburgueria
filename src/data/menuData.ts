export type MenuCategory =
  | 'Todos os Destaques'
  | 'Burgers & Brasa'
  | 'Pratos & Porções'
  | 'Açaí & Sobremesas'
  | 'Drinks & Bebidas';

export type MenuBadge =
  | 'Mais Pedido'
  | 'Assinatura do Chef'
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
  artVariant?: 'gelato' | 'negroni' | 'coldbrew';
  badge?: MenuBadge;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Todos os Destaques',
  'Burgers & Brasa',
  'Pratos & Porções',
  'Açaí & Sobremesas',
  'Drinks & Bebidas',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'brasa-dry-aged',
    name: 'Brasa Dry-Aged 21 Dias',
    category: 'Burgers & Brasa',
    price: 54.9,
    description:
      'Blend de peito e acém maturado a seco por 21 dias, crosta de queijo gruyère tostado e aioli de jalapeño na brasa.',
    ingredients: [
      '180g de blend Dry-Aged 21 dias',
      'Crosta crocante de queijo Gruyère',
      'Aioli de jalapeño defumado',
      'Pão brioche de fermentação natural selado na manteiga',
    ],
    addons: [
      { id: 'bacon-crocante', name: 'Bacon Crocante na Lenha', price: 6.0 },
      { id: 'cheddar-cremoso', name: 'Cheddar Cremoso Inglês', price: 5.0 },
      { id: 'disco-extra', name: 'Disco Extra Dry-Aged 140g', price: 18.0 },
    ],
    image: '/src/assets/images/brasa_menu_smash_1796676574060.jpg',
    imageAlt:
      'Hambúrguer artesanal duplo com queijo gruyère crocante em pedra escura',
    badge: 'Assinatura do Chef',
  },
  {
    id: 'smoked-brioche-bacon',
    name: 'Duplo Wagyu & Bacon Defumado',
    category: 'Burgers & Brasa',
    price: 62.0,
    description:
      'Dois discos prensados na chapa de ferro, bacon artesanal em lenha de macieira, cebola caramelizada e cheddar inglês.',
    ingredients: [
      '2x 110g de Wagyu prensado na chapa',
      'Bacon curado e defumado em lenha de macieira',
      'Cebola roxa caramelizada no vinho tinto',
      'Queijo cheddar inglês maturado',
    ],
    addons: [
      { id: 'bacon-crocante', name: 'Bacon Crocante Extra', price: 6.0 },
      { id: 'cheddar-cremoso', name: 'Cheddar Cremoso Extra', price: 5.0 },
      { id: 'fritas-alecrim', name: 'Porção Individual de Fritas & Alecrim', price: 14.0 },
    ],
    image: '/src/assets/images/brasa_menu_combo_1796676574103.jpg',
    imageAlt:
      'Hambúrguer gourmet com cheddar derretido e bacon crocante em prato escuro',
    badge: 'Mais Pedido',
  },
  {
    id: 'bife-ancho-tutano',
    name: 'Ancho na Parrilla & Tutano',
    category: 'Pratos & Porções',
    price: 118.0,
    description:
      '320g de Bife de Ancho Angus selado no carvão de acácia, acompanhado de tutano assado, chimichurri fresco e fritas rústicas.',
    ingredients: [
      '320g de Bife de Ancho Angus certificado',
      'Osso com tutano assado na brasa e flor de sal',
      'Fritas rústicas com alecrim fresco',
      'Chimichurri artesanal de ervas e alho assado',
    ],
    addons: [
      { id: 'tutano-extra', name: 'Tutano Assado Adicional', price: 16.0 },
      { id: 'fritas-trufadas', name: 'Upgrade Fritas com Óleo de Trufas', price: 12.0 },
      { id: 'pao-fermentacao', name: 'Pão Sourdough Tostado na Brasa', price: 9.0 },
    ],
    image: '/src/assets/images/brasa_menu_parrilla_1796676574676.jpg',
    imageAlt:
      'Bife de Ancho fatiado ao ponto com tutano assado e batatas rústicas',
    badge: 'Assinatura do Chef',
  },
  {
    id: 'entrecote-alecrim',
    name: 'Entrecôte Defumado no Alecrim',
    category: 'Pratos & Porções',
    price: 96.0,
    description:
      'Corte alto finalizado diretamente sobre brasas vivas com manteiga de ervas, flor de sal marinho e legumes tostados.',
    ingredients: [
      '300g de Entrecôte maturado em brasa viva',
      'Manteiga noisette de alecrim e tomilho',
      'Flor de sal de Mossoró',
      'Acompanha redução de demi-glace da casa',
    ],
    addons: [
      { id: 'legumes-brasa', name: 'Legumes Tostados na Parrilla', price: 14.0 },
      { id: 'farofa-manteiga', name: 'Farofa Crocante de Castanhas', price: 10.0 },
      { id: 'bacon-crocante', name: 'Crisps de Bacon Artesanal', price: 6.0 },
    ],
    image: '/src/assets/images/brasa_exp_parrilla_1796676573997.jpg',
    imageAlt:
      'Chef finalizando corte bovino na parrilla com alecrim sobre brasas vivas',
  },
  {
    id: 'acai-origem-favo',
    name: 'Açaí de Origem & Favo Silvestre',
    category: 'Açaí & Sobremesas',
    price: 38.9,
    description:
      'Polpa pura batida na hora com zero xarope, servida em cerâmica fria com avelãs tostadas, nibs de cacau e favo de mel.',
    ingredients: [
      '300ml de açaí amazônico 100% puro (zero xarope)',
      'Avelãs tostadas e nibs de cacau orgânico',
      'Amoras frescas selecionadas',
      'Favo de mel silvestre artesanal',
    ],
    addons: [
      { id: 'ninho-nutella', name: 'Leite Ninho & Creme de Avelã', price: 7.0 },
      { id: 'granola-castanhas', name: 'Granola Artesanal de Castanhas', price: 5.0 },
      { id: 'favo-extra', name: 'Porção Extra de Favo de Mel', price: 8.0 },
    ],
    image: '/src/assets/images/brasa_exp_acai_1796676574064.jpg',
    imageAlt:
      'Tigela artesanal de açaí orgânico com avelãs, amoras e favo de mel',
    badge: 'Mais Pedido',
  },
  {
    id: 'gelato-pistache-sal',
    name: 'Gelato de Pistache & Flor de Sal',
    category: 'Açaí & Sobremesas',
    price: 34.0,
    description:
      'Produção diária em pequena batelada com pistache italiano torrado em forno brando, azeite extra virgem e crumble de cacau.',
    ingredients: [
      'Duas bolas de gelato artesanal de pistache Bronte',
      'Crumble crocante de cacau 70%',
      'Fio de azeite extra virgem frutado',
      'Pequenos cristais de flor de sal',
    ],
    addons: [
      { id: 'ninho-nutella', name: 'Leite Ninho & Creme de Avelã', price: 7.0 },
      { id: 'calda-chocolate', name: 'Ganache Quente de Chocolate 70%', price: 6.0 },
      { id: 'bola-extra', name: 'Bola Adicional de Baunilha Bourbon', price: 11.0 },
    ],
    artVariant: 'gelato',
    badge: 'Edição Limitada',
  },
  {
    id: 'negroni-carvalho',
    name: 'Negroni Defumado em Carvalho',
    category: 'Drinks & Bebidas',
    price: 44.0,
    description:
      'Gin botânico, vermute tinto envelhecido e bitter italiano finalizados com fumaça de barril de carvalho e laranja chamuscada.',
    ingredients: [
      'Gin seco artesanal infusionado com zimbro',
      'Vermute rosso de colheita selecionada',
      'Bitter italiano em infusão de casca de laranja',
      'Gelo cristalino esculpido e defumação em carvalho',
    ],
    addons: [
      { id: 'dose-dupla', name: 'Versão Reserva Dupla (150ml)', price: 16.0 },
      { id: 'defumacao-extra', name: 'Defumação na Mesa com Alecrim', price: 6.0 },
    ],
    artVariant: 'negroni',
    badge: 'Assinatura do Chef',
  },
  {
    id: 'cold-brew-cumaru',
    name: 'Cold Brew Tônica & Cumaru',
    category: 'Drinks & Bebidas',
    price: 26.0,
    description:
      'Extração a frio de grãos especiais do Cerrado Mineiro por 18 horas, tônica seca artesanal, cumaru e casca de limão cravo.',
    ingredients: [
      'Cold brew 18h de grãos 100% Arábica Cerrado',
      'Água tônica seca de quinino natural',
      'Xarope artesanal de fava de cumaru',
      'Zest fresco de limão cravo',
    ],
    addons: [
      { id: 'espresso-shot', name: 'Shot Extra de Espresso Ristretto', price: 5.0 },
      { id: 'jarra-500', name: 'Tamanho Compartilhado (500ml)', price: 14.0 },
    ],
    artVariant: 'coldbrew',
  },
];

export const COMBO_RITUAL: MenuItem = {
  id: 'combo-ritual-completo',
  name: 'Combo Ritual Completo para Dois',
  category: 'Burgers & Brasa',
  price: 119.9,
  description:
    '2 Burgers Autorais à escolha + 1 Porção de Fritas Rústicas com Alecrim e Parmesão + 2 Sobremesas Artesanais ou Drinks da Casa.',
  ingredients: [
    '2 Burgers Autorais (Dry-Aged ou Duplo Wagyu)',
    '1 Porção grande de Fritas Rústicas com Parmesão',
    '2 Sobremesas (Açaí de Origem ou Gelato) ou 2 Drinks',
  ],
  addons: [
    { id: 'bacon-extra-combo', name: 'Bacon Crocante nos 2 Burgers', price: 10.0 },
    { id: 'trufa-fritas', name: 'Finalização Trufada nas Fritas', price: 12.0 },
  ],
  image: '/src/assets/images/brasa_menu_combo_1796676574103.jpg',
  imageAlt:
    'Mesa completa com dois burgers artesanais, fritas trufadas e dois drinks',
};

export const EXPERIENCE_PILLARS = [
  {
    index: '01.',
    title: 'SALÃO & BALCÃO',
    description: 'Ambiente intimista com iluminação baixa e cozinha aberta.',
  },
  {
    index: '02.',
    title: 'INSUMOS DE ORIGEM',
    description:
      'Fornecedores locais, frutas selecionadas e cortes frescos diários.',
  },
  {
    index: '03.',
    title: 'DELIVERY TÉRMICO',
    description:
      'Embalagens especiais que preservam temperatura, crocância e textura.',
  },
];

export const RITUAL_STEPS = [
  {
    numeral: '01',
    title: 'Seleção Rigorosa',
    description:
      'Controle diário de frescor, maturação controlada e ponto de doçura natural em cada lote recebido na cozinha.',
  },
  {
    numeral: '02',
    title: 'Preparo na Hora',
    description:
      'Nada pré-pronto ou reaquecido. Cada corte, disco ou taça começa a ser finalizado no instante em que o pedido entra.',
  },
  {
    numeral: '03',
    title: 'Acabamento Editorial',
    description:
      'Apresentação pensada para encantar os olhos antes mesmo do primeiro sabor, tanto na mesa quanto no delivery.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'A crosta do gruyère no Dry-Aged e o cheiro de brasa ao entrar no salão fazem do Brasa & Grão uma parada obrigatória em São Paulo. Pedi também o açaí com favo e chegou impecável.',
    author: 'Camila Mendonça',
    source: 'Avaliação verificada via Google',
  },
  {
    quote:
      'Finalmente uma casa que trata o delivery com o mesmo respeito do salão. O Ancho chegou no ponto exato e as batatas ainda estavam crocantes depois de 30 minutos.',
    author: 'Thiago Albuquerque',
    source: 'Avaliação verificada via Google',
  },
  {
    quote:
      'O contraste entre o salão escuro intimista, os drinks defumados e a qualidade das sobremesas transforma um simples jantar em uma experiência memorável.',
    author: 'Beatriz Ferraz',
    source: 'Avaliação verificada via Google',
  },
];

export const MARQUEE_ITEMS = [
  'INGREDIENTES FRESCOS',
  'PRODUÇÃO DIÁRIA',
  'FOGO & BRASA',
  'RECEITAS AUTORAIS',
  'DELIVERY PREMIUM',
  'EXPERIÊNCIA ÚNICA',
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
