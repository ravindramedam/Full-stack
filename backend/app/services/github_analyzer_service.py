from app.services.github_service import GitHubService
from app.services.parser_service import ParserService
from app.services.cache_service import CacheService


class GitHubAnalyzerService:

    @staticmethod
    def analyze(request):

        tree = GitHubService.get_repository_tree(
            request.pat_token,
            request.owner,
            request.repository,
            request.branch
        )

        if tree.status_code != 200:
            raise Exception("Unable to read repository")

        CacheService.clear()

        results = []

        for item in tree.json()["tree"]:

            if item["type"] != "blob":
                continue

            path = item["path"]

            if not path.endswith(".py"):
                continue

            file_response = GitHubService.download_file(
                request.owner,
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

            CacheService.save(metadata)

            results.append(
                {
                    "filePath": metadata["filePath"],
                    "fileName": metadata["fileName"],
                    "classes": metadata["classCount"],
                    "methods": metadata["methodCount"],
                    "functions": metadata["functionCount"]
                }
            )

        return results