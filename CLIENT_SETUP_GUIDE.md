# Vitaora Health Client Setup Guide

This guide prepares a clean client-owned installation. Keep the client's source repositories, database, OAuth credentials, and hosting accounts separate from the original developer's accounts.

## 1. Requirements and project layout

- Node.js 22.x, version 22.12.0 or later and earlier than 23.
- npm 10.x (npm 10.9.x is the tested version).
- The delivery folder contains two independent projects: `hospital-client` and `hospital-server`.
- MongoDB Atlas, GitHub, Google Cloud, Render, and Vercel accounts owned by the client.

Check the installed tools:

```powershell
node --version
npm --version
```

Install dependencies separately in each project:

```powershell
cd hospital-server
npm ci

cd ..\hospital-client
npm ci
```

Do not copy `node_modules` between computers. `npm ci` installs the exact versions recorded in each `package-lock.json`.

## 2. Create client-owned private GitHub repositories

Create two empty **private** repositories in the client's GitHub organization/account, one for each project. Do not import the original `.git` history. The delivery package deliberately excludes `.git`.

From each project directory, after confirming the files and `.gitignore`:

```powershell
git init -b main
git status --short
git add .
git status --short
git commit -m "Initial client-owned Vitaora Health source"
git remote add origin https://github.com/CLIENT-ACCOUNT/CLIENT-REPOSITORY.git
git push -u origin main
```

Replace the example remote with the correct client-owned repository URL. Check staged files before committing; never stage `.env` files or credentials. Repeat independently for the frontend and backend.

## 3. Create a new MongoDB Atlas database

These are manual steps in the client's Atlas account:

1. Create a new Atlas project and cluster for this installation. Do not reuse the original developer's cluster or database.
2. Create a database user limited to `readWrite` on the new application database.
3. Configure Network Access for the client's development IP and the backend host's documented outbound IPs. Avoid opening access to `0.0.0.0/0`.
4. Copy the Atlas connection string and replace its username/password locally. Do not put it in GitHub or this guide.
5. Choose a new database name, for example `vitaora_client_dev`. Use a separate database/cluster for testing and production.

In `hospital-server`, copy `.env.example` to `.env` and configure:

| Variable | Required value |
| --- | --- |
| `PORT` | Local port; Render supplies its own production `PORT`. |
| `MONGODB_URI` | Connection string for the client's new Atlas cluster. |
| `DB_NAME` | The new database name, not the original production name. |
| `ACCESS_TOKEN_SECRET` | A random secret of at least 32 characters. Generate locally with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"` and store it only in local/hosting secrets. |
| `GOOGLE_CLIENT_ID` | The client's Google OAuth Web application client ID. |
| `ALLOWED_ORIGINS` | Comma-separated exact frontend origins, such as local Vite origins during development. Production must list the actual Vercel origin; `*` is rejected. |
| `CLINIC_TIME_ZONE` | The clinic's IANA time zone (for example, `Asia/Dhaka` only if that is the clinic's actual location). This is used to reject past appointment times. |

`NODE_ENV=production` is recommended in Render. Never copy a real `.env` file into GitHub, Vercel, Render build artifacts, or the pen-drive package.

## 4. Initialize a confirmed new database and create the first Admin

Run these commands only from `hospital-server`, after verifying the local `.env` points to the client's **new, empty** database:

```powershell
$env:ALLOW_NEW_DATABASE_SETUP = "YES"
$env:CONFIRM_NEW_DATABASE_NAME = "vitaora_client_dev"
npm run db:init
npm run admin:bootstrap
Remove-Item Env:ALLOW_NEW_DATABASE_SETUP
Remove-Item Env:CONFIRM_NEW_DATABASE_NAME
```

Change the confirmation value to exactly match `DB_NAME`. The initializer refuses a non-empty database, requires both explicit confirmations, and records a one-time setup marker. It creates the indexes used by the application's queries, including a case-insensitive unique `users.email` index and a unique active appointment slot index. It can safely resume an interrupted empty initialization and is a no-op after successful initialization.

The private Admin bootstrap requires the same confirmation flags and a completed setup marker. It asks for the Admin name and email and prompts for the password without echoing it. Use a unique password of at least 12 characters. It refuses to run if an Admin already exists or if the email belongs to another account. There is no public Admin-registration route.

Do not run either command against an existing production database. The initializer intentionally refuses databases with application collections or documents. For an existing installation, first audit case-insensitive duplicate emails, doctor emails, department names, prescription appointment IDs, and active appointment slots on a backup; unique indexes may fail when such conflicts exist. This package does not migrate existing data.

## 5. Configure the initial application accounts

1. Start the backend and frontend locally using the development settings below.
2. Sign in with the Admin account created by the private bootstrap.
3. Add active departments in the Admin department management page.
4. Doctors may register through the existing patient/doctor registration workflow. New doctor accounts remain pending.
5. Use Admin user/doctor management to approve doctors, assign departments, and configure their available weekdays and hours. Use a range such as `10:00 AM - 2:00 PM` for server-side range validation.
6. Add receptionists through the existing Admin user-management workflow. Public receptionist registration remains disabled.

## 6. Configure Google sign-in

These are manual steps in the client's Google Cloud project:

1. Create/select a Google Cloud project and configure the OAuth consent screen.
2. Create an OAuth client of type **Web application**.
3. Add the exact local development origin (for example `http://localhost:5173`) and the deployed Vercel origin under **Authorized JavaScript origins**. Add preview domains only if they are explicitly needed.
4. This application verifies Google ID tokens against the client ID; it does not use a server-side OAuth client secret or a redirect callback.
5. Set the same Web application client ID in backend `GOOGLE_CLIENT_ID` and frontend `VITE_GOOGLE_CLIENT_ID`.
6. Keep the client ID in environment configuration, not hardcoded source. The backend rejects Google tokens without a verified email.

## 7. Run locally

Create `hospital-client/.env` from `.env.example`; keep the local API URL as `http://localhost:5000` and set `VITE_GOOGLE_CLIENT_ID`.

In two terminals:

```powershell
cd hospital-server
npm run dev
```

```powershell
cd hospital-client
npm run dev
```

Open the Vite URL printed in the frontend terminal. The backend listens on port 5000 locally, connects to MongoDB before opening its HTTP listener, and reports readiness at `http://localhost:5000/health`.

## 8. Deploy the backend to Render

Manual steps in the client's Render account:

1. Create a Web Service from the client-owned backend repository.
2. Set the root directory to the repository root, build command to `npm ci`, and start command to `npm start`.
3. Set the Node version to a supported Node 22.x release (22.12.0 or newer, below 23).
4. Add `MONGODB_URI`, `DB_NAME`, `ACCESS_TOKEN_SECRET`, `GOOGLE_CLIENT_ID`, `ALLOWED_ORIGINS`, and `CLINIC_TIME_ZONE` in Render's environment settings. Render supplies `PORT`.
5. Point `ALLOWED_ORIGINS` at exact client frontend origins; do not use a wildcard.
6. Deploy and verify `https://YOUR-RENDER-SERVICE.onrender.com/health` returns a ready response.

Never paste environment values into a public issue, build log, repository file, or chat.

## 9. Deploy the frontend to Vercel

Manual steps in the client's Vercel account:

1. Import the client-owned frontend repository.
2. Use the repository root, Vite framework preset, install command `npm ci`, build command `npm run build`, and output directory `dist`.
3. Configure `VITE_API_URL` as the full HTTPS Render service URL (no trailing slash) and `VITE_GOOGLE_CLIENT_ID` as the Web application client ID.
4. Deploy and note the exact Vercel production origin.
5. Add that origin to Render's `ALLOWED_ORIGINS` list and redeploy the backend.
6. Add the same origin to Google OAuth's Authorized JavaScript origins.

The production frontend build fails explicitly if either production frontend variable is missing or if the API URL points to localhost/non-HTTPS. The backend requires explicit production CORS origins.

## 10. Verify the fresh installation

- Confirm backend `/health` is ready.
- Load public departments and doctors and confirm only active directory entries are shown.
- Test patient registration/login and Google login with the client's OAuth client.
- Confirm doctor registration is pending and cannot access doctor-only endpoints before Admin approval.
- Approve a doctor, configure availability, and test a future appointment on an available weekday and within the configured range.
- Confirm past dates/times, unavailable weekdays, and out-of-range times are rejected.
- Confirm a blocked Admin's existing token no longer accesses Admin endpoints.
- Test role-specific pages with dedicated test accounts and only synthetic patient data.
- Use a separate fresh test database for any database integration test; never point tests at the client's production database.

The database constraint prevents two `pending`/`confirmed` appointments for the same doctor at the same normalized minute. The existing schema has no appointment duration or slot model, so overlapping appointments at different minutes cannot be reliably detected; the client must decide appointment duration/slot rules before treating times as reserved intervals.

The current application does not integrate a payment processor. Appointment `paymentStatus` is application metadata, not evidence that a real transaction was collected or verified.

## 11. Troubleshooting

| Symptom | Check |
| --- | --- |
| Backend exits before listening | Verify the required backend variables, MongoDB Atlas network access, database user permissions, URI, and selected `DB_NAME`. Startup errors intentionally do not print credentials. |
| Browser reports CORS failure | Add the exact Vercel origin to `ALLOWED_ORIGINS`, without a wildcard, then redeploy Render. |
| Frontend uses an incorrect API | Set Vercel `VITE_API_URL` to the Render HTTPS service URL and trigger a new Vercel build. |
| Google sign-in fails | Ensure both Google client ID variables match the same Web client and that the browser origin is listed in Authorized JavaScript origins. |
| Admin bootstrap refuses | Verify the explicit confirmation variables, database name, completed initializer marker, and absence of an existing Admin. |
| Unique index initialization fails | Stop. Do not drop indexes or data blindly. The script only allows a new empty database; investigate duplicate/colliding records on a backup before considering a migration. |
| Doctor booking is unavailable | The doctor must be active with at least one configured weekday and a non-empty schedule. The server enforces recognizable time ranges; unsupported free-form formats are not interpreted as ranges. |

## 12. Clean pen-drive package

From the client project directory, provide a new empty output directory:

```powershell
.\scripts\package-client-delivery.ps1 -Destination "D:\ClientDeliveryOutput"
```

The script packages both sibling projects, preserves source, manifests, lockfiles, `.env.example`, and this guide, then creates a ZIP. It refuses to overwrite a non-empty destination. It excludes `.git`, real `.env` files, dependencies, build output, logs, database exports, and `project_structure.txt`. It scans packaged text files for likely embedded credentials and reports filenames only; resolve any report before transferring the package.
