# 🛒 New English E-Commerce Platform

A modern full-stack e-commerce platform inspired by Old English Bakery & Superstores. Built as a digital replica of the physical store, New English allows customers to browse products and place orders while providing administrators with a dedicated dashboard to manage inventory and monitor customer orders.

Unlike traditional portfolio projects, New English features authentication, database integration, product management, and order tracking through a centralized admin dashboard.

## 🚀 Live Demo

🔗 **Live Site:** [Visit New English](https://newenglish.vercel.app/)

---

## 📈 Project Highlights

- Full-stack e-commerce application
- Authentication powered by Supabase
- Admin dashboard for store management
- Product CRUD operations
- Order management system
- Database integration
- Responsive design for mobile and desktop devices
- Built with modern React and Next.js architecture

---

## 📸 Overview

New English was developed as a digital representation of Old English Bakery & Superstores, providing an online storefront where customers can browse products and place orders.

The platform includes a dedicated administrative dashboard where authorized users can manage products, review existing orders, and maintain the catalogue.

---

## ✨ Features

### Customer Features

- Browse available products
- View product details
- Add products to cart
- Prepare a delivery or pickup checkout
- Responsive shopping experience across devices

### Authentication

- User registration
- User login
- Secure authentication with Supabase
- Session persistence
- Protected routes

### Admin Features

- Dashboard overview
- Create new products
- View products
- Edit products
- Delete products
- View customer orders
- Manage inventory through database updates

---

## 🔐 Authentication & Authorization

Authentication is handled using Supabase Auth.

Features include:

- Secure user sign-up
- Secure user login
- Session persistence
- Protected dashboard routes
- Role-based administrative access

---

## 🗄 Database Integration

Supabase serves as the backend database for:

### Products

- Create products
- Read products
- Update products
- Delete products

### Orders

- Retrieve existing customer orders for administrative review
- Display order information within the dashboard
- Order submission remains disabled until a verified payment integration is connected

---

## 🛠 Tech Stack

### Frontend

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

### Backend & Database

- Supabase Auth
- Supabase Database

### Deployment

- Vercel

---

## 🔄 Product Management Workflow

1. Administrator logs into the dashboard.
2. Products are created and stored in Supabase.
3. Existing products can be updated or removed.
4. Changes are reflected instantly on the storefront.
5. Customers browse the latest product listings.

---

## 📦 Order Workflow

1. Customer browses available products.
2. Customer reviews their basket and delivery details.
3. Payment and order submission remain disabled until server-side payment verification is implemented.
4. Existing orders can be reviewed by administrators in the dashboard.

---

## 📱 Responsive Design

The application was built with a mobile-first approach to ensure:

- Responsive layouts
- Mobile-friendly navigation
- Consistent user experience across devices
- Optimized shopping experience on smartphones and tablets

---

## ⚙️ Local Development

### Clone the Repository

```bash
git clone https://github.com/Sylvester009/new-english.git
cd new-english
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SUPABASE_SERVICE_ROLE_KEY=
```

`SUPABASE_SERVICE_ROLE_KEY` is server-only. Never prefix it with `NEXT_PUBLIC_` or expose it in client code.

### Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🎯 Key Learnings

Building New English provided hands-on experience with:

- Authentication systems
- Supabase integration
- Database design
- CRUD operations
- Dashboard development
- Protected routes
- State management
- Full-stack application architecture
- Production deployment with Vercel

---

## 🚧 Future Improvements

- Online payment gateway integration
- Order status tracking
- Customer order history
- Product search and filtering
- Analytics dashboard
- Email notifications
- Inventory management automation

---

## 👨‍💻 Author

### Samuel Sylvester

Frontend & Full-Stack Developer specializing in:

- JavaScript
- TypeScript
- React
- Next.js
- Tailwind CSS
- Supabase

---

## 📬 Feedback

Suggestions, improvements, and contributions are welcome.

⭐ If you found this project interesting, consider giving it a star.
