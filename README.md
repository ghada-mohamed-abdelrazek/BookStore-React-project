# Book Store Project

A full-stack web application for browsing, purchasing, and managing books online.

---

## Features

- User registration and authentication (JWT)
- Browse, search, and filter books
- Shopping cart and order placement
- Admin dashboard for managing books, users, and orders
- Responsive UI with Tailwind CSS

---

## Technology Stack

- **Frontend:** React, Vite, Tailwind CSS, Redux
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Atlas)
- **Authentication:** JWT
- **Other:** Firebase (frontend), PostCSS

---

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn
- MongoDB Atlas account

### Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/your-username/book-store-project.git
   cd book-store-project
   ```

2. **Backend setup:**
   ```sh
   cd backend
   npm install
   # Create a .env file (see DOCUMENTATION.md for details)
   npm start
   ```

3. **Frontend setup:**
   ```sh
   cd ../frontend
   npm install
   npm run dev
   ```

---

## Folder Structure

```
backend/    # Node.js/Express API
frontend/   # React frontend
```
See `DOCUMENTATION.md` for detailed structure.

---

## Environment Variables

Create a `.env` file in the `backend` folder:

```env
DB_URL = 'your_mongodb_connection_string'
JWT_SECRET_KEY = 'your_jwt_secret_key'
```

---

## License

This project is licensed under the MIT License.
