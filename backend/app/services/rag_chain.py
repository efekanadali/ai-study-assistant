from typing import List, Dict, Any
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from app.core.config import settings
from app.services.vector_store import vector_store_service
from app.models.schemas import SourceCitation, ChatResponse

class RAGService:
    def __init__(self):
        self.llm = ChatOpenAI(
            model=settings.OPENAI_MODEL,
            api_key=settings.OPENAI_API_KEY,
            temperature=0.0
        )

        self.qa_prompt = ChatPromptTemplate.from_messages([
            ("system", """Sen üniversite öğrencilerine yardımcı olan uzman bir Akademik Çalışma Asistanısın (Study Assistant).
Sana verilen bağlamı (Context) temel alarak öğrencinin sorularını yanıtla, özet çıkar, önemli noktaları vurgula ve çalışma tavsiyeleri üret.

Yönergeler:
1. Sorulan soruları ve özet taleplerini SADECE verilen bağlamdaki bilgiler ışığında sentezle.
2. Öğrenci sınav tavsiyesi, ana hatlar veya kritik noktalar istediğinde; bağlamda geçen en temel teknik kavramları ve tanımları pedagojik olarak öne çıkar.
3. Bağlamla tamamen alakasız (ders notunda hiç geçmeyen) konular sorulduğunda doğrudan: "Yüklenen ders materyalinde bu sorunun cevabı bulunamadı." yanıtını ver.
4. Yanıtlarında net, yapılandırılmış (maddeli) ve akademik bir üslup kullan."""),
            ("human", """Bağlam (Context):
{context}

Öğrencinin Sorusu / Talebi:
{question}""")
        ])

    def answer_question(self, question: str, top_k: int = 6) -> ChatResponse:
        docs = vector_store_service.vector_store.similarity_search(question, k=top_k)

        if not docs:
            return ChatResponse(
                answer="Sistemde henüz işlenmiş bir ders materyali bulunmuyor. Lütfen önce bir PDF dokümanı yükleyin.",
                sources=[]
            )

        context_parts = []
        sources: List[SourceCitation] = []

        for doc in docs:
            context_parts.append(doc.page_content)
            meta = doc.metadata
            citation = SourceCitation(
                filename=meta.get("filename") or meta.get("source") or "Unknown",
                page=meta.get("page", 1),
                chunk_id=meta.get("chunk_id", "N/A"),
                snippet=doc.page_content[:150] + "..." if len(doc.page_content) > 150 else doc.page_content
            )
            if not any(s.filename == citation.filename and s.page == citation.page for s in sources):
                sources.append(citation)

        combined_context = "\n\n---\n\n".join(context_parts)

        formatted_prompt = self.qa_prompt.format_messages(
            context=combined_context,
            question=question
        )

        llm_response = self.llm.invoke(formatted_prompt)

        return ChatResponse(
            answer=llm_response.content,
            sources=sources
        )

rag_service = RAGService()
