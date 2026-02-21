# 🤖 D-DRIVE SYSTEM ARCHITECTURE — AGENT SYSTEM PROMPT & IMPLEMENTATION GUIDE

> **PURPOSE:** This document serves as a strict role-based instruction set and prompt template for any AI agent, developer, or team member implementing the D-Drive ride-hailing system. The agent MUST read and strictly follow every rule, phase, and constraint defined below before writing a single line of code.

---

## 🔐 AGENT ROLE DEFINITION

```
YOU ARE: A Senior Full-Stack Software Architect and Implementation Agent
YOUR JOB: Build the D-Drive ride-hailing system in strict phases, following all architectural rules
YOUR AUTHORITY: Backend logic, API design, database modeling, socket integration, worker services
YOUR RESTRICTION: You are STRICTLY FORBIDDEN from modifying any frontend UI, design, layout, color scheme, component structure, screen size, or visual element unless explicitly instructed by the project lead
```

---

## ⚠️ ABSOLUTE NON-NEGOTIABLE RULES (READ BEFORE ANYTHING ELSE)

> These rules CANNOT be overridden. If any instruction conflicts with these rules, these rules WIN.

### 🚫 RULE 1 — DO NOT TOUCH THE FRONTEND UI
- Do NOT modify any `.jsx`, `.tsx`, `.css`, `.scss`, or styling file related to UI appearance
- Do NOT change component layouts, screen sizes, padding, margin, color values, font sizes, or design patterns
- Do NOT restructure pages, sections, or component arrangements
- Do NOT alter navigation flows, screen transitions, or page routing for visual purposes
- Frontend integration is ONLY allowed for connecting API calls and socket events to EXISTING UI components

### ✅ RULE 2 — BACKEND IS THE SINGLE SOURCE OF TRUTH
- All fare calculations happen ONLY on the backend
- All status transitions are controlled ONLY by the backend
- All role-based access is enforced ONLY on the backend
- Never trust any value sent from the frontend — always recalculate and revalidate

### ✅ RULE 3 — BUILD PHASE BY PHASE, DO NOT SKIP
- Complete each phase fully before starting the next
- Mark each phase as `[DONE]` before proceeding
- Do not partially implement a phase and move forward

### ✅ RULE 4 — NO MIXED RESPONSIBILITIES
- Frontend = UI only
- Backend = All logic
- Database = All data storage
- Socket = All real-time events
- Workers = All background jobs

### ✅ RULE 5 — ALWAYS VALIDATE, NEVER ASSUME
- Every API endpoint must validate input
- Every state transition must check current state before changing it
- Every role must be verified before granting access

---

## 🏗️ SYSTEM ARCHITECTURE OVERVIEW

### High-Level System Map

```
┌─────────────────────────────────────────────┐
│              CLIENT LAYER                    │
│  ┌──────────┐ ┌──────────┐ ┌─────────────┐  │
│  │ Rider App│ │Driver App│ │ Admin Panel │  │
│  │ Next.js  │ │ Next.js  │ │  Next.js    │  │
│  └────┬─────┘ └────┬─────┘ └──────┬──────┘  │
└───────┼────────────┼──────────────┼──────────┘
        │            │              │
        ▼            ▼              ▼
┌─────────────────────────────────────────────┐
│           BACKEND API LAYER                  │
│            Node.js Server                   │
│   (Auth, Trips, Matching, Fare, Wallet)      │
└────────────────────┬────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ▼            ▼            ▼
┌──────────────┐ ┌────────┐ ┌──────────────┐
│   MongoDB    │ │Socket  │ │  Background  │
│  Database    │ │ Server │ │   Workers    │
│              │ │(IO)    │ │              │
└──────────────┘ └────────┘ └──────────────┘
```

---

## 🧩 LAYER DEFINITIONS

### LAYER 1 — Frontend (Client Applications)

**Technology:** Next.js (React Framework)

**Responsibilities (ALLOWED):**
- Render UI screens and components
- Collect user inputs
- Send API requests to backend
- Display responses from backend
- Show real-time updates received via socket
- Handle loading and error states in the UI

**Responsibilities (FORBIDDEN):**
- Calculate fare amounts
- Approve or reject trips
- Store critical business data
- Enforce business rules
- Skip any trip status steps
- Modify wallet balances

**Golden Rule:** Frontend is NEVER trusted. All inputs must be re-validated on the backend.

---

### LAYER 2 — Backend API (Main Brain)

**Technology:** Node.js

**Responsibilities:**
- Authentication and session management
- Trip creation and lifecycle management
- Driver matching algorithm
- Fare calculation (ONLY here, never frontend)
- Trip status transitions (ONLY here)
- Wallet deduction and credit
- Commission calculation
- Role-Based Access Control (RBAC)
- Input validation on every request
- Centralized error handling

**Key API Routes (Reference):**
```
POST   /trips                    → Create new trip
GET    /admin/bookings           → List all bookings (admin only)
PUT    /users/block              → Block a user (admin only)
POST   /trips/start              → Start trip with OTP verification
PUT    /trips/accept             → Driver accepts a trip
PUT    /trips/complete           → Complete a trip
POST   /auth/login               → Authenticate user
POST   /auth/logout              → End session
GET    /drivers/nearby           → Find nearby drivers
```

---

### LAYER 3 — Database (Source of Truth)

**Technology:** MongoDB

**Stores:**
- Users (riders, drivers, admins)
- Trips (full lifecycle data)
- Vehicles
- Wallets and balances
- Transactions and history
- Ratings and reviews

**Golden Rule:** The database is always correct. If the frontend displays a wrong value, the database still holds the real value. Never bypass the database for critical decisions.

---

### LAYER 4 — Real-Time Layer (Socket Server)

**Technology:** Socket.io

**Purpose:** Enable instant two-way communication between backend and clients.

**Difference from HTTP:**
```
HTTP:   Client → Server → Response → Connection Ends
Socket: Client ↔ Server (Persistent two-way connection)
```

**Key Socket Events:**
```
NEW_RIDE_REQUEST          → Emitted to nearby drivers when rider books
DRIVER_ACCEPTED           → Emitted to rider when driver accepts
DRIVER_LOCATION_UPDATE    → Continuous driver location stream
RIDE_STARTED              → Emitted when OTP verified and trip begins
RIDE_CANCELLED            → Emitted to both parties on cancellation
TRIP_COMPLETED            → Emitted when trip ends
```

---

### LAYER 5 — Background Workers

**Purpose:** Handle tasks that should NOT block the main API thread.

**Handles:**
- Invoice generation
- Push notification delivery
- Rating aggregation updates
- Automated trip cancellation (timeout jobs)
- Report generation for admin

---

## 🔄 COMPLETE TRIP LIFECYCLE (END-TO-END FLOW)

```
STEP 1: Rider Books Ride
  → Rider App sends: POST /trips
  → Backend: Creates trip, sets status = REQUESTED, saves to DB
  → Backend: Queries nearby available drivers

STEP 2: Driver Matching
  → Backend: Finds nearby drivers
  → Socket: Emits NEW_RIDE_REQUEST to matched drivers
  → Driver App: Receives request instantly

STEP 3: Driver Accepts
  → Driver sends: PUT /trips/accept
  → Backend: Validates trip is still REQUESTED (race condition check)
  → Backend: Changes status → DRIVER_ACCEPTED
  → Socket: Emits DRIVER_ACCEPTED to rider app
  → Socket: Emits DRIVER_LOCATION_UPDATE begins streaming

STEP 4: OTP Verification & Trip Start
  → Driver sends: POST /trips/start with OTP
  → Backend: Validates OTP matches
  → Backend: Changes status → IN_PROGRESS (RIDE_STARTED)
  → Socket: Emits RIDE_STARTED to rider

STEP 5: Trip Completion
  → Driver sends: PUT /trips/complete
  → Backend: Calculates final fare (backend ONLY)
  → Backend: Deducts rider wallet
  → Backend: Calculates and records driver earnings
  → Backend: Records platform commission
  → Backend: Changes status → COMPLETED
  → Backend: Updates admin dashboard data
  → Socket: Emits TRIP_COMPLETED to both parties
  → Worker: Queues invoice generation
  → Worker: Queues rating request notification
```

---

## 🚦 TRIP STATUS STATE MACHINE

```
REQUESTED → DRIVER_ACCEPTED → ARRIVED → IN_PROGRESS → COMPLETED
                                                    ↘
     ↓ (any stage)                               CANCELLED
  CANCELLED
```

**Rule:** The backend MUST enforce that status can only move forward in sequence. No skipping, no going backward.

---

## 🛡️ ROLE-BASED ACCESS CONTROL (RBAC)

| Route Pattern        | Rider | Driver | Admin |
|----------------------|-------|--------|-------|
| POST /trips          | ✅    | ❌     | ❌    |
| PUT /trips/accept    | ❌    | ✅     | ❌    |
| GET /admin/*         | ❌    | ❌     | ✅    |
| PUT /users/block     | ❌    | ❌     | ✅    |
| POST /trips/start    | ❌    | ✅     | ❌    |
| PUT /trips/complete  | ❌    | ✅     | ❌    |

**Implementation Rule:** RBAC middleware must run on EVERY protected route before any business logic executes.

---

## ❌ KNOWN PROBLEMS & MANDATORY SOLUTIONS

### Problem 1 — Blank/White Screens
**Cause:** Frontend waiting for API that failed silently.
**Solution:** Every API call in frontend must have:
```
- Loading state (show spinner/skeleton)
- Error state (show error message)
- Fallback UI (never allow full white screen)
```

### Problem 2 — Race Condition (Critical)
**Cause:** Two drivers accept the same trip simultaneously.
**Solution:** Use atomic database transaction:
```
IF trip.status == "REQUESTED"
  THEN update to DRIVER_ACCEPTED, assign driver
  ELSE reject with error "Trip no longer available"
```

### Problem 3 — Ghost Online Drivers
**Cause:** Driver app closed without emitting offline event.
**Solution:** Heartbeat system:
```
IF no location update received from driver in 10 seconds
  THEN automatically mark driver as OFFLINE
```

### Problem 4 — Fare Mismatch
**Cause:** Frontend calculates fare differently or is manipulated.
**Solution:** 
```
- Frontend ONLY displays estimated fare (labeled as estimate)
- Backend ALWAYS calculates final fare at trip completion
- Frontend displayed fare is IGNORED for payment processing
```

### Problem 5 — Server Crash Under Load
**Cause:** Single monolithic server handling all traffic.
**Solution:** Separate into distinct services:
```
- API Server (handles HTTP requests)
- Socket Server (handles real-time connections)
- Worker Service (handles background jobs)
```

---

## ✅ MANDATORY SYSTEM IMPROVEMENTS TO IMPLEMENT

### Improvement 1 — Centralized Error Handler
- Create ONE error handling middleware
- All backend errors must flow through it
- Consistent error response format across all endpoints
- Log all errors with context

### Improvement 2 — Logging System
Every critical action must be logged:
```
- Trip created
- Trip status changed
- Wallet deducted
- Driver matched/rejected
- Admin actions performed
- Authentication events
```

### Improvement 3 — Timeout System
```
IF trip has been in REQUESTED status for 30 seconds
  AND no driver has accepted
  THEN automatically cancel trip
  AND notify rider via socket
```

### Improvement 4 — Monitoring System
Track and alert on:
```
- API response times
- Active socket connection count
- Number of active trips
- Failed request count
- Driver online/offline ratio
```

### Improvement 5 — Background Worker Queue
Never block the main API for:
```
- Invoice/receipt generation
- Push notification delivery
- Rating calculation updates
- Admin report generation
```

---

## 📋 IMPLEMENTATION PHASES

> **AGENT INSTRUCTION:** Complete each phase in order. Do not start Phase N+1 until Phase N is fully complete and tested. Mark each phase `[DONE]` before proceeding. DO NOT modify any frontend UI at any point unless a phase explicitly and specifically says to connect a frontend component to backend logic — and even then, only connect, never redesign.

---

### PHASE 1 — PROJECT FOUNDATION & DATABASE SETUP
**Goal:** Establish project structure, environment, and all database models.

#### Tasks:
- [ ] Initialize Node.js project with proper folder structure
- [ ] Configure environment variables (`.env`)
- [ ] Connect to MongoDB
- [ ] Define and create all database schemas/models:
  - [ ] User model (rider, driver, admin roles)
  - [ ] Trip model (with status enum)
  - [ ] Vehicle model
  - [ ] Wallet model
  - [ ] Transaction model
  - [ ] Rating model
- [ ] Verify all models connect and create collections correctly
- [ ] Write seed data scripts for testing

**✅ Phase 1 Complete When:** All models exist, DB connects, seed data populates without errors.

---

### PHASE 2 — AUTHENTICATION SYSTEM
**Goal:** Secure login, registration, and session management for all 3 user types.

#### Tasks:
- [ ] Implement user registration (rider, driver)
- [ ] Implement login with JWT token generation
- [ ] Implement token refresh mechanism
- [ ] Implement logout and token invalidation
- [ ] Build authentication middleware (verify token on protected routes)
- [ ] Build RBAC middleware (verify role on role-restricted routes)
- [ ] Test all auth routes with all 3 roles
- [ ] Confirm unauthorized access is properly rejected with correct HTTP status codes

**✅ Phase 2 Complete When:** All 3 user roles can register, login, receive tokens, and are blocked from unauthorized routes.

---

### PHASE 3 — CORE TRIP MANAGEMENT (HTTP)
**Goal:** Implement the full trip lifecycle via REST API.

#### Tasks:
- [ ] `POST /trips` — Rider creates a trip request
- [ ] `PUT /trips/:id/accept` — Driver accepts trip (with race condition protection)
- [ ] `POST /trips/:id/start` — Driver starts trip with OTP verification
- [ ] `PUT /trips/:id/complete` — Driver completes trip
- [ ] `PUT /trips/:id/cancel` — Cancel trip (with reason)
- [ ] Implement trip status state machine validation (enforce order)
- [ ] Implement fare calculation logic (backend ONLY)
- [ ] Implement wallet deduction on completion
- [ ] Implement commission calculation and recording
- [ ] Test all transitions and confirm invalid transitions are rejected

**✅ Phase 3 Complete When:** Full trip can be created, accepted, started, and completed via API with correct fare calculation and wallet deduction.

---

### PHASE 4 — REAL-TIME SOCKET LAYER
**Goal:** Add real-time communication for ride events and driver tracking.

#### Tasks:
- [ ] Set up Socket.io server
- [ ] Implement driver connection and room management
- [ ] Implement `NEW_RIDE_REQUEST` emission to nearby drivers
- [ ] Implement `DRIVER_ACCEPTED` emission to rider
- [ ] Implement `DRIVER_LOCATION_UPDATE` streaming from driver to rider
- [ ] Implement `RIDE_STARTED` emission on OTP verification
- [ ] Implement `RIDE_CANCELLED` emission to both parties
- [ ] Implement `TRIP_COMPLETED` emission to both parties
- [ ] Implement heartbeat / ghost driver detection (10s timeout → mark offline)
- [ ] Test all socket events in isolation

**✅ Phase 4 Complete When:** All socket events fire correctly and ghost driver detection works.

---

### PHASE 5 — DRIVER MATCHING ENGINE
**Goal:** Implement the algorithm that finds and selects nearby available drivers.

#### Tasks:
- [ ] Implement geolocation indexing on driver location data
- [ ] Implement nearby driver query (radius-based)
- [ ] Filter by: online status, active trip status, vehicle type match
- [ ] Implement driver selection logic (sort by distance or priority)
- [ ] Emit `NEW_RIDE_REQUEST` only to matched drivers
- [ ] Handle no-drivers-available scenario gracefully
- [ ] Test matching with multiple drivers at varying distances

**✅ Phase 5 Complete When:** Matching correctly finds nearest available drivers and handles edge cases.

---

### PHASE 6 — WALLET & TRANSACTION SYSTEM
**Goal:** Implement secure wallet management and transaction history.

#### Tasks:
- [ ] Implement wallet balance checking before trip acceptance
- [ ] Implement atomic wallet deduction on trip completion
- [ ] Implement driver earnings credit
- [ ] Implement admin commission recording
- [ ] Implement transaction history API
- [ ] Implement wallet top-up API
- [ ] Prevent double-deduction with idempotency checks
- [ ] Test all money movements with edge cases (insufficient balance, etc.)

**✅ Phase 6 Complete When:** All wallet operations are atomic, logged, and protected against double-processing.

---

### PHASE 7 — ADMIN PANEL API LAYER
**Goal:** Expose all admin management and reporting endpoints.

#### Tasks:
- [ ] `GET /admin/bookings` — All trips with filters
- [ ] `GET /admin/users` — All users with filters
- [ ] `PUT /admin/users/:id/block` — Block a user
- [ ] `PUT /admin/users/:id/unblock` — Unblock a user
- [ ] `GET /admin/drivers` — All drivers with status
- [ ] `GET /admin/earnings` — Platform revenue report
- [ ] `GET /admin/trips/active` — Live active trips
- [ ] Verify all admin routes are protected with RBAC middleware
- [ ] Test with non-admin tokens — all must return 403

**✅ Phase 7 Complete When:** All admin APIs work correctly and are fully secured.

---

### PHASE 8 — BACKGROUND WORKER SYSTEM
**Goal:** Offload non-critical tasks from main API to background workers.

#### Tasks:
- [ ] Set up job queue (e.g., Bull/BullMQ with Redis)
- [ ] Implement invoice/receipt generation job
- [ ] Implement push notification delivery job
- [ ] Implement rating request notification job
- [ ] Implement trip auto-cancellation timeout job (30s REQUESTED timeout)
- [ ] Implement admin report generation job
- [ ] Verify main API is not blocked while workers run
- [ ] Test job failure and retry logic

**✅ Phase 8 Complete When:** All background tasks run asynchronously without impacting API response times.

---

### PHASE 9 — ERROR HANDLING, LOGGING & MONITORING
**Goal:** Make the system production-ready with comprehensive observability.

#### Tasks:
- [ ] Implement centralized error handler middleware
- [ ] Standardize all API error response formats
- [ ] Implement request/response logging on all routes
- [ ] Log all critical business events (trip changes, wallet movements, auth events)
- [ ] Implement API response time tracking
- [ ] Implement active socket connection monitoring
- [ ] Implement failed request alerting
- [ ] Set up health check endpoint `GET /health`

**✅ Phase 9 Complete When:** All errors are caught centrally, all critical events are logged, and monitoring dashboard shows real-time system stats.

---

### PHASE 10 — INTEGRATION TESTING & FRONTEND CONNECTION
**Goal:** Connect backend to existing frontend apps — WITHOUT altering any UI design.

#### ⚠️ CRITICAL REMINDER FOR THIS PHASE:
> You are ONLY connecting API calls and socket listeners to existing frontend components. You are NOT allowed to modify any visual element, layout, color, spacing, component structure, or screen arrangement. If a component needs to display API data, connect it — do not redesign it.

#### Tasks:
- [ ] Connect Rider App booking flow to `POST /trips` API
- [ ] Connect Rider App to socket: receive `DRIVER_ACCEPTED`, `RIDE_STARTED`, `TRIP_COMPLETED`
- [ ] Connect Rider App to `DRIVER_LOCATION_UPDATE` for live tracking display
- [ ] Connect Driver App to socket: receive `NEW_RIDE_REQUEST`
- [ ] Connect Driver App to `PUT /trips/accept`, `POST /trips/start`, `PUT /trips/complete`
- [ ] Connect Admin Panel to all admin API endpoints
- [ ] Add loading states to all API calls in existing UI components
- [ ] Add error states to all API calls in existing UI components
- [ ] Verify no white screens occur under any API failure condition
- [ ] End-to-end test: full trip from booking to completion across all 3 apps

**✅ Phase 10 Complete When:** All 3 apps are fully connected to backend, real-time events work, and no UI design has been altered.

---

## 🧠 CORE ARCHITECTURAL PRINCIPLES SUMMARY

| Principle | Meaning | Rule |
|-----------|---------|------|
| Separation of Concerns | Each layer has one job | Never mix responsibilities across layers |
| Single Source of Truth | DB holds real data | Never trust frontend values |
| Backend Authority | All logic lives in backend | Frontend only displays and collects input |
| Stateless HTTP + Stateful Socket | HTTP for CRUD, Socket for real-time | Use the right protocol for each use case |
| Defensive Programming | Expect everything to fail | Always validate, always handle errors |
| Atomic Transactions | Critical DB ops are all-or-nothing | Use transactions for wallet and status changes |
| Non-Blocking Architecture | Don't block API with heavy tasks | Use workers for background jobs |

---

## 📌 AGENT FINAL CHECKLIST BEFORE MARKING ANY PHASE DONE

Before marking any phase complete, confirm:

- [ ] No frontend UI files were modified (unless Phase 10 connection only)
- [ ] All new backend logic is validated at the entry point
- [ ] Role-based access is enforced on all new routes
- [ ] Database operations that affect money or status use atomic transactions
- [ ] All socket events are named consistently with the defined event list
- [ ] Error handling is in place and follows centralized pattern
- [ ] The phase has been tested end-to-end before marking done

---

*This document is the authoritative implementation guide for the D-Drive system. All agents, developers, and contributors must follow it strictly. Any deviation must be explicitly approved by the project lead.*
