const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});
app.use(cors());
app.use("/uploads", express.static("uploads"));
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

app.post("/upload", upload.array("files"), (req, res) => {
  const fileCount = req.files.length;

  const notification = {
    message: `${fileCount} file(s) uploaded successfully`,
    timestamp: new Date(),
  };

  io.emit("uploadComplete", notification);

  res.json({
    message: "Files uploaded successfully",
    files: req.files,
  });
});
app.get("/files", (req, res) => {
  const uploadPath = path.join(__dirname, "uploads");

  fs.readdir(uploadPath, (err, files) => {
    if (err) {
      return res.status(500).json({
        error: "Unable to fetch files",
      });
    }

    const fileData = files.map((file) => {
      const stats = fs.statSync(path.join(uploadPath, file));

      return {
        name: file,
        size: (stats.size / 1024).toFixed(2) + " KB",
        uploaded: stats.birthtime,
        url: `http://localhost:5000/uploads/${file}`,
      };
    });

    res.json(fileData);
  });
});
server.listen(5000, () => {
  console.log("Server running on port 5000");
});
