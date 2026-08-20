import sys
from app.core.config import settings
from langchain_openai import ChatOpenAI, OpenAIEmbeddings

def test_openai_connections():
    print("--- OpenAI Entegrasyon Testi Başlatılıyor ---")
    try:
        print("\n1. LLM (Chat) Bağlantısı Test Ediliyor...")
        llm = ChatOpenAI(
            model=settings.OPENAI_MODEL,
            api_key=settings.OPENAI_API_KEY,
            temperature=0
        )
        response = llm.invoke("Hello! Confirm with one short sentence that you are active.")
        print(f"✅ LLM Yanıtı: {response.content}")

        print("\n2. Embedding Bağlantısı Test Ediliyor...")
        embeddings = OpenAIEmbeddings(
            model=settings.OPENAI_EMBEDDING_MODEL,
            api_key=settings.OPENAI_API_KEY
        )
        vector = embeddings.embed_query("Test embedding vector generation.")
        print(f"✅ Embedding Oluşturuldu. Vektör Boyutu: {len(vector)}")
        
        print("\n🎉 Tüm OpenAI bağlantıları başarıyla doğrulandı!")
    except Exception as e:
        print(f"\n[X] Hata Olustu: {e}")
        sys.exit(1)

if __name__ == "__main__":
    test_openai_connections()
