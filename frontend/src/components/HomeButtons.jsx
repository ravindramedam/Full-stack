import { useNavigate } from "react-router-dom";

function HomeButtons() {
  const navigate = useNavigate();

  return (
    <div className="button-container">
      <button
        className="azure-btn"
        onClick={() => navigate("/azure-login")}
      >
        Azure DevOps
      </button>

      <button
    className="github-btn"
    onClick={() => navigate("/github")}
>
    GitHub
</button>
    </div>
  );
}

export default HomeButtons;