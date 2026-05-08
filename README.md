<div align="center">
  <img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=FFCA28&height=180&section=header&text=Ignite%20Shop&fontSize=42&fontColor=fff&animation=fadeIn&fontAlignY=35&desc=E-commerce%20with%20Stripe%20Payments&descSize=18&descAlignY=52"/>
</div>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=next.js&logoColor=white"/>
  <img alt="React" src="https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>
  <img alt="Stitches" src="https://img.shields.io/badge/Stitches-000000?style=for-the-badge&logo=css3&logoColor=white"/>
  <img alt="Stripe" src="https://img.shields.io/badge/Stripe-008CDD?style=for-the-badge&logo=stripe&logoColor=white"/>
  <img alt="Vitest" src="https://img.shields.io/badge/Vitest-3-6E9F18?style=for-the-badge"/>
  <img alt="Docker" src="https://img.shields.io/badge/Docker-ready-2496ED?style=for-the-badge&logo=docker"/>
</p>

<p align="center">
  <a href="https://ignite-shop-rafaels-projects-62f31870.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-00875f?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo"/></a>
  <a href="https://github.com/rafaumeu/ignite-shop/generate"><img src="https://img.shields.io/badge/Use_This_Template-FFCA28?style=for-the-badge&logo=github&logoColor=white" alt="Use this template"/></a>
</p>

---

## Overview

A modern e-commerce application for buying developer t-shirts, built as part of the [Rocketseat Ignite Program](https://www.rocketseat.com.br/). Features a full shopping cart experience with Stripe-powered checkout, SSG with ISR for blazing-fast load times, and a custom dark theme.

## Features

- **Product Catalog** — Horizontal carousel powered by Keen Slider
- **Product Detail Pages** — SSG with ISR for blazing-fast load times
- **Shopping Cart** — Slide-in sidebar with quantity controls and real-time totals
- **Stripe Checkout** — Secure multi-item payment via Stripe Checkout Sessions
- **Success Page** — Order confirmation with product details from Stripe
- **SEO Optimized** — Open Graph, Twitter Cards, and proper meta tags
- **Responsive Design** — Stitches CSS-in-JS with a custom dark theme

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** | React framework (Pages Router) |
| **React 19** | UI library |
| **TypeScript** | Type safety |
| **Stitches** | CSS-in-JS styling |
| **Keen Slider** | Carousel component |
| **Stripe** | Payment processing |
| **Vitest** | Test framework |
| **Docker** | Containerization |

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- [Stripe account](https://stripe.com) with products configured

### Install

```bash
git clone https://github.com/rafaumeu/ignite-shop.git
cd ignite-shop
pnpm install
cp .env.example .env.local
# Edit .env.local with your Stripe keys
pnpm dev
```

### Environment Variables

| Variable | Description | Example |
|---|---|---|
| `STRIPE_SECRET_KEY` | Stripe secret API key | `sk_test_...` |
| `NEXT_URL` | App base URL for Stripe redirects | `http://localhost:3000` |

### Docker

```bash
docker compose up -d    # Start on port 3000
docker compose down     # Stop
```

## How It Works

1. **Home Page** — Fetches products from Stripe at build time (ISR every 2h) and renders them in a Keen Slider carousel
2. **Product Page** — Statically generated per product. "Colocar na sacola" button adds items to the React Context cart
3. **Cart Sidebar** — Slide-in drawer showing items with quantity controls. "Finalizar compra" creates a Stripe Checkout Session
4. **Stripe Checkout** — Handles payment securely on Stripe's hosted page
5. **Success Page** — Server-rendered confirmation pulling order details from the Stripe session

## Project Structure

```
ignite-shop/
├── src/
│   ├── components/          # UI components (CartSidebar, Footer)
│   ├── contexts/            # CartContext — cart state management
│   ├── lib/                 # Stripe server client config
│   ├── pages/               # Next.js Pages Router
│   │   ├── api/checkout.ts  # Stripe Checkout Session API
│   │   ├── product/[id].tsx # Product detail (SSG + ISR)
│   │   ├── index.tsx        # Home — product carousel
│   │   └── success.tsx      # Checkout success (SSR)
│   └── styles/              # Stitches design system + theme
├── .env.example
└── package.json
```

## License

MIT

<div align="center">
  <img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=FFCA28&height=100&section=footer"/>
  <br/><sub>Built with ❤️ by <a href="https://github.com/rafaumeu">Rafael Zendron</a></sub>
</div>
