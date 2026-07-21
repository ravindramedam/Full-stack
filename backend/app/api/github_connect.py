from fastapi import APIRouter, HTTPException
from app.models.github_models import GitHubConnectRequest
from app.services.github_service import GitHubService

router = APIRouter(
    prefix="/github",
    tags=["GitHub"]
)


@router.post("/connect")
def connect(request: GitHubConnectRequest):
    user_res = GitHubService.get_user_profile(request.pat_token)

    if user_res.status_code != 200:
        raise HTTPException(
            status_code=401,
            detail="Invalid GitHub PAT Token or unauthorized access"
        )

    username = user_res.json().get("login")

    response = GitHubService.get_repositories(
        request.pat_token
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.text
        )

    repositories = []

    for repo in response.json():
        repositories.append({
            "id": repo["id"],
            "name": repo["name"]
        })

    return {
        "success": True,
        "username": username,
        "repositories": repositories
    }