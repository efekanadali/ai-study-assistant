from fastapi import APIRouter, HTTPException
from app.models.schemas import ChatRequest, ChatResponse
from app.services.rag_chain import rag_service

router = APIRouter()

@router.post("/", response_model=ChatResponse)
def chat_with_docs(request: ChatRequest):
    try:
        return rag_service.answer_question(question=request.question, top_k=request.top_k or 6)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
