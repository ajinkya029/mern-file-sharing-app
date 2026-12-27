# 📁 MERN File Sharing App

<p align="center">
  <img src="https://img.shields.io/badge/React-2026-blue?logo=react" />
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-Framework-black?logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript" />
  <img src="https://img.shields.io/badge/JWT-Authentication-black?logo=jsonwebtokens" />
  <img src="https://img.shields.io/badge/Vite-Frontend-646CFF?logo=vite" />
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" />
</p>

A full-stack **File Sharing Application** built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It allows users to securely upload, manage, download, and share files through temporary shareable links.

## 🚀 Features

- **User Authentication:** Secure registration and login using JWT.
- **Password Encryption:** Password hashing with bcrypt.
- **File Upload:** Upload files with configurable size limits.
- **File Management:** View, download, and delete uploaded files.
- **File Sharing:** Generate unique shareable download links.
- **Link Expiration:** Automatically expire shared links.
- **Revoke Sharing:** Disable previously generated share links.
- **Protected Routes:** Ensure users can only access their own files.
- **Public Downloads:** Allow recipients to download files without registering.
- **Seed Script:** Automatically create a demo account.
- **Responsive UI:** Clean and responsive dashboard.

## 📸 Screenshots

### 1. Login Page

![Login Page](./screenshots/login.png)

### 2. Register Page

![Register Page](./screenshots/register.png)

### 3. Dashboard

![Dashboard](./screenshots/dashboard.png)

### 4. File Sharing

![File Sharing](./screenshots/file-sharing.png)

### 5. Shared File Download

![Shared File Download](./screenshots/shared-file.png)

## 🛠️ Technologies Used

### Frontend

- React.js
- JavaScript (ES6+)
- React Router DOM
- Vite
- Lucide React
- CSS3

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Multer

### Development Tools

- Git & GitHub
- npm
- Nodemon
- MongoDB

## 📂 Project Structure

```text
mern-file-sharing-app/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── File.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── files.js
│   │   │   └── public.js
│   │   ├── index.js
│   │   └── seed.js
│   ├── uploads/
│   ├── package.json
│   └── .env.example
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (v18 or later)
- MongoDB (local installation or MongoDB Atlas)
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/mern-file-sharing-app.git
```

### 2. Navigate to Project Directory

```bash
cd mern-file-sharing-app
```

### 3. Install Dependencies

```bash
npm install
npm run install:all
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Copy the contents of `.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/mern_file_sharing
JWT_SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173
MAX_FILE_SIZE_MB=25
```

Update the MongoDB connection string and JWT secret according to your configuration.

### 5. Run Database Seed Script

```bash
npm run seed
```

This creates a demo user in your MongoDB database.

### 6. Start the Application

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

## 🔐 Demo Credentials

You can use the following credentials to log in:

| Field    | Value            |
| -------- | ---------------- |
| Email    | demo@example.com |
| Password | Demo1234!        |

## 🔗 API Endpoints

### Authentication

| Method | Endpoint             | Description            |
| ------ | -------------------- | ---------------------- |
| POST   | `/api/auth/register` | Register new user      |
| POST   | `/api/auth/login`    | Login user             |
| GET    | `/api/auth/me`       | Get authenticated user |

### File Management

| Method | Endpoint                  | Description         |
| ------ | ------------------------- | ------------------- |
| GET    | `/api/files`              | Get user's files    |
| POST   | `/api/files/upload`       | Upload a file       |
| GET    | `/api/files/:id/download` | Download a file     |
| DELETE | `/api/files/:id`          | Delete a file       |
| POST   | `/api/files/:id/share`    | Generate share link |
| DELETE | `/api/files/:id/share`    | Revoke share link   |

### Public Sharing

| Method | Endpoint                            | Description                 |
| ------ | ----------------------------------- | --------------------------- |
| GET    | `/api/public/share/:token`          | Get shared file information |
| GET    | `/api/public/share/:token/download` | Download shared file        |

## 🔒 Security Features

- JWT-based authentication.
- Password hashing using bcrypt.
- Protected file management endpoints.
- File ownership verification.
- Unique random share tokens.
- Expiring and revocable share links.
- Upload file size restrictions.
- Rate limiting on authentication endpoints.

## 🚀 Future Improvements

- Cloud storage integration (AWS S3 / Cloudinary).
- Drag-and-drop file uploads.
- Multiple file uploads.
- File preview functionality.
- User storage quotas.
- File and folder organization.
- Email notifications for shared files.
- Download analytics.

## 👨‍💻 Author

**Ajinkya Dhatrak**

GitHub: https://github.com/ajinkya029

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

---

**Built with ❤️ using the MERN Stack.**
