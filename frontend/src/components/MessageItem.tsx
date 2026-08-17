import React from 'react';
import { User, Bot } from 'lucide-react';
import { Message } from '../types';
import { SourceCitation } from './SourceCitation';

interface MessageItemProps {
  message: Message;
}

export const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex gap-3 my-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white font-medium shadow-md ${
          isUser ? 'bg-blue-600' : 'bg-indigo-600'
        }`}
      >
        {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </div>

      <div
        className={`max-w-[80%] rounded-2xl p-4 shadow-sm text-sm leading-relaxed ${
          isUser
            ? 'bg-blue-600 text-white rounded-tr-none'
            : 'bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-none'
        }`}
      >
        <div className="flex items-center justify-between gap-4 mb-1 text-[11px] opacity-75">
          <span className="font-semibold">{isUser ? 'Siz' : 'AI Asistan'}</span>
          <span>{message.timestamp}</span>
        </div>

        <div className="whitespace-pre-wrap">{message.text}</div>

        {!isUser && message.sources && message.sources.length > 0 && (
          <SourceCitation sources={message.sources} />
        )}
      </div>
    </div>
  );
};
