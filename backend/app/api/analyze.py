from fastapi import APIRouter

from app.models.azure_models import AnalyzeRequest

from app.services.analyzer_service import AnalyzerService

router = APIRouter()


@router.post("/analyze")
def analyze(request: AnalyzeRequest):

    return AnalyzerService.analyze_repository(request)