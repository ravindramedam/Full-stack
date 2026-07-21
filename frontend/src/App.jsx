import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import AzureLogin from "./pages/AzureLogin";
import AnalysisPage from "./pages/AnalysisPage";
import FileDetails from "./pages/FileDetails";
import GitHubLogin from "./pages/GitHubLogin";
import GitHubAnalysis from "./pages/GitHubAnalysis";



export default function App() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Dashboard/>}
            />

            <Route
                path="/new-analysis"
                element={<Home/>}
            />

            <Route
                path="/azure-login"
                element={<AzureLogin/>}
            />

            <Route
                path="/analysis"
                element={<AnalysisPage/>}
            />
            
            <Route
                path="/github"
                element={<GitHubLogin />}
            />

            <Route
                path="/github-analysis"
                element={<GitHubAnalysis />}
            />

            <Route
                path="/details"
                element={<FileDetails/>}
            />

        </Routes>

    );

}