import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import AzureLogin from "../pages/AzureLogin";
import RepositoryPage from "../pages/RepositoryPage";
import FileDetails from "../pages/FileDetails";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/azure-login" element={<AzureLogin />} />
      <Route path="/repository" element={<RepositoryPage />} />
      <Route path="/details/:filename" element={<FileDetails />} />
    </Routes>
  );
}

export default AppRoutes;