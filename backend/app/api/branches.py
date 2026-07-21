from fastapi import APIRouter, HTTPException

from app.models.azure_models import BranchRequest
from app.services.azure_service import AzureService

router = APIRouter()


@router.post("/branches")
def branches(request: BranchRequest):

    response = AzureService.get_branches(
        request.organization,
        request.project,
        request.repository,
        request.pat_token
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=400,
            detail="Unable to fetch branches"
        )

    branches = []

    for branch in response.json()["value"]:

        branches.append(
            {
                "name": branch["name"].replace("refs/heads/", "")
            }
        )

    return {
        "success": True,
        "branches": branches
    }