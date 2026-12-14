import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Send, Sparkles } from 'lucide-react';
import { BIOSITES_BRAND, BIOSITES_IMAGES, buildWhatsAppUrl } from '../data/biositesData';
import {
  ChatMessage,
  LIA_SUGGESTIONS,
  LiaActionType,
  resolveLiaAction,
  sanitizeLiaHistory,
} from '../utils/liaAssistant';
import { SectionHeading } from './BrandMark';
import { SafeImage } from './SafeImage';

interface LiaInteractiveDemoProps {
  queuedPrompt?: { id: number; text: string } | null;
}

interface LiaApiResponse {
  reply?: string;
  actionType?: LiaActionType;
  whatsappPrefill?: string;
  error?: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'lia-welcome',
  sender: 'lia',
  text: 'Olá! 😊 Seja muito bem-vindo(a) à Biosites IA! Sou a LIA. Posso te ajudar a encontrar a solução ideal para sua empresa. Você já possui um site ou está pensando em criar sua primeira presença digital?',
  timeLabel: 'Agora',
};

export const LiaInteractiveDemo: React.FC<LiaInteractiveDemoProps> = ({
  queuedPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(
    null
  );
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const messagesRef = useRef<ChatMessage[]>(messages);
  const lastHandledPromptIdRef = useRef<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const sendQuestion = useCallback(async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const nowLabel = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const historySnapshot = sanitizeLiaHistory(messagesRef.current);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: trimmed,
      timeLabel: nowLabel,
    };

    setLastFailedQuestion(null);
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/lia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
        }),
        signal: controller.signal,
      });

      const payload = (await response.json().catch(() => ({}))) as LiaApiResponse;

      if (!response.ok || !payload.reply) {
        throw new Error(
          payload.error ||
            'Não consegui responder agora. Tente novamente ou fale com nossa equipe pelo WhatsApp.'
        );
      }

      const resolvedAction = resolveLiaAction(
        payload.actionType ?? 'none',
        payload.whatsappPrefill,
        trimmed
      );

      const replyTimeLabel = new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });

      const liaMsg: ChatMessage = {
        id: `lia-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'lia',
        text: payload.reply,
        timeLabel: replyTimeLabel,
        ...resolvedAction,
      };

      setMessages((prev) => [...prev, liaMsg]);
    } catch (error: unknown) {
      if ((error as { name?: string })?.name === 'AbortError') {
        return;
      }

      const errorTimeLabel = new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });

      const errMsgText =
        error instanceof Error && error.message
          ? error.message
          : 'Não foi possível conectar à LIA agora. Tente novamente ou fale pelo WhatsApp.';

      setLastFailedQuestion(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `lia-err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'lia',
          text: errMsgText,
          timeLabel: errorTimeLabel,
          isError: true,
          actionLabel: `Falar no WhatsApp (${BIOSITES_BRAND.whatsappNumberDisplay})`,
          actionUrl: buildWhatsAppUrl(
            `Olá! Tentei falar com a LIA sobre: "${trimmed}"`
          ),
        },
      ]);
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (
      queuedPrompt &&
      queuedPrompt.id !== lastHandledPromptIdRef.current
    ) {
      lastHandledPromptIdRef.current = queuedPrompt.id;
      void sendQuestion(queuedPrompt.text);
    }
  }, [queuedPrompt, sendQuestion]);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    const question = inputValue;
    setInputValue('');
    void sendQuestion(question);
  };

  const handleReset = () => {
    abortControllerRef.current?.abort();
    setIsLoading(false);
    setLastFailedQuestion(null);
    setMessages([INITIAL_MESSAGE]);
    setInputValue('');
  };

  const handleActionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string
  ) => {
    if (url.startsWith('#')) {
      e.preventDefault();
      const target = document.getElementById(url.slice(1));
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="agente-ia"
      className="px-4 sm:px-8 pt-12 scroll-mt-20"
      aria-label="Demonstração interativa da LIA"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Explanatory Editorial Column */}
        <div className="lg:col-span-5">
          <SectionHeading
            kicker="Demonstração Interativa com IA Real"
            title="Como ficaria no seu"
            accentWord="BiositesAI"
            subtitle="Converse agora com a LIA — conectada a inteligência artificial generativa — e teste na hora como ela responde clientes sobre o seu negócio."
          />

          <div className="mt-6 space-y-3 text-[14.5px] text-[#C9C0B8]">
            <p className="leading-relaxed">
              Diga qual é a sua profissão ou empresa aqui no chat ao lado: a LIA
              entende o contexto da conversa, recomenda a solução ideal e conduz
              cada visitante diretamente para o seu WhatsApp.
            </p>
            <div className="pt-2 flex flex-wrap gap-x-3 gap-y-1 text-[13px] font-medium text-[#FB923C]">
              <span>IA Generativa Real</span>
              <span aria-hidden="true">·</span>
              <span>Respostas contextuais 24h</span>
              <span aria-hidden="true">·</span>
              <span>Direcionamento para WhatsApp</span>
            </div>
          </div>
        </div>

        {/* Interactive Phone Mockup */}
        <div className="lg:col-span-7">
          <div className="max-w-[460px] mx-auto bg-[#1D150E] rounded-[32px] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.7)] border border-[#3E2816]">
            <div className="bg-[#0F0B08] rounded-[24px] overflow-hidden flex flex-col">
              {/* Simulated Phone Top Bar */}
              <div className="px-5 pt-3 pb-2 bg-[#16100B] flex items-center justify-between text-[12px] font-semibold text-[#B8AFA8]">
                <span className="tabular-nums">09:41</span>
                <div
                  className="w-20 h-4 rounded-full bg-[#070606] border border-[#2A1D12]"
                  aria-hidden="true"
                />
                <span>5G</span>
              </div>

              {/* LIA Chat Header */}
              <div className="px-3.5 sm:px-4 py-3.5 bg-[#15100B] border-b border-[#2C1F14] flex items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-[#F97316] shrink-0 bg-[#1C140E]">
                    <SafeImage
                      src={BIOSITES_IMAGES.liaAvatar}
                      alt="LIA - Assistente Virtual Inteligente"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] sm:text-[15.5px] font-bold text-white leading-tight flex items-center gap-1.5 min-w-0">
                      <span className="truncate">Olá! Eu sou a LIA</span>
                      <Sparkles
                        className="w-3.5 h-3.5 text-[#F97316] shrink-0"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="text-[11.5px] sm:text-[12.5px] text-[#B8AFA8] truncate">
                      {isLoading
                        ? 'Pensando na melhor resposta...'
                        : 'Assistente virtual com IA'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[12px] font-semibold text-[#4ADE80] bg-[#0F291A] border border-[#22C55E]/35 px-2.5 py-1 rounded-lg">
                    Online
                  </span>
                  {messages.length > 1 && (
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label="Reiniciar conversa com a LIA"
                      className="w-9 h-9 rounded-lg border border-[#362516] text-[#B8AFA8] hover:text-white hover:bg-[#1E160F] flex items-center justify-center transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Messages Thread */}
              <div
                ref={chatScrollRef}
                className="h-[290px] overflow-y-auto px-4 py-4 space-y-3 bg-[#0C0907]"
                aria-live="polite"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] min-w-0 rounded-[18px] px-4 py-3 text-[13.5px] leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#F97316] text-[#120A04] font-medium rounded-br-xs'
                          : msg.isError
                            ? 'bg-[#24130D] border border-[#7C2D12] text-[#FED7AA] rounded-bl-xs'
                            : 'bg-[#17120D] border border-[#2E2116] text-[#F5F5F4] rounded-bl-xs'
                      }`}
                    >
                      <p className="whitespace-pre-line break-words [overflow-wrap:anywhere]">
                        {msg.text}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        {msg.actionLabel && msg.actionUrl && (
                          <a
                            href={msg.actionUrl}
                            target={
                              msg.actionUrl.startsWith('#') ? undefined : '_blank'
                            }
                            rel={
                              msg.actionUrl.startsWith('#')
                                ? undefined
                                : 'noopener noreferrer'
                            }
                            onClick={(e) =>
                              handleActionClick(e, msg.actionUrl!)
                            }
                            className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#FB923C] underline underline-offset-4 hover:text-[#F97316]"
                          >
                            <span>{msg.actionLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {msg.isError && lastFailedQuestion && (
                          <button
                            type="button"
                            onClick={() => void sendQuestion(lastFailedQuestion)}
                            disabled={isLoading}
                            className="mt-2.5 text-[12.5px] font-semibold text-white underline underline-offset-4 hover:text-[#FB923C] disabled:opacity-50"
                          >
                            Tentar novamente
                          </button>
                        )}
                      </div>
                    </div>
                    <span className="mt-1 px-1 text-[11px] text-[#8E847D] tabular-nums">
                      {msg.timeLabel}
                    </span>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex flex-col items-start">
                    <div className="rounded-[18px] rounded-bl-xs px-4 py-3 bg-[#17120D] border border-[#2E2116] text-[#C9C0B8] text-[13px] inline-flex items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1"
                        aria-hidden="true"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-bounce [animation-delay:-0.2s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-bounce [animation-delay:-0.1s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-bounce" />
                      </span>
                      <span>LIA está digitando...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Suggestions */}
              <div className="px-4 py-3 bg-[#14100C] border-t border-[#2C1F14]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A8A29E] mb-2">
                  Sugestões para testar a IA
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LIA_SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void sendQuestion(suggestion)}
                      className="px-3 py-1.5 min-h-[34px] rounded-xl bg-[#1D1610] border border-[#382617] text-[12.5px] font-medium text-[#F5F5F4] hover:border-[#F97316]/60 hover:bg-[#261C14] active:scale-[0.98] disabled:opacity-50 transition-all"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Input Bar */}
              <form
                onSubmit={handleSubmit}
                className="p-3 bg-[#15100B] border-t border-[#2C1F14] flex items-center gap-2"
              >
                <label htmlFor="lia-chat-input" className="sr-only">
                  Digite sua dúvida para a LIA
                </label>
                <input
                  id="lia-chat-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ex: Tenho uma clínica, como a LIA ajuda?"
                  className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-[#0C0907] border border-[#362516] text-[14px] text-white placeholder:text-[#8E847D] focus:outline-none focus:border-[#F97316]"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  aria-label="Enviar mensagem"
                  className="w-11 h-11 rounded-xl bg-[#F97316] text-[#120A04] flex items-center justify-center shrink-0 disabled:opacity-40 hover:bg-[#FB923C] active:scale-95 transition-all"
                >
                  <Send className="w-4.5 h-4.5" />
                </button>
              </form>

              <div className="py-2 bg-[#100C09] text-center text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E847D]">
                BiositesAI · Agente Inteligente 24h
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
