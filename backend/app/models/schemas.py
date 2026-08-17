from pydantic import BaseModel
from typing import List, Optional, Dict

class DocumentMetadata(BaseModel):
    document_id: str
    filename: str
    file_size: int
    page_count: int
    total_chunks: int

class DocumentListResponse(BaseModel):
    documents: List[DocumentMetadata]

class UploadResponse(BaseModel):
    message: str
    document: DocumentMetadata

class DeleteResponse(BaseModel):
    message: str
    document_id: str

# --- AŞAMA 3 EKLENTİLERİ ---
class SourceCitation(BaseModel):
    filename: str
    page: int
    chunk_id: str
    snippet: str

class ChatRequest(BaseModel):
    question: str
    top_k: Optional[int] = 4

class ChatResponse(BaseModel):
    answer: str
    sources: List[SourceCitation]

# --- AŞAMA 5 EKLENTİLERİ ---
class QuizOption(BaseModel):
    key: str # "A", "B", "C", "D"
    text: str

class QuizQuestion(BaseModel):
    id: int
    question: str
    options: List[QuizOption]
    correct_answer: str # "A", "B", "C", veya "D"
    explanation: str

class QuizResponse(BaseModel):
    title: str
    questions: List[QuizQuestion]

class SummaryResponse(BaseModel):
    title: str
    main_topics: List[str]
    key_concepts: List[Dict[str, str]]
    important_takeaways: List[str]
    summary_text: str
