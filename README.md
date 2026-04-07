# Course Platform API

A robust backend REST API built with Node.js, Express, and MongoDB for a complete course management platform. It includes separate routes and functionalities for Users, Admins, and Courses.

## 🚀 Technologies Used

- **Node.js** & **Express.js**: Backend framework
- **MongoDB** & **Mongoose**: Database and ODM
- **JWT (JSON Web Tokens)**: Authentication and authorization
- **CORS**: Cross-Origin Resource Sharing 
- **Dotenv**: Environment variable management
- **Nodemon**: Development utility

## 🌟 Features

- **User Authentication:** Secure login and registration for users.
- **Admin Management:** Dedicated admin routes for managing platform data.
- **Course Management:** Endpoints for creating, fetching, and handling course data.
- **Protected Routes:** JWT-based authentication for securing private endpoints.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/en/) (v14 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Local installation or MongoDB Atlas URI)

## 🛠️ Getting Started

Follow these instructions to set up the project locally.

### 1. Installation

Install the required dependencies:

```bash
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory and configure it using `.env.example` as a reference.

```bash
cp .env.example .env
```

**Required Environment Variables (`.env`):**

| Variable | Description |
| --- | --- |
| `PORT` | The port the server will run on (e.g., 3000) |
| `MONGO_URL` | Your MongoDB connection string |
| `JWT_USER_PASSWORD` | Secret key for signing user JWTs |
| `JWT_ADMIN_PASSWORD` | Secret key for signing admin JWTs |

### 3. Running the Server

**For development (with nodemon):**
```bash
npm run dev
```

**For production:**
```bash
npm start
```

Once running, the server will connect to MongoDB and listen on the configured `PORT` (default is 3000). You should see the following logs:
```
Connected to MongoDB
Server is running on port 3000
```

## 📂 Project Structure

- `index.js` - Main entry point of the application
- `db.js` - Database connection and potentially model definitions
- `routes/` - Route handlers for `/user`, `/admin`, and `/course` endpoints
- `middlewares/` - Custom middleware for authentication, error handling, etc.

## 📝 License

ISC License
