import React from 'react';
import { User, Bot, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Message } from '../types';
import { SourceCitation } from './SourceCitation';

interface MessageItemProps {
  message: Message;
}

export const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex gap-3.5 my-5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white font-medium shadow-lg transition-transform duration-200 hover:scale-105 ${
          isUser
            ? 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-500/20'
            : 'bg-gradient-to-br from-indigo-600 to-purple-600 shadow-indigo-500/20'
        }`}
      >
        {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </div>

      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-5 shadow-lg leading-relaxed text-sm ${
          isUser
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-xs shadow-blue-900/20'
            : 'bg-slate-800/70 border border-slate-700/50 text-slate-100 rounded-tl-xs backdrop-blur-md shadow-slate-950/40'
        }`}
      >
        <div className="flex items-center justify-between gap-4 mb-2 pb-2 border-b border-white/10 text-[11px] opacity-80">
          <div className="flex items-center gap-1.5 font-bold tracking-wide">
            {!isUser && <Sparkles className="w-3.5 h-3.5 text-amber-400" />}
            <span>{isUser ? 'Siz' : 'AI Akademik Asistan'}</span>
          </div>
          <span className="font-mono text-[10px]">{message.timestamp}</span>
        </div>

        {isUser ? (
          <div className="whitespace-pre-wrap">{message.text}</div>
        ) : (
          <div className="prose prose-invert max-w-none text-slate-200 text-sm leading-relaxed space-y-2">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => <h1 className="text-lg font-bold text-slate-100 mt-3 mb-2 pb-1 border-b border-slate-700">{children}</h1>,
                h2: ({ children }) => <h2 className="text-base font-bold text-slate-100 mt-3 mb-1">{children}</h2>,
                h3: ({ children }) => <h3 className="text-sm font-semibold text-blue-300 mt-2 mb-1">{children}</h3>,
                p: ({ children }) => <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>,
                ul: ({ children }) => <ul className="list-disc list-inside space-y-1 my-2 pl-1 text-slate-200">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 my-2 pl-1 text-slate-200">{children}</ol>,
                li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                strong: ({ children }) => <strong className="font-semibold text-white bg-slate-700/40 px-1 py-0.5 rounded">{children}</strong>,
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-blue-500 pl-3 italic text-slate-300 my-2 bg-slate-900/50 py-1.5 rounded-r">
                    {children}
                  </blockquote>
                ),
                code: ({ className, children, ...props }) => {
                  const isInline = !className;
                  return isInline ? (
                    <code className="bg-slate-950 px-1.5 py-0.5 border border-slate-800 rounded font-mono text-xs text-blue-300" {...props}>
                      {children}
                    </code>
                  ) : (
                    <pre className="bg-slate-950 p-4 border border-slate-800 rounded-xl overflow-x-auto my-3 font-mono text-xs text-emerald-400">
                      <code className={className} {...props}>{children}</code>
                    </pre>
                  );
                },
              }}
            >
              {message.text}
            </ReactMarkdown>
          </div>
        )}

        {!isUser && message.sources && message.sources.length > 0 && (
          <SourceCitation sources={message.sources} />
        )}
      </div>
    </div>
  );
};
