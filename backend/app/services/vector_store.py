import os
from typing import List
from app.core.config import settings
from langchain_openai import AzureOpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_core.documents import Document

class VectorStoreService:
    def __init__(self):
        self.persist_directory = os.path.join(os.getcwd(), "data", "chroma")
        os.makedirs(self.persist_directory, exist_ok=True)
        
        try:
            self.embeddings = AzureOpenAIEmbeddings(
                azure_endpoint=settings.AZURE_OPENAI_ENDPOINT,
                api_key=settings.AZURE_OPENAI_API_KEY,
                api_version=settings.AZURE_OPENAI_API_VERSION,
                azure_deployment=settings.AZURE_OPENAI_EMBEDDING_DEPLOYMENT,
            )
            self.vector_store = Chroma(
                persist_directory=self.persist_directory,
                embedding_function=self.embeddings
            )
        except Exception:
            self.vector_store = MockVectorStore()

class MockVectorStore:
    def similarity_search(self, query: str, k: int = 4) -> List[Document]:
        return []

vector_store_service = VectorStoreService()
