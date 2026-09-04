# 👑 Taj Mahal Restaurant | مطعم تاج محل - دمياط الجديدة وجمصة

A high-performance, haute-luxury bilingual (English & Arabic with full RTL) web application and online ordering platform for **Taj Mahal Restaurant** (دمياط الجديدة & جمصة). Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, featuring frosted liquid-glass aesthetics and serverless backend API integrations.

---

## 🌟 Key Features

- **Liquid Glass Aesthetic:** Refined frosted refraction, specular edge highlights, and dynamic glass reflection.
- **Bilingual & RTL Native:** Seamless instant toggle between Arabic and English with complete typography tuning (`Alexandria` & `Plus Jakarta Sans`).
- **Container-Fluid Full-Bleed Layout:** Edge-to-edge full viewport luxury navigation and hero presentation without clipping or awkward margins.
- **Complete Menu Catalog & Detail Pages:** Filterable by 11 royal categories, customizable portions, sizes, and optional toppings.
- **Live Online Checkout:** Step-by-step order processing with delivery address for New Damietta & Gamasa.
- **Payment Options:** Support for Visa, Mastercard, Meeza, Vodafone Cash, and Cash on Delivery with Paymob API route handlers.
- **Order Tracking Timeline:** Visual progression (Pending → Confirmed → Preparing → Out for Delivery → Delivered).
- **Vercel Optimized:** Edge CDN caching, AVIF/WebP image optimization, and sub-second load times.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** Next.js 14 (App Router, Server Components & Route Handlers)
- **Styling:** Tailwind CSS 3.4, PostCSS, Custom Liquid Glass Engine
- **State Management:** React Context API (`CartContext`, `LanguageContext`, `ThemeContext`, `AuthContext`)
- **Animations:** Framer Motion 11
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **Database & Auth:** Firebase Auth & Cloud Firestore (with offline mock fallback)
- **Payments:** Paymob Accept (Cards & Mobile Wallets) + COD

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/asmodeus-oos/Taj.git
cd Taj
npm install
```

### 2. Environment Configuration
Copy the example environment file:
```bash
cp .env.local.example .env.local
```

Configure your credentials in `.env.local`:
```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Paymob Egyptian Payment Gateway
PAYMOB_API_KEY=your_paymob_api_key
PAYMOB_IFRAME_ID=your_iframe_id
PAYMOB_INTEGRATION_ID_CARD=your_card_integration_id
PAYMOB_INTEGRATION_ID_WALLET=your_wallet_integration_id
PAYMOB_HMAC_SECRET=your_hmac_secret
```

*(Note: If no Firebase or Paymob credentials are provided, the application automatically runs in demo/offline mode with full interactive functionality).*

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚡ Vercel Deployment & Optimization

### Quick Deploy to Vercel
1. Import the repository `https://github.com/asmodeus-oos/Taj.git` into your [Vercel Dashboard](https://vercel.com/new).
2. Set the Framework Preset to **Next.js**.
3. Under **Environment Variables**, add the variables from `.env.local.example`.
4. Click **Deploy**.

### Built-in Optimizations:
- **`vercel.json`**: Configures multi-region Edge edge network (`fra1`, `cdg1`), asset immutability, and security headers.
- **`next.config.js`**: Enables SWC minification, AVIF & WebP modern image compression, and 30-day asset caching.

---

## 💳 Payment & Backend Setup

### Backend API Routes (`src/app/api/`)
- `POST /api/orders`: Submits and persists new customer orders with automatic totals, delivery fees, and order IDs.
- `GET /api/orders?id=TAJ-XXXX`: Fetches real-time status and delivery estimates for any order.
- `POST /api/checkout`: Validates basket totals and promo codes (`TAJ10`, `ROYAL20`, `VIP30`).
- `POST /api/payments/paymob`: Generates Paymob payment tokens and iframes for credit/debit/Meeza and Vodafone Cash wallets.
- `POST /api/payments/webhook`: Listens for Paymob transaction callbacks with HMAC-SHA512 verification.

---

## 🏛️ Branches & Contact

- **New Damietta Branch:** The Central Zone (المنطقة المركزية، دمياط الجديدة)
- **Gamasa Branch:** El Soque St. (شارع السوق، جمصة)
- **Hotline:** **19438**
