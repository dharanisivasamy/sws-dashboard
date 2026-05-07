# Document Management Dashboard

A full-stack Document Management Dashboard built using React, TypeScript, Node.js, Express.js, Socket.io, and Multer.

This application allows users to upload and manage PDF documents with real-time upload tracking, bulk upload handling, document listing, download functionality, and real-time notifications.

---

# 🚀 Features Implemented

## ✅ File Upload

* Single PDF upload
* Multiple PDF upload
* Bulk upload support
* PDF-only upload restriction

## ✅ Upload Progress Tracking

* Real-time upload progress bar
* Individual file progress tracking
* Upload percentage display
* Upload status tracking:

  * Pending
  * Uploading
  * Complete

## ✅ Smart Bulk Upload Handling

* Displays background processing message when more than 3 files are uploaded
* Inline upload progress tracking for files

## ✅ Real-time Notifications

Implemented using Socket.io.

Features:

* Real-time upload completion notifications
* Instant frontend updates without page refresh
* Notification timestamps

## ✅ Notification Center

* Bell icon
* Unread notification badge
* Notification dropdown panel
* Notification persistence using backend storage

## ✅ Document Library

Displays:

* File name
* File size
* Upload date
* Download button

## ✅ Backend File Storage

* Files stored locally using Multer
* Stored inside uploads folder

## ✅ UI/UX

* White and blue themed dashboard
* Livvic font
* Responsive card-based layout
* Upload loaders and progress bars

## ✅ Git Version Control

* Regular Git commits maintained throughout development

---

# 🛠️ Tech Stack

## Frontend

* React
* TypeScript
* Axios
* Socket.io Client

## Backend

* Node.js
* Express.js
* Multer
* Socket.io
* CORS

---

# 📂 Project Structure

```
sws-dashboard/
│
├── client/
│   ├── src/
│   │   ├── App.tsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---


# 🔄 Application Flow

1. User selects one or multiple PDF files.
2. React stores files using state management.
3. Files are sent to backend using Axios and FormData.
4. Express.js backend receives files.
5. Multer stores uploaded files inside uploads folder.
6. Upload progress updates in real time.
7. Backend emits realtime notification using Socket.io.
8. Frontend receives notification instantly.
9. Uploaded files appear inside Document Library.

---

# 🔔 Real-time Notification Flow

1. Frontend connects to Socket.io server.
2. User uploads files.
3. Backend processes uploads.
4. Backend emits `uploadComplete` event.
5. Frontend listens for event.
6. Notification updates instantly without page refresh.

---

# 📌 APIs Implemented

## Upload Files

```http
POST /upload
```

Uploads PDF files.

---

## Fetch Uploaded Files

```http
GET /files
```

Returns uploaded document metadata.

---

## Fetch Notifications

```http
GET /notifications
```

Returns stored notifications.

---

# 📥 Download Support

Uploaded files can be downloaded using:

```http
/uploads/<filename>
```

---

# 🎯 Future Improvements

* Database integration
* Drag & drop upload
* Failed upload retry
* Mark notifications as read
* Authentication system
* Cloud storage integration
* Unit testing

---

# 👨‍💻 Developer Notes

AI-assisted development tools were used for debugging, UI refinement, implementation guidance, and development acceleration while still understanding and integrating the project logic manually.

---

# ✅ Status

Core upload system, document management, realtime notifications, and notification center are fully functional.
