import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Loader2, Sparkles, HelpCircle, FileText, Zap } from 'lucide-react';
import { Message } from '../types';
import { MessageItem } from './MessageItem';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (text: string) => void;
}

const QUICK_PROMPTS = [
  {
    label: "📝 5 Soruluk Test Oluştur",
    prompt: "Yüklenen ders materyaline dayanarak cevapları ve açıklamalarıyla birlikte 5 çoktan seçmeli test sorusu oluştur.",
    icon: HelpCircle
  },
  {
    label: "📌 Belgenin Özetini Çıkar",
    prompt: "Yüklenen ders materyalinin ana konularını, temel kavramlarını ve önemli noktalarını içeren kapsamlı bir özet çıkar.",
    icon: FileText
  },
  {
    label: "💡 Sınavda Çıkabilecek 3 Kritik Nokta",
    prompt: "Yüklenen ders notlarında sınavda çıkma ihtimali en yüksek 3 kritik konuyu ve tanımlarını pedagojik olarak vurgula.",
    icon: Zap
  }
];

export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  isLoading,
  onSendMessage,
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleQuickPrompt = (promptText: string) => {
    if (isLoading) return;
    onSendMessage(promptText);
  };

  return (
    <main className="flex-1 flex flex-col h-full bg-slate-950 relative overflow-hidden">
      {/* Top Header */}
      <header className="h-16 border-b border-slate-800/80 bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between shrink-0 shadow-md z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 text-indigo-400 rounded-xl border border-indigo-500/30 shadow-inner">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-slate-100 text-sm tracking-wide">Akademik Çalışma Asistanı</h2>
              <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-500/20">Aktif</span>
            </div>
            <p className="text-xs text-slate-400">OpenAI GPT-4o & Text Embedding 3</p>
          </div>
        </div>
      </header>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-6 space-y-2">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto py-12">
            <div className="p-4 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border border-indigo-500/20 rounded-3xl mb-5 text-indigo-400 shadow-2xl">
              <Sparkles className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">Çalışma Asistanınıza Hoş Geldiniz!</h3>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed max-w-md">
              Sol taraftan ders notlarınızı (PDF, DOCX, TXT) yükleyin. Sorular sorabilir, otomatik test ve özet çıkarabilirsiniz.
            </p>

            {/* Welcome Quick Prompt Cards */}
            <div className="grid grid-cols-1 gap-3 w-full max-w-md">
              {QUICK_PROMPTS.map((qp, idx) => {
                const IconComp = qp.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => handleQuickPrompt(qp.prompt)}
                    className="flex items-center gap-3 p-3.5 bg-slate-900/60 hover:bg-slate-800/90 border border-slate-800 hover:border-indigo-500/40 rounded-xl text-left text-xs font-medium text-slate-200 transition-all group shadow-sm hover:shadow-indigo-500/10"
                  >
                    <div className="p-2 bg-indigo-600/10 text-indigo-400 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span>{qp.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          messages.map((msg) => <MessageItem key={msg.id} message={msg} />)
        )}

        {isLoading && (
          <div className="flex gap-3.5 my-5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shrink-0 text-white shadow-lg">
              <Bot className="w-5 h-5" />
            </div>
            <div className="bg-slate-800/70 border border-slate-700/50 text-slate-200 rounded-2xl rounded-tl-xs p-4 text-sm flex items-center gap-3 shadow-lg">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
              <span>Ders materyali taranıyor ve akademik yanıt hazırlanıyor...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Input Area */}
      <footer className="p-4 border-t border-slate-800/80 bg-slate-900/90 backdrop-blur-md">
        <div className="max-w-4xl mx-auto space-y-3">
          {/* Quick Action Pill Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {QUICK_PROMPTS.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickPrompt(qp.prompt)}
                disabled={isLoading}
                className="whitespace-nowrap flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-800/80 hover:bg-indigo-600/20 border border-slate-700/60 hover:border-indigo-500/50 text-slate-300 hover:text-indigo-300 rounded-full text-xs font-medium transition-all shadow-sm disabled:opacity-50 shrink-0"
              >
                <span>{qp.label}</span>
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ders materyalleriniz hakkında soru sorun veya konu açıklaması isteyin..."
              disabled={isLoading}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3.5 pl-4 pr-12 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all disabled:opacity-50 shadow-inner"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-600 text-white rounded-lg transition-all shadow-md shadow-blue-600/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </footer>
    </main>
  );
};
