import FileTable from "../components/FileTable";
import "../styles/Repository.css";

function RepositoryPage() {
  return (
    <div className="repository-container">
      <div className="repository-card">

        <h1>AST Analyzer</h1>

        <h2>Repository Analysis</h2>

        <FileTable />

      </div>
    </div>
  );
}

export default RepositoryPage;