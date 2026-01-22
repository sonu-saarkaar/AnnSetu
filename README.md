
# AnnSetu – Production-Ready Food Redistribution Platform

AnnSetu connects donors, volunteers, warehouses, receivers, and admins to move surplus food with auditability, real-time updates, and role-based experiences. Frontend delivers an exceptional user experience with live tracking, achievements, rewards, and certificates.

## 🎯 Key Features

### 🔐 Authentication System
- **Single Login Flow**: One OTP for all roles (frictionless experience)
- **Separate Admin Portal**: Dedicated login at `/admin/login` with OTP + Password
- **Smart Role Detection**: Automatic redirect based on user role
- **Visual Progress Indicators**: Mobile → Verify → Dashboard flow
- **First-time vs Returning**: Role selection only on first login

### 🎨 Enhanced User Experience
- **Slideable Banner Section**: Auto-rotating notifications and updates with gradient backgrounds
- **Profile Management**: Edit personal details, view stats, track impact score
- **Rewards System**: Earn points for every donation/request, unlock benefits
- **Achievements**: Track milestones with progress bars and unlock badges
- **Certificates**: Download PDF certificates for completed donations
- **Live Tracking**: Real-time donation journey visualization with 5-step progress
- **Review System**: Rate donors after food delivery with star ratings

### 👥 Role-Based Dashboards

#### Main Dashboard (`/` or `/user`)
- Unified landing page for all users
- Quick access buttons: "Donate Food" and "Request Food"
- Platform-wide statistics
- Profile section with rewards and achievements

#### Donor Dashboard (`/donor/dashboard`)
- **Donation Form**: Share food details, quantity, location, expiry time
- **Live Tracking**: Real-time updates on food journey (Pending → Assigned → Picked Up → In Transit → Delivered)
- **Certificates**: Downloadable PDF certificates for each completed donation
- **Profile & Rewards**: Track total donations, impact score, unlock rewards
- **Statistics**: Total donations, completed deliveries, impact points

#### Receiver Dashboard (`/receiver/dashboard`)
- **Available Food**: Browse all available donations with location and expiry
- **Request Button**: One-click food request with automatic volunteer assignment
- **My Requests**: Track status of all requested food items
- **Review System**: Rate donors after receiving food (5-star rating + feedback)
- **Profile & Achievements**: Track requests, deliveries, earn points

#### Volunteer Dashboard (`/volunteer/dashboard`)
- **Assignment Details**: Pickup and delivery locations with maps
- **OTP Verification**: Verify pickup OTP from donor, drop OTP from receiver
- **Smart Routing**: If food requested → deliver to requester, else → warehouse
- **Task Management**: View assigned, in-progress, and completed tasks
- **Complaints Section**: Report issues during pickup/delivery

#### Warehouse Dashboard (`/warehouse/dashboard`)
- **Inventory Management**: Real-time stock tracking
- **Incoming Deliveries**: Food items assigned to warehouse
- **Status Updates**: Mark items as received, stored, dispatched

#### Admin Dashboard (`/admin/dashboard`)
- **Volunteer Assignment**: Assign volunteers to food donations
- **Approval System**: Approve food requests and assignments
- **Analytics**: Platform statistics with interactive charts (recharts)
- **Audit Logs**: Complete activity history for transparency
- **User Management**: View and manage all platform users

### 🚀 Real-time Features
- **Socket.io Integration**: Live updates across all dashboards
- **Instant Notifications**: Donation created, assigned, picked up, delivered
- **Auto-refresh**: Dashboards update automatically on status changes
- **Live Tracking**: Real-time donation journey visualization

### 🎁 Gamification
- **Impact Score**: Points for every donation/request
- **Reward Points**: Convert impact score to benefits (10 points = restaurant discount)
- **Achievements**: First Step, Generous Heart, Community Hero, Impact Maker
- **Progress Tracking**: Visual progress bars for each achievement
- **Certificates**: Shareable PDF certificates for social media

## Architecture

```mermaid
flowchart LR
	subgraph Client [Frontend (Vite/React/TS)]
		# AnnSetu

		AnnSetu is a food redistribution platform connecting donors, receivers, and volunteers with a modern, responsive UI.

		## Features
		- OTP-based login with role selection
		- Dashboards for donors, receivers, volunteers, admins
		- Horizontal impact stats and quick actions
		- Admin banner management
		- Profile with impact, rewards, achievements
		- Reusable UI kit (buttons, cards, dialogs, inputs)

		## Tech Stack
		- React 18 + TypeScript
		- Vite
		- React Router v6
		- TailwindCSS + shadcn/ui
		- lucide-react icons

		## Getting Started
		1) Install dependencies
		```bash
		npm install
		```
		2) Run dev server
		```bash
		npm run dev
		```
		3) Build for production
		```bash
		npm run build
		```
		4) Preview production build
		```bash
		npm run preview
		```

		## Environment
		- Create `.env` or `.env.local` for API base URLs and keys
		- Vite env vars must start with `VITE_`, e.g. `VITE_API_BASE_URL=https://api.example.com`

		## Deployment Suggestions
		- Static hosting (recommended): deploy `dist/` to Netlify, Vercel, or Cloudflare Pages
		- Server-hosted: serve `dist/` via Nginx/Apache with SPA fallback to `index.html`
		- CI/CD: run `npm ci && npm run build`, publish `dist/` as artifact
		- Perf: enable gzip/brotli, cache static assets long-term; keep `index.html` no-cache for fresh deploys

		## Scripts
		- `npm run dev` – start dev server
		- `npm run build` – production build
		- `npm run preview` – preview built assets

		## Notes
		- Ensure backend OTP/auth endpoints are reachable at `VITE_API_BASE_URL`
		- Run lint/format (if configured) before committing
2) Environment variables
- Copy both examples and tweak values:
```bash
cp .env.example .env            # frontend (root)
cd backend && cp .env.example .env
```

3) Run MongoDB (local or Atlas) and update `MONGODB_URI` in backend/.env.

4) Seed demo data (includes OTP 1234 for all seed users)
```bash
cd backend
npm run seed
```

5) Start servers
```bash
# backend
cd backend
npm run dev

# frontend (in another shell from repo root)
npm run dev
```

Default URLs: frontend http://localhost:3000, backend http://localhost:5000/api, sockets http://localhost:5000.

**Note**: Frontend runs on port 3000 (configured in vite.config.ts). Ensure backend CORS allows `http://localhost:3000`.

## Demo credentials (after seeding)
- Admin: 9999999990 / OTP 1234
- Donor: 9999999991 / OTP 1234
- Volunteer: 9999999992 / OTP 1234
- Receiver: 9999999993 / OTP 1234
- Warehouse: 9999999994 / OTP 1234

## API Surface (high level)
- Auth: POST /auth/send-otp, /verify-otp, /select-role, /refresh, GET /me, POST /logout
- Donations: POST /donations, GET /donations, GET /donations/available, POST /donations/request
- Assignments: GET /assignments, POST /assignments (admin assigns), POST /assignments/verify-pickup, /verify-drop
- Inventory: GET /inventory, PATCH /inventory/:id
- Issues: GET /issues, POST /issues
- Admin: GET /admin/stats, GET /admin/audit-logs
- Health: GET /api/health

Import the Postman collection at [backend/AnnSetu.postman_collection.json](backend/AnnSetu.postman_collection.json).

## Backend structure
```
backend/
	src/
		config/ (env, db)
		controllers/ (auth, donation, assignment, inventory, issue, admin)
		middlewares/ (auth, validate, errors)
		models/ (User, Donation, Request, Inventory, Warehouse, Assignment, Transaction*, AuditLog, Issue)
		routes/ (modular routers, mounted under /api)
		services/ (token, otp)
		utils/ (logger, asyncHandler, realtime emitter, seed)
		app.js (express app)
		server.js (http + socket.io bootstrap)
	package.json
	.env.example
```
*Transaction model slot reserved for future payment/ledger extension.

## Frontend integration
- Axios service: [src/services/api.ts](src/services/api.ts) handles JWT, refresh, and maps backend payloads.
- Auth state: [src/context/AuthContext.tsx](src/context/AuthContext.tsx) hydrates user via `/auth/me`, persists tokens, and exposes loading for route guards.
- Realtime: [src/services/socket.ts](src/services/socket.ts) powers live refresh on dashboards for donations/assignments.

## Deployment notes
- Backend: Ready for Render/Railway. Set env vars from backend/.env.example. Start command `npm run start`.
- Frontend: Ready for Vercel. Set `VITE_API_URL` and `VITE_API_SOCKET_URL` env vars to your backend host.
- MongoDB: Use Atlas; whitelist backend host.

## Judge demo flow (suggested)
1. Login as Donor (9999999991) and create a donation; note live update on Warehouse/Receiver.
2. Login as Receiver (9999999993) and request the donation to get Drop OTP.
3. Admin assigns a volunteer via API (Postman) or seed assignment; volunteer sees task instantly.
4. Volunteer verifies pickup and drop OTP; statuses propagate in real time.
5. Admin views stats and audit logs; Issues page shows reported problems.

## Quality/operations
- Validation: Zod on inputs, centralized error handler.
- Security: JWT access/refresh, role middleware, rate limiting, Helmet, CORS configured.
- Logging: Pino with pretty logs in dev.
- Realtime: Socket.io broadcasts for donation and assignment events.
- Seeds: `npm run seed` for a clean demo baseline.

## Testing (manual)
- Run Postman collection against local backend.
- Smoke test dashboards after seeding: donor create donation, receiver request, warehouse update status, volunteer verify OTP.

## One-click-ish deploy checklist
- Backend: push to Git, connect Render/Railway, set env vars, start command `npm run start`.
- Frontend: connect to Vercel, set `VITE_API_URL` and `VITE_API_SOCKET_URL`, build command `npm run build`.
- Update DNS/custom domain if available.

