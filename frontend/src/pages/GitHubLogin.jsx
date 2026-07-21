import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { GitHubContext } from "../context/GitHubContext";

import {
    connectGitHub,
    getBranches,
    analyzeRepository
} from "../api/githubApi";

import "../styles/AzureLogin.css";

export default function GitHubLogin() {

    const navigate = useNavigate();

    const { setAnalysis, username, setUsername } = useContext(GitHubContext);

    const [patToken, setPatToken] = useState("");

    const [repositories, setRepositories] = useState([]);
    const [branches, setBranches] = useState([]);

    const [repository, setRepository] = useState("");
    const [branch, setBranch] = useState("");

    const [loading, setLoading] = useState(false);

    async function connect() {

        try {

            setLoading(true);

            const response = await connectGitHub({

                pat_token: patToken

            });

            setUsername(response.username);
            setRepositories(response.repositories);
            setBranches([]);
            setRepository("");
            setBranch("");

        }

        catch {

            alert("GitHub Connection Failed");

        }

        finally {

            setLoading(false);

        }

    }

    async function loadBranches(repoName) {

        setRepository(repoName);

        try {

            const response = await getBranches({

                owner: username,        
                repo: repoName,

                pat_token: patToken

            });

            setBranches(response.branches);

        }

        catch {

            alert("Unable to load branches");

        }

    }

    async function analyze() {

        try {

            setLoading(true);

            const response = await analyzeRepository({

                owner:username,

                repo:repository,

                branch,

                pat_token: patToken

            });

            setAnalysis(response);

            navigate("/github-analysis");

        }

        catch {

            alert("Analysis Failed");

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>AST Analyzer</h1>

                <p>GitHub Repository Analysis</p>

                <input
                    type="password"
                    placeholder="GitHub PAT Token"
                    value={patToken}
                    onChange={(e) => setPatToken(e.target.value)}
                />

                <button onClick={connect}>

                    Connect

                </button>

                {username && (
                    <div className="manual-org-section" style={{ borderTop: "none", paddingTop: "0" }}>
                        <p className="manual-org-tip" style={{ textAlign: "center", marginBottom: "15px" }}>
                            Connected as: <strong>{username}</strong>
                        </p>
                    </div>
                )}

                {username && (
                    <>
                        <select

                            value={repository}

                            onChange={(e) => loadBranches(e.target.value)}

                        >

                            <option value="">

                                Select Repository

                            </option>

                            {

                                repositories.map(repo => (

                                    <option

                                        key={repo.id}

                                        value={repo.name}

                                    >

                                        {repo.name}

                                    </option>

                                ))

                            }

                        </select>

                        <select

                            value={branch}

                            onChange={(e) => setBranch(e.target.value)}

                        >

                            <option value="">

                                Select Branch

                            </option>

                            {

                                branches.map(branch => (

                                    <option

                                        key={branch.name}

                                        value={branch.name}

                                    >

                                        {branch.name}

                                    </option>

                                ))

                            }

                        </select>

                        <button

                            className="analyze-btn"

                            onClick={analyze}

                        >

                            Analyze Repository

                        </button>
                    </>
                )}

                {

                    loading &&

                    <p>Loading...</p>

                }

            </div>

        </div>

    );

}