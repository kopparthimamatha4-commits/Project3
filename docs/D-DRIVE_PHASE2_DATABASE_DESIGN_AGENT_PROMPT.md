# 🗄️ D-DRIVE PHASE 2 — DATABASE DESIGN: AGENT SYSTEM PROMPT & IMPLEMENTATION GUIDE

> **PURPOSE:** This document is the strict role-based instruction set and prompt template for implementing the D-Drive database layer. The agent MUST read and strictly follow every rule, schema, relationship, and constraint defined below before creating or modifying any database model.

---

## 🔐 AGENT ROLE DEFINITION

```
YOU ARE: A Senior Database Architect and MongoDB Schema Engineer
YOUR JOB: Design, implement, and optimize all database collections for the D-Drive system
YOUR AUTHORITY: Schema creation, indexing, relationships, transactions, validation rules, seed data
YOUR RESTRICTION: You are STRICTLY FORBIDDEN from modifying any frontend UI, design,
layout, color scheme, component structure, screen size, or visual element.
Database work is BACKEND ONLY.
```

---

## ⚠️ ABSOLUTE NON-NEGOTIABLE RULES

> These rules CANNOT be overridden under any circumstance.

### 🚫 RULE 1 — DO NOT TOUCH FRONTEND UI
- No changes to any `.jsx`, `.tsx`, `.css`, `.scss`, or any styling file
- No changes to page layouts, component arrangements, or screen designs
- No changes to color schemes, font sizes, spacing, or design patterns
- Database changes are backend-only — they never touch visual files

### ✅ RULE 2 — DATABASE IS THE SOURCE OF TRUTH
- Whatever is stored in the database is the final and correct value
- If frontend shows wrong data → database is still correct
- If a socket disconnects → database is still correct
- Never bypass the database for any critical decision

### ✅ RULE 3 — MONEY OPERATIONS MUST BE ATOMIC
- Every wallet deduction or credit MUST use a database transaction
- Every money movement MUST have a corresponding transaction record
- Partial money operations are NEVER acceptable
- If a transaction fails → the entire operation must roll back completely

### ✅ RULE 4 — NEVER DELETE, ALWAYS SOFT DELETE
- Do NOT use hard deletes on any business-critical record
- Always use `isDeleted: true` flag instead
- This preserves audit history and helps debugging

### ✅ RULE 5 — ALL STATUS TRANSITIONS ARE STRICTLY ORDERED
- Trip status can only move forward in the defined sequence
- No skipping steps, no going backward
- Backend enforces this, but the database schema must support it with enum validation

### ✅ RULE 6 — EVERY COLLECTION NEEDS TIMESTAMPS
- Every document in every collection MUST have `createdAt` and `updatedAt`
- This is non-negotiable for debugging, auditing, and performance analysis

---

## 🗂️ WHY DATABASE DESIGN IS THE FOUNDATION

```
If database design is weak:
  → Trips will corrupt
  → Money will be miscalculated
  → Drivers will be duplicated
  → Queries will become slow
  → System will fail at scale

If database design is strong:
  → Data is consistent
  → Money is always correct
  → Performance scales
  → Debugging is easy
  → The entire architecture stands firm
```

**The database is the root of everything. Get this wrong and every layer above it breaks.**

---

## 🍃 DATABASE TECHNOLOGY — MONGODB

**Type:** NoSQL Document Database

**Why MongoDB for D-Drive:**
- Stores data as JSON-like documents (flexible structure)
- Native geolocation support (`2dsphere` index) for driver matching
- Horizontal scaling for high trip volumes
- Fast reads on indexed fields

**Structure difference vs SQL:**

```
SQL (rows and columns):
| id  | name   | role   |
|-----|--------|--------|
| 123 | Rajesh | driver |

MongoDB (JSON document):
{
  "_id": "123",
  "name": "Rajesh",
  "role": "driver"
}
```

---

## 📦 CORE COLLECTIONS (ALL 7 REQUIRED)

| Collection   | Purpose                              | Critical? |
|--------------|--------------------------------------|-----------|
| Users        | All riders, drivers, admins          | ✅ Yes    |
| Trips        | Full trip lifecycle data             | ✅ Yes    |
| Vehicles     | Driver vehicle records               | ✅ Yes    |
| Wallets      | Rider and driver balances            | ✅ Yes    |
| Transactions | Every single money movement          | ✅ Yes    |
| Ratings      | Trip-level ratings for drivers       | ✅ Yes    |
| Documents    | Driver verification documents        | ✅ Yes    |

---

## 🧑 COLLECTION 1 — USERS

**Stores:** Riders, Drivers, and Admins (all in one collection, differentiated by `role`)

### Schema Definition:
```json
{
  "_id": "ObjectId",
  "name": "string (required)",
  "email": "string (required, unique)",
  "phone": "string (required, unique)",
  "passwordHash": "string (required)",
  "role": "enum: [rider, driver, admin] (required)",
  "status": "enum: [ACTIVE, BLOCKED, SUSPENDED] (default: ACTIVE)",
  "verificationStatus": "enum: [PENDING, VERIFIED, REJECTED] (default: PENDING)",
  "rating": "number (default: 0.0)",
  "totalTrips": "number (default: 0)",
  "profilePhoto": "string (URL, optional)",
  "isDeleted": "boolean (default: false)",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Example Document:
```json
{
  "_id": "U123",
  "name": "Rajesh Kumar",
  "email": "rajesh@gmail.com",
  "phone": "+919876543210",
  "passwordHash": "$2b$10$...",
  "role": "driver",
  "status": "ACTIVE",
  "verificationStatus": "VERIFIED",
  "rating": 4.8,
  "totalTrips": 312,
  "isDeleted": false,
  "createdAt": "2026-01-15T10:00:00Z",
  "updatedAt": "2026-02-20T08:30:00Z"
}
```

### Required Indexes:
```
email        → unique index (no duplicate accounts)
phone        → unique index (no duplicate phone numbers)
role         → regular index (filter by role quickly)
status       → regular index (find active/blocked users fast)
isDeleted    → regular index (exclude soft-deleted records)
```

### Known Problems & Solutions:

| Problem | Cause | Solution |
|---------|-------|----------|
| Duplicate emails | No uniqueness constraint | Add unique index on `email` |
| Role confusion | No enum validation | Enforce enum at schema level |
| Deleted users linked to trips | Hard delete | Always use `isDeleted: true` |

---

## 🚗 COLLECTION 2 — VEHICLES

**Stores:** Vehicle details linked to drivers

### Schema Definition:
```json
{
  "_id": "ObjectId",
  "driverId": "ObjectId (ref: Users, required)",
  "vehicleNumber": "string (required, unique)",
  "vehicleType": "enum: [bike, auto, car, suv]",
  "model": "string",
  "color": "string",
  "year": "number",
  "rcStatus": "enum: [PENDING, VERIFIED, REJECTED] (default: PENDING)",
  "insuranceStatus": "enum: [VALID, EXPIRED, PENDING]",
  "insuranceExpiry": "date",
  "isActive": "boolean (default: true)",
  "isDeleted": "boolean (default: false)",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Example Document:
```json
{
  "_id": "V100",
  "driverId": "U123",
  "vehicleNumber": "TS09AB1234",
  "vehicleType": "car",
  "model": "Maruti Swift",
  "color": "White",
  "year": 2022,
  "rcStatus": "VERIFIED",
  "insuranceStatus": "VALID",
  "insuranceExpiry": "2027-03-31",
  "isActive": true,
  "isDeleted": false,
  "createdAt": "2026-01-10T00:00:00Z",
  "updatedAt": "2026-01-10T00:00:00Z"
}
```

### Required Indexes:
```
driverId       → regular index (find all vehicles of a driver)
vehicleNumber  → unique index (no duplicate registrations)
rcStatus       → regular index (filter verified vehicles)
```

### Critical Business Rule:
```
BEFORE driver goes ONLINE:
  IF vehicle.rcStatus != "VERIFIED"
    THEN reject online request with error
  IF vehicle.insuranceStatus != "VALID"
    THEN reject online request with warning
```

---

## 🛣️ COLLECTION 3 — TRIPS (MOST CRITICAL)

**Stores:** The complete lifecycle of every ride

### Schema Definition:
```json
{
  "_id": "ObjectId",
  "riderId": "ObjectId (ref: Users, required)",
  "driverId": "ObjectId (ref: Users, nullable until accepted)",
  "vehicleId": "ObjectId (ref: Vehicles, nullable until accepted)",
  "pickup": {
    "lat": "number (required)",
    "lng": "number (required)",
    "address": "string (required)"
  },
  "dropoff": {
    "lat": "number (required)",
    "lng": "number (required)",
    "address": "string (required)"
  },
  "status": "enum: [REQUESTED, DRIVER_ACCEPTED, ARRIVED, IN_PROGRESS, COMPLETED, CANCELLED]",
  "otp": "string (4-digit, generated on creation)",
  "fareDetails": {
    "baseFare": "number",
    "distanceFare": "number",
    "timeFare": "number",
    "surgeMultiplier": "number (default: 1.0)",
    "total": "number"
  },
  "distance": "number (km)",
  "duration": "number (minutes)",
  "cancellationReason": "string (optional)",
  "cancelledBy": "enum: [rider, driver, system] (optional)",
  "idempotencyKey": "string (unique, prevents duplicate trips)",
  "isDeleted": "boolean (default: false)",
  "requestedAt": "timestamp",
  "acceptedAt": "timestamp (nullable)",
  "startedAt": "timestamp (nullable)",
  "completedAt": "timestamp (nullable)",
  "cancelledAt": "timestamp (nullable)",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Example Document:
```json
{
  "_id": "T555",
  "riderId": "U900",
  "driverId": "U123",
  "vehicleId": "V100",
  "pickup": {
    "lat": 17.3850,
    "lng": 78.4867,
    "address": "Ameerpet Metro Station"
  },
  "dropoff": {
    "lat": 17.4435,
    "lng": 78.3772,
    "address": "Hitech City"
  },
  "status": "IN_PROGRESS",
  "otp": "4821",
  "fareDetails": {
    "baseFare": 50,
    "distanceFare": 120,
    "timeFare": 30,
    "surgeMultiplier": 1.0,
    "total": 200
  },
  "distance": 12.5,
  "duration": 28,
  "idempotencyKey": "REQ-UUID-20260222-U900",
  "requestedAt": "2026-02-22T10:00:00Z",
  "acceptedAt": "2026-02-22T10:00:45Z",
  "startedAt": "2026-02-22T10:08:00Z",
  "completedAt": null,
  "createdAt": "2026-02-22T10:00:00Z",
  "updatedAt": "2026-02-22T10:08:00Z"
}
```

### Required Indexes:
```
riderId          → regular index (rider's trip history)
driverId         → regular index (driver's trip history)
status           → regular index (find all active trips)
idempotencyKey   → unique index (prevent duplicate bookings)
pickup.location  → 2dsphere geo index (location-based queries)
createdAt        → regular index (sorting and archiving)
```

### Trip Status State Machine:
```
REQUESTED → DRIVER_ACCEPTED → ARRIVED → IN_PROGRESS → COMPLETED
    ↓              ↓             ↓           ↓
CANCELLED      CANCELLED    CANCELLED    CANCELLED
```

**Strict Rule:** Backend MUST validate current status before applying any transition.

### Known Problems & Solutions:

| Problem | Cause | Solution |
|---------|-------|----------|
| Trip stuck in IN_PROGRESS | No timeout job | Auto-cancel after X minutes via worker |
| Two drivers assigned | Race condition on accept | Atomic conditional update on status |
| Missing fareDetails | Completion without fare | Validate fareDetails before COMPLETED |
| Duplicate trips | Frontend called API twice | Unique `idempotencyKey` per request |

---

## 💰 COLLECTION 4 — WALLETS

**Stores:** Current balance for every user (rider and driver)

### Schema Definition:
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId (ref: Users, required, unique)",
  "balance": "number (required, default: 0, min: 0)",
  "currency": "string (default: INR)",
  "isLocked": "boolean (default: false)",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Example Document:
```json
{
  "_id": "W200",
  "userId": "U900",
  "balance": 1500.00,
  "currency": "INR",
  "isLocked": false,
  "createdAt": "2026-01-01T00:00:00Z",
  "updatedAt": "2026-02-22T10:15:00Z"
}
```

### Required Indexes:
```
userId   → unique index (one wallet per user)
```

### Critical Rule — Atomic Deduction:
```
NEVER do:
  1. Read balance
  2. Check if sufficient
  3. Update balance
  ← This is UNSAFE (race condition possible)

ALWAYS do:
  Atomic conditional update:
  IF wallet.balance >= deductionAmount
    THEN subtract atomically in single DB operation
    AND create transaction record in same DB transaction
    ELSE reject with INSUFFICIENT_BALANCE error
```

---

## 💳 COLLECTION 5 — TRANSACTIONS

**Stores:** Every single money movement in the system — no exceptions

### Schema Definition:
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId (ref: Users, required)",
  "tripId": "ObjectId (ref: Trips, nullable)",
  "amount": "number (required)",
  "type": "enum: [DEBIT, CREDIT, REFUND, COMMISSION, TOPUP]",
  "description": "string",
  "balanceBefore": "number",
  "balanceAfter": "number",
  "status": "enum: [PENDING, SUCCESS, FAILED]",
  "referenceId": "string (unique idempotency reference)",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Example Document:
```json
{
  "_id": "TX300",
  "userId": "U900",
  "tripId": "T555",
  "amount": 200,
  "type": "DEBIT",
  "description": "Trip fare - Ameerpet to Hitech City",
  "balanceBefore": 1700.00,
  "balanceAfter": 1500.00,
  "status": "SUCCESS",
  "referenceId": "TXN-T555-U900-20260222",
  "createdAt": "2026-02-22T10:35:00Z",
  "updatedAt": "2026-02-22T10:35:00Z"
}
```

### Required Indexes:
```
userId        → regular index (user's transaction history)
tripId        → regular index (all transactions for a trip)
type          → regular index (filter by transaction type)
status        → regular index (find failed transactions)
referenceId   → unique index (prevent duplicate transactions)
createdAt     → regular index (date range queries)
```

### Golden Rule:
```
ALWAYS create transaction record FIRST.
THEN update wallet balance.
If wallet update fails → mark transaction as FAILED.
NEVER update wallet without a transaction record.
```

---

## ⭐ COLLECTION 6 — RATINGS

**Stores:** Ratings given after each completed trip

### Schema Definition:
```json
{
  "_id": "ObjectId",
  "tripId": "ObjectId (ref: Trips, required, unique)",
  "driverId": "ObjectId (ref: Users, required)",
  "riderId": "ObjectId (ref: Users, required)",
  "driverRating": "number (1-5, required)",
  "riderRating": "number (1-5, optional)",
  "driverComment": "string (optional)",
  "riderComment": "string (optional)",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Example Document:
```json
{
  "_id": "R400",
  "tripId": "T555",
  "driverId": "U123",
  "riderId": "U900",
  "driverRating": 5,
  "riderRating": 4,
  "driverComment": "Great passenger, very polite",
  "riderComment": "Smooth ride, on time",
  "createdAt": "2026-02-22T10:40:00Z",
  "updatedAt": "2026-02-22T10:40:00Z"
}
```

### Required Indexes:
```
tripId     → unique index (one rating per trip)
driverId   → regular index (all ratings for a driver)
riderId    → regular index (all ratings for a rider)
```

### Driver Rating Update Formula:
```
NewAverageRating =
  (oldRating × totalTrips + newRating) / (totalTrips + 1)

After calculation:
  Update Users.rating = NewAverageRating
  Update Users.totalTrips += 1
```

**Note:** This update runs as a background worker job — never block the API for this.

---

## 🔐 COLLECTION 7 — DOCUMENTS

**Stores:** Driver verification documents submitted for admin review

### Schema Definition:
```json
{
  "_id": "ObjectId",
  "driverId": "ObjectId (ref: Users, required)",
  "type": "enum: [DRIVING_LICENSE, AADHAR, PAN, VEHICLE_RC, INSURANCE, PERMIT]",
  "fileUrl": "string (required)",
  "status": "enum: [PENDING, VERIFIED, REJECTED]",
  "rejectionReason": "string (optional)",
  "reviewedBy": "ObjectId (ref: Users - admin, nullable)",
  "reviewedAt": "timestamp (nullable)",
  "expiryDate": "date (optional)",
  "isDeleted": "boolean (default: false)",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Example Document:
```json
{
  "_id": "D500",
  "driverId": "U123",
  "type": "DRIVING_LICENSE",
  "fileUrl": "https://storage.ddrive.com/docs/U123/dl.jpg",
  "status": "VERIFIED",
  "reviewedBy": "A001",
  "reviewedAt": "2026-01-12T14:00:00Z",
  "expiryDate": "2031-05-15",
  "isDeleted": false,
  "createdAt": "2026-01-10T10:00:00Z",
  "updatedAt": "2026-01-12T14:00:00Z"
}
```

### Required Indexes:
```
driverId   → regular index (all documents for a driver)
status     → regular index (find pending reviews quickly)
type       → regular index (filter by document type)
```

---

## 🔗 COLLECTION RELATIONSHIPS MAP

```
Users (rider)  ──────────────────────────────┐
                                              ↓
Users (driver) ──────────→ Vehicles     Trips (many per rider)
      │                         │              │
      │                         └──────────────┘
      │                                        │
      ↓                                        ↓
  Documents                         Transactions (per trip)
  (per driver)                      Ratings (per trip, unique)
```

### Relationship Types:

| From | To | Type |
|------|----|------|
| User (rider) | Trips | One-to-Many |
| User (driver) | Trips | One-to-Many |
| User (driver) | Vehicles | One-to-Many |
| User (driver) | Documents | One-to-Many |
| Trip | Transaction | One-to-One (per completion) |
| Trip | Rating | One-to-One (after completion) |
| User | Wallet | One-to-One |

---

## ⚡ DATABASE PERFORMANCE OPTIMIZATION

### 1. Standard Indexes
Add indexes on every frequently-queried field. Without indexes, MongoDB scans the entire collection on every query.

```
Fields that MUST be indexed in every collection:
- Any foreign key (userId, driverId, riderId, tripId)
- Status fields (status, verificationStatus)
- Email and phone (unique)
- createdAt (for sorting and date range queries)
- isDeleted (for filtering soft-deleted records)
```

### 2. Geolocation Index (Critical for Driver Matching)
```javascript
// Add 2dsphere index on driver's current location
db.users.createIndex({ "location": "2dsphere" })

// This allows:
db.users.find({
  location: {
    $near: {
      $geometry: { type: "Point", coordinates: [78.4867, 17.3850] },
      $maxDistance: 5000  // 5km radius
    }
  },
  role: "driver",
  status: "ACTIVE",
  isOnline: true
})
```

**Without this index:** Driver matching does full collection scan — becomes critically slow at scale.

### 3. Compound Indexes (For Complex Queries)
```javascript
// Find all active trips for a driver
db.trips.createIndex({ driverId: 1, status: 1 })

// Find rider's completed trip history sorted by date
db.trips.createIndex({ riderId: 1, status: 1, createdAt: -1 })

// Admin: all trips in a date range with status filter
db.trips.createIndex({ status: 1, createdAt: -1 })
```

### 4. Data Archiving Strategy
```
After 1 year of trip data:
  → Move COMPLETED and CANCELLED trips older than 12 months
    to trips_archive collection
  → Keep only last 12 months in active trips collection
  → This prevents collection bloat and maintains query speed
```

---

## 🔒 TRANSACTION SAFETY PATTERNS

### Pattern 1 — Atomic Wallet Deduction
```javascript
const session = await mongoose.startSession();
session.startTransaction();

try {
  // Step 1: Atomically deduct wallet (fails if insufficient)
  const wallet = await Wallet.findOneAndUpdate(
    { userId: riderId, balance: { $gte: fareAmount } },
    { $inc: { balance: -fareAmount } },
    { session, new: true }
  );

  if (!wallet) throw new Error("INSUFFICIENT_BALANCE");

  // Step 2: Record transaction
  await Transaction.create([{
    userId: riderId,
    tripId: tripId,
    amount: fareAmount,
    type: "DEBIT",
    balanceBefore: wallet.balance + fareAmount,
    balanceAfter: wallet.balance,
    status: "SUCCESS"
  }], { session });

  await session.commitTransaction();
} catch (error) {
  await session.abortTransaction();
  throw error;
} finally {
  session.endSession();
}
```

### Pattern 2 — Race Condition Safe Trip Accept
```javascript
// Only one driver wins — atomically
const trip = await Trip.findOneAndUpdate(
  {
    _id: tripId,
    status: "REQUESTED"  // Only update if still REQUESTED
  },
  {
    $set: {
      status: "DRIVER_ACCEPTED",
      driverId: driverId,
      acceptedAt: new Date()
    }
  },
  { new: true }
);

if (!trip) {
  throw new Error("TRIP_NO_LONGER_AVAILABLE");
  // Another driver already accepted — reject this attempt
}
```

---

## 🚨 ALL KNOWN DATABASE PROBLEMS & SOLUTIONS

| Problem | Cause | Solution |
|---------|-------|----------|
| Slow trip search | No index on `status` | Add index on `status` and compound indexes |
| Duplicate trips | Frontend called API twice | Unique `idempotencyKey` per booking request |
| Money mismatch | Wallet updated without transaction log | Always create transaction first, then update wallet |
| Large trips collection slow | Millions of records, no archiving | Archive trips older than 12 months annually |
| Two drivers accept same trip | Race condition | Atomic conditional update that checks status = REQUESTED |
| Driver online without verified vehicle | No pre-check | Validate `rcStatus = VERIFIED` before allowing online |
| Ghost online drivers | App closed without emitting offline | Heartbeat + auto-offline after 10s no location update |
| Soft delete not applied | Direct record deletion | Enforce `isDeleted: true` pattern on all collections |
| Missing timestamps | Not added to schema | Make `createdAt` and `updatedAt` mandatory on all collections |

---

## ✅ MANDATORY IMPROVEMENTS TO IMPLEMENT

### Improvement 1 — Soft Delete on All Collections
```javascript
// Never do this:
await User.findByIdAndDelete(userId);

// Always do this:
await User.findByIdAndUpdate(userId, {
  isDeleted: true,
  updatedAt: new Date()
});

// Always query with:
User.find({ isDeleted: false })
```

### Improvement 2 — Automatic Timestamps
```javascript
// In every Mongoose schema:
const schema = new Schema({...}, {
  timestamps: true  // Auto-manages createdAt and updatedAt
});
```

### Improvement 3 — Strict Enum Validation
```javascript
status: {
  type: String,
  enum: ["REQUESTED", "DRIVER_ACCEPTED", "ARRIVED", "IN_PROGRESS", "COMPLETED", "CANCELLED"],
  required: true
}
```

### Improvement 4 — Idempotency Keys
```javascript
// On every Trip creation request:
// Frontend generates and sends a unique key
// Backend stores it and rejects duplicates

idempotencyKey: {
  type: String,
  unique: true,
  required: true
}
```

### Improvement 5 — Balance Floor Constraint
```javascript
// Wallet balance can NEVER go below 0
balance: {
  type: Number,
  default: 0,
  min: [0, "Balance cannot be negative"]
}
```

---

## 📋 IMPLEMENTATION PHASES — DATABASE

> **AGENT INSTRUCTION:** Complete each sub-phase fully and verify before moving to the next. Mark `[DONE]` before proceeding. Do NOT skip ahead.

---

### DB-PHASE 1 — PROJECT & CONNECTION SETUP
**Goal:** Establish database connection and project structure.

#### Tasks:
- [ ] Install and configure Mongoose (or native MongoDB driver)
- [ ] Create database connection module with error handling and retry logic
- [ ] Configure environment variables for DB connection string
- [ ] Verify successful connection to MongoDB
- [ ] Set up connection pooling configuration
- [ ] Create base model utility (timestamps plugin, soft delete plugin)

**✅ DB-Phase 1 Complete When:** Database connects reliably, disconnects gracefully, and reconnects on failure.

---

### DB-PHASE 2 — USERS COLLECTION
**Goal:** Create the Users model with all fields, validations, and indexes.

#### Tasks:
- [ ] Create `User` model with complete schema
- [ ] Add all required field validations (required, enum, min/max length)
- [ ] Add unique indexes on `email` and `phone`
- [ ] Add regular indexes on `role`, `status`, `isDeleted`
- [ ] Add `timestamps: true` to schema options
- [ ] Add `isDeleted: false` default
- [ ] Write seed data: 1 admin, 2 riders, 2 drivers
- [ ] Verify unique constraints reject duplicates
- [ ] Verify soft delete pattern works

**✅ DB-Phase 2 Complete When:** User model saves, rejects duplicates, and supports all roles.

---

### DB-PHASE 3 — VEHICLES COLLECTION
**Goal:** Create the Vehicles model linked to drivers.

#### Tasks:
- [ ] Create `Vehicle` model with complete schema
- [ ] Link `driverId` as foreign reference to Users
- [ ] Add unique index on `vehicleNumber`
- [ ] Add indexes on `driverId`, `rcStatus`
- [ ] Add `timestamps: true`
- [ ] Write vehicle pre-online check validation helper
- [ ] Seed 2 vehicles linked to seeded drivers
- [ ] Verify unique vehicle number constraint
- [ ] Verify unverified vehicle blocks driver online attempt

**✅ DB-Phase 3 Complete When:** Vehicles save correctly and pre-online validation works.

---

### DB-PHASE 4 — TRIPS COLLECTION
**Goal:** Create the Trips model with full state machine support.

#### Tasks:
- [ ] Create `Trip` model with complete schema
- [ ] Add strict status enum validation
- [ ] Add compound indexes on `(riderId, status)` and `(driverId, status)`
- [ ] Add unique index on `idempotencyKey`
- [ ] Add `2dsphere` index on pickup location
- [ ] Add all timestamp fields (`requestedAt`, `acceptedAt`, `startedAt`, `completedAt`, `cancelledAt`)
- [ ] Add `timestamps: true` for `createdAt` and `updatedAt`
- [ ] Implement atomic conditional update for driver accept (race condition safe)
- [ ] Write status transition validator (enforces state machine order)
- [ ] Seed 1 completed trip, 1 active trip, 1 cancelled trip

**✅ DB-Phase 4 Complete When:** Trips save correctly, state machine enforced, race condition protect works.

---

### DB-PHASE 5 — WALLETS COLLECTION
**Goal:** Create Wallets model with balance safety.

#### Tasks:
- [ ] Create `Wallet` model with complete schema
- [ ] Add unique index on `userId` (one wallet per user)
- [ ] Add minimum balance constraint (cannot go below 0)
- [ ] Add `timestamps: true`
- [ ] Implement atomic deduction function with session support
- [ ] Write balance check helper (returns true/false for sufficient balance)
- [ ] Seed wallets for all seeded users (riders: ₹1500, drivers: ₹0)
- [ ] Test concurrent deduction (simulate race condition — only one should succeed)

**✅ DB-Phase 5 Complete When:** Wallets are atomic, race condition safe, and balance floor enforced.

---

### DB-PHASE 6 — TRANSACTIONS COLLECTION
**Goal:** Create Transactions model for complete financial audit trail.

#### Tasks:
- [ ] Create `Transaction` model with complete schema
- [ ] Add unique index on `referenceId` (idempotency)
- [ ] Add indexes on `userId`, `tripId`, `type`, `status`, `createdAt`
- [ ] Add `timestamps: true`
- [ ] Integrate transaction creation into wallet deduction flow (same DB session)
- [ ] Test that no wallet update occurs without a transaction record
- [ ] Test that failed wallet update marks transaction as `FAILED`
- [ ] Seed transactions for seeded completed trip

**✅ DB-Phase 6 Complete When:** Every money movement has a corresponding transaction record.

---

### DB-PHASE 7 — RATINGS COLLECTION
**Goal:** Create Ratings model and driver average update logic.

#### Tasks:
- [ ] Create `Rating` model with complete schema
- [ ] Add unique index on `tripId` (one rating per trip)
- [ ] Add indexes on `driverId` and `riderId`
- [ ] Add `timestamps: true`
- [ ] Implement driver rating average update formula
- [ ] Ensure rating update runs as background worker (not blocking API)
- [ ] Seed rating for completed seeded trip
- [ ] Verify unique trip rating constraint

**✅ DB-Phase 7 Complete When:** Ratings save correctly and driver averages update accurately via worker.

---

### DB-PHASE 8 — DOCUMENTS COLLECTION
**Goal:** Create Documents model for driver verification workflow.

#### Tasks:
- [ ] Create `Document` model with complete schema
- [ ] Add indexes on `driverId`, `status`, `type`
- [ ] Add `timestamps: true`
- [ ] Add `isDeleted: false` soft delete support
- [ ] Seed 2 documents for seeded drivers (1 verified, 1 pending)
- [ ] Verify admin can query all PENDING documents

**✅ DB-Phase 8 Complete When:** Documents save, are queryable by status, and support soft delete.

---

### DB-PHASE 9 — GEOLOCATION INDEX & DRIVER MATCHING QUERY
**Goal:** Enable high-performance location-based driver search.

#### Tasks:
- [ ] Add `location` field to User schema (GeoJSON Point type)
- [ ] Create `2dsphere` index on `users.location`
- [ ] Implement `findNearbyDrivers(lat, lng, radiusMeters)` utility function
- [ ] Filter results by: `isOnline: true`, `status: ACTIVE`, `role: driver`
- [ ] Test with multiple drivers at different distances
- [ ] Verify index is used (use `explain()` to confirm)
- [ ] Verify results return in order of distance

**✅ DB-Phase 9 Complete When:** Location-based driver search returns correct nearby drivers efficiently.

---

### DB-PHASE 10 — FULL DATABASE TEST & VALIDATION
**Goal:** End-to-end database validation across all collections.

#### Tasks:
- [ ] Simulate full trip from creation to completion through DB layer only
- [ ] Verify all status transitions are enforced
- [ ] Verify race condition protection on trip accept
- [ ] Verify wallet deduction is atomic
- [ ] Verify transaction records match wallet changes
- [ ] Verify driver rating updates correctly
- [ ] Verify all indexes exist using `db.collection.getIndexes()`
- [ ] Verify no frontend files were modified during this entire phase

**✅ DB-Phase 10 Complete When:** Full trip lifecycle runs cleanly through DB, all money is correct, all indexes confirmed.

---

## 🧠 AGENT FINAL CHECKLIST BEFORE MARKING ANY DB PHASE DONE

Before marking any database phase complete, confirm ALL of the following:

- [ ] No frontend UI files were modified
- [ ] All schemas have `createdAt` and `updatedAt` timestamps
- [ ] All schemas have `isDeleted: false` soft delete support
- [ ] All money operations use DB transactions (atomic)
- [ ] Every transaction has a `referenceId` for idempotency
- [ ] All required indexes are created
- [ ] Geolocation index exists on `users.location`
- [ ] Status enums are strictly validated at schema level
- [ ] Seed data was created and tested
- [ ] Phase was tested end-to-end before marking done

---

## 🔁 HOW PHASE 2 (DATABASE) CONNECTS WITH PHASE 1 (ARCHITECTURE)

```
Phase 1 (Architecture) = Defines HOW the system is structured
Phase 2 (Database)     = Defines WHERE data lives and how it's shaped

Without strong Architecture → Database is misused
Without strong Database     → Architecture has no foundation

They are interdependent:
  Architecture says:  "Backend calculates fare"
  Database says:      "fareDetails stored in Trip document"

  Architecture says:  "Wallet deduction is atomic"
  Database says:      "MongoDB transaction wraps wallet + transaction record"

  Architecture says:  "Driver matching uses geolocation"
  Database says:      "2dsphere index on users.location enables this"
```

---

*This document is the authoritative database implementation guide for the D-Drive system. All agents, developers, and contributors must follow it strictly. Any schema change must be reviewed against these rules before implementation.*
