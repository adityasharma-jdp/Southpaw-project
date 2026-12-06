# Southpaw Fight Club — Official Website

**BUILT TO FIGHT. TRAIN TO DOMINATE.**  
Premium Luxury Gym & Boxing Club — Naultha, Panipat, Haryana, India.

## Official Business Details

- **Business Name:** Southpaw Fight Club
- **Category:** Premium Luxury Gym & Boxing Club
- **Location:** Naultha, Panipat, Haryana, India
- **Phone / WhatsApp:** `+91 9424284503`
- **Instagram:** [@aaditya_mindset_05](https://www.instagram.com/aaditya_mindset_05/)
- **Head Trainer:** Aaditya (PTI)
- **Official Memberships:**
  - Monthly Membership: ₹700 (1 Month)
  - Yearly Membership: ₹8,200 (12 Months)

## Tech Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger
- Framer Motion
- Lenis Smooth Scroll
- Lucide React Icons
- Google Sheets via Google Apps Script Web App (server-side proxy through `/api/inquiry`)

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Scope | Description |
| --- | --- | --- | --- |
| `GOOGLE_APPS_SCRIPT_URL` | Yes (for Inquiry Form) | Server-only | Deployed Google Apps Script Web App URL |
| `GOOGLE_APPS_SCRIPT_SECRET` | Recommended | Server-only | Shared secret matching `APPS_SCRIPT_SECRET` in Apps Script Properties |
| `NEXT_PUBLIC_SITE_URL` | Once domain is live | Public | Canonical production URL (e.g. `https://southpawfightclub.in`) |

Never commit `.env.local` or private credentials to GitHub.

## Google Sheets Setup (Google Apps Script Web App)

1. Create a Google Spreadsheet and create or rename a tab to `Leads`.
2. Add or verify these columns (the script also auto-creates headers if empty):
   - `A`: Inquiry ID
   - `B`: Date & Time
   - `C`: Customer Name
   - `D`: Phone Number
   - `E`: Email
   - `F`: Interested Membership
   - `G`: Interested Program
   - `H`: Message
3. Open **Extensions → Apps Script**, replace `Code.gs` with the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
4. In Apps Script **Project Settings → Script Properties**, add `APPS_SCRIPT_SECRET` with a strong random string, and copy that same value to `GOOGLE_APPS_SCRIPT_SECRET` in `.env.local`.
5. Click **Deploy → New deployment → Select type: Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` (requests are sent only from the Next.js server API with validation, rate-limiting, honeypot checks, and optional shared secret)
6. Copy the generated `/exec` Web App URL into `GOOGLE_APPS_SCRIPT_URL`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build & Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Vercel Deployment Steps

1. Install dependencies locally (`npm install`).
2. Run locally (`npm run dev`) and verify all sections, animations, responsive views, WhatsApp links, and Instagram links.
3. Configure Google Apps Script (`google-apps-script/Code.gs`).
4. Configure `.env.local` and verify a live form submission writes a row into the `Leads` sheet.
5. Push the repository to GitHub (`.gitignore` excludes `.env*` and `node_modules`).
6. Import the GitHub repository into Vercel.
7. Add `GOOGLE_APPS_SCRIPT_URL`, `GOOGLE_APPS_SCRIPT_SECRET`, and `NEXT_PUBLIC_SITE_URL` in Vercel **Project Settings → Environment Variables**.
8. Deploy and verify the production URL, `/api/inquiry`, `/sitemap.xml`, and `/robots.txt`.
