# Perfume Shop Project

## Features
- Full-stack MERN app
- Products API with MongoDB
- Reviews API linked to products
- React frontend with Vite
- Product detail pages + review submission
- Image gallery for perfumes

## Setup Instructions
### Backend
1. Go to the `server` folder
2. Run `npm install`
3. Add `.env` file with:

MONGO_URI=your_mongodb_connection_string_here
PORT=5000

# Seed the database (only needed on new/empty DB)

From server folder run:
(cd server)

node seed.js


 Run backend: `npm run dev`

### Frontend
1. Go to the `client` folder
2. Run `npm install`
3. Start frontend: `npm run dev`

### Usage
- Visit `http://localhost:5173` for frontend
- Backend runs on `http://localhost:5000`



# Aroma – Perfume Shop (MERN)

A full-stack perfume shop built with **MongoDB + Express + React (Vite) + Node**.  
Includes a homepage with product cards, a detailed product page with an image gallery, and a reviews system stored in MongoDB.

## ✅ Features (maps to assignment)
- **Responsive React frontend** (Vite)
- **Node.js + Express backend** with clean routes
- **MongoDB + Mongoose** models for Products and Reviews
- **Products API** (`/api/products`, `/api/products/:id`)
- **Reviews API** (`/api/reviews/:productId` GET/POST)
- **Product page** with:
  - Details (name, brand, price, notes, description)
  - **Image gallery** (main image + thumbnails)
  - **Share** button
  - **Reviews**: list + add new review
- Uses database values (no hard-coded UI data)

---

## 🗂 Folder structure

perfume-shop/
├─ client/ # React (Vite) frontend
│ ├─ public/
│ │ └─ img/ # product images (e.g., citrus-muse.jpg)
│ └─ src/
│ ├─ components/
│ ├─ pages/
│ ├─ main.jsx
│ └─ styles.css
├─ server/ # Node/Express backend
│ ├─ models/ # Mongoose schemas (Product, Review)
│ ├─ routes/ # Express routers (products, reviews)
│ ├─ server.js # app entry
│ ├─ seed.js # seeds sample data
│ └─ .env.example # env template (copy to .env)
└─ README.md



