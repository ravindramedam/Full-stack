from fastapi import APIRouter, HTTPException

from app.models.azure_models import RepositoryRequest
from app.services.azure_service import AzureService

router = APIRouter()


@router.post("/repositories")
def repositories(request: RepositoryRequest):

    response = AzureService.get_repositories(
        request.organization,
        request.project,
        request.pat_token
    )

    if response.status_code != 200:

        raise HTTPException(
            status_code=400,
            detail="Unable to fetch repositories"
        )

    repositories = []

    for repo in response.json()["value"]:

        repositories.append(
            {
                "id": repo["id"],
                "name": repo["name"]
            }
        )

    return {
        "success": True,
        "repositories": repositories
    }