import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AzureContext } from "../context/AzureContext";
import { GitHubContext } from "../context/GitHubContext";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const { setAzureData } = useContext(AzureContext);
  const { setAnalysis } = useContext(GitHubContext);

  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRepositories();
  }, []);

  async function fetchRepositories() {
    try {
      setLoading(true);
      const response = await axios.get("http://127.0.0.1:8000/api/repositories");
      setRepositories(response.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load repositories from database.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(e, repoUrl) {
    e.stopPropagation(); // Avoid triggering card click navigation
    if (!window.confirm("Are you sure you want to delete this repository analysis?")) {
      return;
    }

    try {
      await axios.delete(`http://127.0.0.1:8000/api/repositories?repoUrl=${encodeURIComponent(repoUrl)}`);
      setRepositories(repositories.filter(repo => repo.repoUrl !== repoUrl));
    } catch (err) {
      console.error(err);
      alert("Failed to delete repository.");
    }
  }

  async function handleCardClick(repo) {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/repositories/files?repoUrl=${encodeURIComponent(repo.repoUrl)}`
      );

      if (repo.platform === "azure") {
        setAzureData({
          files: response.data
        });
        navigate("/analysis");
      } else {
        setAnalysis(response.data);
        navigate("/github-analysis");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load repository files.");
    }
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">AST Analyzer Dashboard</h1>
          <p className="dashboard-subtitle">Select an analyzed repository or start a new analysis</p>
        </div>
        <button className="new-btn" onClick={() => navigate("/new-analysis")}>
          New +
        </button>
      </div>

      {loading && <div className="status-msg">Loading analyzed repositories...</div>}
      {error && <div className="status-msg error-msg">{error}</div>}

      {!loading && !error && repositories.length === 0 && (
        <div className="empty-state">
          <h3>No Repositories Analyzed Yet</h3>
          <p>Click the "New +" button in the top right to analyze a repository.</p>
          <button className="empty-new-btn" onClick={() => navigate("/new-analysis")}>
            Get Started
          </button>
        </div>
      )}

      {!loading && !error && repositories.length > 0 && (
        <div className="repo-grid">
          {repositories.map(repo => (
            <div key={repo.repoUrl} className="repo-card" onClick={() => handleCardClick(repo)}>
              <div className="card-header">
                <span className={`platform-badge ${repo.platform}`}>
                  {repo.platform === "github" ? "GitHub" : "Azure DevOps"}
                </span>
                <span className="analysis-date">
                  {new Date(repo.createdAt).toLocaleDateString()}
                </span>
              </div>

              <h2 className="repo-name">
                {repo.repoName}
              </h2>
              <p className="repo-meta">
                URL: <a href={repo.repoUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{repo.repoUrl}</a>
              </p>
              <p className="repo-branch">Branch: <code>{repo.defaultBranch}</code></p>

              <div className="repo-metrics">
                <div className="metric-box">
                  <span className="metric-val">{repo.totalFiles}</span>
                  <span className="metric-lbl">Files</span>
                </div>
                <div className="metric-box">
                  <span className="metric-val">{repo.classCount}</span>
                  <span className="metric-lbl">Classes</span>
                </div>
                <div className="metric-box">
                  <span className="metric-val">{repo.methodCount}</span>
                  <span className="metric-lbl">Methods</span>
                </div>
                <div className="metric-box">
                  <span className="metric-val">{repo.functionCount}</span>
                  <span className="metric-lbl">Functions</span>
                </div>
              </div>

              <div className="card-footer">
                <button className="delete-btn" onClick={(e) => handleDelete(e, repo.repoUrl)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
