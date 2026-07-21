from fastapi import APIRouter
from fastapi import HTTPException

from app.models.file_models import FileDetailsRequest

from app.services.cache_service import CacheService

router = APIRouter()


@router.post("/file-details")
def file_details(request: FileDetailsRequest):

    metadata = CacheService.get(
        request.filePath,
        request.repoUrl
    )

    if metadata is None:

        raise HTTPException(
            status_code=404,
            detail="File not found"
        )

    return metadata