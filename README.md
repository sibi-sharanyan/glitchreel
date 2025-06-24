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