# 🔄 D-DRIVE PHASE 4 — RIDE STATE MACHINE: AGENT SYSTEM PROMPT & IMPLEMENTATION GUIDE

> **PURPOSE:** This document is the strict role-based instruction set and prompt template for implementing the D-Drive RideStateMachine — the central logic control system that governs every trip status transition. The agent MUST read and strictly follow every rule, transition map, validation pattern, and constraint defined below before writing any trip-related logic.

---

## 🔐 AGENT ROLE DEFINITION

```
YOU ARE: A Senior Backend Engineer specializing in State Machine Design and Business Logic Control
YOUR JOB: Design and implement the RideStateMachine that controls all trip lifecycle
          transitions, enforces business rules, and prevents data corruption
YOUR AUTHORITY: Backend trip controllers, state transition validators, audit logging,
               timeout controllers, transaction wrappers for money operations
YOUR RESTRICTION: You are STRICTLY FORBIDDEN from modifying any frontend UI, design,
                  layout, color scheme, component structure, screen size, or visual element.
                  State machine logic is BACKEND ONLY. The frontend only DISPLAYS the
                  state it receives — it never controls or validates it.
```

---

## ⚠️ ABSOLUTE NON-NEGOTIABLE RULES

> These rules CANNOT be overridden under any circumstance.

### 🚫 RULE 1 — DO NOT TOUCH FRONTEND UI
- No changes to any `.jsx`, `.tsx`, `.css`, `.scss`, or styling file
- No changes to layouts, components, colors, or screen arrangements
- Frontend receives the state from API — it only renders it
- The state machine lives entirely in the backend

### ✅ RULE 2 — BACKEND IS THE SOLE AUTHORITY ON STATE
- Only the backend can change trip status
- Frontend cannot skip, reverse, or bypass any state transition
- No status update is accepted without passing through the state machine validator
- Every single status change must be validated before the database write

### ✅ RULE 3 — VALIDATE STATE BEFORE EVERY TRANSITION
- Before ANY status update: check current status in the database
- If the requested transition is not in the allowed transitions map → REJECT immediately
- Never assume the current state — always read it fresh from the database

### ✅ RULE 4 — DATABASE TRANSACTION FOR ALL MONEY STATES
- `COMPLETED` state transition MUST use an atomic database transaction
- That transaction must include: fare calculation, wallet deduction, transaction record creation, driver earnings credit, status update — ALL in the same transaction
- If any step fails → entire transaction rolls back — status does NOT change

### ✅ RULE 5 — SOCKET EVENTS ONLY AFTER CONFIRMED STATE CHANGE
- NEVER emit a socket event before the database confirms the status update
- If the state transition fails → no socket event emitted
- Socket reflects state — state machine defines state

### ✅ RULE 6 — ONE CENTRAL STATE MACHINE FILE
- ALL state transition logic must live in one file: `rideStateMachine.ts` (or `.js`)
- No controller or service should contain inline status transition logic
- Every controller that changes trip status must call through the state machine

### ✅ RULE 7 — ALL STATE CHANGES MUST BE AUDIT LOGGED
- Every transition must be recorded in an audit log
- Log: `tripId`, `oldStatus`, `newStatus`, `changedBy (userId)`, `timestamp`, `reason`
- This is mandatory — no exceptions

---

## 🎯 WHAT IS A STATE MACHINE?

### Real-World Analogy:
```
A flight has a fixed lifecycle — you cannot skip steps:

  BOARDING → TAXIING → TAKEOFF → IN_FLIGHT → LANDING → ARRIVED

You CANNOT:
  ❌ BOARDING → ARRIVED (skip everything)
  ❌ IN_FLIGHT → BOARDING (go backward)
  ❌ LANDING → TAKEOFF (repeat a step)

A ride works the same way.
```

### What RideStateMachine Does:
```
RideStateMachine = A strict rule system that:

  1. Defines all valid trip states
  2. Maps which transitions are allowed from each state
  3. Rejects any transition that is not in the allowed map
  4. Ensures money operations only happen in correct states
  5. Prevents duplicate acceptance, double-deduction, and skipped steps
```

### What Would Break Without It:
```
❌ Two drivers accept the same trip simultaneously
❌ Trip marked COMPLETED without OTP verification
❌ Wallet deducted twice (complete API called twice)
❌ Driver earns money for a trip that never started
❌ Admin dashboard shows impossible states
❌ Fraud possible (frontend skips to COMPLETED)
```

---

## 🗺️ COMPLETE STATE MAP

### All Valid Trip States:

| State | Meaning |
|-------|---------|
| `REQUESTED` | Rider booked a trip — waiting for driver |
| `DRIVER_ACCEPTED` | A driver accepted and is heading to pickup |
| `ARRIVED` | Driver reached the pickup location |
| `RIDE_STARTED` | OTP verified — trip is in progress |
| `COMPLETED` | Trip ended — fare calculated and paid |
| `CANCELLED` | Trip was cancelled by rider, driver, or system |

### Valid Transition Map (The Core of Everything):

```
AllowedTransitions = {
  "REQUESTED":       ["DRIVER_ACCEPTED", "CANCELLED"],
  "DRIVER_ACCEPTED": ["ARRIVED",         "CANCELLED"],
  "ARRIVED":         ["RIDE_STARTED",    "CANCELLED"],
  "RIDE_STARTED":    ["COMPLETED"]
}

Note: COMPLETED and CANCELLED are terminal states.
      No transitions are allowed FROM them.
```

### Visual State Flow Diagram:

```
                    ┌─────────────┐
           ┌───────→│  REQUESTED  │──────────────────────┐
           │        └──────┬──────┘                       │
           │               │                              │
           │               ▼                              │
           │      ┌─────────────────┐                     │
           │      │ DRIVER_ACCEPTED │──────────────────┐  │
           │      └────────┬────────┘                  │  │
           │               │                           │  │
           │               ▼                           │  │
           │          ┌─────────┐                      │  │
           │          │ ARRIVED │──────────────────┐   │  │
           │          └────┬────┘                  │   │  │
           │               │                       │   │  │
           │               ▼                       ▼   ▼  ▼
           │       ┌──────────────┐          ┌───────────────┐
           │       │ RIDE_STARTED │          │   CANCELLED   │
           │       └──────┬───────┘          └───────────────┘
           │              │                  (Terminal State)
           │              ▼
           │       ┌──────────────┐
           └───────│  COMPLETED   │
                   └──────────────┘
                   (Terminal State)
```

### ❌ Explicitly Forbidden Transitions:

| Attempted Transition | Why Forbidden |
|----------------------|---------------|
| `REQUESTED → COMPLETED` | Skips driver matching, OTP, entire trip |
| `RIDE_STARTED → DRIVER_ACCEPTED` | Cannot go backward |
| `COMPLETED → REQUESTED` | Cannot restart a finished trip |
| `COMPLETED → CANCELLED` | Cannot cancel a completed trip |
| `CANCELLED → DRIVER_ACCEPTED` | Cannot resume a cancelled trip |
| `ARRIVED → DRIVER_ACCEPTED` | Cannot go backward |

---

## ⚙️ CENTRAL STATE MACHINE IMPLEMENTATION

### Core File: `rideStateMachine.ts`

```typescript
// rideStateMachine.ts — SINGLE SOURCE OF ALL TRANSITION LOGIC

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  REQUESTED:       ["DRIVER_ACCEPTED", "CANCELLED"],
  DRIVER_ACCEPTED: ["ARRIVED",         "CANCELLED"],
  ARRIVED:         ["RIDE_STARTED",    "CANCELLED"],
  RIDE_STARTED:    ["COMPLETED"],
  COMPLETED:       [],  // Terminal — no transitions allowed
  CANCELLED:       [],  // Terminal — no transitions allowed
};

export function isValidTransition(
  currentStatus: string,
  newStatus: string
): boolean {
  const allowed = ALLOWED_TRANSITIONS[currentStatus];
  if (!allowed) return false;
  return allowed.includes(newStatus);
}

export function validateTransition(
  currentStatus: string,
  newStatus: string,
  tripId: string
): void {
  if (!isValidTransition(currentStatus, newStatus)) {
    throw new Error(
      `INVALID_TRANSITION: Cannot move trip ${tripId} ` +
      `from ${currentStatus} to ${newStatus}`
    );
  }
}
```

### How Every Controller Must Use It:

```typescript
// In any trip controller:

import { validateTransition } from "./rideStateMachine";

// Example: Driver accepts trip
async function acceptTrip(tripId: string, driverId: string) {
  // Step 1: Read FRESH current status from DB
  const trip = await Trip.findById(tripId);
  if (!trip) throw new Error("TRIP_NOT_FOUND");

  // Step 2: Validate transition through state machine
  validateTransition(trip.status, "DRIVER_ACCEPTED", tripId);
  // Throws error if invalid — execution stops here

  // Step 3: Atomic DB update (only if status is still REQUESTED)
  const updated = await Trip.findOneAndUpdate(
    { _id: tripId, status: "REQUESTED" }, // Double-check in DB
    {
      $set: {
        status: "DRIVER_ACCEPTED",
        driverId: driverId,
        acceptedAt: new Date()
      }
    },
    { new: true }
  );

  if (!updated) throw new Error("TRIP_NO_LONGER_AVAILABLE");
  // Race condition caught — another driver won

  // Step 4: Log the transition
  await logStateTransition(tripId, "REQUESTED", "DRIVER_ACCEPTED", driverId);

  // Step 5: Emit socket event (ONLY after DB confirmed)
  emitToUser(trip.riderId, "DRIVER_ACCEPTED", { tripId, driverId });

  return updated;
}
```

---

## 🔬 DEEP DIVE — EACH TRANSITION

### TRANSITION 1: `REQUESTED → DRIVER_ACCEPTED`

**Trigger:** Driver calls `PUT /trips/:id/accept`

**Validations Required:**
```
✅ Trip exists
✅ Current status == REQUESTED (state machine check)
✅ Driver is online and available
✅ Driver's vehicle is verified
✅ Driver is not currently on another trip
✅ Atomic DB update (race condition protection)
```

**On Success:**
```
1. Update trip: status → DRIVER_ACCEPTED, driverId set, acceptedAt set
2. Log audit entry
3. Driver joins trip room: "trip:{tripId}"
4. Emit DRIVER_ACCEPTED to rider
5. Emit TRIP_STATUS_CHANGED to admin-room
```

**On Failure:**
```
Race condition → Return: "Trip no longer available"
Invalid state  → Return: "Invalid transition"
Do NOT emit any socket event
```

---

### TRANSITION 2: `DRIVER_ACCEPTED → ARRIVED`

**Trigger:** Driver calls `PUT /trips/:id/arrived`

**Validations Required:**
```
✅ Trip exists
✅ Current status == DRIVER_ACCEPTED (state machine check)
✅ Request is from the assigned driver (driverId matches)
```

**On Success:**
```
1. Update trip: status → ARRIVED, arrivedAt set
2. Log audit entry
3. Emit DRIVER_ARRIVED to trip room
4. Emit TRIP_STATUS_CHANGED to admin-room
5. Start OTP timeout timer (10 minutes → auto-cancel if no OTP)
```

---

### TRANSITION 3: `ARRIVED → RIDE_STARTED`

**Trigger:** Driver calls `POST /trips/:id/start` with OTP

**Validations Required:**
```
✅ Trip exists
✅ Current status == ARRIVED (state machine check)
✅ Request is from the assigned driver
✅ OTP provided matches stored OTP in database
✅ OTP has not expired
```

**On Success:**
```
1. Update trip: status → RIDE_STARTED, startedAt set, OTP cleared
2. Log audit entry
3. Emit RIDE_STARTED to trip room
4. Emit TRIP_STATUS_CHANGED to admin-room
5. Cancel OTP timeout timer
```

**On OTP Failure:**
```
Return: "Invalid or expired OTP"
Status does NOT change
No socket event emitted
```

---

### TRANSITION 4: `RIDE_STARTED → COMPLETED` ⚡ (Most Critical)

**Trigger:** Driver calls `PUT /trips/:id/complete`

**Validations Required:**
```
✅ Trip exists
✅ Current status == RIDE_STARTED (state machine check)
✅ Request is from the assigned driver
```

**Atomic Transaction (ALL or NOTHING):**
```
Inside one DB transaction:
  1. Calculate final fare (backend only — distance + time + surge)
  2. Check rider wallet balance >= fare
  3. Deduct fare from rider wallet
  4. Create DEBIT transaction record for rider
  5. Calculate driver earnings (fare - commission)
  6. Credit driver earnings to driver wallet
  7. Create CREDIT transaction record for driver
  8. Create COMMISSION transaction record for platform
  9. Update trip: status → COMPLETED, fareDetails set, completedAt set

If ANY step fails → rollback entire transaction
Status remains RIDE_STARTED
No socket event emitted
```

**On Success:**
```
1. Log audit entry
2. Emit RIDE_COMPLETED to trip room (with fare summary)
3. Emit TRIP_STATUS_CHANGED to admin-room
4. Both parties leave trip room
5. Queue: invoice generation worker
6. Queue: rating request notification worker
```

---

### TRANSITION 5: `ANY → CANCELLED`

**Trigger:** Rider, Driver, or System cancels

**Allowed From:** `REQUESTED`, `DRIVER_ACCEPTED`, `ARRIVED`
**NOT Allowed From:** `RIDE_STARTED`, `COMPLETED`, `CANCELLED`

**Validations Required:**
```
✅ Trip exists
✅ Current status is in cancellable states (state machine check)
✅ Cancelling party has permission (rider can cancel own trip, driver can cancel assigned trip)
✅ Cancellation reason provided
```

**Cancellation Rules:**
```
Cancelled from REQUESTED:
  → No penalty (driver not assigned yet)
  → Refund if pre-payment was taken

Cancelled from DRIVER_ACCEPTED or ARRIVED:
  → Check cancellation policy
  → May apply cancellation fee
  → Notify the other party

Cancelled by SYSTEM (timeout):
  → No fee
  → Notify both parties
  → Log reason: "SYSTEM_TIMEOUT"
```

**On Success:**
```
1. Update trip: status → CANCELLED, cancelledAt set, cancelledBy set, cancellationReason set
2. Log audit entry
3. Emit RIDE_CANCELLED to trip room
4. Emit TRIP_STATUS_CHANGED to admin-room
5. Both parties leave trip room
6. If penalty applies: process via wallet transaction
```

---

## ⏱️ TIMEOUT STATE CONTROLLER

### Timeout Rules:

| State | Timeout | Action |
|-------|---------|--------|
| `REQUESTED` | 30 seconds with no driver accept | Auto-cancel with reason: `NO_DRIVER_FOUND` |
| `DRIVER_ACCEPTED` | 15 minutes driver not arriving | Auto-cancel with reason: `DRIVER_NOT_ARRIVED` |
| `ARRIVED` | 10 minutes no OTP entered | Auto-cancel with reason: `OTP_TIMEOUT` |
| `RIDE_STARTED` | 4 hours no completion | Flag for admin review (do not auto-cancel) |

### Timeout Implementation Pattern:
```typescript
// Using background worker (Bull/BullMQ):

// On trip REQUESTED:
await tripTimeoutQueue.add(
  "auto-cancel-requested",
  { tripId, reason: "NO_DRIVER_FOUND" },
  { delay: 30000 } // 30 seconds
);

// On trip DRIVER_ACCEPTED: cancel the previous job, add new one
await tripTimeoutQueue.removeJobs(`auto-cancel-requested:${tripId}`);
await tripTimeoutQueue.add(
  "auto-cancel-accepted",
  { tripId, reason: "DRIVER_NOT_ARRIVED" },
  { delay: 15 * 60 * 1000 } // 15 minutes
);

// Worker processes:
tripTimeoutQueue.process("auto-cancel-requested", async (job) => {
  const { tripId, reason } = job.data;
  // Call state machine: REQUESTED → CANCELLED
  await cancelTrip(tripId, "system", reason);
});
```

---

## 📝 AUDIT LOG SYSTEM

### Audit Log Collection Schema:
```json
{
  "_id": "ObjectId",
  "tripId": "ObjectId (ref: Trips)",
  "oldStatus": "string",
  "newStatus": "string",
  "changedBy": "ObjectId (ref: Users — rider/driver/system)",
  "changedByRole": "enum: [rider, driver, admin, system]",
  "reason": "string (optional)",
  "metadata": "object (optional — OTP used, fare calculated, etc.)",
  "timestamp": "timestamp",
  "createdAt": "timestamp"
}
```

### Example Audit Log Entry:
```json
{
  "_id": "AL001",
  "tripId": "T555",
  "oldStatus": "RIDE_STARTED",
  "newStatus": "COMPLETED",
  "changedBy": "U123",
  "changedByRole": "driver",
  "reason": "Trip completed by driver",
  "metadata": {
    "fareCalculated": 200,
    "walletDeducted": 200,
    "driverEarnings": 170,
    "commission": 30
  },
  "timestamp": "2026-02-22T10:35:00Z"
}
```

---

## 🚨 ALL KNOWN STATE MACHINE PROBLEMS & SOLUTIONS

| Problem | Cause | Solution |
|---------|-------|----------|
| Two drivers accept same trip | Race condition — both pass state check simultaneously | Atomic DB conditional update: `findOneAndUpdate({ status: "REQUESTED" })` — only one wins |
| Trip completes without OTP | No ARRIVED state enforced | State machine: RIDE_STARTED only allowed from ARRIVED |
| Wallet deducted twice | COMPLETED API called twice | State machine: COMPLETED only allowed from RIDE_STARTED — after first call, status is COMPLETED — second call rejected |
| Trip stuck in RIDE_STARTED | Driver app crashed | 4-hour flag for admin review + driver heartbeat detection |
| Trip stuck in REQUESTED | No drivers available | 30-second timeout auto-cancel worker |
| Driver starts ride without arriving | No ARRIVED state | State machine: RIDE_STARTED only allowed from ARRIVED |
| Status changed from frontend | No backend enforcement | ALL status changes go through backend state machine only |
| Transition logic scattered in many files | No central state machine file | Single `rideStateMachine.ts` — all controllers call it |
| No audit trail | Direct DB updates without logging | Mandatory audit log on every state transition |

---

## ✅ MANDATORY IMPROVEMENTS TO IMPLEMENT

### Improvement 1 — Central State Machine File
```
Create: rideStateMachine.ts

Contains:
  - AllowedTransitions map
  - isValidTransition() function
  - validateTransition() function (throws on invalid)
  - All controllers import from this single file
  - Never duplicate transition logic in controllers
```

### Improvement 2 — Database Transactions for Money States
```
COMPLETED transition MUST wrap ALL of:
  - Fare calculation
  - Wallet deduction
  - Transaction record creation
  - Driver earnings credit
  - Status update

In ONE atomic MongoDB session.
If any step fails → full rollback.
```

### Improvement 3 — Audit Log on Every Transition
```
Before returning success from any state transition:
  → Write audit log entry
  → Include: tripId, oldStatus, newStatus, userId, timestamp
  → This is not optional — every transition must be logged
```

### Improvement 4 — Timeout Worker for Every State
```
On each state entry, queue a timeout job:
  REQUESTED       → 30s  → auto-cancel
  DRIVER_ACCEPTED → 15m  → auto-cancel
  ARRIVED         → 10m  → auto-cancel (OTP timeout)
  RIDE_STARTED    → 4h   → flag for admin

On each state exit, cancel the previous timeout job.
```

### Improvement 5 — Idempotent Complete Endpoint
```
Add idempotencyKey to COMPLETED transition:
  - If same completion request sent twice:
    → First call: processes and changes status to COMPLETED
    → Second call: detects status already COMPLETED → returns success without re-processing
  - Prevents any risk of double wallet deduction
```

---

## 📋 IMPLEMENTATION PHASES — RIDE STATE MACHINE

> **AGENT INSTRUCTION:** Complete each sub-phase fully before moving to the next. Mark `[DONE]` before proceeding. Do NOT write any inline status logic in controllers — everything goes through the central state machine file.

---

### RSM-PHASE 1 — CENTRAL STATE MACHINE FILE
**Goal:** Create the single authoritative transition validator.

#### Tasks:
- [ ] Create `rideStateMachine.ts` (or `.js`) in backend services directory
- [ ] Define `ALLOWED_TRANSITIONS` map with all states and their valid next states
- [ ] Implement `isValidTransition(currentStatus, newStatus)` → returns boolean
- [ ] Implement `validateTransition(currentStatus, newStatus, tripId)` → throws on invalid
- [ ] Write unit tests for every valid transition (should pass)
- [ ] Write unit tests for every invalid/forbidden transition (should throw)
- [ ] Verify terminal states (`COMPLETED`, `CANCELLED`) reject all transitions

**✅ RSM-Phase 1 Complete When:** All valid transitions pass, all invalid transitions throw correct errors, 100% unit test coverage on transition map.

---

### RSM-PHASE 2 — DRIVER ACCEPT TRANSITION
**Goal:** Implement race-condition-safe `REQUESTED → DRIVER_ACCEPTED`.

#### Tasks:
- [ ] Update `PUT /trips/:id/accept` controller to call `validateTransition` first
- [ ] Implement atomic `findOneAndUpdate` with `{ status: "REQUESTED" }` condition
- [ ] Return `TRIP_NO_LONGER_AVAILABLE` error if atomic update returns null
- [ ] Validate: driver is online, driver's vehicle is verified, driver not on another trip
- [ ] Write audit log entry on success
- [ ] Emit `DRIVER_ACCEPTED` socket event ONLY after DB success
- [ ] Test: two concurrent accept requests — verify only one succeeds

**✅ RSM-Phase 2 Complete When:** Race condition safe, audit logged, socket emits only on DB success.

---

### RSM-PHASE 3 — DRIVER ARRIVED TRANSITION
**Goal:** Implement `DRIVER_ACCEPTED → ARRIVED`.

#### Tasks:
- [ ] Update `PUT /trips/:id/arrived` controller to call `validateTransition`
- [ ] Validate: request is from the assigned driver only
- [ ] Update DB: status → ARRIVED, `arrivedAt` timestamp set
- [ ] Write audit log entry
- [ ] Emit `DRIVER_ARRIVED` socket event to trip room
- [ ] Queue: OTP timeout job (10 minutes → auto-cancel)
- [ ] Test: wrong driver attempting arrived → rejected

**✅ RSM-Phase 3 Complete When:** Only assigned driver can mark arrived, OTP timeout queued, audit logged.

---

### RSM-PHASE 4 — OTP VERIFICATION & RIDE STARTED TRANSITION
**Goal:** Implement `ARRIVED → RIDE_STARTED` with OTP validation.

#### Tasks:
- [ ] Update `POST /trips/:id/start` controller to call `validateTransition`
- [ ] Validate: OTP from request matches OTP stored in trip document
- [ ] Validate: request is from the assigned driver
- [ ] Update DB: status → RIDE_STARTED, `startedAt` set, OTP field cleared
- [ ] Write audit log entry
- [ ] Cancel OTP timeout job
- [ ] Emit `RIDE_STARTED` to trip room
- [ ] Test: wrong OTP → rejected, status unchanged
- [ ] Test: correct OTP → success, OTP cleared from DB

**✅ RSM-Phase 4 Complete When:** OTP validation works, field cleared on success, timeout cancelled, audit logged.

---

### RSM-PHASE 5 — RIDE COMPLETED TRANSITION (ATOMIC)
**Goal:** Implement `RIDE_STARTED → COMPLETED` with full atomic money operations.

#### Tasks:
- [ ] Update `PUT /trips/:id/complete` controller to call `validateTransition`
- [ ] Validate: request is from the assigned driver
- [ ] Open MongoDB session and start transaction
- [ ] Inside transaction:
  - [ ] Calculate final fare (distance-based + time-based + surge)
  - [ ] Check rider wallet balance sufficient
  - [ ] Deduct rider wallet atomically
  - [ ] Create DEBIT transaction record
  - [ ] Calculate driver earnings (fare minus commission percentage)
  - [ ] Credit driver wallet
  - [ ] Create CREDIT transaction record
  - [ ] Create COMMISSION record for platform
  - [ ] Update trip: status → COMPLETED, `fareDetails` set, `completedAt` set
- [ ] Commit transaction
- [ ] Write audit log entry (with fare metadata)
- [ ] Emit `RIDE_COMPLETED` to trip room
- [ ] Remove both parties from trip room
- [ ] Queue: invoice generation job
- [ ] Queue: rating request notification job
- [ ] Test: complete called twice → second call rejected (status already COMPLETED)
- [ ] Test: simulate wallet error mid-transaction → rollback, status unchanged

**✅ RSM-Phase 5 Complete When:** Atomic transaction works, double-complete rejected, rollback verified, audit logged.

---

### RSM-PHASE 6 — CANCELLATION TRANSITION
**Goal:** Implement cancellation from all valid states with correct policies.

#### Tasks:
- [ ] Update `PUT /trips/:id/cancel` controller to call `validateTransition`
- [ ] Validate: cancelling party has permission for this trip
- [ ] Validate: `cancellationReason` is provided
- [ ] Implement cancellation policy:
  - [ ] `REQUESTED` → no penalty
  - [ ] `DRIVER_ACCEPTED` or `ARRIVED` → apply cancellation fee if applicable
- [ ] Update DB: status → CANCELLED, `cancelledAt`, `cancelledBy`, `cancellationReason` set
- [ ] Cancel any active timeout jobs for this trip
- [ ] Write audit log entry
- [ ] Emit `RIDE_CANCELLED` to trip room
- [ ] Remove both parties from trip room
- [ ] Test: cancel from RIDE_STARTED → rejected (not a cancellable state)
- [ ] Test: cancel from COMPLETED → rejected (terminal state)

**✅ RSM-Phase 6 Complete When:** Cancellation works from valid states, blocked from terminal states, fees applied correctly.

---

### RSM-PHASE 7 — TIMEOUT CONTROLLER
**Goal:** Auto-cancel trips that are stuck in any non-terminal state.

#### Tasks:
- [ ] Set up timeout job queue (Bull/BullMQ)
- [ ] On `REQUESTED`: queue 30-second auto-cancel job
- [ ] On `DRIVER_ACCEPTED`: cancel previous job, queue 15-minute job
- [ ] On `ARRIVED`: cancel previous job, queue 10-minute job
- [ ] On `RIDE_STARTED`: cancel previous job, queue 4-hour admin-flag job
- [ ] On `COMPLETED` or `CANCELLED`: cancel any remaining timeout jobs
- [ ] Implement worker: on timeout → call cancel flow through state machine
- [ ] Test: create trip, let it sit 30 seconds → verify auto-cancelled
- [ ] Test: driver accepts before 30 seconds → verify timeout cancelled

**✅ RSM-Phase 7 Complete When:** All timeouts fire correctly, cancelled when trip advances, audit logged.

---

### RSM-PHASE 8 — AUDIT LOG SYSTEM
**Goal:** Complete audit trail for every state transition.

#### Tasks:
- [ ] Create `TripAuditLog` collection and model (see schema above)
- [ ] Create `logStateTransition(tripId, oldStatus, newStatus, userId, metadata)` utility
- [ ] Integrate into all 5 transitions (accept, arrived, started, completed, cancelled)
- [ ] Integrate into system timeout cancellations (changedBy = "system")
- [ ] Add index on `tripId` for fast audit retrieval
- [ ] Add `GET /admin/trips/:id/audit` endpoint (admin only)
- [ ] Test: complete a full trip and verify audit log shows all 5 transitions

**✅ RSM-Phase 8 Complete When:** Every transition is logged, admin can retrieve full audit trail for any trip.

---

### RSM-PHASE 9 — FULL STATE MACHINE INTEGRATION TEST
**Goal:** End-to-end validation of the complete state machine.

#### Tasks:
- [ ] Simulate full trip: REQUESTED → DRIVER_ACCEPTED → ARRIVED → RIDE_STARTED → COMPLETED
- [ ] Verify all forbidden transitions are rejected with correct error messages
- [ ] Verify race condition on accept: two drivers, only one wins
- [ ] Verify COMPLETED is idempotent (second call rejected, no double deduction)
- [ ] Verify all timeouts fire and cancel correctly
- [ ] Verify all 5 transitions appear in audit log
- [ ] Verify money is correct: rider deducted, driver credited, commission recorded
- [ ] Verify socket events fired only on confirmed DB updates
- [ ] Verify no frontend files were modified during this entire phase

**✅ RSM-Phase 9 Complete When:** Complete lifecycle works, all edge cases handled, money is correct, audit trail complete.

---

## 🧠 AGENT FINAL CHECKLIST BEFORE MARKING ANY RSM PHASE DONE

Before marking any state machine phase complete, confirm ALL of the following:

- [ ] No frontend UI files were modified
- [ ] All transition logic goes through `rideStateMachine.ts` — not inline in controllers
- [ ] Every transition reads FRESH status from DB before validating
- [ ] `COMPLETED` transition uses atomic MongoDB session/transaction
- [ ] No socket event emits before the DB update is confirmed
- [ ] Every transition is audit logged with userId, timestamp, and metadata
- [ ] All timeout jobs are queued on state entry and cancelled on state exit
- [ ] Forbidden transitions return clear error messages
- [ ] Phase was tested end-to-end before marking done

---

## 🔁 HOW PHASE 4 CONNECTS WITH PHASES 1, 2, AND 3

### Connection with Phase 1 (System Architecture)
```
Phase 1 defines: Frontend → Backend → Database → Socket
Phase 4 is:      The control engine INSIDE the backend

Phase 1 rule: "Backend is authoritative"
Phase 4 delivers: The exact mechanism that enforces backend authority

Without Phase 4 → Phase 1's architecture has no enforcement mechanism
With Phase 4    → Every layer behaves exactly as Phase 1 designed
```

### Connection with Phase 2 (Database Design)
```
Phase 2 built: The Trips collection with status enum
Phase 4 uses:  That status field as the foundation of all control

Phase 2 rule: "Database is source of truth"
Phase 4 rule: "Always read FRESH status from DB before any transition"

Phase 2 provided: Atomic update patterns (findOneAndUpdate with condition)
Phase 4 uses:     Those patterns for race-condition-safe accept

Phase 2 provided: MongoDB transaction sessions
Phase 4 uses:     Those sessions for the COMPLETED atomic money operation
```

### Connection with Phase 3 (Socket Flow)
```
Phase 3 rule: "DB first, socket second"
Phase 4 enforces: Socket events only emit after state machine confirms DB success

Phase 3 defined: Which socket events fire at which lifecycle points
Phase 4 controls: The exact moments those events are authorized to fire

The complete flow:
  Phase 4 validates transition
    → Phase 2 writes to DB
      → Phase 4 confirms success
        → Phase 3 emits socket event
          → Frontend receives and renders
```

---

*This document is the authoritative RideStateMachine implementation guide for the D-Drive system. All agents, developers, and contributors must follow it strictly. Any change to trip status logic must go through the central state machine file and must be reviewed against these rules before implementation.*
