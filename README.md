# Credit Jambo Admin System

This repository contains two core components of the **Credit Jambo Admin System**:

1. **Admin Backend (Node.js + Express + MongoDB)**  
2. **Admin Frontend (React + Redux + Tailwind CSS)**  

The Admin System allows platform administrators to manage users, verify devices, and review transactions in a secure, intuitive dashboard.

---

## 🚀 Features

### 🧠 Backend
- Built with **Express.js** and **MongoDB (Mongoose)**  
- Secure API routes protected by **JWT** and **Admin Middleware**  
- Rate limiting, CORS, and Helmet security  
- Admin seeding for first-time setup  
- RESTful endpoints for Users, Devices, and Transactions  

### 💻 Frontend
- Built with **React 18**, **Redux Toolkit**, and **Tailwind CSS v4+**  
- Fully responsive, clean admin dashboard UI  
- Login authentication with token storage  
- Data fetching with API integration  
- Elegant state management and form validation  

---

## 📦 Installation Guide

The user must run `npm install` on backend and frontend and run `node seedAdmin.js` 
on backend to make sure an Admin User is seeded in the database. Use these Admin credentials to log in:
`email: admin@creditjambo.com` and `password: Admin@1234`. Also make sure MongoDB server is installed 
and accessible at port 27017. Make sure the Admin frontend is running on a port that is
allowed through CORS Policy in the `backend/src/config.js` file, adjust the port in the file 
accordingly, otherwise the frontend won't ba able to talk to the backend api.

## End points

### Backend
- api/admin/login
- api/admin/users
- api/admin/devices
- api/admin/transactions

### Frontend 
- /login
- /dashboard
