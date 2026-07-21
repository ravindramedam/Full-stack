from datetime import datetime
from app.services.azure_service import AzureService
from app.services.parser_service import ParserService
from app.services.cache_service import CacheService
from app.services.github_service import GitHubService


class AnalyzerService:

    @staticmethod
    def analyze_repository(request):
        repoUrl = f"https://dev.azure.com/{request.organization}/{request.project}/_git/{request.repository}"

        response = AzureService.get_repository_items(
            request.organization,
            request.project,
            request.repository,
            request.branch,
            request.pat_token
        )

        if response.status_code != 200:
            raise Exception("Unable to fetch repository items")

        repository_items = response.json()["value"]

        python_files = []

        for item in repository_items:

            if item.get("gitObjectType") == "blob":

                path = item["path"]

                if path.endswith(".py"):

                    python_files.append(path)

        CacheService.clear(repoUrl)

        results = []

        for path in python_files:

            file_response = AzureService.download_file(
                request.organization,
                request.project,
                request.repository,
                request.branch,
                path,
                request.pat_token
            )

            if file_response.status_code != 200:
                continue

            metadata = ParserService.parse(
                file_response.text,
                path
            )

            metadata["repoUrl"] = repoUrl
            CacheService.save(metadata)

            results.append(
                {
                    "repoUrl": repoUrl,
                    "filePath": metadata["filePath"],
                    "fileName": metadata["fileName"],
                    "classes": metadata["classCount"],
                    "methods": metadata["methodCount"],
                    "functions": metadata["functionCount"]
                }
            )

        repo_summary = {
            "repoUrl": repoUrl,
            "repoName": request.repository,
            "defaultBranch": request.branch,
            "totalFiles": len(results),
            "createdAt": datetime.utcnow().isoformat(),
            "configFiles": {},
            "workingFiles": {},
            "platform": "azure",
            "organization": request.organization,
            "project": request.project,
            "classCount": sum(item["classes"] for item in results),
            "methodCount": sum(item["methods"] for item in results),
            "functionCount": sum(item["functions"] for item in results),
        }
        CacheService.save_repository_summary(repo_summary)

        return results

    @staticmethod
    def analyze_github_repository(request):
        repoUrl = f"https://github.com/{request.owner}/{request.repo}"

        response = GitHubService.get_tree(
            request.owner,
            request.repo,
            request.branch,
            request.pat_token
        )

        CacheService.clear(repoUrl)

        results = []

        for item in response.json()["tree"]:

            if item["type"] != "blob":
                continue

            if not item["path"].endswith(".py"):
                continue

            path = "/" + item["path"]

            file = GitHubService.download_file(
                request.owner,
                request.repo,
                request.branch,
                path,
                request.pat_token
            )

            metadata = ParserService.parse(
                file.text,
                path
            )

            metadata["sourceCode"] = file.text
            metadata["repoUrl"] = repoUrl

            CacheService.save(metadata)

            results.append({
                "repoUrl": repoUrl,
                "filePath": metadata["filePath"],
                "fileName": metadata["fileName"],
                "classes": metadata["classCount"],
                "methods": metadata["methodCount"],
                "functions": metadata["functionCount"]
            })

        repo_summary = {
            "repoUrl": repoUrl,
            "repoName": request.repo,
            "defaultBranch": request.branch,
            "totalFiles": len(results),
            "createdAt": datetime.utcnow().isoformat(),
            "configFiles": {},
            "workingFiles": {},
            "platform": "github",
            "owner": request.owner,
            "classCount": sum(item["classes"] for item in results),
            "methodCount": sum(item["methods"] for item in results),
            "functionCount": sum(item["functions"] for item in results),
        }
        CacheService.save_repository_summary(repo_summary)

        return results