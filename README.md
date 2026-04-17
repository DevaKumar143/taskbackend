
# 📝 Notes API Backend

A RESTful API built with Node.js and Express for managing collaborative notes with role-based access control.

---

## 🚀 Features

* Create, update, and delete notes
* Role-based authorization (Admin, Editor)
* Share notes via public link
* JWT-based authentication
* Activity logging for tracking actions

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)

---

## 📁 Folder Structure

```
project-root/
│
├── controllers/     # Business logic
├── middleware/      # Auth & role middleware
├── models/          # Mongoose schemas
├── routes/          # API routes
├── config/          # DB config
├── utils/           # Helper functions (permissions, logs)
├── server.js        # Entry point
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```
git clone https://github.com/your-username/notes-api.git
cd notes-api
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Configure environment variables

Create a `.env` file in the root:

```
PORT=8080
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

### 4. Run the server

```
npm run dev
```

Server will start at:

```
http://localhost:8080
```

---

## 🔐 Authentication

Protected routes require a Bearer token:

```
Authorization: Bearer YOUR_TOKEN
```

---

## 📌 API Endpoints

### 📝 Notes

#### ➤ Create Note

* **POST** `/api/notes`
* Access: Admin, Editor

**Body:**

```
{
  "title": "My First Note",
  "content": "This is my first collaborative note"
}
```

---

#### ➤ Get All Notes

* **GET** `/api/notes`
* Access: Public

---

#### ➤ Update Note

* **PUT** `/api/notes/:id`
* Access: Admin, Editor

---

#### ➤ Delete Note

* **DELETE** `/api/notes/:id`
* Access: Admin only

---

#### ➤ Share Note

* **POST** `/api/notes/share/:id`
* Access: Admin, Editor

---

#### ➤ Get Public Note

* **GET** `/api/notes/public/:token`
* Access: Public

---

## 🧪 Testing

You can test all endpoints using Postman.

Steps:

1. Login/Register to get token
2. Add token in Authorization header
3. Test protected routes

---

## ⚠️ Common Errors

* **401 Unauthorized** → Missing or invalid token
* **403 Forbidden** → Role not allowed
* **404 Not Found** → Invalid resource ID
* **500 Server Error** → Backend issue

---

## 📌 Future Enhancements

* Add comments to notes
* Real-time collaboration (WebSockets)
* File/image attachments
* Pagination & search

---


"# taskbackend" 
