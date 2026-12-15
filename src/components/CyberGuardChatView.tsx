import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Bot, Loader2, RotateCcw, Send, ShieldCheck, User } from 'lucide-react';
import type { ChatMessage, LanguageCode } from '../types/investigation';

interface CyberGuardChatViewProps {
  language: LanguageCode;
  initialPrompt?: string | null;
  onConsumedInitialPrompt?: () => void;
}

export function CyberGuardChatView({
  language,
  initialPrompt,
  onConsumedInitialPrompt,
}: CyberGuardChatViewProps) {
  const { t } = useTranslation();
  const greetingText = t('cyberGuard.initialGreeting');
  const quickPrompts = t('cyberGuard.quickPrompts', { returnObjects: true }) as string[];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: greetingText,
      timestamp: new Date().toISOString(),
      language,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === 'welcome'
          ? {
              ...m,
              content: greetingText,
              language,
            }
          : m
      )
    );
  }, [language, greetingText]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      void sendMessage(initialPrompt);
      onConsumedInitialPrompt?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const requestLang = language;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
      language: requestLang,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const resp = await fetch('/api/cyberguard/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language: requestLang,
          history: nextHistory
            .filter((m) => m.id !== 'welcome' && !m.isError)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            content: data.error || t('common.errorGeneric'),
            timestamp: new Date().toISOString(),
            language: requestLang,
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: data.reply,
            provider: data.provider,
            timestamp: data.timestamp || new Date().toISOString(),
            language: requestLang,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: t('common.errorGeneric'),
          timestamp: new Date().toISOString(),
          language: requestLang,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-4 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <Bot className="w-6 h-6 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xl font-bold cyber-heading">{t('cyberGuard.title')}</h2>
              <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
                {t('cyberGuard.subtitle')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setMessages([
                {
                  id: 'welcome',
                  role: 'assistant',
                  content: greetingText,
                  timestamp: new Date().toISOString(),
                  language,
                },
              ])
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] transition-colors whitespace-nowrap self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t('cyberGuard.clearChat')}
          </button>
        </div>

        <div className="flex items-center gap-2.5 rounded-lg border border-[#00BFFF]/35 bg-[#00BFFF]/10 px-4 py-2.5 text-xs text-sky-900 dark:text-[#8BE8FF]">
          <ShieldCheck className="w-4 h-4 shrink-0 text-sky-600 dark:text-[#00E5FF]" />
          <span>{t('cyberGuard.safetyBanner')}</span>
        </div>

        {/* Quick Example Prompts */}
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="text-left px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Thread */}
        <div className="h-[420px] overflow-y-auto rounded-xl border border-slate-200 dark:border-[#164A70] bg-slate-50/85 dark:bg-[#030914]/88 p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  msg.role === 'user'
                    ? 'bg-[#1677FF] text-white'
                    : 'bg-[#00BFFF]/15 text-sky-700 dark:text-[#00E5FF] border border-[#00BFFF]/40'
                }`}
              >
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div
                className={`max-w-[82%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#1677FF] text-white shadow-[0_0_12px_rgba(22,119,255,0.28)]'
                    : msg.isError
                      ? 'bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300'
                      : 'bg-white dark:bg-[#0A1930] border border-slate-200 dark:border-[#164A70] text-slate-800 dark:text-white'
                }`}
              >
                <div>{msg.content}</div>
                {msg.role === 'assistant' && !msg.isError && msg.provider && (
                  <div className="mt-2 pt-1.5 border-t border-slate-200/70 dark:border-[#164A70]/60 text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#9CB8D0]">
                    {msg.provider}
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#9CB8D0]">
              <Loader2 className="w-4 h-4 animate-spin text-[#00BFFF]" />
              <span>{t('common.analyzing')}</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('cyberGuard.placeholder')}
            className="flex-1 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#9CB8D0]/60 focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] disabled:opacity-50 text-white text-sm font-semibold transition-all shadow-[0_0_14px_rgba(0,191,255,0.28)] whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            {t('cyberGuard.send')}
          </button>
        </form>
      </div>
    </div>
  );
}
