# 📦 Inventory Management System

A production-ready full-stack **Product Inventory Management Dashboard** built with the MERN stack (MongoDB, Express, React, Node.js). Features a premium glassmorphic dark-mode UI with real-time CRUD operations.

![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge)
![Node](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)

---

## ✨ Features

- **Premium Glassmorphic UI** — Dark-mode dashboard with blur effects, gradient accents, and micro-animations
- **Full CRUD API** — Create, Read, Update, Delete products via RESTful endpoints
- **Advanced Filtering** — Search, category filter pills, and multi-field sorting
- **Real-time Validation** — Client-side + server-side validation with inline error messages
- **Toast Notifications** — Animated slide-in alerts for all operations
- **Skeleton Loaders** — Shimmering placeholders during data fetches
- **Empty States** — Beautiful illustrations when no data exists
- **Responsive Design** — Optimized for mobile (375px), tablet (768px), and desktop (1440px+)
- **Structured Logging** — Winston file-based logging + Morgan HTTP logging

---

## 📁 Repository Structure

```
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection with retry logic
│   ├── controllers/
│   │   └── productController.js  # CRUD logic with filtering/sorting
│   ├── middleware/
│   │   ├── errorHandler.js    # 404 + global error handler
│   │   ├── logger.js          # Winston logger (file + console)
│   │   └── validators.js      # express-validator chains
│   ├── models/
│   │   └── Product.js         # Mongoose schema with validation
│   ├── routes/
│   │   └── productRoutes.js   # Express route definitions
│   ├── logs/                  # Auto-created log files
│   ├── .env.example           # Environment variable template
│   ├── server.js              # App entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx      # Main layout orchestrator
│   │   │   ├── MetricCard.jsx     # KPI metric cards
│   │   │   ├── ProductCard.jsx    # Product display card
│   │   │   ├── ProductForm.jsx    # Create/Edit modal form
│   │   │   ├── SearchFilter.jsx   # Search bar + category filters
│   │   │   ├── SkeletonCard.jsx   # Loading placeholder
│   │   │   ├── Toast.jsx          # Notification system
│   │   │   ├── ConfirmDialog.jsx  # Delete confirmation
│   │   │   └── EmptyState.jsx     # No-data illustration
│   │   ├── services/
│   │   │   └── api.js             # Centralized fetch API
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css              # Design system & tokens
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── postman_collection.json
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **MongoDB** (local instance or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone & Configure

```bash
git clone <repository-url>
cd MERN-Task-1
```

### 2. Set Up Environment Variables

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/inventory   # or your Atlas connection string
NODE_ENV=development
```

### 3. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 4. Start Both Servers

**Terminal 1 — Backend (port 5000):**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend (port 5173):**
```bash
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🗄️ Database Setup

### Option A: Local MongoDB
```bash
# Start MongoDB service
mongod --dbpath /data/db
```
Use `MONGO_URI=mongodb://localhost:27017/inventory`

### Option B: MongoDB Atlas (Cloud)
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user
3. Whitelist your IP address
4. Copy the connection string to `.env`

---

## 📡 API Reference

**Base URL:** `http://localhost:5000/api/v1`

### Endpoints

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `GET` | `/products` | Fetch all products | 200 |
| `GET` | `/products/:id` | Fetch single product | 200 |
| `POST` | `/products` | Create product | 201 |
| `PUT` | `/products/:id` | Update product | 200 |
| `PATCH` | `/products/:id` | Partial update | 200 |
| `DELETE` | `/products/:id` | Delete product | 200 |

### Query Parameters (GET /products)

| Param | Example | Description |
|-------|---------|-------------|
| `category` | `?category=Electronics` | Filter by category |
| `sort` | `?sort=price:desc` | Sort by field:order |
| `search` | `?search=laptop` | Search name/description |

### Sample Request Bodies

**POST /api/v1/products**
```json
{
  "name": "MacBook Pro M4",
  "description": "Apple's latest professional laptop with M4 chip, 16GB RAM, 512GB SSD",
  "category": "Electronics",
  "price": 1999.99,
  "status": "In Stock"
}
```

**PUT /api/v1/products/:id**
```json
{
  "price": 1899.99,
  "status": "Out of Stock"
}
```

### Response Format

**Success:**
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

**Error:**
```json
{
  "success": false,
  "error": "Product not found with ID: abc123",
  "stack": "Error: ... (development only)"
}
```

### Product Schema

| Field | Type | Constraints |
|-------|------|-------------|
| `name` | String | Required, unique, 3–100 chars |
| `description` | String | Required, max 500 chars |
| `category` | String | Required, enum: Electronics, Apparel, SaaS Services, Hardware |
| `price` | Number | Required, ≥ 0 |
| `status` | String | Default: "In Stock", enum: In Stock, Out of Stock |
| `createdAt` | Date | Auto-generated |
| `updatedAt` | Date | Auto-generated |

---

## 🧪 Testing

Import `postman_collection.json` into [Postman](https://www.postman.com/) for a ready-to-use test suite covering all endpoints.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js 18+ |
| Backend | Express.js 4 |
| Database | MongoDB + Mongoose 8 |
| Frontend | React 19 + Vite 6 |
| Styling | Tailwind CSS v4 |
| Validation | express-validator |
| Logging | Winston + Morgan |

---

## 📄 License

MIT
