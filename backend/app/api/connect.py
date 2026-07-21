from fastapi import APIRouter, HTTPException
from app.models.azure_models import OrgRequest, ProjectsRequest
from app.services.azure_service import AzureService

router = APIRouter()


@router.post("/connect")
def connect(request: OrgRequest):
    response = AzureService.get_organizations(request.pat_token)

    if response.status_code != 200:
        raise HTTPException(
            status_code=401,
            detail="Invalid PAT Token"
        )

    orgs_data = response.json().get("value", [])
    organizations = []

    for org in orgs_data:
        organizations.append(
            {
                "accountId": org.get("accountId"),
                "accountName": org.get("accountName")
            }
        )

    return {
        "success": True,
        "organizations": organizations
    }


@router.post("/projects")
def get_projects(request: ProjectsRequest):
    response = AzureService.get_projects(
        request.organization,
        request.pat_token
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=401,
            detail="Invalid PAT Token or Organization"
        )

    project_data = response.json().get("value", [])
    projects = []

    for project in project_data:
        projects.append(
            {
                "id": project["id"],
                "name": project["name"]
            }
        )

    return {
        "success": True,
        "projects": projects
    }