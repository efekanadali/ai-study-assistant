from fastapi import APIRouter, UploadFile, File, HTTPException
from app.models.schemas import DocumentListResponse, UploadResponse, DeleteResponse, DocumentMetadata
from app.services.vector_store import vector_store_service
from app.services.document_service import document_service

router = APIRouter()

@router.get("/", response_model=DocumentListResponse)
def list_documents():
    raw_docs = vector_store_service.get_all_documents_metadata()
    documents = [
        DocumentMetadata(
            document_id=doc.get("document_id") or doc.get("id") or doc.get("filename"),
            filename=doc.get("filename") or "Belge",
            file_size=doc.get("file_size", 0),
            page_count=doc.get("page_count") or doc.get("pages", 1),
            total_chunks=doc.get("total_chunks", 1)
        )
        for doc in raw_docs
    ]
    return DocumentListResponse(documents=documents)

@router.post("/upload", response_model=UploadResponse)
async def upload_document(file: UploadFile = File(...)):
    filename = file.filename or "uploaded_document.pdf"
    content = await file.read()
    file_size = len(content)
    
    chunks = document_service.load_and_split_document(content, filename)
    if not chunks:
        raise HTTPException(status_code=400, detail="Dokümandan metin çıkarılamadı.")
        
    vector_store_service.add_documents(chunks)
    
    page_count = chunks[0].metadata.get("total_pages", 1) if chunks else 1
    total_chunks = len(chunks)
    
    doc_metadata = DocumentMetadata(
        document_id=filename,
        filename=filename,
        file_size=file_size,
        page_count=page_count,
        total_chunks=total_chunks
    )
    
    return UploadResponse(
        message="Doküman başarıyla yüklendi ve indekslendi.",
        document=doc_metadata
    )

@router.delete("/{document_id}", response_model=DeleteResponse)
def delete_document(document_id: str):
    vector_store_service.delete_document_by_filename(document_id)
    return DeleteResponse(
        message="Doküman silindi",
        document_id=document_id
    )
