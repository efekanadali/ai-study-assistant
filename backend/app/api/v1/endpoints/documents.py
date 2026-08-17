from fastapi import APIRouter, UploadFile, File
from app.models.schemas import DocumentListResponse, UploadResponse, DeleteResponse, DocumentMetadata

router = APIRouter()

@router.get("/", response_model=DocumentListResponse)
def list_documents():
    return DocumentListResponse(documents=[])

@router.post("/upload", response_model=UploadResponse)
def upload_document(file: UploadFile = File(...)):
    doc = DocumentMetadata(
        document_id="demo-id",
        filename=file.filename or "unknown.pdf",
        file_size=0,
        page_count=0,
        total_chunks=0
    )
    return UploadResponse(message="File uploaded successfully", document=doc)

@router.delete("/{document_id}", response_model=DeleteResponse)
def delete_document(document_id: str):
    return DeleteResponse(message="Document deleted", document_id=document_id)
