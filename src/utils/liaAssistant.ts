import {
  BIOSITES_BRAND,
  PricingPlan,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/biositesData';

export type LiaActionType =
  | 'none'
  | 'whatsapp'
  | 'demo'
  | 'models'
  | 'review'
  | 'schedule';

export interface ChatMessage {
  id: string;
  sender: 'lia' | 'user';
  text: string;
  timeLabel: string;
  actionLabel?: string;
  actionUrl?: string;
  isError?: boolean;
}

export interface CartItem {
  plan: PricingPlan;
  quantity: number;
  customizationNote?: string;
}

export const LIA_SUGGESTIONS: string[] = [
  'Tenho um negócio, como a LIA ajuda?',
  'Quais são os planos, preços e prazos?',
  'Tem desconto no PIX e garantia?',
  'Quero falar com um especialista',
];

export function resolveLiaAction(
  actionType: LiaActionType,
  whatsappPrefill?: string,
  fallbackQuestion?: string
): { actionLabel?: string; actionUrl?: string } {
  switch (actionType) {
    case 'whatsapp':
      return {
        actionLabel: 'Falar no WhatsApp agora',
        actionUrl: buildWhatsAppUrl(
          whatsappPrefill ||
            (fallbackQuestion
              ? `Olá! Conversei com a LIA no BiositesAI sobre: "${fallbackQuestion}"`
              : 'Olá! Conversei com a LIA no BiositesAI e quero personalizar o meu.')
        ),
      };
    case 'schedule':
      return {
        actionLabel: 'Agendar horário no WhatsApp',
        actionUrl: buildWhatsAppUrl(
          whatsappPrefill || 'Olá! Gostaria de agendar um horário online.'
        ),
      };
    case 'demo':
      return {
        actionLabel: 'Ver modelo ao vivo',
        actionUrl: BIOSITES_BRAND.demoModelUrl,
      };
    case 'models':
      return {
        actionLabel: 'Ver nossos modelos',
        actionUrl: '#modelos',
      };
    case 'review':
      return {
        actionLabel: 'Ver avaliações no Google',
        actionUrl: BIOSITES_BRAND.googleReviewUrl,
      };
    case 'none':
    default:
      return {};
  }
}

export function sanitizeLiaHistory(
  messages: ChatMessage[]
): Array<{ sender: 'user' | 'lia'; text: string }> {
  return messages
    .filter(
      (msg) =>
        !msg.isError &&
        msg.id !== 'lia-welcome' &&
        msg.text.trim().length > 0
    )
    .slice(-10)
    .map((msg) => ({
      sender: msg.sender,
      text: msg.text.trim(),
    }));
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function generateLiaReply(rawQuestion: string): Omit<ChatMessage, 'id' | 'timeLabel'> {
  const q = normalizeText(rawQuestion);

  if (
    q.includes('preco') ||
    q.includes('custa') ||
    q.includes('valor') ||
    q.includes('plano') ||
    q.includes('mensalidade') ||
    q.includes('397') ||
    q.includes('297')
  ) {
    return {
      sender: 'lia',
      text: 'Temos dois planos com Frete Grátis para todo o Brasil: o plano Com Agente de IA LIA por R$ 397,00 (+ R$ 49,90 de manutenção IA para atendimento 24h) e o plano Tradicional (sem IA) por R$ 297,00 em pagamento único, sem mensalidades.',
      actionLabel: 'Escolher plano no WhatsApp',
      actionUrl: buildWhatsAppUrl(
        'Olá LIA! Quero saber mais sobre os planos do BiositesAI (R$397 com IA ou R$297 Tradicional).'
      ),
    };
  }

  if (
    q.includes('servico') ||
    q.includes('oque') ||
    q.includes('o que') ||
    q.includes('incluso') ||
    q.includes('vem no') ||
    q.includes('recursos')
  ) {
    return {
      sender: 'lia',
      text: 'O BiositesAI inclui Cartão Físico com chip NFC integrado, QR Code dinâmico impresso no verso e Mini Site profissional completo com catálogo de produtos, apresentação de serviços, galeria de fotos, botão Salvar Contato na agenda e integração comigo (LIA) 24 horas por dia!',
      actionLabel: 'Ver modelo ao vivo',
      actionUrl: BIOSITES_BRAND.demoModelUrl,
    };
  }

  if (
    q.includes('iphone') ||
    q.includes('android') ||
    q.includes('celular') ||
    q.includes('compativel') ||
    q.includes('nfc') ||
    q.includes('qr') ||
    q.includes('funciona')
  ) {
    return {
      sender: 'lia',
      text: 'Funciona em praticamente todos os celulares! A tecnologia NFC abre seu mini site com um toque na maioria dos iPhones e Androids modernos, e o QR Code impresso no verso garante acesso imediato em qualquer aparelho sem precisar instalar aplicativo.',
    };
  }

  if (
    q.includes('prazo') ||
    q.includes('entrega') ||
    q.includes('frete') ||
    q.includes('tempo') ||
    q.includes('receber') ||
    q.includes('envio')
  ) {
    return {
      sender: 'lia',
      text: 'O frete é grátis para todo o Brasil! Assim que aprovamos seu layout, seu cartão físico NFC é produzido e enviado em poucos dias úteis — e seu mini site digital já fica ativo antes mesmo do cartão chegar.',
    };
  }

  if (
    q.includes('falar') ||
    q.includes('atendente') ||
    q.includes('humano') ||
    q.includes('whatsapp') ||
    q.includes('orcamento') ||
    q.includes('alguem') ||
    q.includes('contato')
  ) {
    return {
      sender: 'lia',
      text: `Com certeza! Nossa equipe de suporte humanizado está pronta para atender você agora pelo WhatsApp ${BIOSITES_BRAND.whatsappNumberDisplay} e personalizar o seu BiositesAI.`,
      actionLabel: 'Abrir WhatsApp agora',
      actionUrl: buildWhatsAppUrl(
        'Olá! Conversei com a LIA no BiositesAI e quero falar com um consultor.'
      ),
    };
  }

  return {
    sender: 'lia',
    text: 'Excelente pergunta! O BiositesAI reúne cartão físico NFC infinito, QR Code dinâmico, mini site profissional editável a qualquer momento e atendimento inteligente 24h comigo. Posso te mostrar os planos (R$ 297 ou R$ 397 com IA) ou te conectar ao nosso WhatsApp!',
    actionLabel: 'Falar no WhatsApp',
    actionUrl: buildWhatsAppUrl(
      `Olá! Tenho uma dúvida sobre o BiositesAI: "${rawQuestion.trim()}"`
    ),
  };
}

export function calculateCartTotals(cart: CartItem[]): {
  totalItems: number;
  subtotal: number;
  hasAiMaintenance: boolean;
} {
  return cart.reduce<{
    totalItems: number;
    subtotal: number;
    hasAiMaintenance: boolean;
  }>(
    (acc, item) => ({
      totalItems: acc.totalItems + item.quantity,
      subtotal: acc.subtotal + item.plan.price * item.quantity,
      hasAiMaintenance: acc.hasAiMaintenance || item.plan.recommended,
    }),
    { totalItems: 0, subtotal: 0, hasAiMaintenance: false }
  );
}

export function buildOrderWhatsAppMessage(params: {
  cart: CartItem[];
  customerName: string;
  businessSegment: string;
  paymentMethod: string;
}): string {
  const { totalItems, subtotal } = calculateCartTotals(params.cart);
  if (totalItems === 0) {
    return 'Olá! Gostaria de pedir meu BiositesAI.';
  }

  const lines = [
    `Olá, *${BIOSITES_BRAND.name}*! Quero finalizar meu pedido:`,
    '',
    ...params.cart.map(
      (item) =>
        `• ${item.quantity}x ${item.plan.name} — ${formatBRL(
          item.plan.price * item.quantity
        )} (${item.plan.priceNote})`
    ),
    '',
    `*Total inicial:* ${formatBRL(subtotal)} (Frete Grátis)`,
    `*Pagamento:* ${params.paymentMethod}`,
  ];

  if (params.customerName.trim()) {
    lines.push(`*Nome:* ${params.customerName.trim()}`);
  }
  if (params.businessSegment.trim()) {
    lines.push(`*Profissão / Empresa:* ${params.businessSegment.trim()}`);
  }

  return lines.join('\n');
}
