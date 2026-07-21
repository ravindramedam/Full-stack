import { useNavigate } from "react-router-dom";

function FileTable() {

    const navigate = useNavigate();

    const files = [

        {
            filePath: "app/main.py",
            fileName: "main.py",
            classes: 2,
            methods: 5,
            functions: 3
        },

        {
            filePath: "app/user.py",
            fileName: "user.py",
            classes: 1,
            methods: 8,
            functions: 2
        },

        {
            filePath: "utils/helper.py",
            fileName: "helper.py",
            classes: 0,
            methods: 0,
            functions: 6
        }

    ];

    return (

        <table className="file-table">

            <thead>

                <tr>
                    <th>File Path</th>
                    <th>File Name</th>
                    <th>Classes</th>
                    <th>Methods</th>
                    <th>Functions</th>
                    <th>View</th>
                </tr>

            </thead>

            <tbody>

                {files.map((file) => (

                    <tr key={file.filePath}>

                        <td>{file.filePath}</td>

                        <td>{file.fileName}</td>

                        <td>{file.classes}</td>

                        <td>{file.methods}</td>

                        <td>{file.functions}</td>

                        <td>

                            <button
                                className="view-btn"
                                onClick={() =>
                                    navigate(`/details/${file.fileName}`)
                                }
                            >
                                →
                            </button>

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    );

}

export default FileTable;