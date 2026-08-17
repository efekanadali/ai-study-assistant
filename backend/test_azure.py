import sys
from app.core.config import settings
from langchain_openai import AzureChatOpenAI, AzureOpenAIEmbeddings

def test_azure_connections():
    print("--- Azure OpenAI Entegrasyon Testi Başlatılıyor ---")
    try:
        print("\n1. LLM (Chat) Bağlantısı Test Ediliyor...")
        llm = AzureChatOpenAI(
            azure_endpoint=settings.AZURE_OPENAI_ENDPOINT,
            api_key=settings.AZURE_OPENAI_API_KEY,
            api_version=settings.AZURE_OPENAI_API_VERSION,
            azure_deployment=settings.AZURE_OPENAI_CHAT_DEPLOYMENT,
            temperature=0
        )
        response = llm.invoke("Hello! Confirm with one short sentence that you are active.")
        print(f"✅ LLM Yanıtı: {response.content}")

        print("\n2. Embedding Bağlantısı Test Ediliyor...")
        embeddings = AzureOpenAIEmbeddings(
            azure_endpoint=settings.AZURE_OPENAI_ENDPOINT,
            api_key=settings.AZURE_OPENAI_API_KEY,
            api_version=settings.AZURE_OPENAI_API_VERSION,
            azure_deployment=settings.AZURE_OPENAI_EMBEDDING_DEPLOYMENT
        )
        vector = embeddings.embed_query("Test embedding vector generation.")
        print(f"✅ Embedding Oluşturuldu. Vektör Boyutu: {len(vector)}")
        
        print("\n🎉 Tüm Azure OpenAI bağlantıları başarıyla doğrulandı!")
    except Exception as e:
        print(f"\n❌ Hata Oluştu: {e}")
        sys.exit(1)

if __name__ == "__main__":
    test_azure_connections()
