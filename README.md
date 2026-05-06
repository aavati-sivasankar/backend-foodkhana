# Khana Backend API

Backend server for the **Khana Food Ordering Application** built using **Node.js**, **Express.js**, and **MongoDB**.

This backend handles:

* User Authentication
* Food Management
* Cart Management
* Order Management
* Payment Integration
* Admin Operations

---

# Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Stripe Payment Gateway
* dotenv
* bcryptjs
* cors

---

# Project Structure

```bash
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── foodController.js
│   ├── cartController.js
│   ├── orderController.js
│   └── paymentController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Food.js
│   ├── Cart.js
│   └── Order.js
│
├── routes/
│   ├── authRoutes.js
│   ├── foodRoutes.js
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   └── paymentRoutes.js
│
├── .env
├── server.js
├── package.json
└── README.md
```

---

# Features

## Authentication

* User Registration
* User Login
* JWT Token Authentication
* Password Hashing using bcrypt

## Food Management

* Add Food Items
* Update Food Items
* Delete Food Items
* Get All Foods
* Search Foods

## Cart Management

* Add to Cart
* Update Cart Quantity
* Remove Cart Item
* Get User Cart

## Order Management

* Place Orders
* View Orders
* Admin Order Confirmation
* Order Status Tracking

## Payment Integration

* Stripe PaymentSheet Integration
* Payment Intent Creation
* Payment Verification

---

# Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/khana-backend.git
```

## Move into Project Folder

```bash
cd khana-backend
```

## Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
```

---

# Run the Server

## Development Mode

```bash
npm run dev
```

## Production Mode

```bash
npm start
```

---

# API Base URL

```bash
http://localhost:5000
```

---

# API Endpoints

# Authentication APIs

## Register User

```http
POST /api/auth/register
```

### Request Body

```json
{
  "name": "Siva",
  "email": "siva@gmail.com",
  "password": "123456"
}
```

---

## Login User

```http
POST /api/auth/login
```

### Request Body

```json
{
  "email": "siva@gmail.com",
  "password": "123456"
}
```

---

# Food APIs

## Get All Foods

```http
GET /api/foods
```

---

## Add Food

```http
POST /api/foods/add
```

---

## Update Food

```http
PUT /api/foods/update/:id
```

---

## Delete Food

```http
DELETE /api/foods/delete/:id
```

---

# Cart APIs

## Add to Cart

```http
POST /api/cart/add
```

---

## Get Cart

```http
GET /api/cart/:userId
```

---

## Remove Cart Item

```http
DELETE /api/cart/remove
```

---

# Order APIs

## Place Order

```http
POST /api/orders/place
```

---

## Get User Orders

```http
GET /api/orders/:userId
```

---

## Update Order Status

```http
PUT /api/orders/status/:id
```

---

# Payment APIs

## Create Payment Intent

```http
POST /api/payment/create-payment-intent
```

---

# Authentication Middleware

Protected routes require JWT token.

Example:

```http
Authorization: Bearer your_token_here
```

---

# MongoDB Models

## User Model

```js
{
  name: String,
  email: String,
  password: String
}
```

## Food Model

```js
{
  name: String,
  price: Number,
  description: String,
  image: String,
  category: String
}
```

## Cart Model

```js
{
  userId: String,
  foodId: String,
  quantity: Number
}
```

## Order Model

```js
{
  userId: String,
  items: Array,
  totalAmount: Number,
  status: String
}
```

---

# Status Codes

| Status Code | Description           |
| ----------- | --------------------- |
| 200         | Success               |
| 201         | Created               |
| 400         | Bad Request           |
| 401         | Unauthorized          |
| 404         | Not Found             |
| 500         | Internal Server Error |

---

# Future Improvements

* Real-time Order Tracking
* Delivery Partner Module
* Push Notifications
* Restaurant Dashboard
* Analytics Dashboard
* Ratings and Reviews
* Coupon System
* AI Food Recommendations

---

# Author

## Aavati Siva Sankar

Backend Developer for Khana Food Ordering Application.

---

# License

This project is for educational and learning purposes.
