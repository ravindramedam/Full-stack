from pydantic import BaseModel


class GitHubConnectRequest(BaseModel):
    pat_token: str


class GitHubBranchRequest(BaseModel):
    owner: str
    repo: str
    pat_token: str


class GitHubFilesRequest(BaseModel):
    owner: str
    repo: str
    branch: str
    pat_token: str


class GitHubAnalyzeRequest(BaseModel):
    owner: str
    repo: str
    branch: str
    pat_token: str


class GitHubFileRequest(BaseModel):
    filePath: str
    repoUrl: str | None = None