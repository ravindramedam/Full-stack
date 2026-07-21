from fastapi import FastAPI, HTTPException, Query
import httpx
import base64
 
app = FastAPI()
 
ADO_ACCOUNTS_URL = "https://app.vssps.visualstudio.com/_apis/accounts?memberId=1f50253c-07ba-6dc6-8f2b-13dc7925a5f5&api-version=7.1%22"
 
 
def get_auth_header(pat: str) -> dict:
    # ADO uses Basic auth with empty username and PAT as password
    token = base64.b64encode(f":{pat}".encode()).decode()
    return {"Authorization": f"Basic {token}"}
 
 
@app.get("/organizations")
async def get_organizations(
    pat: str = Query(..., description="Azure DevOps Personal Access Token"),
    member_id: str = Query(..., description="Member ID (GUID) of the user"),
):
    params = {
        "memberId": member_id,
        "api-version": "7.l"
    }
    headers = get_auth_header(pat)
 
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(ADO_ACCOUNTS_URL, headers=headers, params=params)
        except httpx.RequestError as e:
            raise HTTPException(status_code=502, detail=f"Request to ADO failed: {str(e)}")
 
    if response.status_code == 401:
        raise HTTPException(status_code=401, detail="Invalid PAT or insufficient permissions")
    if response.status_code == 203:
        # ADO sometimes returns 203 when auth redirects to a sign-in page (bad PAT/org access)
        raise HTTPException(status_code=401, detail="Authentication failed - check PAT scopes")
    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail={
                "message": "ADO request failed",
                "ado_status": response.status_code,
                "ado_body": response.text or "(empty response body)",
                "www_authenticate": response.headers.get("WWW-Authenticate"),
            }
        )
 
    data = response.json()
    organizations = [
        {"accountId": org.get("accountId"), "accountName": org.get("accountName")}
        for org in data.get("value", [])
    ]
    return {"count": len(organizations), "organizations": organizations}
@app.get("/member-id")
async def get_member_id(pat: str = Query(...)):
    headers = get_auth_header(pat)
    url = "https://app.vssps.visualstudio.com/_apis/profile/profiles/me?api-version=7.1"
 
    async with httpx.AsyncClient() as client:
        response = await client.get(url, headers=headers)
 
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
 
    data = response.json()
    return {"id": data.get("id"), "displayName": data.get("displayName")}