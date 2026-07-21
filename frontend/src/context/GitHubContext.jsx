import { createContext, useState } from "react";

export const GitHubContext = createContext();

export default function GitHubProvider({ children }) {

    const [patToken, setPatToken] = useState("");

    const [username, setUsername] = useState("");

    const [repository, setRepository] = useState("");

    const [branch, setBranch] = useState("");

    const [analysis, setAnalysis] = useState([]);

    return (

        <GitHubContext.Provider

            value={{

                patToken,
                setPatToken,

                username,
                setUsername,

                repository,
                setRepository,

                branch,
                setBranch,

                analysis,
                setAnalysis

            }}

        >

            {children}

        </GitHubContext.Provider>

    );

}