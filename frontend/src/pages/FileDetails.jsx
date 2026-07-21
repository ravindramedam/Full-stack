import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
//import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

import { DataGrid } from "@mui/x-data-grid";
import Button from "@mui/material/Button";

import "../styles/FileDetails.css";

//import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";



export default function FileDetails() {

    const navigate = useNavigate();
    //const normalizedSource = (state.sourceCode || "").replace(/\r\n/g, "\n");
    const { state } = useLocation();
    //console.log("RAW SOURCE:", JSON.stringify(state.sourceCode?.slice(0, 200)));

    const [showFile, setShowFile] = useState(false);

    if (!state) {

        return <h2>No File Selected</h2>;

    }

    const classRows = (state.classes || []).map((item, index) => ({
        id: index,
        ...item
    }));

    const methodRows = (state.methods || []).map((item, index) => ({
        id: index,
        ...item
    }));

    const functionRows = (state.functions || []).map((item, index) => ({
        id: index,
        ...item
    }));

    return (

        <div className="details-page">

            <div className="top-bar">

                <Button
                    variant="contained"
                    onClick={() => navigate(-1)}
                >
                    ← BACK
                </Button>

            </div>

            <div className="details-layout">

                <div className={`left-panel ${showFile ? "shrink" : ""}`}>

                    <div className="details-card">

                        <div className="file-header">

                            <div>

                                <h2>{state.fileName}</h2>

                                <p>{state.filePath}</p>

                            </div>

                            <Button
                                variant="contained"
                                onClick={() => setShowFile(!showFile)}
                            >
                                {showFile ? "Hide File" : "View File ▶"}
                            </Button>

                        </div>

                        <div className="summary">

                            <div className="summary-box">

                                <h2>{state.classCount}</h2>

                                <p>Classes</p>

                            </div>

                            <div className="summary-box">

                                <h2>{state.methodCount}</h2>

                                <p>Methods</p>

                            </div>

                            <div className="summary-box">

                                <h2>{state.functionCount}</h2>

                                <p>Functions</p>

                            </div>

                        </div>

                        <div className="section">

                            <h3>Classes</h3>

                            <DataGrid
                                rows={classRows}
                                autoHeight
                                pageSizeOptions={[5]}
                                columns={[
                                    {
                                        field: "name",
                                        headerName: "Class",
                                        flex: 1
                                    },
                                    {
                                        field: "startLine",
                                        headerName: "Start",
                                        width: 120
                                    },
                                    {
                                        field: "endLine",
                                        headerName: "End",
                                        width: 120
                                    }
                                ]}
                            />

                        </div>

                        <div className="section">

                            <h3>Methods</h3>

                            <DataGrid
                                rows={methodRows}
                                autoHeight
                                pageSizeOptions={[5]}
                                columns={[
                                    {
                                        field: "className",
                                        headerName: "Class",
                                        flex: 1
                                    },
                                    {
                                        field: "name",
                                        headerName: "Method",
                                        flex: 1
                                    },
                                    {
                                        field: "startLine",
                                        headerName: "Start",
                                        width: 120
                                    },
                                    {
                                        field: "endLine",
                                        headerName: "End",
                                        width: 120
                                    }
                                ]}
                            />

                        </div>

                        <div className="section">

                            <h3>Functions</h3>

                            <DataGrid
                                rows={functionRows}
                                autoHeight
                                pageSizeOptions={[5]}
                                columns={[
                                    {
                                        field: "name",
                                        headerName: "Function",
                                        flex: 1
                                    },
                                    {
                                        field: "startLine",
                                        headerName: "Start",
                                        width: 120
                                    },
                                    {
                                        field: "endLine",
                                        headerName: "End",
                                        width: 120
                                    }
                                ]}
                            />

                        </div>

                    </div>

                </div>

                {showFile && (

                    <div className="right-panel">

                        <h3>{state.fileName}</h3>

                        <div className="code-container">

                            <SyntaxHighlighter
  language="python"
  //style={vscDarkPlus}
  style={oneLight}
  showLineNumbers
  wrapLongLines
  customStyle={{
    borderRadius: "8px",
    fontSize: "14px",
    marginTop: "10px",
    background: "#ffffff",
  }}
  codeTagProps={{
    style: {
      display: "block",       
      whiteSpace: "pre-wrap",
      //color: "#000000", 
    },
  }}
>
  {state.sourceCode}
</SyntaxHighlighter>

                        </div>

                    </div>

                )}

            </div>

        </div>

    );

}