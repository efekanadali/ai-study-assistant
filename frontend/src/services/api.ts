import { DocumentMetadata, SourceCitation } from '../types';

const API_BASE_URL = 'http://localhost:8000/api/v1';

export interface ChatResponse {
  answer: string;
  sources: SourceCitation[];
}

export const api = {
  async getDocuments(): Promise<DocumentMetadata[]> {
    const res = await fetch(`${API_BASE_URL}/documents`);
    if (!res.ok) {
      throw new Error('Doküman listesi alınamadı.');
    }
    const data = await res.json();
    return data.documents || [];
  },

  async uploadDocument(file: File): Promise<DocumentMetadata> {
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`${API_BASE_URL}/documents/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Doküman yüklenemedi.');
    }

    const data = await res.json();
    return data.document;
  },

  async deleteDocument(documentId: string): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/documents/${documentId}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Doküman silinemedi.');
    }
  },

  async askQuestion(question: string, top_k: number = 4): Promise<ChatResponse> {
    const res = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question, top_k }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Soru yanıtlanamadı.');
    }

    return await res.json();
  },
};
