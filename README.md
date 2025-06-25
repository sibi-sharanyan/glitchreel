GlitchReel makes it easy for your users to report bugs right from your web app.
When something goes wrong, they click a button to send a bug report.
GlitchReel automatically records the screen, captures console logs, and tracks network activity.
Developers get everything they need to understand and fix the problem quickly.
No more guessing or endless back-and-forth with users.


# 🏗️ GlitchReel Project Directory Structure

Your GlitchReel project is organized into **3 main components**, each serving a distinct purpose in the bug tracking ecosystem:

## 📁 **1. `app/` - Dashboard UI (React Frontend)**
The main user interface for the GlitchReel dashboard where users manage and view bug reports.

**Key Components:**
- **Frontend Framework:** React + Vite + TypeScript
- **Styling:** Tailwind CSS with shadcn/ui components
- **Main Features:**
  - User authentication (`AuthProvider.tsx`, `LoginPage.tsx`)
  - Dashboard for viewing recordings (`Dashboard.tsx`)
  - Recording playback (`RrwebPlayer.tsx`, `RecordingPage.tsx`)
  - Settings and integration management (`SettingsPage.tsx`, `IntegratePage.tsx`)
  - Network and browser data analysis (`NetworkTab.tsx`, `BrowserDataPanel.tsx`)

**Structure:**
```
app/
├── src/
│   ├── modules/          # Main application components
│   ├── components/ui/    # Reusable UI components (shadcn/ui)
│   ├── store/           # State management
│   └── utils/           # Helper utilities
├── package.json         # Dependencies for dashboard
└── vite.config.ts       # Vite configuration
```

---

## 📁 **2. `integration_script/` - Tracking SDK**
The JavaScript SDK that gets embedded into client websites to capture user sessions and bug data.

**Key Components:**
- **Framework:** Vite + TypeScript (for building the tracking script)
- **Main Features:**
  - Session recording (`plugins/record.ts`)
  - Console log capture (`plugins/console-record.js`)
  - Network request monitoring
  - Browser data collection
  - Real-time data transmission to Supabase

**Structure:**
```
integration_script/
├── src/
│   ├── plugins/         # Recording and tracking plugins
│   ├── store/          # Client-side state management
│   └── utils/          # Utility functions for tracking
├── package.json        # Dependencies for tracking script
└── vite.config.ts      # Build configuration for SDK
```

---

## 📁 **3. `supabase/` - Backend Infrastructure**
The backend services, database schema, and serverless functions.

**Key Components:**
- **Database:** PostgreSQL with migrations
- **Edge Functions:** Serverless API endpoints
- **Storage:** File storage for recordings

**Structure:**
```
supabase/
├── functions/          # Edge Functions (serverless API)
│   ├── get-recording/  # API to retrieve session recordings
│   └── _shared/        # Shared utilities across functions
├── migrations/         # Database schema and updates
└── config.toml         # Supabase configuration
```

---

## 🔧 **Environment Configuration Needed**

Based on this structure, you'll need **3 separate `.env` files**:

### 1. `app/.env` (Dashboard)
```env
VITE_SUPABASE_PROJECT_URL=
VITE_SUPABASE_API_KEY=
```

### 2. `integration_script/.env` (Tracking SDK)
```env
VITE_SUPABASE_PROJECT_URL=
VITE_SUPABASE_API_KEY=
```

### 3. `supabase/.env` (Backend Functions)
```env
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

This architecture follows a **modular approach** where each component can be developed, deployed, and scaled independently while working together to provide a complete bug tracking solution.

Run UI with npm run dev

In .env add

VITE_SUPABASE_PROJECT_URL=
VITE_SUPABASE_API_KEY=

Refer this to run Supabase locally
https://supabase.com/docs/guides/local-development/cli/getting-started?queryGroups=platform&platform=macos#running-supabase-locally


On backend you would need to have these env keys in Supabase

SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

The directory integration_script is the script that will be used to integrate the app with your target website. You need to craete a .env there as well and add the following

VITE_SUPABASE_PROJECT_URL=
VITE_SUPABASE_API_KEY=


## 🛠️ Setting up Supabase Backend

To replicate the Supabase backend used in this project:

### 1. 🧱 Create a Supabase project
Go to [https://app.supabase.com](https://app.supabase.com), sign in, and create a new project.

### 2. 🧪 Get your database credentials
From the Supabase Dashboard:
- Go to **Project Settings → Database**
- Note down:
  - Host
  - Port (5432)
  - Database name
  - User (usually `postgres`)
  - Password

Or click the "Connection string" option and copy the **`psql` connection string**.

### 3. ⬇️ Clone this repo and go to the project directory

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo

Replace https://your-project-id.supabase.co with their own Supabase project URL.

### 4. 🗃️ Run Database Migrations

Before setting up storage, you need to apply the database schema:

1. Make sure you have the Supabase CLI installed:
   ```bash
   npm install -g supabase
   ```

2. Reset the database with migrations (this will apply all migrations from `supabase/migrations`):
   ```bash
   supabase db reset
   ```
   
   This command will:
   - Drop the existing database schema
   - Apply all migration files from `supabase/migrations/`
   - Set up the required tables and functions

## 📦 Setting Up Supabase Storage

Follow these steps to recreate the required storage setup:

---

### 🪣 1. Create the Storage Bucket

1. Go to **Supabase Dashboard → Storage**
2. Click **New bucket**
3. Name the bucket exactly:

recording-data

4. Set the bucket to **Public**
5. Click **Create**

---

### 🔐 2. Add a Policy to Allow Uploads

1. Go to **Storage → Policies** (left sidebar)
2. Click on the bucket `recording-data`
3. Click **New policy**

Fill in the details:

- **Name**: Allow tracking script to upload
- **Action**: INSERT
- **Target table**: storage.objects

**Policy condition:**

```sql
bucket_id = 'recording-data'

Check expression:

true

	4.	Save the policy