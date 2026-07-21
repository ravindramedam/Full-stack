from fastapi import APIRouter

from app.models.github_models import GitHubAnalyzeRequest

from app.services.analyzer_service import AnalyzerService

router = APIRouter(prefix="/github", tags=["GitHub"])


@router.post("/analyze")
def analyze(request: GitHubAnalyzeRequest):

    return AnalyzerService.analyze_github_repository(request)