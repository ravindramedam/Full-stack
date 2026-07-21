import { useNavigate } from "react-router-dom";

function AzureLoginForm() {

    const navigate = useNavigate();

    return (

        <form className="login-form">

            <label>PAT Token</label>

            <input
                type="password"
                placeholder="Enter PAT Token"
            />

            <label>Organization</label>

            <select>
                <option>QualiZeal</option>
                <option>Microsoft</option>
                <option>Demo</option>
            </select>

            <label>Project</label>

            <select>
                <option>AST Project</option>
                <option>Inventory</option>
                <option>Testing</option>
            </select>

            <label>Repository</label>

            <select>
                <option>Python Parser</option>
                <option>React Frontend</option>
                <option>FastAPI Backend</option>
            </select>

            <label>Branch</label>

            <select>
                <option>main</option>
                <option>dev</option>
                <option>feature</option>
            </select>

            <button
                type="button"
                className="verify-btn"
                onClick={() => navigate("/repository")}
            >
                Verify
            </button>

        </form>

    );

}

export default AzureLoginForm;