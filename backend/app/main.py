from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Azure APIs
from app.api.connect import router as connect_router
from app.api.repositories import router as repositories_router
from app.api.branches import router as branches_router
from app.api.analyze import router as analyze_router
from app.api.file_details import router as file_details_router

# GitHub APIs
from app.api.github_connect import router as github_connect_router
from app.api.github_branches import router as github_branches_router
from app.api.github_files import router as github_files_router
from app.api.github_analyze import router as github_analyze_router
from app.api.github_file_details import router as github_file_details_router
from app.api.database_repos import router as database_repos_router


app = FastAPI(
    title="AST Analyzer API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- Azure ----------------

app.include_router(
    connect_router,
    prefix="/azure",
    tags=["Azure DevOps"]
)

app.include_router(
    repositories_router,
    prefix="/azure",
    tags=["Azure DevOps"]
)

app.include_router(
    branches_router,
    prefix="/azure",
    tags=["Azure DevOps"]
)

app.include_router(
    analyze_router,
    prefix="/azure",
    tags=["Azure DevOps"]
)

app.include_router(
    file_details_router,
    prefix="/azure",
    tags=["Azure DevOps"]
)

# ---------------- GitHub ----------------


app.include_router(github_connect_router)
app.include_router(github_branches_router)
app.include_router(github_files_router)
app.include_router(github_analyze_router)
app.include_router(github_file_details_router)
app.include_router(database_repos_router)


@app.get("/")
def home():
    return {
        "message": "AST Analyzer Backend Running"
    }