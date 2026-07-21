import HomeButtons from "../components/HomeButtons";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-card">

        <h1>AST Analyzer</h1>

        <p>
          Analyze Python repositories using the Abstract Syntax Tree (AST).
        </p>

        <HomeButtons />

      </div>
    </div>
  );
}

export default Home;