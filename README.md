# Manish Kumar — Data Science Portfolio

**Live site:** https://manish56ym-dot.github.io/Manish-Kumar-Portfolio/

This repository contains the frontend (HTML, CSS, JavaScript). The small Node.js backend for the private message box is kept in a separate private repository and is already deployed.

## Contact details already configured

- Email: `manish.56ym@gmail.com`
- Instagram: `https://www.instagram.com/manish_kr73/`
- LinkedIn: `https://www.linkedin.com/in/manish-kumar-6b6494358`
- Mobile: intentionally blank until you add it later

Edit these values in `site-config.js`. When you add a phone number there, the phone contact card will automatically appear.

## Frontend files

- `index.html` — main portfolio
- `styles.css` — visual design
- `script.js` — animations, experience toggle and message form logic
- `site-config.js` — contact details + backend URL
- `assets/manish-profile.png` — profile image
- `admin.html` — private inbox viewer; it is not linked in the public navigation

## Backend features

The backend (separate private repository) is an Express API with:

- `POST /api/messages` — accepts visitor messages
- `GET /api/health` — health check
- `GET /api/admin/messages` — private inbox, protected by admin token
- `DELETE /api/admin/messages/:id` — delete a stored message
- server-side field validation
- spam honeypot
- rate limiting (5 messages per 15 minutes per connection)
- CORS protection
- security headers
- file-based private message storage
- optional email notifications through SMTP/Gmail App Password

Messages are **not displayed publicly** on the website.

## Run locally

### 1. Start the backend

```bash
cd manish-portfolio-backend   # private backend repository
npm install
cp .env.example .env
```

Open `.env` and change `ADMIN_TOKEN` to a long random secret. Then run:

```bash
npm run dev
```

The backend will run at `http://localhost:3000`.

### 2. Start the frontend

From the main portfolio folder, use any static server. For example:

```bash
python -m http.server 5500
```

Open `http://localhost:5500`.

`site-config.js` points to the deployed backend. For local testing, change `apiBaseUrl` to `http://localhost:3000`, and change it back before pushing.

## Enable email notifications

The backend stores every valid message even when email notifications are disabled.

To also receive each new message at `manish.56ym@gmail.com`, set the SMTP values in the backend's `.env`.

For Gmail, create a Google **App Password** and place it in `SMTP_PASS`. Do not put your normal Google password in the project, and never commit `.env` to GitHub.

## Deploy with GitHub Pages

GitHub Pages can host the frontend but **cannot run the Node.js backend**. The backend runs on a separate Node host. If its address changes, update this value in `site-config.js`:

```js
apiBaseUrl: 'https://YOUR-BACKEND-DOMAIN.com'
```

Also set the deployed backend's `ALLOWED_ORIGINS` environment variable to include:

```text
https://manish56ym-dot.github.io
```

For file-based message storage, use persistent storage/volume on your backend host so messages survive restarts and redeployments. If you later switch to a hosted database such as Supabase, the frontend does not need to change as long as the same API endpoints are kept.

## View your messages

Open `admin.html`, enter:

1. the deployed backend URL, and
2. the same `ADMIN_TOKEN` configured on your backend.

The admin page is not linked from the public portfolio. The backend still requires the secret token, so knowing the `admin.html` URL alone does not provide inbox access.

## Experience section

The sample Experience section remains fully built but hidden. In `script.js`:

```js
const SHOW_EXPERIENCE = false;
```

Change it to `true` when your real experience details are ready.
