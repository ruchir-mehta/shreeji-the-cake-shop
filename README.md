# Shreeji The Cake Shop — Bhavnagar

Standalone, mobile-first editorial website for **Shreeji The Cake Shop** (Shop No. 9, Surbhi Residency, Shashi Prabhu Marg, Bhavnagar) and its sister showcase **The Cake Gallery by Shreeji** (`@thecakegallerybyshreeji`).

- **Live Website (GitHub Pages):** https://ruchir-mehta.github.io/shreeji-the-cake-shop/
- **Repository:** https://github.com/ruchir-mehta/shreeji-the-cake-shop

## Features
- **1080p Looping Hero Video & Poster Frame** (`assets/hero-cinematic.webm` + `assets/hero-poster.jpg`) with `prefers-reduced-motion` accessibility
- **3-Depth Transform Scroll Parallax** (`data-parallax` across hero layers, craft showcase, ambient glows, and gallery cards)
- **Verified Menu & Pricing** (500g cakes, 1 Kg cakes, warm desserts & custom quotes)
- **Verbatim Customer Reviews** from Google Maps and Magicpin
- **Tap-to-Call & Google Maps Directions** (`+91-9375767474` and direct coordinates)
- **SEO & Social Metadata** including `assets/og-image.jpg` (1200×630) and JSON-LD `Bakery` schema

## Deploy to Google Cloud (Free-Tier Options)

### Option 1: Firebase Hosting (Spark Plan — Free, Global CDN)
Project `ornate-artifact-399103` already has `firebasehosting.googleapis.com` enabled and `firebase.json` included in this repo:
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Sign in: `firebase login`
3. Deploy: `firebase deploy --only hosting --project ornate-artifact-399103`
4. Live URL: `https://ornate-artifact-399103.web.app`

### Option 2: Google Cloud Run (Always Free Quota)
Uses the included `Dockerfile` + `nginx.conf` (scale-to-zero `--min-instances=0`, `--max-instances=1`):
```bash
gcloud run deploy shreeji-the-cake-shop \
  --source . \
  --project=ornate-artifact-399103 \
  --region=us-central1 \
  --min-instances=0 \
  --max-instances=1 \
  --allow-unauthenticated \
  --quiet
```
Manage in Cloud Run Console: https://console.cloud.google.com/run?project=ornate-artifact-399103
