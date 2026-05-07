import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import axios from "axios";

function App() {
  const socket = io("http://localhost:5000");
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [fileStatuses, setFileStatuses] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
const [showNotifications, setShowNotifications] = useState(false);
  useEffect(() => {
  fetchFiles();

  socket.on("uploadComplete", (data) => {
    setNotifications((prev: any[]) => [
  {
    message: data.message,
    time: new Date(data.timestamp).toLocaleTimeString(),
  },
  ...prev,
]);
    setMessage(
      `${data.message} at ${new Date(
        data.timestamp
      ).toLocaleTimeString()}`
    );
  });

  return () => {
    socket.off("uploadComplete");
  };
}, []);

const fetchFiles = async () => {
  const res = await axios.get("http://localhost:5000/files");
  setUploadedFiles(res.data);
};

  const handleUpload = async () => {
    setProgress(0);
setMessage("");
   const formData = new FormData();

if (files.length > 3) {
  setMessage(
    `Upload in progress — processing ${files.length} files in background`
  );
}

for (let file of files) {
  formData.append("files", file);
}

    await axios.post("http://localhost:5000/upload", formData, {
      onUploadProgress: (data) => {
        const percent = Math.round(
  (data.loaded * 100) / (data.total || 1)
);

        setProgress(percent);
        setFileStatuses((prev: any[]) =>
  prev.map((file) => ({
    ...file,
    progress: percent,
    status:
      percent === 100
        ? "complete"
        : "uploading",
  }))
);
      },
    });

   fetchFiles();
  };

 return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f4f8ff",
    }}
  >
    <div
      style={{
        background: "white",
        padding: "40px",
        borderRadius: "16px",
        width: "500px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <div
  style={{
    display: "flex",
    justifyContent: "flex-end",
    position: "relative",
  }}
>
  <button
    onClick={() =>
      setShowNotifications(!showNotifications)
    }
    style={{
      background: "none",
      border: "none",
      fontSize: "24px",
      cursor: "pointer",
    }}
  >
    🔔
  </button>

  {notifications.length > 0 && (
    <span
      style={{
        position: "absolute",
        top: "-5px",
        right: "-5px",
        background: "red",
        color: "white",
        borderRadius: "50%",
        padding: "2px 8px",
        fontSize: "12px",
      }}
    >
      {notifications.length}
    </span>
  )}
</div>
{showNotifications && (
  <div
    style={{
      background: "white",
      border: "1px solid #dbeafe",
      borderRadius: "10px",
      padding: "10px",
      marginTop: "10px",
      marginBottom: "20px",
      maxHeight: "200px",
      overflowY: "auto",
    }}
  >
    <h3 style={{ color: "#2563eb" }}>
      Notifications
    </h3>

    {notifications.length === 0 ? (
      <p>No notifications</p>
    ) : (
      notifications.map((note, index) => (
        <div
          key={index}
          style={{
            borderBottom: "1px solid #dbeafe",
            padding: "8px 0",
          }}
        >
          <p>{note.message}</p>

          <small>{note.time}</small>
        </div>
      ))
    )}
  </div>
)}
      <h1
        style={{
          color: "#2563eb",
          textAlign: "center",
        }}
      >
        Document Dashboard
      </h1>

      <div
  style={{
    marginTop: "20px",
    marginBottom: "20px",
  }}
>
  <input
    type="file"
    multiple
    accept=".pdf"
   onChange={(e) => {
  if (e.target.files) {
    const selectedFiles = Array.from(e.target.files);

    setFiles(selectedFiles);

    const initialStatuses = selectedFiles.map((file) => ({
      name: file.name,
      size: (file.size / 1024).toFixed(2) + " KB",
      progress: 0,
      status: "pending",
    }));

    setFileStatuses(initialStatuses);
  }
}}
  />

  <p style={{ color: "#2563eb" }}>
    {files.length} file(s) selected
  </p>
</div>

      <button
        onClick={handleUpload}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        {progress > 0 && progress < 100
  ? "Uploading..."
  : "Upload Files"}
      </button>

      <div
        style={{
          marginTop: "20px",
          background: "#dbeafe",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            background: "#2563eb",
            color: "white",
            padding: "10px",
            textAlign: "center",
          }}
        >
          {progress}%
        </div>
      </div>

      <div
  style={{
    marginTop: "20px",
    color: "#2563eb",
  }}
>
        <div style={{ marginTop: "20px" }}>
  {fileStatuses.map((file, index) => (
    <div
      key={index}
      style={{
        border: "1px solid #dbeafe",
        borderRadius: "10px",
        padding: "12px",
        marginBottom: "10px",
      }}
    >
      <p>
        <strong>{file.name}</strong>
      </p>

      <p>Size: {file.size}</p>

      <p>Status: {file.status}</p>

      <div
        style={{
          background: "#dbeafe",
          borderRadius: "10px",
          overflow: "hidden",
          marginTop: "10px",
        }}
      >
        <div
          style={{
            width: `${file.progress}%`,
            background: "#2563eb",
            color: "white",
            padding: "6px",
            textAlign: "center",
          }}
        >
          {file.progress}%
        </div>
      </div>
    </div>
  ))}
</div>
        {message}
      </div>
      <div style={{ marginTop: "30px" }}>
  <h2 style={{ color: "#2563eb" }}>
    Document Library
  </h2>

  {uploadedFiles.map((file, index) => (
    <div
      key={index}
      style={{
        border: "1px solid #dbeafe",
        padding: "12px",
        borderRadius: "10px",
        marginTop: "10px",
      }}
    >
      <p>
        <strong>Name:</strong> {file.name}
      </p>

      <p>
        <strong>Size:</strong> {file.size}
      </p>

      <p>
        <strong>Upload Date:</strong>{" "}
        {new Date(file.uploaded).toLocaleString()}
      </p>

      <a
        href={file.url}
        target="_blank"
        style={{
          color: "#2563eb",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        Download
      </a>
    </div>
  ))}
</div>
    </div>
  </div>
);
}

export default App;