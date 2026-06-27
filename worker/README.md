# MoinWP — Backend Setup (Cloudflare)

This folder contains the API worker and database schema for the MoinWP platform.

## 📦 What's included

| File | Purpose |
|------|---------|
| `wrangler.toml` | Cloudflare Worker configuration (D1 + KV bindings) |
| `schema.sql` | D1 database schema (users, projects, comments, likes, contact, etc.) |
| `worker/index.js` | API endpoints (`/api/*`) — auth, contact, portfolio, likes |

## 🚀 Setup steps

### 1. Install Wrangler
```bash
npm install -g wrangler
wrangler login
```

### 2. Create the D1 database
```bash
wrangler d1 create moinwp-db
# Copy the database_id into wrangler.toml
```

### 3. Apply the schema
```bash
wrangler d1 execute moinwp-db --file=./schema.sql
```

### 4. Create KV namespaces
```bash
wrangler kv namespace create SESSIONS
wrangler kv namespace create OTP
wrangler kv namespace create RATE
# Copy each id into wrangler.toml
```

### 5. Set secrets
```bash
wrangler secret put TELEGRAM_BOT_TOKEN   # your Telegram bot token
wrangler secret put JWT_SECRET           # random string for signing tokens
```

### 6. Set variables in `wrangler.toml`
- `account_id` — your Cloudflare account ID
- `ADMIN_TELEGRAM_ID` — your numeric Telegram chat ID (create @userinfobot to get it)

### 7. Deploy the Worker
```bash
wrangler deploy
```

## 📡 API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/contact` | Submit contact/order form (→ D1 + Telegram) |
| `POST` | `/api/auth/send-otp` | Send 7-digit OTP to user email |
| `POST` | `/api/auth/verify-otp` | Verify OTP → returns session token |
| `POST` | `/api/admin/send-otp` | Send OTP to admin Telegram |
| `GET`  | `/api/projects?cat=` | List published projects |
| `POST` | `/api/projects/like` | Like/dislike a project (auth required) |
| `GET`  | `/api/health` | Health check |

## 🔗 Connecting the frontend

In `js/forms.js` and `js/auth.js`, replace the simulated `setTimeout` calls with real `fetch` calls to the deployed worker URL, e.g.:

```js
const res = await fetch('https://moinwp-api.<your-subdomain>.workers.dev/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
});
```

## ⚠️ Notes

- The frontend currently runs in **demo mode** with hardcoded OTP codes:
  - User OTP: `1234567`
  - Admin OTP: `7654321`
- After deploying the worker, update the JS files to use real endpoints.
- Email sending requires Cloudflare Email Routing or a service like Resend (set `RESEND_API_KEY`).
