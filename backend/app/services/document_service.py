import os
import tempfile
from typing import List
from langchain_core.documents import Document
from langchain_community.document_loaders import PyPDFLoader, Docx2txtLoader, TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

class DocumentService:
    def load_and_split_document(self, file_bytes: bytes, filename: str) -> List[Document]:
        """Dosya uzantısına göre uygun loader kullanarak dokümanı yükler ve parçalar."""
        temp_dir = tempfile.mkdtemp()
        temp_path = os.path.join(temp_dir, filename)
        
        docs: List[Document] = []
        ext = os.path.splitext(filename)[1].lower()
        
        try:
            with open(temp_path, "wb") as f:
                f.write(file_bytes)
                
            if ext == ".pdf":
                loader = PyPDFLoader(temp_path)
                docs = loader.load()
            elif ext in [".docx", ".doc"]:
                loader = Docx2txtLoader(temp_path)
                docs = loader.load()
            elif ext in [".txt", ".md"]:
                loader = TextLoader(temp_path, encoding="utf-8")
                docs = loader.load()
            else:
                loader = TextLoader(temp_path, encoding="utf-8")
                docs = loader.load()
        except Exception as e:
            text_str = file_bytes.decode("utf-8", errors="ignore")
            docs = [Document(page_content=text_str, metadata={"source": filename, "page": 1})]
        finally:
            if os.path.exists(temp_path):
                try:
                    os.remove(temp_path)
                except Exception:
                    pass
            if os.path.exists(temp_dir):
                try:
                    os.rmdir(temp_dir)
                except Exception:
                    pass
                    
        if not docs:
            return []
            
        page_count = len(docs)
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200
        )
        chunks = text_splitter.split_documents(docs)
        
        for i, chunk in enumerate(chunks):
            page_num = chunk.metadata.get("page", 1)
            chunk.metadata["source"] = filename
            chunk.metadata["filename"] = filename
            chunk.metadata["page"] = page_num
            chunk.metadata["file_size"] = len(file_bytes)
            chunk.metadata["total_pages"] = page_count
            chunk.metadata["total_chunks"] = len(chunks)
            chunk.metadata["chunk_id"] = f"{filename}_chunk_{i}"
            
        return chunks

document_service = DocumentService()
