# Aura & Clothes - customer site + admin page

aura-admin/
  aura-app/      React site   (npm run dev -> http://localhost:5173)
  aura-server/   Express + MongoDB API (npm run dev -> http://localhost:5000)

## Pages
- Shop (customers)            /
- Customer sign in            /signin
- Customer sign up            /signup
- Admin login                 /admin/login   (no sign up; the account comes from .env)
- Admin orders page           /admin

The sign in and sign up pages have an "Admin login" button.
The admin login page has "Customer sign in" and "Back to store" buttons.

## Set up (first time)
1. MongoDB Atlas: create a free cluster, a database user, allow 0.0.0.0/0 in Network Access,
   and copy the connection string.
2. aura-server:
     Copy-Item .env.example .env
   Fill in MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, then:
     npm install
     npm run dev
   You should see: "MongoDB connected", "Admin account created / updated for ...", "Server running ...".
3. aura-app (second terminal):
     npm install
     npm run dev

## Try the flow
1. Window 1: http://localhost:5173/admin/login -> sign in as admin.
2. Window 2 (private window): http://localhost:5173 -> sign up as a customer, add a product, check out.
3. Within about 5 seconds the admin page shows a pop-up, a beep, a bell number and a NEW order.
4. Admin: Confirm order -> Mark as shipped -> Mark as delivered (or Cancel).

## Notes
- Users (customer / admin) and orders are saved in MongoDB (collections "users" and "orders").
- Cannot change the admin login? Run, inside aura-server:  npm run reset-admin
  (it reads ADMIN_EMAIL and ADMIN_PASSWORD from .env, or type them:
   npm run reset-admin -- you@gmail.com NewPass123). It says exactly what it did or why it could not.
- The admin login is updated from .env every time the server starts, so to change it edit
  ADMIN_EMAIL / ADMIN_PASSWORD in .env and restart the server.
- The admin page checks for new orders every 5 seconds (POLL_MS in AdminDashboard.jsx).
- The admin session lasts 12 hours and ends when the browser tab is closed.
- At checkout the customer types the email address for order updates (it is filled in with their
  account email). Order emails and the bill go to THAT address, and the admin page shows it on each order.
- The Delivered email has the customer's bill attached as a PDF (Bill-XXXXXX.pdf).
- On the admin page, "Print bill" opens a printable bill for any order that is not cancelled.
- Email to customers is optional: it works only when SMTP_USER and SMTP_PASS (Gmail app password)
  are set in .env. Without them nothing is sent and the site works normally.
- Keep .env private. Never upload it to GitHub (it is in .gitignore).
- Checkout is a demo: no real payment is taken, and card details are never sent or saved.

## Putting it online (free)
These files must be at the top level of the aura-app folder on GitHub (next to package.json):
  index.html, package.json, vite.config.js, vercel.json, scripts/, src/, public/
"npm run build" now checks this first and names any missing file.

Website (Vercel):
  Root Directory: aura-app     Framework: Vite     Build Command: npm run build     Output: dist
  Environment variable: VITE_API_URL = https://YOUR-SERVER-ADDRESS/api   (then Redeploy)

Server (Render):
  Root Directory: aura-server  Build Command: npm install  Start Command: npm start
  Environment variables: MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD,
  CLIENT_ORIGIN = your Vercel address (no slash at the end), SMTP_USER / SMTP_PASS (optional)
  In Atlas > Network Access keep 0.0.0.0/0.
Never upload any .env file to GitHub.

## Fixed in this version
- Every .jsx file imports React, and vite.config.js sets the automatic JSX mode,
  so the "React is not defined" white screen cannot happen.
- vercel.json makes pages such as /admin/login open on Vercel.
- The build stops with a clear message if index.html or another needed file is missing.
