import React, { useState } from 'react';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { SourceCitation as SourceCitationType } from '../types';

interface SourceCitationProps {
  sources: SourceCitationType[];
}

export const SourceCitation: React.FC<SourceCitationProps> = ({ sources }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-3 pt-3 border-t border-slate-800 text-xs">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-medium transition-colors mb-2 w-full text-left"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>Kaynak Alıntıları ({sources.length})</span>
        {isExpanded ? (
          <ChevronUp className="w-3.5 h-3.5 ml-auto" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 ml-auto" />
        )}
      </button>

      {isExpanded && (
        <div className="space-y-2 mt-2">
          {sources.map((src, index) => (
            <div
              key={src.chunk_id || index}
              className="bg-slate-950/80 border border-slate-800 rounded-lg p-2.5 text-slate-300"
            >
              <div className="flex items-center justify-between text-slate-400 font-mono text-[11px] mb-1">
                <span className="font-semibold text-slate-200">{src.filename}</span>
                <span className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                  Sayfa {src.page}
                </span>
              </div>
              <p className="italic text-slate-400 bg-slate-900/60 p-2 rounded border border-slate-800/50 text-[11px] leading-relaxed">
                "{src.snippet}"
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
