# How to Add Razorpay ($5/Month Subscription) to ChillKit

> **Important Security Rule (Read First!)**
> **NEVER** put your **Razorpay Key Secret** or **Webhook Secret** inside the After Effects extension (`src/` or `host/`).
> Anyone can open an extension folder and copy a secret key.
> Your secrets must live on a tiny free **backend server** (like Vercel Functions or Cloudflare Workers).

Right now in ChillKit, **ONLY "Grab & import an asset" (direct HTTPS URL downloads)** requires a paid subscription. Everything else is Free (lessons, One-Click Setups, Custom Easing Graph, Anchor Point Mover, Layer Organizer, Search, Inspect, Lo-fi Playlist, free asset library guide, and local file import).

---

## How the Payment Flow Works

1. User clicks **`$5 Pro`** → **"Subscribe for $5 / month"** in ChillKit.
2. ChillKit opens your **public Razorpay Subscription Link** in their web browser (no secret key needed!).
3. User pays on Razorpay's secure checkout page.
4. Razorpay sends a signed **webhook** to your tiny backend server (`subscription.activated` / `subscription.charged`).
5. Your backend verifies the webhook signature with `RAZORPAY_WEBHOOK_SECRET`, creates a license key (example: `CK-8F4A-29B1-7C3D`), saves it in a database, and emails it to the user.
6. User pastes that key into ChillKit → ChillKit calls your public **`verifyApiUrl`** (`POST https://your-api.vercel.app/api/verify-license`) → **Grab & import an asset** unlocks!
7. If the user cancels or a renewal fails (`subscription.cancelled` / `subscription.halted`), Razorpay notifies your backend webhook and the key automatically turns inactive.

---

## Step 1: Set Up Your Razorpay Account

1. Sign up at **https://razorpay.com** and complete KYC verification for Live Mode.
   *(Use **Test Mode** first so you can practice with fake cards without spending real money!)*
2. In the Razorpay Dashboard, open **Account & Settings → API Keys** and generate a key pair:
   - **`Key ID`** (starts with `rzp_test_...` or `rzp_live_...`) — save for your **backend only**.
   - **`Key Secret`** — save for your **backend only**. Never paste this into ChillKit!
3. If you want to charge **USD ($5/month)** to international users, request **International Payments** inside Razorpay (**Account & Settings → Payment Methods**). Otherwise, create an equivalent INR plan (e.g., **₹420/month**).

---

## Step 2: Create the Monthly Subscription Plan

1. In Razorpay Dashboard, go to **Subscriptions → Plans → + New Plan**.
2. Fill in:
   - **Plan Name:** `ChillKit Pro Monthly`
   - **Billing Frequency:** Every `1` `Month`
   - **Amount:** `$5.00` (USD, if international enabled) or `₹420` (INR)
3. Click **Create Plan**.
4. Next, go to **Subscriptions → Subscriptions → + Create New Subscription** (or use **Subscription Links**):
   - Select your `ChillKit Pro Monthly` plan.
   - Choose total count (e.g., `120` billing cycles = 10 years, cancel anytime).
   - Enable **Create a link** so Razorpay gives you a hosted checkout link like:
     `https://rzp.io/l/your-chillkit-monthly`

*(Note: For public self-serve signups from many customers, the cleanest option is a small signup page on your website that calls your backend to create a fresh Razorpay Subscription per user email and opens Razorpay Checkout.)*

---

## Step 3: Set Up Your Tiny Backend (Vercel Example)

Create a separate small folder (NOT inside the AE extension) with **two** API routes:

1. **`POST /api/razorpay-webhook`**
   - Reads raw request body + `x-razorpay-signature` header.
   - Verifies HMAC-SHA256 signature using `process.env.RAZORPAY_WEBHOOK_SECRET`.
   - On `subscription.activated` or `subscription.charged`: generates a unique key (`CK-...`), stores `{ licenseKey, subscriptionId, email, active: true }` in your database (e.g., Supabase, Neon Postgres, or Upstash Redis), and emails the key to the customer.
   - On `subscription.cancelled` or `subscription.halted`: sets `active: false` for that `subscriptionId`.
   - Register this webhook URL in **Razorpay Dashboard → Account & Settings → Webhooks** and copy the Webhook Secret into your server environment variables.

2. **`POST /api/verify-license`** (called by ChillKit)
   - Receives `{ "licenseKey": "CK-..." }`.
   - Looks up the key in your database.
   - Returns:
     ```json
     { "active": true, "message": "Subscription active" }
     ```
     or when invalid/cancelled:
     ```json
     { "active": false, "message": "Subscription is not active or has expired." }
     ```

### Environment Variables on Your Backend Server (NOT in ChillKit!)
```text
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxx
RAZORPAY_KEY_SECRET=your_secret_here
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret_here
```

---

## Step 4: Connect ChillKit to Your Live URLs

Open **`src/config/billing.ts`** and fill in ONLY the two public URLs (no secrets!):

```ts
export const BILLING_CONFIG = {
  productName: 'ChillKit Pro',
  monthlyPriceLabel: '$5 / month',
  monthlyPriceUsd: 5,
  provider: 'razorpay' as BillingProvider,

  // Your public Razorpay Subscription Link (or your website's checkout page)
  checkoutUrl: 'https://rzp.io/l/your-chillkit-monthly',

  // Your public backend license verification endpoint
  verifyApiUrl: 'https://your-chillkit-api.vercel.app/api/verify-license',

  gumroadProductId: '',
  instanceName: 'ChillKit AE Panel',
};
```

Then rebuild and reinstall ChillKit:
```powershell
npm run build
powershell -ExecutionPolicy Bypass -File .\scripts\install-win.ps1
```

---

## Step 5: Test Before Going Live

1. Test with **Razorpay Test Mode** keys and a test webhook (or ngrok / Vercel preview URL).
2. Confirm activating a valid key unlocks **Grab & import an asset**.
3. Confirm cancelling a subscription in Razorpay Dashboard flips the key to `active: false`.
4. Switch your backend environment variables to `rzp_live_...` keys once KYC is approved.

> **Testing right now without a backend?** Click **`$5 Pro`** in ChillKit → **"Try Pro preview locally (dev test)"**. That unlocks the downloader locally (no real payment) so you can test the UI inside After Effects 2020 right away.

---

## Alternative (No Backend Required)

If you don't want to run a backend server yet, **Lemon Squeezy** or **Gumroad** handle checkout, taxes, and license keys automatically without any server—`src/services/licenseService.ts` already supports both!
