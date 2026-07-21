import requests


class GitHubService:

    @staticmethod
    def get_user_profile(pat_token):
        headers = {
            "Authorization": f"Bearer {pat_token}"
        }
        return requests.get(
            "https://api.github.com/user",
            headers=headers
        )

    @staticmethod
    def get_repositories(pat_token):

        headers = {
            "Authorization": f"Bearer {pat_token}"
        }

        return requests.get(
            "https://api.github.com/user/repos",
            headers=headers,
            params={
                "per_page": 100,
                "sort": "updated"
            }
        )

    @staticmethod
    def get_branches(owner, repo, pat_token):

        headers = {
            "Authorization": f"Bearer {pat_token}"
        }

        return requests.get(
            f"https://api.github.com/repos/{owner}/{repo}/branches",
            headers=headers
        )

    @staticmethod
    def get_tree(owner, repo, branch, pat_token):

        headers = {
            "Authorization": f"Bearer {pat_token}"
        }

        return requests.get(
            f"https://api.github.com/repos/{owner}/{repo}/git/trees/{branch}?recursive=1",
            headers=headers
        )

    @staticmethod
    def download_file(owner, repo, branch, path, pat_token):

        headers = {
            "Authorization": f"Bearer {pat_token}"
        }

        return requests.get(
            f"https://raw.githubusercontent.com/{owner}/{repo}/{branch}{path}",
            headers=headers
        )