import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { GitHubContext } from "../context/GitHubContext";
import { getFileDetails } from "../api/githubApi";

import { DataGrid } from "@mui/x-data-grid";
import Button from "@mui/material/Button";

import "../styles/AnalysisPage.css";

export default function GitHubAnalysis() {

    const navigate = useNavigate();

    const { analysis } = useContext(GitHubContext);

    async function openDetails(row) {

        try {

            const response = await getFileDetails({

                filePath: row.filePath,

                repoUrl: row.repoUrl

            });

            navigate("/details", {

                state: response

            });

        }

        catch {

            alert("Unable to load file details.");

        }

    }

    const columns = [

        {
            field: "filePath",
            headerName: "File Path",
            flex: 2
        },

        {
            field: "fileName",
            headerName: "File Name",
            flex: 1
        },

        {
            field: "classes",
            headerName: "Classes",
            width: 120
        },

        {
            field: "methods",
            headerName: "Methods",
            width: 120
        },

        {
            field: "functions",
            headerName: "Functions",
            width: 120
        },

        {
            field: "view",
            headerName: "Details",
            width: 120,

            renderCell: (params) => (

                <Button
                    variant="contained"
                    size="small"
                    onClick={() => openDetails(params.row)}
                >
                    View
                </Button>

            )

        }

    ];

    const rows = analysis?.map((item, index) => ({

        id: index,

        ...item

    })) || [];

    return (

        <div className="analysis-page">

            <div className="analysis-card">

                <h2 className="analysis-title">

                    GitHub Repository Analysis

                </h2>

                <DataGrid

                    rows={rows}

                    columns={columns}

                    pageSizeOptions={[10,20,50]}

                    initialState={{
                        pagination:{
                            paginationModel:{
                                pageSize:10
                            }
                        }
                    }}

                    autoHeight

                />

            </div>

        </div>

    );

}