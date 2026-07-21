import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AzureContext } from "../context/AzureContext";

import {
    connectAzure,
    getProjects,
    getRepositories,
    getBranches,
    analyzeRepository
} from "../api/azureApi";

import "../styles/AzureLogin.css";

export default function AzureLogin() {

    const navigate = useNavigate();

    const { setAzureData } = useContext(AzureContext);

    const [patToken, setPatToken] = useState("");
    const [organizations, setOrganizations] = useState([]);
    const [organization, setOrganization] = useState("");
    const [showManualOrg, setShowManualOrg] = useState(false);
    const [manualOrg, setManualOrg] = useState("");

    const [projects, setProjects] = useState([]);
    const [repositories, setRepositories] = useState([]);
    const [branches, setBranches] = useState([]);

    const [project, setProject] = useState("");
    const [repository, setRepository] = useState("");
    const [branch, setBranch] = useState("");

    const [loading, setLoading] = useState(false);

    async function connect() {
        try {
            setLoading(true);
            setShowManualOrg(false);
            setOrganization("");
            setOrganizations([]);
            setProjects([]);
            setRepositories([]);
            setBranches([]);
            setProject("");
            setRepository("");
            setBranch("");

            const response = await connectAzure({
                pat_token: patToken
            });
            
            const fetchedOrgs = response.data.organizations || [];
            setOrganizations(fetchedOrgs);
            
            if (fetchedOrgs.length === 0) {
                setShowManualOrg(true);
            }
        } catch (err) {
            console.error(err);
            setShowManualOrg(true);
        } finally {
            setLoading(false);
        }
    }

    async function connectManually() {
        if (!manualOrg) {
            alert("Please enter an organization name.");
            return;
        }
        try {
            setLoading(true);
            const response = await getProjects({
                organization: manualOrg,
                pat_token: patToken
            });
            setOrganization(manualOrg);
            setProjects(response.data.projects);
            setOrganizations([]);
            setShowManualOrg(false);
        } catch (err) {
            console.error(err);
            alert("Failed to connect manually. Please verify your PAT token and Organization name.");
        } finally {
            setLoading(false);
        }
    }

    async function loadProjects(orgName) {
        setOrganization(orgName);
        setProjects([]);
        setRepositories([]);
        setBranches([]);
        setProject("");
        setRepository("");
        setBranch("");

        if (!orgName) return;

        try {
            setLoading(true);
            const response = await getProjects({
                organization: orgName,
                pat_token: patToken
            });
            setProjects(response.data.projects);
        } catch {
            alert("Failed to load projects.");
        } finally {
            setLoading(false);
        }
    }

    async function loadRepositories(projectName) {
        setProject(projectName);
        setRepositories([]);
        setBranches([]);
        setRepository("");
        setBranch("");

        if (!projectName) return;

        try {
            setLoading(true);
            const response = await getRepositories({
                organization,
                pat_token: patToken,
                project: projectName
            });
            setRepositories(response.data.repositories);
        } catch {
            alert("Failed to load repositories.");
        } finally {
            setLoading(false);
        }
    }

    async function loadBranches(repoName) {
        setRepository(repoName);
        setBranches([]);
        setBranch("");

        if (!repoName) return;

        try {
            setLoading(true);
            const response = await getBranches({
                organization,
                pat_token: patToken,
                project,
                repository: repoName
            });
            setBranches(response.data.branches);
        } catch {
            alert("Failed to load branches.");
        } finally {
            setLoading(false);
        }
    }

    async function analyze() {

        setLoading(true);

        const response = await analyzeRepository({

            organization,

            pat_token: patToken,

            project,

            repository,

            branch

        });

        setAzureData({

            files: response.data

        });

        setLoading(false);

        navigate("/analysis");

    }

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>AST Analyzer</h1>

                <p>Azure DevOps Repository Analysis</p>

                <input
                    type="password"
                    placeholder="PAT Token"
                    value={patToken}
                    onChange={(e) => setPatToken(e.target.value)}
                />

                <button onClick={connect}>

                    Connect

                </button>

                {organizations.length > 0 && (
                    <select
                        value={organization}
                        onChange={(e) => loadProjects(e.target.value)}
                        style={{ marginTop: "15px" }}
                    >
                        <option value="">Select Organization</option>
                        {
                            organizations.map(org => (
                                <option
                                    key={org.accountId}
                                    value={org.accountName}
                                >
                                    {org.accountName}
                                </option>
                            ))
                        }
                    </select>
                )}

                {showManualOrg && (
                    <div className="manual-org-section">
                        <p className="manual-org-tip">
                            Could not fetch organizations automatically. Your PAT may be restricted to a single organization.
                        </p>
                        <input
                            placeholder="Enter Organization Manually"
                            value={manualOrg}
                            onChange={(e) => setManualOrg(e.target.value)}
                        />
                        <button onClick={connectManually} className="manual-connect-btn">
                            Connect Manually
                        </button>
                    </div>
                )}

                {organization && (
                    <>
                        <select
                            value={project}
                            onChange={(e) => loadRepositories(e.target.value)}
                            style={{ marginTop: "15px" }}
                        >

                            <option value="">Select Project</option>

                            {

                                projects.map(project => (

                                    <option
                                        key={project.id}
                                        value={project.name}
                                    >

                                        {project.name}

                                    </option>

                                ))

                            }

                        </select>

                        <select
                            value={repository}
                            onChange={(e) => loadBranches(e.target.value)}
                        >

                            <option value="">Select Repository</option>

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

                            <option value="">Select Branch</option>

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