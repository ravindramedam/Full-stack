from pydantic import BaseModel


class FileDetailsRequest(BaseModel):

    filePath: str
    repoUrl: str | None = None