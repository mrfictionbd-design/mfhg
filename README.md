# MR. FICTION – Premium Streetwear Store

Full e-commerce store with cart, checkout, permanent orders (Supabase), Telegram alerts, and admin panel.

**Brand:** MR. FICTION · Premium Streetwear · Bangladesh

---

## Features

- Shopping cart (size + qty, localStorage)
- Checkout with COD / bKash / Nagad
- Order API (`POST /api/orders`)
- **Supabase** storage (orders never disappear)
- **Telegram** instant notification on new order
- **Admin panel** at `/admin` (password protected)
- 6 products with high-quality images
- Prices in BDT (৳)
- Dark modern UI

---

## Quick Start

```bash
cp .env.example .env.local
# edit .env.local → at least set ADMIN_PASSWORD

pnpm install   # or npm install
pnpm dev
```

Open http://localhost:3000

Admin: http://localhost:3000/admin

---

## Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `ADMIN_PASSWORD` | Yes | Login for `/admin` |
| `SUPABASE_URL` | Recommended | Permanent order storage |
| `SUPABASE_SERVICE_KEY` | Recommended | Supabase service role key |
| `TELEGRAM_BOT_TOKEN` | Optional | Instant order alerts |
| `TELEGRAM_CHAT_ID` | Optional | Your Telegram chat ID |

Copy from `.env.example`.

---

## 1. Supabase Setup (permanent orders)

1. Go to [supabase.com](https://supabase.com) → New project (free)
2. SQL Editor → New query → paste:

```sql
create table orders (
  id text primary key,
  customer jsonb not null,
  items jsonb not null,
  total integer not null,
  payment_method text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- optional: enable read for service role only (default is fine)
```

3. Project Settings → API:
   - copy **Project URL** → `SUPABASE_URL`
   - copy **service_role** key (secret) → `SUPABASE_SERVICE_KEY`

4. Add both to `.env.local` and to Vercel Environment Variables.

Without Supabase the store still works (in-memory) but orders reset on cold start.

---

## 2. Telegram Notifications

1. Open Telegram → talk to **@BotFather**
2. `/newbot` → follow steps → copy the **token**
3. Start a chat with your new bot (send any message)
4. Open in browser:
   ```
   https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates
   ```
5. Find `"chat":{"id": 123456789}` → that number is `TELEGRAM_CHAT_ID`
6. Put both in `.env.local` / Vercel

Every new order will ping your Telegram instantly.

---

## 3. Admin Panel

- URL: `/admin`
- Password = value of `ADMIN_PASSWORD`
- View all orders
- Change status: pending → confirmed → shipped → delivered / cancelled
- Click phone number to call customer

---

## Customer Flow

1. Browse → choose size → **Add to Cart**
2. Cart icon → **Checkout**
3. Fill name, phone, address → Place Order
4. You get Telegram alert + order appears in `/admin`
5. Call customer → confirm → deliver

---

## Deploy on Vercel

1. Push repo to GitHub
2. Import in Vercel
3. Add Environment Variables (same as `.env.local`)
4. Deploy

---

## Project Structure

```
app/
  page.tsx                 Home + products
  checkout/                Checkout form
  order-success/           Thank-you page
  admin/                   Orders dashboard
  api/orders/              Create + list orders
  api/orders/[id]/         Update status
components/                UI, cart drawer, cards
context/cart-context.tsx
data/products.ts           Edit products / prices / images here
lib/
  orders.ts                Supabase + memory layer
  notify.ts                Telegram helper
```

---

## Edit Products

Open `data/products.ts` — change names, prices, images, sizes freely.

---

© 2026 MR. FICTION
