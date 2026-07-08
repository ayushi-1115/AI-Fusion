from celery import shared_task
import logging
from apps.documents.models import Document
from apps.documents.rag_service import index_document_for_rag

logger = logging.getLogger(__name__)


@shared_task(name="apps.documents.tasks.index_document_task")
def index_document_task(document_id: str, file_path: str):
    """Asynchronous background task to extract text and index a document."""
    logger.info(f"Starting background RAG indexing for document {document_id}")
    
    try:
        doc = Document.objects.get(id=document_id)
        doc.status = 'processing'
        doc.save()
        
        # Call RAG indexing function
        index_document_for_rag(document_id, file_path)
        
        doc.status = 'completed'
        doc.save()
        logger.info(f"Successfully finished background indexing for document {document_id}")
        
    except Document.DoesNotExist:
        logger.error(f"Document {document_id} not found when executing celery task.")
    except Exception as e:
        logger.error(f"Failed to process document {document_id} in celery task: {str(e)}")
        try:
            doc = Document.objects.get(id=document_id)
            doc.status = 'failed'
            doc.save()
        except Exception:
            pass
