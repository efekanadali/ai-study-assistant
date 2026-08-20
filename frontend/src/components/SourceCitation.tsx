import React, { useState } from 'react';
import { FileText, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { SourceCitation as SourceCitationType } from '../types';

interface SourceCitationProps {
  sources: SourceCitationType[];
}

export const SourceCitation: React.FC<SourceCitationProps> = ({ sources }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-4 pt-3 border-t border-slate-700/40 text-xs">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-blue-400 hover:text-blue-300 font-medium transition-all w-full text-left group shadow-sm"
      >
        <FileText className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
        <span>Kaynak Alıntıları ({sources.length})</span>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 ml-auto text-slate-400" />
        ) : (
          <ChevronDown className="w-4 h-4 ml-auto text-slate-400" />
        )}
      </button>

      {isExpanded && (
        <div className="space-y-2.5 mt-3 animate-in fade-in slide-in-from-top-1 duration-200">
          {sources.map((src, index) => (
            <div
              key={src.chunk_id || index}
              className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3 text-slate-300 shadow-inner"
            >
              <div className="flex items-center justify-between font-mono text-[11px] mb-2">
                <div className="flex items-center gap-1.5 font-semibold text-slate-200 truncate">
                  <ExternalLink className="w-3 h-3 text-blue-400 shrink-0" />
                  <span className="truncate">{src.filename}</span>
                </div>
                <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded-md font-semibold text-[10px] shrink-0">
                  Sayfa {src.page}
                </span>
              </div>
              <p className="italic text-slate-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800/60 text-[11px] leading-relaxed">
                "{src.snippet}"
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
