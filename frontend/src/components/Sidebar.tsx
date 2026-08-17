import React, { useRef } from 'react';
import { BookOpen, Upload, Trash2, FileText, Loader2, Plus } from 'lucide-react';
import { DocumentMetadata } from '../types';

interface SidebarProps {
  documents: DocumentMetadata[];
  isUploading: boolean;
  onUpload: (file: File) => void;
  onDelete: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  documents,
  isUploading,
  onUpload,
  onDelete,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
      e.target.value = '';
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <aside className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col h-full shrink-0">
      {/* Header */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/20">
          <BookOpen className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-slate-100 text-lg leading-tight">Study Assistant</h1>
          <p className="text-xs text-slate-400">RAG Document Q&A Engine</p>
        </div>
      </div>

      {/* Upload Section */}
      <div className="p-4 border-b border-slate-800">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.txt,.docx"
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-medium text-sm rounded-xl transition-all shadow-md shadow-blue-600/20"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Yükleniyor...</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Yeni Doküman Yükle</span>
            </>
          )}
        </button>
      </div>

      {/* Document List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400 px-1 mb-2">
          <span>YÜKLENEN DOKÜMANLAR</span>
          <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full text-[10px]">
            {documents.length}
          </span>
        </div>

        {documents.length === 0 ? (
          <div className="text-center py-8 px-4 border border-dashed border-slate-800 rounded-xl">
            <Upload className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-xs text-slate-400 font-medium">Henüz doküman yüklenmedi</p>
            <p className="text-[11px] text-slate-500 mt-1">PDF, TXT veya DOCX yükleyerek başlayın</p>
          </div>
        ) : (
          documents.map((doc) => (
            <div
              key={doc.document_id}
              className="group bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 p-3 rounded-xl transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="text-xs font-medium text-slate-200 truncate">
                    {doc.filename}
                  </span>
                </div>
                <button
                  onClick={() => onDelete(doc.document_id)}
                  className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-rose-950/40 transition-colors opacity-0 group-hover:opacity-100"
                  title="Dokümanı Sil"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-400 font-mono">
                <span>{formatBytes(doc.file_size)}</span>
                <span>•</span>
                <span>{doc.page_count} sayfa</span>
                <span>•</span>
                <span>{doc.total_chunks} chunk</span>
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
};
