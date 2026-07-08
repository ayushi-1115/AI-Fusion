import os
import fitz  # PyMuPDF
import docx2txt
import logging

logger = logging.getLogger(__name__)

# Simple in-memory document index fallback to ensure search functions immediately
DOCUMENT_INDEX = {}


def extract_text_from_file(file_path: str) -> str:
    """Extract clean text content based on file extension."""
    if not os.path.exists(file_path):
        return ""

    _, ext = os.path.splitext(file_path.lower())
    text = ""
    
    try:
        if ext == '.pdf':
            with fitz.open(file_path) as doc:
                text = "\n".join([page.get_text() for page in doc])
        elif ext in ['.docx', '.doc']:
            text = docx2txt.process(file_path)
        elif ext in ['.txt', '.csv']:
            with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                text = f.read()
    except Exception as e:
        logger.error(f"Failed to extract text from {file_path}: {str(e)}")
        
    return text


def index_document_for_rag(document_id: str, file_path: str):
    """Chunk and index document text for RAG queries."""
    text = extract_text_from_file(file_path)
    if not text:
        return

    # In a real environment, we use:
    # chroma_client = chromadb.Client()
    # collection = chroma_client.create_collection("ai-fusion-docs")
    # collection.add(documents=[text], ids=[document_id])
    
    # Store in memory for testing/demonstration
    DOCUMENT_INDEX[str(document_id)] = {
        "text": text,
        "chunks": [text[i:i+500] for i in range(0, len(text), 400)]
    }
    logger.info(f"Indexed document {document_id} successfully.")


def search_rag_documents(query: str, limit: int = 3) -> list:
    """Retrieve relevant text chunks matching search query."""
    results = []
    
    # Simple semantic keyword overlap matching
    query_words = set(query.lower().split())
    
    for doc_id, doc_data in DOCUMENT_INDEX.items():
        for chunk in doc_data["chunks"]:
            # Score based on word overlaps
            chunk_lower = chunk.lower()
            score = sum(1 for w in query_words if w in chunk_lower)
            if score > 0:
                results.append({
                    "document_id": doc_id,
                    "score": score,
                    "text": chunk.strip()
                })
                
    # Sort by relevance score
    results.sort(key=lambda x: x["score"], reverse=True)
    return results[:limit]
