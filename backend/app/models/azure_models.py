from pydantic import BaseModel


class ConnectRequest(BaseModel):
    organization: str
    pat_token: str

class OrgRequest(BaseModel):
    pat_token: str

class ProjectsRequest(BaseModel):
    organization: str
    pat_token: str

class RepositoryRequest(BaseModel):
    organization: str
    project: str
    pat_token: str

class BranchRequest(BaseModel):
    organization: str
    project: str
    repository: str
    pat_token: str

class AnalyzeRequest(BaseModel):
    organization: str
    project: str
    repository: str
    branch: str
    pat_token: str