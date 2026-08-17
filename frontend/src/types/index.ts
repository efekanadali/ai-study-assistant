export interface DocumentMetadata {
  document_id: string;
  filename: string;
  file_size: number;
  page_count: number;
  total_chunks: number;
}

export interface SourceCitation {
  filename: string;
  page: number;
  chunk_id: string;
  snippet: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  sources?: SourceCitation[];
  timestamp: string;
}
