import { useState } from "react";

const FileUpload = () => {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setMessage("");
    };

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!file) {
            setIsError(true);
            setMessage("Please select a file first.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setLoading(true);
        setIsError(false);

        try {
            const response = await fetch("https://example.com/upload", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error("File upload failed");
            }

            setMessage("File uploaded successfully!");
            setFile(null);
        } catch (error) {
            setIsError(true);
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <h2>Upload File</h2>

            <form onSubmit={handleUpload}>
                <input type="file" onChange={handleFileChange} />

                <br /><br />

                <button type="submit" disabled={loading}>
                    {loading ? "Uploading..." : "Upload"}
                </button>
            </form>

            {message && (
                <p style={{ color: isError ? "red" : "green" }}>{message}</p>
            )}
        </div>
    );
};

const styles = {
    container: {
        width: "350px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        textAlign: "center",
    },
};

export default FileUpload;
