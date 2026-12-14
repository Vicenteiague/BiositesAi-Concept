export const BIOSITES_BRAND = {
  name: 'BiositesAI',
  title: 'BiositesAI | Biosite com IA, Agente de Vendas 24h e Cartão Digital NFC',
  kicker: 'Mini Site Inteligente + Agente de IA',
  heroHeadlineStart: 'Muito mais que um biosite. Sua empresa pronta para vender',
  heroHeadlineAccent: '24 horas por dia.',
  heroSubtitle:
    'Mini site profissional integrado à LIA, sua agente de IA que tira dúvidas na hora e transforma visitantes em vendas.',
  heroCtaLabel: 'Teste um modelo agora',
  heroCtaSubtext: 'Conheça na prática como a LIA pode ajudar seu negócio.',
  demoModelUrl: 'https://biositesaisuperlimpoai.netlify.app/',
  whatsappNumberDisplay: '(67) 99317-4612',
  whatsappNumberRaw: '5567993174612',
  instagramHandle: '@biositesaipp',
  instagramUrl: 'https://www.instagram.com/biositesaipp/',
  googleReviewUrl: 'https://g.page/r/CRV6qIFyKdSEEBM/review',
  mapsShortUrl: 'https://maps.app.goo.gl/H2ryHrEQQBdfYkTw5',
  locationName: 'BiositesAI · Start Mkt Local',
  locationAddress:
    'Rua Luiz Pinto Magalhães, 154 - Santa Isabel, Ponta Porã - MS, 79904-282',
  locationDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Rua+Luiz+Pinto+Magalh%C3%A3es%2C+154+-+Santa+Isabel%2C+Ponta+Por%C3%A3+-+MS%2C+79904-282',
  pixReceiver: 'BiositesAI Digital Ltda',
  pixPayload:
    '00020126580014BR.GOV.BCB.PIX0136contato@biositesai.com.br5204000053039865802BR5910BIOSITESAI6012CAMPO GRANDE62160512BIOSITESAIMC6304E41D',
  shippingNote: 'Envio para todo o Brasil',
};

export const BIOSITES_IMAGES = {
  heroEditorial: '/src/assets/images/hero_biosites_editorial_1796999263908.jpg',
  liaPortrait: '/src/assets/images/lia-hero.png',
  liaAvatar: '/src/assets/images/lia-avatar.png',
  nfcCard: '/src/assets/images/nfc_card_showcase_1796999266767.jpg',
  joaoCarlos: '/src/assets/images/testimonial_joao_1796999264539.jpg',
  marianaSouza: '/src/assets/images/testimonial_mariana_1796999265307.jpg',
  ricardoMendes: '/src/assets/images/testimonial_ricardo_1796999266818.jpg',
  modelSuperLimpo: '/src/assets/images/model_biosite_superlimpo_1797000724844.jpg',
  modelNfcBlack: '/src/assets/images/model_nfc_black_card_1797000726893.jpg',
  modelRealEstate: '/src/assets/images/model_biosite_realestate_1797000727364.jpg',
  modelCorporateKit: '/src/assets/images/model_corporate_nfc_kit_1797000726016.jpg',
  avalieFacil: '/assets/aistudio/file_000000007520820e88a49d04d0575915_ab6e751f.png',
  placaNfcGoogleBlack:
    '/assets/aistudio/Templates_GR_TIS_20260518_190304_0000_e219b5dd.png',
  modelBiositeSemIa:
    '/assets/aistudio/Screenshot_2026-12-11-15-56-31-916_com.android.chrome_b1f88024.jpg',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BIOSITES_BRAND.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export interface HeroFeature {
  id: string;
  title: string;
  description: string;
  icon: 'link' | 'bot' | 'clock' | 'trending';
}

export const HERO_FEATURES: HeroFeature[] = [
  {
    id: 'mini-site',
    title: 'Mini Site Completo',
    description: 'Seus links, serviços e produtos reunidos em uma vitrine digital.',
    icon: 'link',
  },
  {
    id: 'agente-lia',
    title: 'Agente de IA - LIA',
    description: 'Responde dúvidas na hora e conduz clientes até o fechamento.',
    icon: 'bot',
  },
  {
    id: 'atendimento-24h',
    title: 'Atendimento 24 Horas',
    description: 'Sua empresa sempre disponível, mesmo fora do horário comercial.',
    icon: 'clock',
  },
  {
    id: 'mais-vendas',
    title: 'Mais Vendas',
    description: 'Transforme cada visita em uma oportunidade real de negócio.',
    icon: 'trending',
  },
];

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: 'share' | 'users' | 'trending' | 'refresh' | 'leaf' | 'layout';
}

export const BENEFITS_LIST: BenefitItem[] = [
  {
    id: 'compartilhe',
    title: 'Compartilhe em segundos',
    description:
      'Um toque NFC ou um QR Code e seus contatos chegam ao cliente na hora.',
    icon: 'share',
  },
  {
    id: 'contatos',
    title: 'Todos seus contatos em um só lugar',
    description:
      'WhatsApp, Instagram, LinkedIn, e-mail, site e localização no mesmo link.',
    icon: 'users',
  },
  {
    id: 'conexoes',
    title: 'Mais conexões, mais oportunidades',
    description:
      'Profissionais com BiositesAI fecham mais negócios e geram mais autoridade.',
    icon: 'trending',
  },
  {
    id: 'atualize',
    title: 'Atualize sempre que quiser',
    description:
      'Mudou de telefone, cargo ou rede social? Edite seu mini site em segundos.',
    icon: 'refresh',
  },
  {
    id: 'sustentavel',
    title: 'Sustentável e 100% digital',
    description:
      'Chega de imprimir cartão de papel toda vez. Um único cartão, infinitas conexões.',
    icon: 'leaf',
  },
  {
    id: 'incluso',
    title: 'Mini site profissional incluso',
    description:
      'Cada BiositesAI vem com uma página exclusiva, elegante e responsiva.',
    icon: 'layout',
  },
];

export const CARD_SHOWCASE_POINTS: string[] = [
  'Tecnologia NFC: aproxime e conecte',
  'QR Code de alta leitura para qualquer celular',
  'Dados protegidos com criptografia',
  'Suporte premium humanizado',
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  alt: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'joao-carlos',
    name: 'João Carlos',
    role: 'Corretor de Imóveis',
    quote:
      '"Depois que comecei a usar o BiositesAI, ficou muito mais fácil compartilhar meus contatos. Meus clientes ficam impressionados com a tecnologia e consigo gerar muito mais conexões em eventos e reuniões. Sem dúvida foi um dos melhores investimentos para minha imagem profissional."',
    image: BIOSITES_IMAGES.joaoCarlos,
    alt: 'Foto de João Carlos, Corretor de Imóveis',
  },
  {
    id: 'mariana-souza',
    name: 'Mariana Souza',
    role: 'Empresária',
    quote:
      '"Eu sempre esquecia de levar cartões de visita impressos e acabava perdendo oportunidades. Com o BiositesAI, basta aproximar o celular e todas as minhas informações aparecem instantaneamente. É moderno, elegante e transmite muito mais profissionalismo."',
    image: BIOSITES_IMAGES.marianaSouza,
    alt: 'Foto de Mariana Souza, Empresária',
  },
  {
    id: 'ricardo-mendes',
    name: 'Ricardo Mendes',
    role: 'Consultor Comercial',
    quote:
      '"O BiositesAI transformou minha forma de fazer networking. Além de compartilhar meus contatos, consigo direcionar clientes para meu WhatsApp, Instagram e site em segundos. Recebo elogios praticamente toda semana pela praticidade e inovação."',
    image: BIOSITES_IMAGES.ricardoMendes,
    alt: 'Foto de Ricardo Mendes, Consultor Comercial',
  },
];

export interface PricingPlan {
  id: string;
  badge: string;
  recommended: boolean;
  name: string;
  price: number;
  priceNote: string;
  summary: string;
  shippingBadge: string;
  features: string[];
  ctaLabel: string;
  whatsappMessage: string;
  image: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-com-ia',
    badge: 'Mais Recomendado',
    recommended: true,
    name: 'COM AGENTE DE IA LIA',
    price: 397.0,
    priceNote: '+ Apenas R$49,90 manutenção IA',
    summary:
      'Mini site profissional + Cartão NFC + Agente LIA atendendo e vendendo 24h',
    shippingBadge: 'Frete Grátis',
    features: [
      'LIA Agente de IA atendendo 24 hrs',
      'Cartão Físico com Chip NFC integrado',
      'QR Code dinâmico impresso no verso',
      'Mini site profissional (Biosite) incluso',
      'Catálogo de Produtos',
      'Apresentação de Serviços',
      'Galeria de fotos',
      'Edição ilimitada das suas informações',
      'Compatível com iPhone e Android',
    ],
    ctaLabel: 'Quero com Agente de IA',
    whatsappMessage:
      'Quero meu BiositesAI com Agente de IA LIA (R$397,00 + R$49,90)',
    image: BIOSITES_IMAGES.liaPortrait,
  },
  {
    id: 'plan-tradicional',
    badge: 'Sem Mensalidade',
    recommended: false,
    name: 'TRADICIONAL (SEM IA)',
    price: 297.0,
    priceNote: 'Pagamento único · Sem mensalidades',
    summary:
      'Cartão de visitas digital infinito NFC + QR Code + Mini site profissional',
    shippingBadge: 'Frete Grátis',
    features: [
      'Cartão Físico com Chip NFC integrado',
      'QR Code dinâmico impresso no verso',
      'Mini site profissional (Biosite) incluso',
      'Catálogo de Produtos',
      'Apresentação de Serviços',
      'Galeria de fotos',
      'Edição ilimitada das suas informações',
      'Sem mensalidades ou taxas de manutenção',
      'Compatível com iPhone e Android',
    ],
    ctaLabel: 'Quero meu BiositesAI',
    whatsappMessage: 'Quero meu BiositesAI Tradicional (R$297,00)',
    image: BIOSITES_IMAGES.nfcCard,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'O que é a LIA e como funciona a assistente de IA?',
    answer:
      'A LIA é a assistente virtual inteligente que acompanha seu BiositesAI. Ela aprende sobre sua empresa e serviços: horários, endereço, valores, catálogo e dúvidas frequentes. Funciona 24 horas por dia com interação amigável, acolhendo visitantes e direcionando clientes qualificados para o seu WhatsApp.',
  },
  {
    question: 'O BiositesAI funciona em qualquer celular?',
    answer:
      'Sim. A tecnologia NFC funciona na grande maioria dos smartphones modernos (Android e iPhone) e, para os aparelhos mais antigos, o QR Code impresso no cartão garante que 100% das pessoas consigam acessar seu mini site sem precisar instalar nenhum aplicativo.',
  },
  {
    question: "Por que é chamado de 'infinito'?",
    answer:
      'Porque você compra UMA vez e usa para sempre. Não há recarga, bateria, mensalidade obrigatória ou validade. Sempre que mudar de telefone, cargo ou redes sociais, basta editar seu mini site e o mesmo cartão continua funcionando com as informações atualizadas.',
  },
  {
    question: 'O que vem no meu mini site profissional?',
    answer:
      "Foto, nome, cargo, bio, telefone, WhatsApp, e-mail, Instagram, LinkedIn, site, localização no Google Maps e botão 'Salvar Contato' que adiciona tudo direto na agenda do cliente em um toque. Tudo personalizado com sua marca e visual elegante.",
  },
  {
    question: 'Quanto tempo leva para receber meu cartão?',
    answer:
      'Após a confirmação dos seus dados e aprovação do layout, seu BiositesAI é produzido e enviado em poucos dias úteis. O mini site digital, no entanto, fica pronto e funcional ainda mais rápido — você já pode compartilhar o link enquanto o cartão físico está a caminho.',
  },
];

export const FINAL_TRUST_PILLARS = [
  {
    id: 'seguro',
    title: 'SEGURO',
    description: 'Seus dados protegidos com criptografia',
  },
  {
    id: 'confiavel',
    title: 'CONFIÁVEL',
    description: 'Usado por profissionais e empresas',
  },
  {
    id: 'suporte',
    title: 'SUPORTE PREMIUM',
    description: 'Atendimento rápido e humanizado',
  },
];

export const BIOSITES_TAGS: { label: string; sectionId: string }[] = [
  { label: 'MINI SITE PROFISSIONAL', sectionId: 'beneficios' },
  { label: 'AGENTE DE IA LIA', sectionId: 'agente-ia' },
  { label: 'CARTÃO NFC INFINITO', sectionId: 'cartao-nfc' },
  { label: 'QR CODE DINÂMICO', sectionId: 'cartao-nfc' },
  { label: 'CATÁLOGO DE PRODUTOS', sectionId: 'modelos' },
  { label: 'SALVAR NA AGENDA', sectionId: 'beneficios' },
  { label: 'FRETE GRÁTIS BRASIL', sectionId: 'planos' },
  { label: 'IPHONE E ANDROID', sectionId: 'faq' },
];

export type CatalogCategoryId = 'tudo' | 'ia-lia' | 'nfc' | 'minisite';

export interface CatalogCategoryItem {
  id: CatalogCategoryId;
  label: string;
  image?: string;
}

export interface CatalogModel {
  id: string;
  relevanceOrder: number;
  category: Exclude<CatalogCategoryId, 'tudo'>;
  categoryLabel: string;
  name: string;
  description: string;
  fullDescription: string;
  price: number;
  priceNote: string;
  includesAiMaintenance: boolean;
  image: string;
  imageContain?: boolean;
  imageFrameClass?: string;
  imageBleedScale?: boolean;
  imagePositionClass?: string;
  highlights: string[];
  liveDemoUrl?: string;
}

export const CATALOG_CATEGORIES: CatalogCategoryItem[] = [
  {
    id: 'tudo',
    label: 'Tudo',
  },
  {
    id: 'ia-lia',
    label: 'Agente IA',
    image: BIOSITES_IMAGES.liaPortrait,
  },
  {
    id: 'nfc',
    label: 'Cartão NFC',
    image: BIOSITES_IMAGES.modelNfcBlack,
  },
  {
    id: 'minisite',
    label: 'Mini Sites',
    image: BIOSITES_IMAGES.modelSuperLimpo,
  },
];

export const CATALOG_MODELS: CatalogModel[] = [
  {
    id: 'model-biosite-lia',
    relevanceOrder: 1,
    category: 'ia-lia',
    categoryLabel: 'Com Agente IA LIA',
    name: 'Biosite + Agente LIA 24h',
    description:
      'Mini site completo com IA LIA atendendo clientes, respondendo dúvidas e fechando no WhatsApp.',
    fullDescription:
      'Modelo principal BiositesAI: combina cartão físico com chip NFC e QR Code, mini site profissional editável e a agente LIA treinada com seus valores, serviços e links para atender 24 horas por dia.',
    price: 397.0,
    priceNote: '+ Apenas R$49,90 manutenção IA',
    includesAiMaintenance: true,
    image: BIOSITES_IMAGES.liaPortrait,
    highlights: [
      'Agente de IA LIA treinada para seu negócio',
      'Cartão NFC + QR Code dinâmico no verso',
      'Encaminhamento qualificado para WhatsApp',
      'Frete Grátis para todo o Brasil',
    ],
    liveDemoUrl: BIOSITES_BRAND.demoModelUrl,
  },
  {
    id: 'model-nfc-avalie-facil',
    relevanceOrder: 2,
    category: 'nfc',
    categoryLabel: 'Cartão Digital NFC',
    name: 'Cartão NFC AvalieFacil',
    description:
      'Placa / Cartão NFC AvalieFacil para avaliações do Google. Aproxime o celular ou leia o QR Code.',
    fullDescription:
      'Placa / Cartão físico NFC AvalieFacil de avaliações do Google (R$ 89,00): basta aproximar o celular do cliente ou ler o QR Code impresso para abrir diretamente sua página de avaliações 5 estrelas no Google.',
    price: 89.0,
    priceNote: 'Pagamento único · Sem mensalidades',
    includesAiMaintenance: false,
    image: BIOSITES_IMAGES.avalieFacil,
    imageContain: true,
    imageFrameClass: 'aspect-[999/1574]',
    imageBleedScale: true,
    highlights: [
      'Link direto para suas avaliações no Google',
      'Chip NFC de aproximação + QR Code no cartão',
      'Compatível com iPhone e Android sem aplicativo',
      'Ideal para balcão, recepção e atendimento',
    ],
  },
  {
    id: 'model-placa-nfc-google-black',
    relevanceOrder: 3,
    category: 'nfc',
    categoryLabel: 'Placa NFC Google',
    name: 'Placas NFC de avaliação Google Black Edition',
    description:
      'Placa de acrílico em acabamento fosco com chip NFC e QR Code para avaliações no Google.',
    fullDescription:
      'Placa de acrílico em acabamento fosco Black Edition (R$ 59,00) com chip NFC e QR Code: o cliente aproxima o celular ou aponta a câmera para abrir sua página de avaliações no Google.',
    price: 59.0,
    priceNote: 'Pagamento único · Sem mensalidades',
    includesAiMaintenance: false,
    image: BIOSITES_IMAGES.placaNfcGoogleBlack,
    imageContain: true,
    imageFrameClass: 'aspect-[1410/2000]',
    imageBleedScale: false,
    highlights: [
      'Placa de acrílico em acabamento fosco premium',
      'Chip NFC de aproximação + QR Code integrado',
      'Link direto para suas avaliações no Google',
      'Compatível com iPhone e Android sem aplicativo',
    ],
  },
  {
    id: 'model-biosite-sem-ia',
    relevanceOrder: 4,
    category: 'minisite',
    categoryLabel: 'Mini Sites',
    name: 'Biosite Sem Agente de IA',
    description:
      'Projeto pronto para prestação de serviços com catálogo, botões rápidos, Pix e todos seus links e videos.',
    fullDescription:
      'Projeto pronto para prestação de serviços sem agente de IA (R$ 297,00): vitrine otimizada para celulares com catálogo de serviços, botões rápidos, Pix integrado e todos os seus links e vídeos.',
    price: 297.0,
    priceNote: 'Pagamento único · Sem mensalidades',
    includesAiMaintenance: false,
    image: BIOSITES_IMAGES.modelBiositeSemIa,
    imagePositionClass: 'object-[50%_32%] sm:object-[50%_24%]',
    highlights: [
      'Catálogo de serviços + botões rápidos',
      'Pix integrado e todos os seus links e vídeos',
      'Layout validado para alta conversão no celular',
      'Pagamento único sem mensalidades de IA',
    ],
    liveDemoUrl: 'https://cosanostrabarbearia.biositesai.workers.dev/',
  },
];

export interface InstagramHighlight {
  id: string;
  title: string;
  url: string;
  image: string;
  alt: string;
  isReel?: boolean;
}

export const INSTAGRAM_HIGHLIGHTS: InstagramHighlight[] = [
  {
    id: 'ig-superlimpo',
    title: 'Superlimpo — Produtos de limpeza direto de fábrica com catálogo e WhatsApp.',
    url: 'https://biositesaisuperlimpoai.netlify.app/',
    image:
      '/assets/aistudio/Screenshot_2026-12-11-16-21-09-178_com.android.chrome_29c1a7bb.jpg',
    alt: 'Biosite Superlimpo — Soluções em produtos de limpeza',
  },
  {
    id: 'ig-semprebela',
    title: 'Studio Sempre Bella — Beleza no Rio de Janeiro com agendamento pelo WhatsApp.',
    url: 'https://studiosemprebela.vercel.app/',
    image:
      '/assets/aistudio/Screenshot_2026-12-11-15-56-50-962_com.android.chrome_2487e427.jpg',
    alt: 'Biosite Studio Sempre Bella — Studio de Beleza',
  },
  {
    id: 'ig-boxviper',
    title: 'Box Viper — Estética automotiva, detalhamento e PPF em Caxias do Sul/RS.',
    url: 'https://boxviper.netlify.app/',
    image:
      '/assets/aistudio/Screenshot_2026-12-11-15-56-15-183_com.android.chrome_afcf6a1e.jpg',
    alt: 'Biosite Box Viper — Estética Automotiva',
  },
  {
    id: 'ig-cosanostra',
    title: 'Cosa Nostra Barbearia — Cortes masculinos premium e agendamento online.',
    url: 'https://cosanostrabarbearia.biositesai.workers.dev/',
    image:
      '/assets/aistudio/Screenshot_2026-12-11-15-56-31-916_com.android.chrome_b1f88024.jpg',
    alt: 'Biosite Cosa Nostra Barbearia — Tradição italiana e estilo moderno',
  },
  {
    id: 'ig-energystore',
    title: 'Energy Stor3 — Eletrônicos, acessórios e assistência técnica em São Paulo/SP.',
    url: 'https://biositesiaenergystore.netlify.app/',
    image:
      '/assets/aistudio/Screenshot_2026-12-11-16-33-40-756_com.android.chrome_9c558c04.jpg',
    alt: 'Biosite Energy Stor3 — Eletrônicos, acessórios e assistência técnica',
  },
];



