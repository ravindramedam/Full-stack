from fastapi import APIRouter

from app.models.github_models import GitHubFilesRequest

from app.services.github_service import GitHubService

router = APIRouter(prefix="/github", tags=["GitHub"])


@router.post("/files")
def files(request: GitHubFilesRequest):

    response = GitHubService.get_tree(
        request.owner,
        request.repo,
        request.branch,
        request.pat_token
    )

    files = []

    for item in response.json()["tree"]:

        if item["type"] == "blob" and item["path"].endswith(".py"):

            files.append({

                "path": "/" + item["path"],

                "name": item["path"].split("/")[-1]

            })

    return {

        "success": True,

        "files": files

    }