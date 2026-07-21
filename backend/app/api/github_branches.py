from fastapi import APIRouter
from app.models.github_models import GitHubBranchRequest
from app.services.github_service import GitHubService

router = APIRouter(prefix="/github", tags=["GitHub"])


@router.post("/branches")
def branches(request: GitHubBranchRequest):

    response = GitHubService.get_branches(
        request.owner,
        request.repo,
        request.pat_token
    )

    return {
        "success": True,
        "branches": [
            {
                "name": b["name"]
            }
            for b in response.json()
        ]
    }