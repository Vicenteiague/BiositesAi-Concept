import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Send } from 'lucide-react';
import { BIOSITES_IMAGES } from '../data/biositesData';
import {
  ChatMessage,
  LIA_SUGGESTIONS,
  generateLiaReply,
} from '../utils/liaAssistant';
import { SectionHeading } from './BrandMark';
import { SafeImage } from './SafeImage';

interface LiaInteractiveDemoProps {
  queuedPrompt?: { id: number; text: string } | null;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'lia-welcome',
  sender: 'lia',
  text: 'Estou aqui para tirar suas dúvidas, apresentar nossos serviços e ajudar você a encontrar a melhor solução. Pode perguntar!',
  timeLabel: 'Agora',
};

export const LiaInteractiveDemo: React.FC<LiaInteractiveDemoProps> = ({
  queuedPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const lastHandledPromptIdRef = useRef<number | null>(null);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const nowLabel = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: trimmed,
      timeLabel: nowLabel,
    };

    const replyData = generateLiaReply(trimmed);
    const liaMsg: ChatMessage = {
      id: `lia-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ...replyData,
      timeLabel: nowLabel,
    };

    setMessages((prev) => [...prev, userMsg, liaMsg]);
  };

  useEffect(() => {
    if (
      queuedPrompt &&
      queuedPrompt.id !== lastHandledPromptIdRef.current
    ) {
      lastHandledPromptIdRef.current = queuedPrompt.id;
      sendQuestion(queuedPrompt.text);
    }
  }, [queuedPrompt]);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    sendQuestion(inputValue);
    setInputValue('');
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInputValue('');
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
            kicker="Demonstração Interativa"
            title="Como ficaria no seu"
            accentWord="BiositesAI"
            subtitle="Converse agora com a LIA e experimente o atendimento inteligente que vai receber e converter seus clientes 24 horas por dia."
          />

          <div className="mt-6 space-y-3 text-[14.5px] text-[#C9C0B8]">
            <p className="leading-relaxed">
              A LIA aprende tudo sobre o seu negócio — valores, serviços,
              horários, endereço e dúvidas frequentes — e conduz cada visitante
              diretamente para o seu WhatsApp.
            </p>
            <div className="pt-2 flex flex-wrap gap-x-3 gap-y-1 text-[13px] font-medium text-[#FB923C]">
              <span>Atendimento 24 horas</span>
              <span aria-hidden="true">·</span>
              <span>Respostas imediatas</span>
              <span aria-hidden="true">·</span>
              <span>Direcionamento para WhatsApp</span>
            </div>
          </div>
        </div>

        {/* Interactive Phone Mockup matching Screenshot 5 */}
        <div className="lg:col-span-7">
          <div className="max-w-[460px] mx-auto bg-[#1D150E] rounded-[32px] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.7)] border border-[#3E2816]">
            <div className="bg-[#0F0B08] rounded-[24px] overflow-hidden flex flex-col">
              {/* Simulated Phone Top Bar */}
              <div className="px-5 pt-3 pb-2 bg-[#16100B] flex items-center justify-between text-[12px] font-semibold text-[#B8AFA8]">
                <span className="tabular-nums">09:41</span>
                <div className="w-20 h-4 rounded-full bg-[#070606] border border-[#2A1D12]" aria-hidden="true" />
                <span>5G</span>
              </div>

              {/* LIA Chat Header */}
              <div className="px-4 py-3.5 bg-[#15100B] border-b border-[#2C1F14] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#F97316] shrink-0 bg-[#1C140E]">
                    <SafeImage
                      src={BIOSITES_IMAGES.liaAvatar}
                      alt="LIA - Assistente Virtual Inteligente"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[15.5px] font-bold text-white leading-tight truncate">
                      Olá! Eu sou a LIA
                    </h3>
                    <p className="text-[12.5px] text-[#B8AFA8] truncate">
                      Assistente virtual inteligente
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
                className="h-[280px] overflow-y-auto px-4 py-4 space-y-3 bg-[#0C0907]"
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
                      className={`max-w-[85%] rounded-[18px] px-4 py-3 text-[13.5px] leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#F97316] text-[#120A04] font-medium rounded-br-xs'
                          : 'bg-[#17120D] border border-[#2E2116] text-[#F5F5F4] rounded-bl-xs'
                      }`}
                    >
                      <p>{msg.text}</p>
                      {msg.actionLabel && msg.actionUrl && (
                        <a
                          href={msg.actionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#FB923C] underline underline-offset-4 hover:text-[#F97316]"
                        >
                          <span>{msg.actionLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <span className="mt-1 px-1 text-[11px] text-[#8E847D] tabular-nums">
                      {msg.timeLabel}
                    </span>
                  </div>
                ))}
              </div>

              {/* Quick Suggestions */}
              <div className="px-4 py-3 bg-[#14100C] border-t border-[#2C1F14]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A8A29E] mb-2">
                  Sugestões de perguntas
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LIA_SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => sendQuestion(suggestion)}
                      className="px-3 py-1.5 min-h-[34px] rounded-xl bg-[#1D1610] border border-[#382617] text-[12.5px] font-medium text-[#F5F5F4] hover:border-[#F97316]/60 hover:bg-[#261C14] active:scale-[0.98] transition-all"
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
                  placeholder="Digite sua dúvida para a LIA..."
                  className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-[#0C0907] border border-[#362516] text-[14px] text-white placeholder:text-[#8E847D] focus:outline-none focus:border-[#F97316]"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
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
