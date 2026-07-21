from fastapi import APIRouter, HTTPException
from app.services.cache_service import CacheService

router = APIRouter(prefix="/api", tags=["Database Repositories"])


@router.get("/repositories")
def get_repositories():
    try:
        return CacheService.get_all_repositories()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/repositories")
def delete_repository(repoUrl: str):
    if not repoUrl:
        raise HTTPException(status_code=400, detail="Missing repoUrl parameter")
    try:
        res = CacheService.delete_repository(repoUrl)
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/repositories/files")
def get_repository_files(repoUrl: str):
    if not repoUrl:
        raise HTTPException(status_code=400, detail="Missing repoUrl parameter")
    try:
        files = CacheService.get_repository_files(repoUrl)
        return files
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
