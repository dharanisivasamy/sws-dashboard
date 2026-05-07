import { useState } from "react";
import axios from "axios";

function App() {
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState(0);

  const handleUpload = async () => {
    const formData = new FormData();

    for (let file of files) {
      formData.append("files", file);
    }

    await axios.post("http://localhost:5000/upload", formData, {
      onUploadProgress: (data) => {
        const percent = Math.round(
          (data.loaded * 100) / data.total
        );

        setProgress(percent);
      },
    });

    alert("Files uploaded successfully");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Document Dashboard</h1>

      <input
        type="file"
        multiple
        accept=".pdf"
        onChange={(e) => {
          if (e.target.files) {
            setFiles(Array.from(e.target.files));
          }
        }}
      />

      <br /><br />

      <button onClick={handleUpload}>
        Upload Files
      </button>

      <h2>Upload Progress: {progress}%</h2>
    </div>
  );
}

export default App;