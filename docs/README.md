<div align="center">

<img src="https://img.shields.io/badge/D--DRIVE-Driver%20Booking%20Platform-black?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xOC45MiA2LjAxQzE4LjcyIDUuNDIgMTguMTYgNSAxNy41IDVoLTExYy0uNjYgMC0xLjIxLjQyLTEuNDIgMS4wMUwzIDEydjhjMCAuNTUuNDUgMSAxIDFoMWMuNTUgMCAxLS40NSAxLTF2LTFoMTJ2MWMwIC41NS40NSAxIDEgMWgxYy41NSAwIDEtLjQ1IDEtMXYtOGwtMi4wOC01Ljk5ek02LjUgMTZjLS44MyAwLTEuNS0uNjctMS41LTEuNVM1LjY3IDEzIDYuNSAxM3MxLjUuNjcgMS41IDEuNVM3LjMzIDE2IDYuNSAxNnptMTEgMGMtLjgzIDAtMS41LS42Ny0xLjUtMS41UzE2LjY3IDEzIDE3LjUgMTNzMS41LjY3IDEuNSAxLjUtLjY3IDEuNS0xLjUgMS41ek01IDE2bDEtNWgxMmwxIDVINXoiLz48L3N2Zz4=" />

# 🚖 D-Drive

### **Production-Grade Driver-Booking Platform**

*A full-stack, real-time ride booking system built with Next.js, Node.js, MongoDB, and Socket.io*

<br/>

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Socket.io](https://img.shields.io/badge/Socket.io-Real--Time-010101?style=flat-square&logo=socket.io)](https://socket.io)
[![Redis](https://img.shields.io/badge/Redis-Cache%20%26%20Scaling-DC382D?style=flat-square&logo=redis&logoColor=white)](https://redis.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)

<br/>

> **Stable · Secure · Real-Time · Profitable · Scalable**

<br/>

[🚀 Quick Start](#-quick-start) · [🏗️ Architecture](#️-system-architecture) · [🗄️ Database](#️-database-design) · [⚡ Socket](#-socket-layer) · [🔄 State Machine](#-ride-state-machine) · [💰 Revenue](#-revenue--scaling)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Quick Start](#-quick-start)
- [System Architecture — Phase 1](#️-system-architecture)
- [Database Design — Phase 2](#️-database-design)
- [Socket Layer — Phase 3](#-socket-layer)
- [Ride State Machine — Phase 4](#-ride-state-machine)
- [Revenue & Scaling — Phase 5](#-revenue--scaling)
- [Project Structure](#-project-structure)
- [Environment Variables](#-environment-variables)
- [Implementation Roadmap](#-implementation-roadmap)
- [Tech Stack](#-tech-stack)
- [Contributing](#-contributing)

---

## 🌟 Overview

D-Drive is a **production-grade Driver-Booking platform** built with a strict layered architecture. It consists of three client applications, a central Node.js backend, a MongoDB database, a Socket.io real-time engine, and a Redis caching/scaling layer.

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                         │
│   ┌───────────┐    ┌───────────┐    ┌───────────────┐   │
│   │ Rider App │    │Driver App │    │  Admin Panel  │   │
│   │ Next.js   │    │ Next.js   │    │   Next.js     │   │
│   └─────┬─────┘    └─────┬─────┘    └───────┬───────┘   │
└─────────┼────────────────┼──────────────────┼───────────┘
          │                │                  │
          └────────────────┼──────────────────┘
                           │
          ┌────────────────▼────────────────┐
          │         BACKEND API SERVER       │
          │    Node.js  ·  TypeScript        │
          │  Auth · Trips · Fare · Wallet    │
          └──────┬──────────────┬────────────┘
                 │              │
    ┌────────────▼───┐   ┌──────▼──────────┐
    │    MongoDB     │   │  Socket Server   │
    │  Primary +     │   │  + Redis Adapter │
    │  Read Replica  │   └──────┬──────────┘
    └────────────────┘          │
                         ┌──────▼──────────┐
                         │  Redis Cluster  │
                         │ Cache · Queue · │
                         │ Location Buffer │
                         └─────────────────┘
```

### ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🗺️ **Live Tracking** | Real-time driver location streaming every 3 seconds via Socket.io |
| 🔄 **State Machine** | Strict trip lifecycle control — no invalid transitions, no data corruption |
| 💰 **Revenue Engine** | Automated commission, surge pricing, and cancellation charge collection |
| 🛡️ **Race Condition Safe** | Atomic DB updates prevent duplicate driver acceptance |
| ⚡ **Scalable to 10K+ Drivers** | Redis adapter + location buffer handles massive concurrent connections |
| 🔐 **Role-Based Access** | Rider / Driver / Admin roles with strict route protection |
| 📊 **Admin Dashboard** | Live trip monitoring, revenue reporting, driver management |
| 💳 **Atomic Wallet** | All money operations are atomic — zero risk of double-deduction |

---

## 🚀 Quick Start

### Prerequisites

```bash
Node.js >= 18.0.0
MongoDB >= 6.0
Redis >= 7.0
npm / yarn / pnpm / bun
```

### Installation

```bash
# Clone the repository
git clone https://github.com/DeepvibeDrive/DDrive.git
cd d-drive

# Install dependencies for all apps
npm install

# Copy environment variables
cp .env.example .env.local

# Run database seed
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — Rider App  
Open [http://localhost:3001](http://localhost:3001) — Driver App  
Open [http://localhost:3002](http://localhost:3002) — Admin Panel  
Open [http://localhost:3003](http://localhost:3003) — Socket Server  

---

## 🏗️ System Architecture

> **Phase 1 — Full System Architecture**

The architecture separates every concern into a dedicated layer. No layer crosses into another's responsibility.

### Layer Responsibilities

```
┌─────────────────────────────────────────────────────────┐
│  LAYER          TECHNOLOGY      RESPONSIBILITY           │
├─────────────────────────────────────────────────────────┤
│  Frontend       Next.js         UI, inputs, display      │
│  Backend API    Node.js         All business logic        │
│  Database       MongoDB         Source of truth           │
│  Real-Time      Socket.io       Live event delivery       │
│  Workers        Bull/BullMQ     Background jobs           │
│  Cache          Redis           Performance layer         │
└─────────────────────────────────────────────────────────┘
```

### 🔒 Core Architectural Rules

```
✅ Backend is the sole authority on all business decisions
✅ Frontend is NEVER trusted — all inputs re-validated on backend
✅ All fare calculations happen on backend only
✅ All status transitions enforced by backend state machine
✅ Socket events emit ONLY after database confirms the change
✅ Money operations are always atomic (all-or-nothing)
```

### Role-Based Access Control

| Route | Rider | Driver | Admin |
|-------|-------|--------|-------|
| `POST /trips` | ✅ | ❌ | ❌ |
| `PUT /trips/accept` | ❌ | ✅ | ❌ |
| `POST /trips/start` | ❌ | ✅ | ❌ |
| `PUT /trips/complete` | ❌ | ✅ | ❌ |
| `GET /admin/*` | ❌ | ❌ | ✅ |
| `PUT /users/block` | ❌ | ❌ | ✅ |

### Complete Trip Workflow

```
1. Rider books    →  POST /trips  →  DB: status = REQUESTED
2. Match drivers  →  Socket: NEW_RIDE_REQUEST  →  Nearby drivers notified
3. Driver accepts →  PUT /trips/accept  →  DB: DRIVER_ACCEPTED (atomic, race-safe)
4. Live tracking  →  Socket: DRIVER_LOCATION_UPDATE  →  Rider map updates
5. Driver arrives →  PUT /trips/arrived  →  Socket: DRIVER_ARRIVED
6. OTP verify     →  POST /trips/start  →  DB: IN_PROGRESS
7. Complete       →  PUT /trips/complete  →  Fare calc + wallet deduct (atomic)
```

---

## 🗄️ Database Design

> **Phase 2 — Data Foundation**

MongoDB is the **single source of truth**. Every critical value lives here — not in cache, not in frontend state.

### Collections Overview

```
┌──────────────┬─────────────────────────────────────┬──────────────┐
│ Collection   │ Purpose                              │ Key Indexes  │
├──────────────┼─────────────────────────────────────┼──────────────┤
│ Users        │ Riders, Drivers, Admins              │ email, phone │
│ Trips        │ Full lifecycle + fareDetails         │ status, geo  │
│ Vehicles     │ Driver vehicle + verification        │ driverId     │
│ Wallets      │ Balances (one per user)              │ userId       │
│ Transactions │ Every money movement — immutable     │ userId, type │
│ Ratings      │ Trip-level driver/rider ratings      │ tripId       │
│ Documents    │ Driver KYC documents                 │ driverId     │
│ AuditLogs    │ Trip status change history           │ tripId       │
│ Settings     │ Commission rate, fees, surge caps    │ key          │
└──────────────┴─────────────────────────────────────┴──────────────┘
```

### Trip Document Structure

```json
{
  "_id": "T555",
  "riderId": "U900",
  "driverId": "U123",
  "status": "IN_PROGRESS",
  "pickup":  { "lat": 17.3850, "lng": 78.4867, "address": "Ameerpet" },
  "dropoff": { "lat": 17.4435, "lng": 78.3772, "address": "Hitech City" },
  "fareDetails": {
    "baseFare": 50, "distanceFare": 120,
    "timeFare": 30, "surgeMultiplier": 1.0, "total": 200
  },
  "otp": "4821",
  "idempotencyKey": "REQ-UUID-20260222-U900",
  "requestedAt": "2026-02-22T10:00:00Z",
  "acceptedAt":  "2026-02-22T10:00:45Z",
  "startedAt":   "2026-02-22T10:08:00Z"
}
```

### Financial Safety Pattern

```
❌ WRONG — Unsafe, race condition possible:
   1. Read balance → 2. Check sufficient → 3. Update balance

✅ CORRECT — Atomic conditional update:
   Wallet.findOneAndUpdate(
     { userId, balance: { $gte: fareAmount } },   ← condition
     { $inc: { balance: -fareAmount } },           ← atomic deduct
     { session }                                   ← inside transaction
   )
```

### Database Indexes

```javascript
// Performance-critical indexes:
db.trips.createIndex({ riderId: 1, status: 1 })
db.trips.createIndex({ driverId: 1, status: 1 })
db.trips.createIndex({ status: 1, createdAt: -1 })
db.trips.createIndex({ idempotencyKey: 1 }, { unique: true })
db.users.createIndex({ "location": "2dsphere" })  // ← driver matching
db.users.createIndex({ email: 1 }, { unique: true })
db.transactions.createIndex({ referenceId: 1 }, { unique: true })
```

---

## ⚡ Socket Layer

> **Phase 3 — Real-Time Engine**

Socket.io runs as a **separate microservice** connected to the backend via internal events, and synced across multiple instances via Redis Pub/Sub adapter.

### Connection Architecture

```
HTTP:    Client → Request → Server → Response → END
Socket:  Client ↔──────────────────────── Server (persistent)
```

### Complete Event Reference

**Driver Events**

| Event | Direction | Trigger |
|-------|-----------|---------|
| `register-driver` | Driver → Server | After login |
| `driver:location_update` | Driver → Server | Every 3 seconds |
| `driver:online` | Driver → Server | Goes available |
| `NEW_RIDE_REQUEST` | Server → Driver | Matching trip found |
| `RIDE_CANCELLED` | Server → Driver | Rider cancels |

**Rider Events**

| Event | Direction | Trigger |
|-------|-----------|---------|
| `register-rider` | Rider → Server | After login |
| `DRIVER_ACCEPTED` | Server → Rider | Driver accepts |
| `DRIVER_LOCATION_UPDATE` | Server → Rider | Every 3 seconds |
| `RIDE_STARTED` | Server → Rider | OTP verified |
| `RIDE_COMPLETED` | Server → Rider | Trip ended |

**Admin Events**

| Event | Direction | Trigger |
|-------|-----------|---------|
| `register-admin` | Admin → Server | After login |
| `DRIVER_ONLINE/OFFLINE` | Server → Admin | Driver status change |
| `TRIP_STATUS_CHANGED` | Server → Admin | Any trip update |

### Room System (Trip Isolation)

```javascript
// Room naming: "trip:{tripId}"
// Both rider and driver join on DRIVER_ACCEPTED

// All trip-level events use rooms — never broadcast to all:
io.to("trip:T555").emit("DRIVER_LOCATION_UPDATE", { lat, lng });
io.to("trip:T555").emit("RIDE_STARTED", { tripId, startedAt });
io.to("trip:T555").emit("RIDE_COMPLETED", { tripId, fare });
```

### Heartbeat — Ghost Driver Prevention

```javascript
// If no location update received for 10 seconds → mark driver OFFLINE
const timer = setTimeout(async () => {
  await Driver.findByIdAndUpdate(driverId, { isOnline: false });
  io.to("admin-room").emit("DRIVER_OFFLINE", { driverId });
}, 10000);

// Reset timer on every location update received
```

### Redis Adapter for Multi-Server Scaling

```javascript
const { createAdapter } = require("@socket.io/redis-adapter");
io.adapter(createAdapter(pubClient, subClient));
// Events now sync across all socket server instances
```

---

## 🔄 Ride State Machine

> **Phase 4 — Lifecycle Control**

The `RideStateMachine` is the **single control authority** over all trip status transitions. No controller may change trip status without passing through it.

### State Transition Map

```
┌──────────────┐
│  REQUESTED   │──────── DRIVER_ACCEPTED ──────┐
└──────┬───────┘                                │
       │ CANCELLED                              │ CANCELLED
       ▼                               ┌────────▼────────┐
  ┌──────────┐                         │ DRIVER_ACCEPTED │
  │CANCELLED │◄────────────────────────┴────────┬────────┘
  │(Terminal)│                                   │
  └──────────┘                          ARRIVED  │ CANCELLED
                                   ┌─────────────▼──┐
                                   │    ARRIVED      │
                                   └─────────┬───────┘
                                             │ RIDE_STARTED
                                   ┌─────────▼───────┐
                                   │  RIDE_STARTED   │
                                   └─────────┬───────┘
                                             │ COMPLETED
                                   ┌─────────▼───────┐
                                   │   COMPLETED     │
                                   │   (Terminal)    │
                                   └─────────────────┘
```

### Central State Machine File

```typescript
// rideStateMachine.ts — SINGLE FILE FOR ALL TRANSITION LOGIC

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  REQUESTED:       ["DRIVER_ACCEPTED", "CANCELLED"],
  DRIVER_ACCEPTED: ["ARRIVED",         "CANCELLED"],
  ARRIVED:         ["RIDE_STARTED",    "CANCELLED"],
  RIDE_STARTED:    ["COMPLETED"],
  COMPLETED:       [],   // Terminal state
  CANCELLED:       [],   // Terminal state
};

export function validateTransition(
  currentStatus: string,
  newStatus: string,
  tripId: string
): void {
  const allowed = ALLOWED_TRANSITIONS[currentStatus] ?? [];
  if (!allowed.includes(newStatus)) {
    throw new Error(
      `INVALID_TRANSITION: ${tripId} cannot move ${currentStatus} → ${newStatus}`
    );
  }
}
```

### Atomic COMPLETED Transition

```typescript
// All 9 steps run inside ONE MongoDB session:
const session = await mongoose.startSession();
session.startTransaction();
try {
  // 1. Validate transition via state machine
  // 2. Calculate final fare (backend only)
  // 3. Deduct rider wallet (atomic)
  // 4. Create rider DEBIT transaction record
  // 5. Calculate driver earnings (fare - commission)
  // 6. Credit driver wallet
  // 7. Create driver CREDIT transaction record
  // 8. Create COMMISSION record for platform
  // 9. Update trip status → COMPLETED
  await session.commitTransaction();
} catch (err) {
  await session.abortTransaction();  // Full rollback on ANY failure
  throw err;
}
```

### Timeout Controller

| State | Timeout | Auto-Action |
|-------|---------|-------------|
| `REQUESTED` | 30 seconds | Auto-cancel: `NO_DRIVER_FOUND` |
| `DRIVER_ACCEPTED` | 15 minutes | Auto-cancel: `DRIVER_NOT_ARRIVED` |
| `ARRIVED` | 10 minutes | Auto-cancel: `OTP_TIMEOUT` |
| `RIDE_STARTED` | 4 hours | Flag for admin review |

---

## 💰 Revenue & Scaling

> **Phase 5 — Business Model + Growth Infrastructure**

### Revenue Streams

```
1. Commission per ride    ← Primary (20% of fare)
2. Surge pricing          ← Dynamic multiplier during high demand
3. Cancellation charges   ← Applied when rider cancels post-acceptance
4. Driver subscriptions   ← Future: monthly flat fee model
5. Corporate accounts     ← Future: B2B billing
```

### Commission Formula

```
PlatformRevenue = TotalFare × CommissionRate
DriverEarning   = TotalFare − PlatformRevenue

Example:
  Fare = ₹500 · Commission = 20%
  Platform = ₹100 · Driver = ₹400

Financial balance check (enforced on every completion):
  rider_debit == driver_credit + platform_commission
```

### Surge Pricing Engine

```
SurgeMultiplier = ActiveRiders / ActiveDrivers

Bounds:
  Minimum: 1.0x  (never reduce base fare)
  Maximum: 3.0x  (cap to prevent rider abandonment)

Recalculated: every 30 seconds by background worker
Stored in:    Redis  →  key: "surge:{cityCode}"  TTL: 60s
```

### Daily Revenue Model

```
1,000 trips/day × ₹200 avg fare × 20% commission
= ₹40,000 platform revenue per day
= ₹12,00,000 per month

Net Profit = Revenue − (Servers + SMS + Gateway + Salaries + Marketing)
```

### Scaling Architecture

**The Problem at Scale:**
```
10,000 drivers × location update every 3 seconds
= 3,333 MongoDB writes per second
= Single server CRASHES
```

**The Solution — Redis Location Buffer:**
```
driver:location_update received
      ↓
Write to Redis (fast, in-memory)   ← immediate
      ↓
Emit to trip room via socket       ← real-time, unaffected
      ↓
Background worker flushes to MongoDB every 30s  ← 10x less DB load
```

### Redis Cache Strategy

| Cache Key | Data | TTL |
|-----------|------|-----|
| `driver:{id}:location` | `{lat, lng}` | 30s |
| `surge:{cityCode}` | `1.5` | 60s |
| `settings:commission_rate` | `0.20` | 5min |
| `active_trips:count` | `3421` | 10s |
| `session:{userId}` | JWT token | 7 days |

### Horizontal Scaling Target

```
Current (MVP):
  Single API server + Single socket server

Target (Scale):
  Load Balancer
      ↓
  API Server 1 · API Server 2 · API Server 3
      ↓
  Redis Cluster
      ↓
  Socket Server 1 ←→ Redis Pub/Sub ←→ Socket Server 2
      ↓
  MongoDB Primary + Read Replica
```

### Fraud Prevention

| Pattern | Detection | Action |
|---------|-----------|--------|
| Fake GPS | Speed > 200 km/h | Flag trip, alert admin |
| Multiple accounts | Device fingerprint | Block registration |
| Cancellation abuse | Cancel rate > 30% | Auto-flag for review |
| OTP bypass | 3 failed attempts | Lock trip |

---

## 📁 Project Structure

```
d-drive/
├── apps/
│   ├── rider/                  # Rider Next.js app (Port 3000)
│   │   ├── app/
│   │   ├── components/
│   │   └── package.json
│   ├── driver/                 # Driver Next.js app (Port 3001)
│   │   ├── app/
│   │   ├── components/
│   │   └── package.json
│   └── admin/                  # Admin Next.js app (Port 3002)
│       ├── app/
│       ├── components/
│       └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/        # Route handlers
│   │   ├── services/
│   │   │   ├── rideStateMachine.ts    ← Central state machine
│   │   │   ├── fareCalculator.ts      ← Fare + commission engine
│   │   │   ├── surgeEngine.ts         ← Dynamic surge pricing
│   │   │   └── driverMatcher.ts       ← Geolocation matching
│   │   ├── models/             # All MongoDB schemas
│   │   │   ├── User.ts
│   │   │   ├── Trip.ts
│   │   │   ├── Wallet.ts
│   │   │   ├── Transaction.ts
│   │   │   ├── Vehicle.ts
│   │   │   ├── Rating.ts
│   │   │   ├── Document.ts
│   │   │   ├── AuditLog.ts
│   │   │   └── Settings.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts         # JWT validation
│   │   │   ├── rbac.ts         # Role-based access
│   │   │   └── errorHandler.ts # Centralized errors
│   │   ├── workers/            # Background jobs
│   │   │   ├── tripTimeout.ts
│   │   │   ├── surgeCalc.ts
│   │   │   ├── locationFlush.ts
│   │   │   └── invoiceGen.ts
│   │   └── utils/
│   │       ├── redis.ts
│   │       └── logger.ts
│   └── package.json
│
├── socket/
│   ├── src/
│   │   ├── index.ts            # Socket server entry
│   │   ├── handlers/
│   │   │   ├── driverHandler.ts
│   │   │   ├── riderHandler.ts
│   │   │   └── adminHandler.ts
│   │   ├── maps/
│   │   │   └── userSocketMap.ts  # userId → socketId mapping
│   │   └── heartbeat.ts        # Ghost driver detection
│   └── package.json
│
├── .env.example
├── package.json                # Root workspace
└── README.md
```

---

## 🔐 Environment Variables

```env
# ── Database ──────────────────────────────────────────────
MONGODB_URI=mongodb://localhost:27017/ddrive
MONGODB_URI_REPLICA=mongodb://localhost:27018/ddrive

# ── Redis ─────────────────────────────────────────────────
REDIS_URL=redis://localhost:6379

# ── Auth ──────────────────────────────────────────────────
JWT_SECRET=your_jwt_secret_here
JWT_REFRESH_SECRET=your_refresh_secret_here
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d

# ── Ports ─────────────────────────────────────────────────
API_PORT=4000
SOCKET_PORT=4001

# ── Revenue Config ────────────────────────────────────────
DEFAULT_COMMISSION_RATE=0.20
DEFAULT_CANCELLATION_FEE=30
SURGE_MIN_MULTIPLIER=1.0
SURGE_MAX_MULTIPLIER=3.0

# ── App URLs ──────────────────────────────────────────────
RIDER_APP_URL=http://localhost:3000
DRIVER_APP_URL=http://localhost:3001
ADMIN_APP_URL=http://localhost:3002
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_SOCKET_URL=http://localhost:4001
```

---

## 🗺️ Implementation Roadmap

### Current Progress

```
Phase 1 — System Architecture     ████████████████████  ✅ Defined
Phase 2 — Database Design         ████████████████████  ✅ Defined
Phase 3 — Socket Layer            ████████████████████  ✅ Defined
Phase 4 — Ride State Machine      ████████████████████  ✅ Defined
Phase 5 — Revenue & Scaling       ████████████████████  ✅ Defined
```

### Implementation Phases

```
┌──────────────────────────────────────────────────────────────┐
│  PHASE          │  TASKS                          │  STATUS  │
├──────────────────────────────────────────────────────────────┤
│  DB-1           │  Project setup + DB connection  │  📋 TODO │
│  DB-2           │  Users model                    │  📋 TODO │
│  DB-3           │  Vehicles model                 │  📋 TODO │
│  DB-4           │  Trips model + state enum       │  📋 TODO │
│  DB-5           │  Wallets model (atomic)         │  📋 TODO │
│  DB-6           │  Transactions model             │  📋 TODO │
│  DB-7           │  Ratings model                  │  📋 TODO │
│  DB-8           │  Documents model                │  📋 TODO │
│  DB-9           │  Geolocation index              │  📋 TODO │
├──────────────────────────────────────────────────────────────┤
│  AUTH-1         │  Registration + Login           │  📋 TODO │
│  AUTH-2         │  JWT middleware                 │  📋 TODO │
│  AUTH-3         │  RBAC middleware                │  📋 TODO │
├──────────────────────────────────────────────────────────────┤
│  TRIP-1         │  Create trip API                │  📋 TODO │
│  TRIP-2         │  Accept trip (race-safe)        │  📋 TODO │
│  TRIP-3         │  OTP verification               │  📋 TODO │
│  TRIP-4         │  Complete trip (atomic)         │  📋 TODO │
│  TRIP-5         │  Cancel trip                    │  📋 TODO │
├──────────────────────────────────────────────────────────────┤
│  RSM-1          │  rideStateMachine.ts            │  📋 TODO │
│  RSM-2          │  All transition validators      │  📋 TODO │
│  RSM-3          │  Audit log system               │  📋 TODO │
│  RSM-4          │  Timeout controller             │  📋 TODO │
├──────────────────────────────────────────────────────────────┤
│  SOCKET-1       │  Socket server setup            │  📋 TODO │
│  SOCKET-2       │  User registration events       │  📋 TODO │
│  SOCKET-3       │  Ride request broadcast         │  📋 TODO │
│  SOCKET-4       │  Room management                │  📋 TODO │
│  SOCKET-5       │  Live location streaming        │  📋 TODO │
│  SOCKET-6       │  Trip status events             │  📋 TODO │
│  SOCKET-7       │  Heartbeat system               │  📋 TODO │
│  SOCKET-8       │  Redis adapter                  │  📋 TODO │
├──────────────────────────────────────────────────────────────┤
│  REV-1          │  Settings/Config collection     │  📋 TODO │
│  REV-2          │  Commission engine              │  📋 TODO │
│  REV-3          │  Surge pricing                  │  📋 TODO │
│  REV-4          │  Cancellation charges           │  📋 TODO │
│  REV-5          │  Admin revenue API              │  📋 TODO │
│  REV-6          │  Redis cache layer              │  📋 TODO │
│  REV-7          │  Location buffer                │  📋 TODO │
│  REV-8          │  Monitoring + health check      │  📋 TODO │
└──────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend (All 3 Apps)

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 15 | React framework + SSR |
| **TypeScript** | 5 | Type safety |
| **Tailwind CSS** | 3 | Styling |
| **Socket.io Client** | 4 | Real-time events |
| **Axios** | 1.6 | API requests |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 18+ | Runtime |
| **TypeScript** | 5 | Type safety |
| **Express.js** | 4 | HTTP server |
| **Socket.io** | 4 | Real-time server |
| **Mongoose** | 8 | MongoDB ODM |
| **Bull/BullMQ** | 4 | Job queues |
| **ioredis** | 5 | Redis client |
| **jsonwebtoken** | 9 | Authentication |
| **bcrypt** | 5 | Password hashing |

### Infrastructure

| Technology | Purpose |
|------------|---------|
| **MongoDB** | Primary database + Read replica |
| **Redis** | Cache + Socket adapter + Job queue |
| **Nginx** | Load balancer (production) |
| **PM2** | Process management |

---

## 🚨 Common Problems & Solutions

| Problem | Solution |
|---------|----------|
| Blank/white screen | Every API call must have loading + error + fallback state |
| Two drivers accept same trip | Atomic `findOneAndUpdate({ status: "REQUESTED" })` |
| Ghost online drivers | Heartbeat: 10s no update → mark offline |
| Fare mismatch | Backend recalculates at completion — frontend value ignored |
| Wallet double-deduction | State machine: COMPLETED only from RIDE_STARTED |
| Memory leak in socket | Always `socket.on("disconnect", cleanup)` |
| Slow trip queries | Compound index: `(riderId, status)`, `(driverId, status)` |
| Location writes overloading DB | Redis buffer → batch flush every 30s |

---

## 🤝 Contributing

Before contributing, read the **Agent Implementation Guides** in `/docs/phases/`:

```
docs/
├── phases/
│   ├── PHASE1_ARCHITECTURE.md       ← System structure rules
│   ├── PHASE2_DATABASE.md           ← Schema and data rules
│   ├── PHASE3_SOCKET.md             ← Real-time layer rules
│   ├── PHASE4_STATE_MACHINE.md      ← Trip lifecycle rules
│   └── PHASE5_REVENUE_SCALING.md    ← Business + growth rules
```

### Non-Negotiable Contribution Rules

```
✅ All business logic belongs in the backend
✅ Frontend changes must not alter existing design, layout, or color scheme
✅ All trip status changes must go through rideStateMachine.ts
✅ All money operations must use atomic DB transactions
✅ Socket events emit ONLY after DB confirms the change
✅ Every PR must include tests for the changed behavior
```

---

## 📄 License

This project is private and proprietary to D-Drive.

---

<div align="center">

**Built with strict architecture · Designed for scale · Engineered for reliability**

<br/>

[![Phase 1](https://img.shields.io/badge/Phase%201-Architecture-black?style=flat-square)](docs/phases/PHASE1_ARCHITECTURE.md)
[![Phase 2](https://img.shields.io/badge/Phase%202-Database-47A248?style=flat-square)](docs/phases/PHASE2_DATABASE.md)
[![Phase 3](https://img.shields.io/badge/Phase%203-Socket-010101?style=flat-square)](docs/phases/PHASE3_SOCKET.md)
[![Phase 4](https://img.shields.io/badge/Phase%204-StateMachine-orange?style=flat-square)](docs/phases/PHASE4_STATE_MACHINE.md)
[![Phase 5](https://img.shields.io/badge/Phase%205-Revenue%20%26%20Scale-DC382D?style=flat-square)](docs/phases/PHASE5_REVENUE_SCALING.md)

<br/>

*D-Drive — Stable · Secure · Real-Time · Profitable · Scalable*

</div>
