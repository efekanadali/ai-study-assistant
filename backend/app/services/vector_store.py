import os
from typing import List, Dict, Any
from langchain_core.documents import Document
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from app.core.config import settings

class VectorStoreService:
    def __init__(self):
        os.makedirs(settings.CHROMA_PERSIST_DIRECTORY, exist_ok=True)
        self.embeddings = OpenAIEmbeddings(
            model=settings.OPENAI_EMBEDDING_MODEL,
            api_key=settings.OPENAI_API_KEY
        )
        self.vector_store = Chroma(
            persist_directory=settings.CHROMA_PERSIST_DIRECTORY,
            embedding_function=self.embeddings,
            collection_name="study_materials"
        )

    def add_documents(self, documents: List[Document]) -> List[str]:
        """Gelen döküman parçalarını (chunk) ChromaDB'ye ekler ve kaydeder."""
        if not documents:
            return []
        ids = self.vector_store.add_documents(documents=documents)
        try:
            self.vector_store.persist()
        except Exception:
            pass
        return ids

    def similarity_search(self, query: str, k: int = 4) -> List[Document]:
        """Soruyla en alakalı döküman parçalarını getirir."""
        return self.vector_store.similarity_search(query=query, k=k)

    def get_all_documents_metadata(self) -> List[Dict[str, Any]]:
        """Kayıtlı belgelerin benzersiz listesini frontend'in beklediği formatta döner."""
        try:
            data = self.vector_store.get()
            metadatas = data.get("metadatas", [])
            docs_map = {}
            for meta in metadatas:
                if not meta:
                    continue
                name = meta.get("source") or meta.get("filename") or meta.get("file_name") or "Belge"
                base_name = os.path.basename(str(name))
                if base_name not in docs_map:
                    docs_map[base_name] = {
                        "id": base_name,
                        "document_id": base_name,
                        "name": base_name,
                        "filename": base_name,
                        "source": base_name,
                        "pages": meta.get("total_pages") or meta.get("page", 1),
                        "page_count": meta.get("total_pages") or meta.get("page", 1),
                        "file_size": meta.get("file_size", 0),
                        "total_chunks": 1
                    }
                else:
                    docs_map[base_name]["total_chunks"] += 1
                    page = meta.get("page", 1)
                    if page > docs_map[base_name]["page_count"]:
                        docs_map[base_name]["page_count"] = page
                        docs_map[base_name]["pages"] = page
                    if meta.get("file_size", 0) > docs_map[base_name]["file_size"]:
                        docs_map[base_name]["file_size"] = meta.get("file_size", 0)
            return list(docs_map.values())
        except Exception as e:
            print(f"Metadata listeleme hatası: {e}")
            return []

    def delete_document_by_filename(self, filename: str) -> bool:
        """Belirtilen dosya adına ait chunk'ları ChromaDB'den siler."""
        try:
            data = self.vector_store.get()
            ids_to_delete = []
            for doc_id, meta in zip(data.get("ids", []), data.get("metadatas", [])):
                if not meta:
                    continue
                name = meta.get("source") or meta.get("filename") or meta.get("file_name") or ""
                if os.path.basename(str(name)) == filename or doc_id == filename:
                    ids_to_delete.append(doc_id)
            if ids_to_delete:
                self.vector_store.delete(ids=ids_to_delete)
                try:
                    self.vector_store.persist()
                except Exception:
                    pass
            return True
        except Exception as e:
            print(f"Doküman silme hatası: {e}")
            return False

vector_store_service = VectorStoreService()
