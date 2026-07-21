from pymongo import MongoClient
from app.config import MONGO_URI

client = MongoClient(MONGO_URI)
db = client["repository_analyzer"]

repository_collection = db["repositories"]
file_collection = db["files"]


class CacheService:

    @classmethod
    def clear(cls, repo_url: str):
        print(f"[MongoDB Cache] Clearing files and repository for: {repo_url}")
        file_collection.delete_many({"repoUrl": repo_url})
        repository_collection.delete_many({"repoUrl": repo_url})
        print("[MongoDB Cache] Database cleared successfully for this repository.")

    @classmethod
    def save(cls, metadata):
        repo_url = metadata.get("repoUrl")
        file_path = metadata.get("filePath")
        print(f"[MongoDB Cache] Saving metadata for file: {file_path} in repo: {repo_url}")
        file_collection.update_one(
            {"repoUrl": repo_url, "filePath": file_path},
            {"$set": metadata},
            upsert=True
        )

    @classmethod
    def save_repository_summary(cls, repo_summary):
        repo_url = repo_summary.get("repoUrl")
        print(f"[MongoDB Cache] Saving repository summary: {repo_url}")
        repository_collection.update_one(
            {"repoUrl": repo_url},
            {"$set": repo_summary},
            upsert=True
        )

    @classmethod
    def get(cls, file_path, repo_url=None):
        query = {"filePath": file_path}
        if repo_url:
            query["repoUrl"] = repo_url
        print(f"[MongoDB Cache] Querying MongoDB for file matching: {query}")
        result = file_collection.find_one(query, {"_id": 0})
        if result:
            print(f"[MongoDB Cache] Found file details for: {file_path}")
        else:
            print(f"[MongoDB Cache] File not found in MongoDB: {file_path}")
        return result

    @classmethod
    def get_all(cls):
        return list(file_collection.find({}, {"_id": 0}))

    @classmethod
    def get_repository_files(cls, repo_url):
        print(f"[MongoDB Cache] Fetching all files for repo: {repo_url}")
        return list(file_collection.find({"repoUrl": repo_url}, {"_id": 0}))

    @classmethod
    def get_all_repositories(cls):
        print("[MongoDB Cache] Fetching all analyzed repositories...")
        # Sort by createdAt descending
        return list(repository_collection.find({}, {"_id": 0}).sort("createdAt", -1))

    @classmethod
    def delete_repository(cls, repo_url):
        print(f"[MongoDB Cache] Deleting repository and files for: {repo_url}")
        files_res = file_collection.delete_many({"repoUrl": repo_url})
        repo_res = repository_collection.delete_many({"repoUrl": repo_url})
        print(f"[MongoDB Cache] Deleted {files_res.deleted_count} files and {repo_res.deleted_count} repo configs.")
        return {
            "success": True,
            "deleted_files": files_res.deleted_count,
            "deleted_repos": repo_res.deleted_count
        }