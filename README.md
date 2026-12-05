# Khazaano (خزانو) — Circular Waste-to-Paper E-Commerce Platform

A full-stack **MERN** (MongoDB, Express.js, React, Node.js) e-commerce and circular supply-chain platform built for a Technology Entrepreneurship venture that reclaims waste paper at the source, recycles it into high-craft paper products, and sells them online.

## Theme & Brand Identity
Styled directly around the **Khazaano (خزانو)** logo:
- **Warm Unbleached Paper Cream** (`#F3EFE6` / `#FAF8F2`)
- **Kraft Bark Brown** (`#7A4A28`) echoing the torn-edge recycled paper `K` stem
- **Forest & Sprout Greens** (`#1F4E30`, `#2A7B44`, `#75B843`) inspired by the dual botanical leaves

## Key Capabilities
1. **Recycled Paper E-Commerce Store (`/shop`, `/product/:slug`)**:
   - Filter by paper category (`Office & Print`, `Artisan & Seeded`, `Kraft & Packaging`, `Notebooks & Journals`), plantable seeded editions, search, and impact/price sorting.
   - Detailed paper specifications (GSM, sheets/pack, fiber source, texture finish) + live environmental impact badge + verified customer reviews.
   - Multi-currency toggle (`USD` / `PKR`).
2. **Source Waste Reclamation Portal (`/reclaim`)**:
   - Campuses, offices, print shops, and households schedule waste paper pickups (`Office & Print Scrap`, `Cardboard & Kraft`, `Newspapers & Books`, `Mixed Campus Waste`).
   - Live circular impact calculator (trees spared, water conserved, CO₂ avoided) and **Eco-Credits** (`10 credits / kg`) settled automatically upon collection.
3. **Persistent Bag & Checkout (`/checkout`)**:
   - Redeem earned Eco-Credits for up to 30% off orders (`100 credits = $1.00`), track zero-plastic free shipping threshold, and receive order confirmation receipts.
4. **Customer Impact & Order Tracking (`/account`)**:
   - Visual 4-stage order tracker (`Pending → Processing → Shipped → Delivered`) and reclamation pickup history.
5. **Founder / Admin Operations Studio (`/admin`)**:
   - KPI overview (revenue, waste reclaimed in kg, pending pickups, active SKUs).
   - Weigh and advance waste claims (`Submitted → Scheduled → Collected → Pulped`).
   - Fulfill customer orders and create/restock/delete recycled paper SKUs.

## Quick Start

### 1. Ensure MongoDB is running
- Either start your local MongoDB instance on `mongodb://127.0.0.1:27017`
- Or start via Docker: `docker compose up -d`

### 2. Install & Seed
```bash
npm run install:all
npm run seed
```

### 3. Run Both Frontend & Backend
```bash
npm run dev
```
- **Frontend (Vite + React)**: `http://localhost:5173`
- **Backend API (Express)**: `http://localhost:5000`

### Demo Accounts (from `npm run seed`)
- **Customer**: `amina@campus.edu` / `Password123!`
- **Founder / Admin**: `admin@khazaano.eco` / `Password123!`

## Testing & Build
```bash
npm run test:server
npm run build
```
