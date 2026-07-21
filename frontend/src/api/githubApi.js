import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/github";

export const connectGitHub = async (data) => {
  const response = await axios.post(
    `${BASE_URL}/connect`,
    data
  );

  return response.data;
};

export const getBranches = async (data) => {
  const response = await axios.post(
    `${BASE_URL}/branches`,
    data
  );

  return response.data;
};

export const getFiles = async (data) => {
  const response = await axios.post(
    `${BASE_URL}/files`,
    data
  );

  return response.data;
};

export const analyzeRepository = async (data) => {
  const response = await axios.post(
    `${BASE_URL}/analyze`,
    data
  );

  return response.data;
};

export const getFileDetails = async (data) => {
  const response = await axios.post(
    `${BASE_URL}/file-details`,
    data
  );

  return response.data;
};