# 🎟️ Event Management System (Full-Stack Project)

A full-stack web application to create, manage, and attend events. This project is built using the **MERN-style stack (MongoDB, Express, Node.js + frontend in JavaScript)** with a clean separation between `/frontend` and `/backend`.

Built and maintained by [Manas-afk](https://github.com/Manas-afk).

---

# 📌 Project Overview

The **Event Management System** allows users to:

* Create and manage events
* Browse and register for events
* Handle bookings and attendees
* Provide admin-level event control

---

# 🧱 Tech Stack

### Backend (`/backend`)

* Node.js
* Express.js
* MongoDB (Mongoose ODM)
* JWT Authentication

### Frontend (`/frontend`)

* JavaScript (Vanilla / React optional)
* HTML + CSS (or Tailwind/Bootstrap)
* Axios / Fetch API

---

# 📁 Project Structure

```
event-management-system/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── index.html
│   └── package.json
│
└── README.md
```

---

# ⚙️ Backend Setup Guide

## 1. Initialize Backend

```bash
mkdir backend
cd backend
npm init -y
```

## 2. Install Dependencies

```bash
npm install express mongoose dotenv cors jsonwebtoken bcryptjs
npm install nodemon --save-dev
```

---

## 3. Basic Server Setup

Create `server.js`:

```js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));

// DB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

---

## 4. Environment Variables (`.env`)

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

## 5. Models

### User Model (`models/User.js`)

```js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "user" }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
```

---

### Event Model (`models/Event.js`)

```js
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  location: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);
```

---

## 6. Routes

### Auth Routes (`routes/authRoutes.js`)

* Register
* Login

### Event Routes (`routes/eventRoutes.js`)

* Create event
* Get all events
* Join event
* Delete event

---

## 7. Controllers (Example)

```js
// controllers/eventController.js
const Event = require("../models/Event");

exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create({
      ...req.body,
      createdBy: req.user.id
    });
    res.json(event);
  } catch (err) {
    res.status(500).json(err);
  }
};
```

---

## 8. Authentication Middleware

```js
const jwt = require("jsonwebtoken");

module.exports = function(req, res, next) {
  const token = req.header("Authorization");

  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};
```

---

# 🎨 Frontend Setup Guide

## 1. Initialize Frontend

```bash
mkdir frontend
cd frontend
npm init -y
```

(Or use React)

```bash
npx create-react-app .
```

---

## 2. Install Dependencies

```bash
npm install axios react-router-dom
```

---

## 3. Folder Structure

```
frontend/src/
│
├── components/
├── pages/
├── services/api.js
├── App.js
└── index.js
```

---

## 4. API Service

```js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export default API;
```

---

## 5. Core Pages

### Pages to Create:

* Login / Register
* Dashboard
* Create Event
* Event List
* Event Details

---

## 6. Example: Fetch Events

```js
import API from "../services/api";

export const getEvents = async () => {
  const res = await API.get("/events");
  return res.data;
};
```

---

# 🔐 Features to Implement

### User Features

* Register/Login
* View events
* Join events

### Admin Features

* Create/Delete events
* Manage attendees

---

# 🚀 Running the Project

### Start Backend

```bash
cd backend
npm run dev
```

### Start Frontend

```bash
cd frontend
npm start
```

---

# 🌐 API Endpoints

| Method | Endpoint             | Description    |
| ------ | -------------------- | -------------- |
| POST   | /api/auth/register   | Register user  |
| POST   | /api/auth/login      | Login user     |
| GET    | /api/events          | Get all events |
| POST   | /api/events          | Create event   |
| POST   | /api/events/:id/join | Join event     |
| DELETE | /api/events/:id      | Delete event   |

---

# 🔥 Advanced Improvements

* Payment integration (tickets)
* Email notifications
* QR code check-in
* Event categories & filters
* Image uploads (Cloud storage)
* Role-based access control

---

# 📦 Deployment

* Backend: Render / Railway
* Frontend: Vercel / Netlify
* Database: MongoDB Atlas

---

# 🧠 Learning Outcomes

* REST API design
* Authentication (JWT)
* Database modeling
* Full-stack integration
* Deployment pipeline

---

# 🤝 Contributing

Pull requests are welcome. For major changes, open an issue first.

---

# 📄 License

MIT License

---

💡 Tip: Focus on clean UI + working features. Even a simple version with authentication + CRUD + deployment can impress recruiters.
