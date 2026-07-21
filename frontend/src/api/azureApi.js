import api from "../services/api";

export const connectAzure = (data) =>
    api.post("/azure/connect", data);

export const getProjects = (data) =>
    api.post("/azure/projects", data);

export const getRepositories = (data) =>
    api.post("/azure/repositories", data);

export const getBranches = (data) =>
    api.post("/azure/branches", data);

export const analyzeRepository = (data) =>
    api.post("/azure/analyze", data);

export const getFileDetails = (data) =>
    api.post("/azure/file-details", data);