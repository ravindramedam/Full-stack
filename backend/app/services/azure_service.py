import requests



from app.config import API_VERSION





class AzureService:



    @staticmethod

    def get_projects(organization: str, pat_token: str):



        url = (

            f"https://dev.azure.com/"

            f"{organization}"

            f"/_apis/projects"

            f"?api-version={API_VERSION}"

        )



        response = requests.get(

            url,

            auth=("", pat_token)

        )



        return response

    @staticmethod

    def get_repositories(organization: str,project: str,pat_token: str):



        url = (

           f"https://dev.azure.com/"

           f"{organization}/"

           f"{project}"

           f"/_apis/git/repositories"

           f"?api-version={API_VERSION}"

       )



        response = requests.get(

        url,

        auth=("", pat_token)

       )



        return response

    @staticmethod

    def get_branches(

    organization: str,

    project: str,

    repository: str,

    pat_token: str

    ):



        url = (

           f"https://dev.azure.com/"

           f"{organization}/"

           f"{project}"

           f"/_apis/git/repositories/"

           f"{repository}"

           f"/refs"

           f"?filter=heads/"

           f"&api-version={API_VERSION}"

        )



        response = requests.get(

        url,

        auth=("", pat_token)

        )



        return response

    

    @staticmethod

    def get_repository_items(

    organization: str,

    project: str,

    repository: str,

    branch: str,

    pat_token: str

    ):



        url = (

          f"https://dev.azure.com/"

          f"{organization}/"

          f"{project}"

          "/_apis/git/repositories/"

          f"{repository}"

          "/items"

          "?scopePath=/"

          "&recursionLevel=Full"

          "&includeContentMetadata=true"

          f"&versionDescriptor.version={branch}"

          f"&api-version={API_VERSION}"

        )



        response = requests.get(

        url,

        auth=("", pat_token)

        )



        return response
    @staticmethod
    def download_file(
    organization: str,
    project: str,
    repository: str,
    branch: str,
    file_path: str,
    pat_token: str
    ):

        url = (
        f"https://dev.azure.com/"
        f"{organization}/"
        f"{project}"
        "/_apis/git/repositories/"
        f"{repository}"
        "/items"
        f"?path={file_path}"
        "&includeContent=true"
        f"&versionDescriptor.version={branch}"
        f"&api-version={API_VERSION}"
        )

        response = requests.get(
        url,
        auth=("", pat_token)
        )

        return response
    @staticmethod
    def download_file(
    organization,
    project,
    repository,
    branch,
    file_path,
    pat_token
    ):

        url = (
        f"https://dev.azure.com/"
        f"{organization}/"
        f"{project}"
        f"/_apis/git/repositories/"
        f"{repository}"
        "/items"
        f"?path={file_path}"
        "&includeContent=true"
        f"&versionDescriptor.version={branch}"
        f"&api-version={API_VERSION}"
        )

        return requests.get(
        url,
        auth=("", pat_token)
        )

    @staticmethod
    def get_organizations(pat_token: str):
        profile_url = "https://app.vssps.visualstudio.com/_apis/profile/profiles/me?api-version=7.1"
        profile_res = requests.get(profile_url, auth=("", pat_token))
        if profile_res.status_code != 200:
            return profile_res
        
        member_id = profile_res.json().get("id")
        if not member_id:
            return profile_res

        accounts_url = f"https://app.vssps.visualstudio.com/_apis/accounts?memberId={member_id}&api-version=7.1"
        accounts_res = requests.get(accounts_url, auth=("", pat_token))
        return accounts_res