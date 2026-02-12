#  Perfume Shop – MERN E-Commerce Platform

A full-stack perfume e-commerce web application built using the MERN stack (MongoDB, Express, React, Node.js).

## Tech Stack

### Frontend
- React 19
- Vite
- React Router
- ESLint

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

---

##  Features

- View perfume products
- Product detail pages
- Add & fetch reviews
- RESTful API structure
- Modular backend routing
- Environment variable configuration
- Clean folder architecture (client/server separation)

---

##  Project Structure
~~~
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

~~~

---

## ⚙ Installation & Setup

###  Clone the Repository

git clone https://github.com/aaryanpathak22/perfume-shop.git


---

###  Setup Backend

cd server
npm install
npm run dev


---

###  Setup Frontend

cd client
npm install
npm run dev


---

##  Environment Variables

Create a `.env` file inside `server/`:
PORT=5000
MONGO_URI=your_mongodb_connection_string



---

##  Future Improvements

- Authentication system
- Cart functionality
- Payment integration
- Admin dashboard
- Deployment (Render / Vercel)

---

##  Author

Aaryan Pathak






