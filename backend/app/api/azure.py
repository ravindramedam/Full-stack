from fastapi import APIRouter, HTTPException

from app.models.azure_models import AzureConnection
from app.services.azure_service import verify_connection

router = APIRouter()


@router.post("/connect")
def connect(data: AzureConnection):

    response = verify_connection(
        data.organization,
        data.pat_token
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=401,
            detail="Invalid PAT Token or Organization"
        )

    projects = response.json()["value"]

    return {
        "message": "Connected Successfully",
        "projects": projects
    }