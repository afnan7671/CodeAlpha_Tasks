<div align="center">

# 🛍️ ShopEase

### A modern, full-stack marketplace for customers and sellers

[![Explore ShopEase](https://img.shields.io/badge/Explore%20the%20live%20app-Open%20ShopEase-7c3aed?style=for-the-badge&logo=googlechrome&logoColor=white)](https://shopease-993648425043.asia-southeast1.run.app/)

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

[Live demo](https://shopease-993648425043.asia-southeast1.run.app) · [Getting started](#-getting-started) · [Features](#-features) · [Deployment](#-deployment)

</div>

---

## ✨ About the project

**ShopEase** is a full-stack multi-vendor marketplace that brings customer shopping and seller management into one seamless experience. Customers can discover products, save favourites, manage carts, and place orders; sellers can manage their catalogue and track order progress.

### 🔗 Try it now

> **[Click here to open the live ShopEase website →](https://shopease-993648425043.asia-southeast1.run.app/)**

## 🚀 Features

| Customer experience | Seller experience | Platform capabilities |
| --- | --- | --- |
| Sign up and sign in | Seller-specific dashboard | Firestore persistence |
| Browse a product catalogue | Add, update, and remove products | Automatic starter-data seeding |
| Add products to cart | Monitor seller orders | Responsive React interface |
| Save favourite products | Update order status | Email alerts for new orders |
| Checkout and view order history | Manage stock and product details | Cloud Run-compatible server |

## 🧭 How ShopEase works

```mermaid
flowchart LR
    C[Customer] -->|Browse, cart, checkout| UI[React interface]
    S[Seller] -->|Products and orders| UI
    UI -->|REST API| API[Express server]
    API --> DB[(Firebase Firestore)]
    API -->|New-order notification| MAIL[SMTP email]
```

## 🛠️ Tech stack

| Layer | Tools used |
| --- | --- |
| Front end | React 19, TypeScript, Vite |
| Design system | Tailwind CSS, Motion, Lucide icons |
| Backend | Node.js and Express |
| Data | Firebase Firestore |
| Notifications | Nodemailer and SMTP |
| Deployment | Node production bundle, ready for Google Cloud Run |

## 📦 Getting started

### Prerequisites

Before you begin, install:

- Node.js 20 or newer
- npm
- A Firebase project with **Cloud Firestore** enabled

### 1. Clone the project

```bash
git clone https://github.com/afnan7671/shopease.git
cd shopease
npm install
```

### 2. Add Firebase configuration

Create a `firebase-applet-config.json` file in the project root. Use the values from your Firebase web app, including the Firestore database ID:

```json
{
  "apiKey": "your-api-key",
  "authDomain": "your-project.firebaseapp.com",
  "projectId": "your-project-id",
  "storageBucket": "your-project.appspot.com",
  "messagingSenderId": "your-sender-id",
  "appId": "your-app-id",
  "firestoreDatabaseId": "(default)"
}
```

> Keep environment-specific credentials out of Git. Do not commit this file if it contains sensitive values.

### 3. Add environment variables

Copy the provided template:

```bash
cp .env.example .env
```

| Variable | When needed | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | If Gemini-powered functionality is enabled | Gemini API key |
| `APP_URL` | Recommended | Public address of this deployment |
| `SHOPEASE_OWNER_EMAIL` | Recommended | Receives new-order notifications |
| `SMTP_HOST` | To send emails | SMTP server hostname |
| `SMTP_PORT` | To send emails | Usually `587` or `465` |
| `SMTP_USER` | To send emails | SMTP sender username/address |
| `SMTP_PASS` | To send emails | SMTP password or app password |

Without the SMTP values, ShopEase still works; order notification details are written to the server log instead.

### 4. Start developing

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

## 🔐 Demo accounts

On an empty Firestore database, ShopEase creates starter products and the following demo users:

| Account type | Email | Password |
| --- | --- | --- |
| 👤 Customer | `aarav@shopease.in` | `password` |
| 🏪 Seller | `vikram@shopease.in` | `password` |

> These credentials are for local testing and demonstrations only. Replace or remove them before a production release.

## 📚 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Runs Express with Vite development middleware |
| `npm run build` | Builds the React client and bundles the server |
| `npm start` | Starts the production build |
| `npm run lint` | Type-checks the codebase |
| `npm run preview` | Runs Vite’s local production preview |

## 🔌 API at a glance

| Area | Endpoints |
| --- | --- |
| Authentication | `POST /api/auth/signup` · `POST /api/auth/login` |
| Profile | `PUT /api/users/:id` |
| Products | `GET/POST /api/products` · `PUT/DELETE /api/products/:id` |
| Orders | `GET/POST /api/orders` · `PUT /api/orders/:id` |
| Cart | `GET/POST /api/cart` |
| Wishlist | `GET/POST /api/wishlist` |

## 🗂️ Project structure

```text
.
├── src/                         # React application, components, styles, and types
├── server.ts                    # Express API, Firestore access, and email alerts
├── firebase-applet-config.json  # Local Firebase configuration (create locally)
├── .env.example                 # Environment-variable template
├── vite.config.ts               # Vite and Tailwind configuration
└── package.json                 # Scripts and dependencies
```

## ☁️ Deployment

Create the production build, then start the bundled application:

```bash
npm run build
npm start
```

The server listens on port `3000` and binds to `0.0.0.0`, which makes it suitable for container hosting such as **Google Cloud Run**. Provide Firebase configuration and secrets through your deployment environment—not in source control.

## 🛡️ Production checklist

- [ ] Replace the seeded demo accounts
- [ ] Put API keys and SMTP passwords in a secret manager
- [ ] Configure Firestore security rules
- [ ] Add server-side validation to every public API boundary
- [ ] Replace the current simple password hashing with production-grade authentication
- [ ] Add a payment provider before processing real payments

## 🗺️ Future ideas

- Product search, filtering, and categories
- Secure payment integration
- Order tracking and delivery updates
- Ratings and reviews
- Seller analytics dashboard
- Admin moderation tools

## 🤝 Contributing

Ideas and improvements are welcome. Open an issue first to discuss significant changes, then submit a focused pull request.

## 📄 License

No license is currently specified. Add a `LICENSE` file before distributing the project or accepting external contributions.

---

<div align="center">

Built with ❤️ for a smoother online shopping experience.

[⬆ Back to top](#-shopease)

</div>
