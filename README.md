# 📚 AI Study Assistant (Full-Stack RAG Application)

> An enterprise-grade, full-stack Retrieval-Augmented Generation (RAG) platform designed to transform personal course materials and study documents into an interactive AI study environment.

---

## 🌟 Overview

**AI Study Assistant** allows students and researchers to upload study materials (PDF, TXT, DOCX), automatically index them into a high-performance local vector store (**ChromaDB**), and interact with an AI academic tutor backed by **Standard OpenAI API (GPT-4o)** and **Text Embedding 3 Small** (1536 dimensions).

### Key Highlights
- ⚡ **Full-Stack Architecture**: Modern React (Vite + TypeScript + Tailwind CSS) frontend with a fast, robust FastAPI Python backend.
- 🎨 **Modern SaaS UI**: Dark glassmorphic design, custom smooth scrollbars, and dynamic message bubbles.
- 📝 **Rich Markdown Rendering**: Full markdown formatting via `react-markdown` and `remark-gfm` supporting headers, bold text, lists, quotes, and syntax-highlighted code blocks.
- ⚡ **Quick Action Prompts**: One-click prompt chips for instant quiz creation ("📝 5 Soruluk Test Oluştur"), document summarization ("📌 Belgenin Özetini Çıkar"), and exam key-point extraction ("💡 Sınavda Çıkabilecek 3 Kritik Nokta").
- 📄 **Multi-Format Document Parsing**: Native parsing support for `.pdf` (`PyPDFLoader`), `.docx` (`Docx2txtLoader`), and `.txt` (`TextLoader`).
- 🎯 **Ground-Truth RAG & Citations**: Deep semantic retrieval (`k=6`) with expandable source citations featuring filename and page-number badges.
- 🛡️ **Pedagogical Guardrails & Anti-Hallucination**: Explicit system prompt guardrails preventing prompt injections and enforcing strict ground-truth responses (`"Yüklenen ders materyalinde bu sorunun cevabı bulunamadı."`).

---

## 📐 System Architecture

```mermaid
graph TD
    subgraph Client ["Frontend (React 18 + Vite + Tailwind CSS)"]
        UI["Modern SaaS UI"]
        Sidebar["Document Manager"]
        Chat["Interactive Chat & Quick Prompts"]
        Markdown["ReactMarkdown + RemarkGFM"]
    end

    subgraph API ["Backend API (FastAPI)"]
        Router["API Router (/api/v1)"]
        DocEp["/documents Endpoints"]
        ChatEp["/chat Endpoint"]
        DocService["DocumentService (PDF / DOCX / TXT)"]
    end

    subgraph RAG ["RAG & AI Engine"]
        RagChain["RAG Service (LangChain)"]
        Guardrails["Academic System Prompt"]
        OpenAILLM["OpenAI GPT-4o"]
        OpenAIEmb["OpenAI Text-Embedding-3-Small"]
    end

    subgraph Storage ["Vector DB & Local Storage"]
        Chroma["ChromaDB Vector Store (k=6)"]
        Files["Data Directory (data/chroma)"]
    end

    UI --> Sidebar
    UI --> Chat
    Chat --> Markdown
    Sidebar --> DocEp
    Chat --> ChatEp

    DocEp --> DocService
    DocService --> OpenAIEmb
    OpenAIEmb --> Chroma

    ChatEp --> RagChain
    RagChain --> Guardrails
    RagChain --> Chroma
    Chroma --> RagChain
    RagChain --> OpenAILLM
    OpenAILLM --> ChatEp
```

---

## 📄 Document Processing Pipeline

1. **Multi-Format Loading**:
   - `.pdf` parsed with `PyPDFLoader`
   - `.docx` parsed with `Docx2txtLoader`
   - `.txt` parsed with `TextLoader` (UTF-8)
2. **Chunking Strategy**:
   - `RecursiveCharacterTextSplitter` configured with `chunk_size = 1000` and `chunk_overlap = 200`.
   - Rich metadata attached to every chunk: `source`, `filename`, `page`, `file_size`, `total_pages`, `total_chunks`.
3. **Vector Indexing**:
   - Embedded with OpenAI `text-embedding-3-small` (1536 dimensions) and persisted in local **ChromaDB** (`collection_name="study_materials"`).

---

## 🚀 Quick Start Guide

### Prerequisites
- **Python**: 3.10+
- **Node.js**: 18+
- **OpenAI API Key**: Active OpenAI API key with access to `gpt-4o` and `text-embedding-3-small`.

### 1. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Create & activate virtual environment
python -m venv venv

# On Windows PowerShell:
.\venv\Scripts\Activate.ps1
# On Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure Environment Variables
cp .env.example .env
```

Set your `.env` variables:
```env
OPENAI_API_KEY=sk-proj-your-api-key-here
OPENAI_MODEL=gpt-4o
OPENAI_EMBEDDING_MODEL=text-embedding-3-small
CHROMA_PERSIST_DIRECTORY=./data/chroma
BACKEND_CORS_ORIGINS=["http://localhost:5173","http://127.0.0.1:5173"]
```

Start the FastAPI backend:
```bash
uvicorn app.main:app --reload --port 8000
```
- Backend URL: `http://localhost:8000`  
- Swagger API Docs: `http://localhost:8000/docs`

### 2. Frontend Setup

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (includes react-markdown & remark-gfm)
npm install

# Start Vite dev server
npm run dev
```
- Frontend URL: `http://localhost:5173`

---

## 🔌 API Endpoints Summary

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Service health check |
| `GET` | `/api/v1/documents/` | List all indexed documents with page & chunk stats |
| `POST` | `/api/v1/documents/upload` | Upload & vectorize `.pdf`, `.docx`, or `.txt` documents |
| `DELETE` | `/api/v1/documents/{id}` | Remove document vectors from ChromaDB |
| `POST` | `/api/v1/chat/` | Query RAG engine with semantic search (`k=6`) and citations |

---

## 🛡️ Security & Guardrails

The RAG engine enforces an **Academic Study Assistant** prompt structure designed to prevent hallucination and prompt injection:
1. Answers and summaries are synthesized **strictly** from the retrieved context (`k=6`).
2. Pedagogically highlights technical terms and key definitions for exam prep.
3. Fallback to `"Yüklenen ders materyalinde bu sorunun cevabı bulunamadı."` if context does not contain the answer.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Vite, ReactMarkdown, RemarkGFM
- **Backend**: FastAPI, Pydantic v2, Uvicorn, Python 3.12
- **AI/LLM**: Standard OpenAI API (GPT-4o, Text Embedding 3 Small), LangChain
- **Vector DB**: ChromaDB
- **Parsers**: PyPDF, Docx2txt

---

## 📄 License

MIT License.
