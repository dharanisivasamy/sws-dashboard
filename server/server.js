const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();

app.use(cors());

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

app.post("/upload", upload.array("files"), (req, res) => {
  res.json({
    message: "Files uploaded successfully",
    files: req.files,
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
