from fastapi import APIRouter, HTTPException

from app.models.github_models import GitHubFileRequest

from app.services.cache_service import CacheService

router = APIRouter(prefix="/github", tags=["GitHub"])


@router.post("/file-details")
def details(request: GitHubFileRequest):

    file = CacheService.get(request.filePath, request.repoUrl)

    if not file:

        raise HTTPException(404, "File not found")

    return file