# Snapcart

Snapcart is a full-stack grocery delivery platform built with Next.js App Router and TypeScript.

It models a complete delivery operation with three role-specific experiences in a single repository:

- `user` — shop groceries, add products to cart, checkout, view order history, live-track deliveries, and chat with the assigned delivery worker
- `admin` — manage grocery inventory, inspect orders, update order progress, assign delivery workers, and monitor delivery status
- `deliveryBoy` — receive delivery requests, see the route on a live map, chat with the customer, verify OTP at delivery, and complete orders

The app supports real-time interactions, payments, media uploads, and role-aware routing.

---

## 🚀 What this project does

Snapcart is more than a storefront. It simulates a full delivery workflow:

- Customers shop and checkout with either cash on delivery or Stripe payment.
- Admins manage inventory and trigger delivery assignments.
- Delivery personnel accept tasks, track locations in real time, and confirm delivery using OTP.
- Users and delivery workers can chat during the delivery process.

This makes the project useful for demonstrating e-commerce, logistics, real-time communication, and admin workflows in a college review.

---

## ✨ Key Features

- Role-based dashboards and protected routing for `user`, `admin`, and `deliveryBoy`
- Email/password and Google authentication via NextAuth
- Shared MongoDB backend with Mongoose models for users, groceries, orders, messages, and assignments
- Cart management and order creation using Redux Toolkit
- Stripe Checkout integration for online payments
- Delivery OTP verification to confirm order handoff
- Real-time chat and location updates using Socket.IO
- Cloudinary image uploads for grocery items
- Leaflet maps to show delivery worker and customer locations
- Structured API routes for backend operations and order handling

---

## 🧱 Technical Stack

- Next.js 16 with App Router
- React 19 and TypeScript
- Tailwind CSS 4 for styling
- Redux Toolkit for client state
- MongoDB + Mongoose for data persistence
- NextAuth v5 beta for authentication
- Stripe for payment flow
- Socket.IO client for realtime features
- Cloudinary for media uploads
- Leaflet + React Leaflet for mapping
- Nodemailer for email-related functionality

---

## 📁 Project Structure

- `src/app` — application routes, layouts, page components, and API endpoints
- `src/components` — reusable UI components and role-specific widgets
- `src/lib` — helper utilities for database connection, Cloudinary, mail, and sockets
- `src/models` — Mongoose schema definitions for application data
- `src/redux` — Redux slices and store configuration for cart and user state
- `public` — static assets, images, and public resources

---

## 🛠️ How the app works

### User flow

1. A customer logs in or registers.
2. They browse groceries and add items to the cart.
3. Checkout page collects address and payment method.
4. The app creates an order and saves it in MongoDB.
5. The user can view order status and track active delivery.

### Admin flow

1. Admin views pending orders and inventory.
2. They update order status and assign a delivery worker.
3. When an assignment is created, delivery workers receive real-time notifications.
4. Admin can monitor order progress until completion.

### Delivery flow

1. Delivery workers see available assignments.
2. They accept an order and receive the customer location.
3. Live map and chat provide coordination during delivery.
4. At delivery, the worker verifies OTP before marking the order as delivered.

---

## ✅ Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create a `.env` file

Copy the required environment variables into a `.env` file in the project root.

### 3. Run development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

---

## ⚙️ Required Environment Variables

The application depends on the following variables:

- `MONGODB_URL` — MongoDB connection string
- `AUTH_SECRET` — secret used by NextAuth for session encryption
- `GOOGLE_CLIENT_ID` — Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` — Google OAuth client secret
- `NEXT_PUBLIC_SOCKET_SERVER` — socket server URL for realtime events
- `STRIPE_SECRET_KEY` — Stripe secret key for checkout
- `STRIPE_WEBHOOK_SECRET` — Stripe webhook signing secret
- `NEXT_BASE_URL` — application base URL
- `CLOUDINARY_CLOUD_NAME` — Cloudinary account name
- `CLOUDINARY_API_KEY` — Cloudinary API key
- `CLOUDINARY_API_SECRET` — Cloudinary API secret
- `EMAIL` — SMTP email address
- `PASS` — SMTP email password
- `GEMINI_API_KEY` — API key for AI or chat integration

> Important: do not commit `.env` or secrets to version control. The project’s `.gitignore` already excludes `.env*`.

---

## 📌 Notes for Reviewers

- The project is configured with `private: true` in `package.json`, which is suitable for a GitHub-backed school project.
- External services are required for full functionality: MongoDB, Stripe, Cloudinary, and a socket server endpoint.
- The repository supports a complete real-world delivery workflow and is suitable for review as a college project.

---

## 📚 Additional Documentation

- `public/README.md`
- `src/README.md`
- `src/app/README.md`
- `src/components/README.md`
- `src/hooks/README.md`
- `src/lib/README.md`
- `src/models/README.md`
- `src/redux/README.md`
- `src/assets/README.md`
