
<p align="center">
  <img src="https://www.glitchreel.dev/_astro/glitchreel-logo.Be4UyIeX_2to2O0.svg" alt="GlitchReel Logo" width="300" />
</p>


**GlitchReel makes it easy for your users to report bugs directly from your web app.**

When something breaks, your users can simply click a button to submit a bug report.

GlitchReel automatically captures:

- Screen recording with audio
- Console logs
- Network requests  

So your team can debug issues fast, without endless back-and-forth.

> Imagine Loom, but fully integrated into your web app, and also capturing network requests and console logs.


<img width="1487" alt="image" src="https://github.com/user-attachments/assets/727b80fb-ffc7-4a1b-8b0d-9766303141cc" width="600" />

---

## 🏟️ Project Structure

The repository is divided into **3 core components**:

### 1️⃣ `app/` — Dashboard UI (React Frontend)

The admin interface where your team manages and reviews incoming bug reports.

**Tech Stack:**
- React + Vite + TypeScript
- TailwindCSS (with `shadcn/ui` components)

**Key Features:**
- User authentication
- Dashboard view of all recordings
- Full session playback
- Network & browser data analysis
- Settings & integration management

---

### 2️⃣ `integration_script/` — Client SDK

The SDK your users embed on their web apps to capture bug data.

**Tech Stack:**
- Vite + TypeScript

**Core Features:**
- Session recording
- Console log capture
- Network request tracking
- Browser metadata collection

---

### 3️⃣ `supabase/` — Backend (Supabase Infrastructure)

Handles storage, APIs, and database management.

**Tech Stack:**
- Supabase (PostgreSQL, Edge Functions, Storage)

---

## 🔧 Environment Setup

You'll need **two separate `.env` files** for the frontend and SDK:

### `app/.env` (Dashboard UI)

```env
VITE_SUPABASE_PROJECT_URL=
VITE_SUPABASE_API_KEY=
```

### `integration_script/.env` (Client SDK)

```env
VITE_SUPABASE_PROJECT_URL=
VITE_SUPABASE_API_KEY=
```

No `.env` file is needed inside `supabase/`.

---

## 🚀 Running the Project

### 1️⃣ Clone the repo

```bash
git clone https://github.com/sibi-sharanyan/glitchreel.git
cd glitchreel
```

### 2️⃣ Running the GlitchReel UI (app/)

```bash
cd app
npm install
npm run dev
```

The GlitchReel UI will run on **port 3007**.

### 3️⃣ Build and Serve the Client SDK

```bash
cd integration_script
npm install
npm run build
```

After building, the SDK files will be available in the `dist/` folder.

To make the SDK accessible for integration into your web app, you need to serve the `dist/` folder using any static web server. For simplicity, you can use **Live Server** (VSCode extension) during initial setup:

- Install the **Live Server** extension.
- Open the `integration_script` directory in VSCode.
- Right-click on the `dist/` folder and select **Open with Live Server**.
- This will serve your SDK at a URL like `http://localhost:<port>/dist/`.

> ⚠ **Note:** This server needs to be accessible by the web app that embeds the SDK. In production, you should host these files on your own static hosting (e.g., S3, Cloudflare Pages, Vercel, etc.) and use that URL when embedding.

---

## 🛠️ Setting Up Supabase Backend (Self-Hosting)

You can self-host the entire Supabase backend locally or on your own infrastructure. Here's how:

### 1️⃣ Install Supabase CLI

You'll need Node.js installed (recommended version >= 18.x).

```bash
npm install -g supabase
```

### 2️⃣ Start Supabase (using the provided config)

Inside your cloned GlitchReel repo (which already contains `supabase/config.toml`), simply run:

```bash
supabase start
```

This will start the full Supabase stack locally using your provided configuration.

### 3️⃣ Apply the database migrations

Once Supabase is up and running:

```bash
cd supabase
supabase db reset
```

This will reset and apply all required database migrations.

### 4️⃣ Retrieve your local API keys

Run:

```bash
supabase status
```

You'll get:

- `Project URL`
- `anon public key`

### 5️⃣ Update environment variables

Use these values to fill in your `.env` files:

#### `app/.env`

```env
VITE_SUPABASE_PROJECT_URL=<your local project URL>
VITE_SUPABASE_API_KEY=<your anon public key>
```

#### `integration_script/.env`

```env
VITE_SUPABASE_PROJECT_URL=<your local project URL>
VITE_SUPABASE_API_KEY=<your anon public key>
```

### 6️⃣ Setup Supabase Storage Bucket

#### Create Storage Bucket

- Open `Supabase Studio` locally at `http://localhost:54323`
- Navigate to **Storage → New Bucket**
- Name it:

```
recording-data
```

- Set it to **Public** for simplicity.

> ⚠️ **Warning:** Public buckets are recommended only for local testing. For production, configure proper access controls.

#### Create `myrecs` Directory

- Inside the bucket, create a folder named:

```
myrecs
```

#### Create Storage Policy

- Go to **Storage → Policies → recording-data → New Policy**

**Policy Details:**

- Name: `Allow tracking script to upload`
- Action: `INSERT`
- Target table: `storage.objects`
- Expression:

```sql
bucket_id = 'recording-data'
```

- Check Expression: `true`

---

## ✅ Summary

Once your self-hosted Supabase backend is configured, you can:

- Run the GlitchReel UI
- Serve the SDK for integration
- Use the SDK in your web app to collect bug reports
- View full user sessions with logs and network activity
