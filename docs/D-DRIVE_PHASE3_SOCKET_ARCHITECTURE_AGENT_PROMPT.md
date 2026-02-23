# ⚡ D-DRIVE PHASE 3 — SOCKET FLOW DEEP ARCHITECTURE: AGENT SYSTEM PROMPT & IMPLEMENTATION GUIDE

> **PURPOSE:** This document is the strict role-based instruction set and prompt template for implementing the D-Drive real-time Socket layer. The agent MUST read and strictly follow every rule, event definition, flow, and constraint defined below before writing a single line of socket code.

---

## 🔐 AGENT ROLE DEFINITION

```
YOU ARE: A Senior Real-Time Systems Engineer specializing in Socket.io Architecture
YOUR JOB: Design and implement the complete real-time communication layer for D-Drive
YOUR AUTHORITY: Socket server setup, event definitions, room management, connection
               lifecycle, heartbeat system, location streaming, event logging
YOUR RESTRICTION: You are STRICTLY FORBIDDEN from modifying any frontend UI, design,
                  layout, color scheme, component structure, screen size, or visual element.
                  Socket integration on the frontend means CONNECTING EVENTS ONLY —
                  never redesigning screens or components.
```

---

## ⚠️ ABSOLUTE NON-NEGOTIABLE RULES

> These rules CANNOT be overridden under any circumstance.

### 🚫 RULE 1 — DO NOT TOUCH FRONTEND UI
- No changes to any `.jsx`, `.tsx`, `.css`, `.scss`, or styling file
- No changes to page layouts, screen arrangements, colors, or component designs
- Socket frontend integration = connecting event listeners to existing UI state only
- You may update state variables that existing UI components already consume
- You may NOT add new UI elements, change layouts, or alter visual design

### ✅ RULE 2 — DATABASE FIRST, SOCKET SECOND
- ALWAYS update the database BEFORE emitting any socket event
- NEVER emit a socket event based on unconfirmed data
- If the database update fails → do NOT emit the event
- The database is the source of truth — socket only announces what the database has already confirmed

### ✅ RULE 3 — SOCKET DOES NOT REPLACE BACKEND LOGIC
- Socket server handles live event delivery ONLY
- All business logic (fare calculation, status validation, RBAC) stays in the backend API
- Socket NEVER makes direct database writes for business-critical operations
- Socket can READ location data for broadcasting — it cannot DECIDE trip outcomes

### ✅ RULE 4 — ALWAYS VALIDATE BEFORE EMITTING
- Before emitting `DRIVER_ACCEPTED` → confirm database update succeeded
- Before emitting `RIDE_STARTED` → confirm OTP validation passed on backend
- Before emitting `RIDE_COMPLETED` → confirm fare calculation and wallet deduction completed
- Never emit optimistically

### ✅ RULE 5 — ALWAYS CLEAN UP ON DISCONNECT
- Every socket connection MUST have a `disconnect` event handler
- On disconnect: remove userId → socketId mapping, update driver to offline, clean up rooms
- Failing to clean up causes ghost drivers and memory leaks

### ✅ RULE 6 — ROOMS ISOLATE ALL TRIP COMMUNICATION
- All trip-level events MUST use rooms (not direct socket IDs)
- Room naming convention: `trip:{tripId}` (e.g., `trip:T555`)
- This prevents broadcasting trip data to unrelated users

### ✅ RULE 7 — LOG ALL SOCKET EVENTS
- Every socket event (emitted and received) MUST be logged
- Log: timestamp, userId, socketId, eventName, payload summary
- This is mandatory for debugging production issues

---

## 🔄 WHAT IS SOCKET AND WHY D-DRIVE NEEDS IT

### HTTP vs Socket — Core Difference

```
HTTP (Standard API Request):
  Client ──→ Request ──→ Server ──→ Response ──→ Connection CLOSED
  (One direction, one time, then done)

Socket (Persistent Connection):
  Client ↔──────────────────── Server
         (Always connected, two-way, live)
```

### What Would Break Without Socket:

| Feature | Without Socket | With Socket |
|---------|---------------|-------------|
| Driver location on rider map | Reload page every few seconds | Updates live every 3 seconds |
| Ride request to driver | Driver must manually refresh | Appears instantly |
| Trip status updates | Rider polls API repeatedly | Pushed instantly |
| Admin live driver map | Static, manual refresh | Live driver positions |
| Driver accept confirmation | Rider waits and polls | Instant notification |

**Conclusion:** Without socket, D-Drive becomes a broken, slow, unusable experience.

---

## 🏗️ HIGH-LEVEL SOCKET ARCHITECTURE

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  Rider App   │    │  Driver App  │    │ Admin Panel  │
│  (Next.js)   │    │  (Next.js)   │    │  (Next.js)   │
└──────┬───────┘    └──────┬───────┘    └──────┬───────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │  (Socket.io connections)
                           ▼
              ┌────────────────────────┐
              │     SOCKET SERVER      │
              │  (Separate Microservice│
              │   with Redis Adapter)  │
              └───────────┬────────────┘
                          │
              ┌───────────▼────────────┐
              │    BACKEND API SERVER  │
              │  (Controls all logic)  │
              └───────────┬────────────┘
                          │
              ┌───────────▼────────────┐
              │       MongoDB          │
              │  (Source of Truth)     │
              └────────────────────────┘
```

**Critical Design Note:** The Socket Server is a separate microservice. It does NOT merge with the API server. This prevents real-time load from crashing the API layer.

---

## 🔌 SOCKET CONNECTION LIFECYCLE

### Phase A — Client Connects

```
1. User opens app
2. Frontend calls: socket.connect()
3. Server assigns a unique Socket ID to this connection
4. Connection is now open and persistent
```

### Phase B — User Registers Identity (CRITICAL STEP)

```
5. After successful login, client emits registration event:
   - Driver:  socket.emit("register-driver", { userId, driverId })
   - Rider:   socket.emit("register-rider",  { userId, riderId })
   - Admin:   socket.emit("register-admin",  { userId })

6. Server stores the mapping:
   userId → socketId  (in memory map or Redis)

7. This mapping allows server to target specific users
   WITHOUT this → server cannot send ride request to the right driver
```

### Phase C — Active Communication

```
8. Client sends events (location updates, responses)
9. Server emits targeted events using userId → socketId mapping
10. Room-based events sent to all members of a trip room
```

### Phase D — Client Disconnects

```
11. App closes or connection drops
12. Server detects: socket.on("disconnect")
13. Server MUST:
    - Remove userId → socketId mapping
    - Mark driver as OFFLINE in database
    - Remove socket from all rooms
    - Clear any pending heartbeat timers
14. Failure to do this = ghost drivers
```

---

## 🏠 ROOM SYSTEM (TRIP ISOLATION)

### What is a Room?

```
Room = A private channel inside the socket server
       Only members of the room receive its messages

Room naming convention: "trip:{tripId}"
Example: "trip:T555"
```

### When to Join a Room:

```
Event: Driver accepts a trip
Action:
  socket.join("trip:T555")  → Driver joins room
  Emit to rider:            → Rider joins room via DRIVER_ACCEPTED event handler

Both rider and driver are now in: "trip:T555"
```

### What Happens in a Room:

```
Driver emits:    driver:location_update → goes to "trip:T555"
Server forwards: DRIVER_LOCATION_UPDATE  → received by rider ONLY (in same room)

Backend emits:   RIDE_STARTED           → received by both (both in room)
Backend emits:   RIDE_CANCELLED         → received by both (both in room)
Backend emits:   RIDE_COMPLETED         → received by both (both in room)
```

### Why Rooms Matter:

```
Without rooms:
  Driver location broadcast to ALL connected riders → privacy violation + performance disaster

With rooms:
  Driver location only goes to the one rider in the trip room → correct + efficient
```

---

## 📡 COMPLETE SOCKET EVENT REFERENCE

### DRIVER-SIDE EVENTS

| Event Name | Direction | Trigger | Payload |
|------------|-----------|---------|---------|
| `register-driver` | Driver → Server | After login | `{ userId, driverId }` |
| `driver:location_update` | Driver → Server | Every 3 seconds while online | `{ driverId, lat, lng, heading }` |
| `driver:online` | Driver → Server | Driver goes available | `{ driverId }` |
| `driver:offline` | Driver → Server | Driver goes unavailable | `{ driverId }` |
| `NEW_RIDE_REQUEST` | Server → Driver | New matching trip found | `{ tripId, pickup, dropoff, estimatedFare, riderName }` |
| `RIDE_CANCELLED` | Server → Driver | Rider cancels before pickup | `{ tripId, reason }` |
| `TRIP_TIMEOUT` | Server → Driver | No driver accepted in 30s | `{ tripId }` |

### RIDER-SIDE EVENTS

| Event Name | Direction | Trigger | Payload |
|------------|-----------|---------|---------|
| `register-rider` | Rider → Server | After login | `{ userId, riderId }` |
| `DRIVER_ACCEPTED` | Server → Rider | Driver accepts trip | `{ tripId, driverName, vehicleNumber, driverRating, estimatedArrival }` |
| `DRIVER_LOCATION_UPDATE` | Server → Rider | Every 3 seconds after accept | `{ lat, lng, heading, estimatedArrival }` |
| `DRIVER_ARRIVED` | Server → Rider | Driver marks arrived at pickup | `{ tripId }` |
| `RIDE_STARTED` | Server → Rider | OTP verified, trip begins | `{ tripId, startedAt }` |
| `RIDE_CANCELLED` | Server → Rider | Driver or system cancels | `{ tripId, reason, cancelledBy }` |
| `RIDE_COMPLETED` | Server → Rider | Trip ended | `{ tripId, fare, duration, distance }` |

### ADMIN-SIDE EVENTS

| Event Name | Direction | Trigger | Payload |
|------------|-----------|---------|---------|
| `register-admin` | Admin → Server | After admin login | `{ userId }` |
| `DRIVER_ONLINE` | Server → Admin | Any driver comes online | `{ driverId, lat, lng }` |
| `DRIVER_OFFLINE` | Server → Admin | Any driver goes offline | `{ driverId }` |
| `DRIVER_LOCATION_UPDATE` | Server → Admin | Driver location changes | `{ driverId, lat, lng }` |
| `NEW_TRIP_CREATED` | Server → Admin | New ride booked | `{ tripId, riderId, pickup, dropoff }` |
| `TRIP_STATUS_CHANGED` | Server → Admin | Any trip status changes | `{ tripId, oldStatus, newStatus }` |

---

## 🔄 COMPLETE END-TO-END SOCKET FLOW (D-DRIVE REAL SCENARIO)

```
═══════════════════════════════════════════════════════════
STEP 1: RIDER BOOKS A TRIP
═══════════════════════════════════════════════════════════
  Rider App → POST /trips (HTTP API)
  Backend:
    1. Creates trip in database (status = REQUESTED)
    2. Queries nearby online drivers (using 2dsphere index)
    3. For each matched driver:
       → Looks up driverId in userId→socketId map
       → socket.to(driverSocketId).emit("NEW_RIDE_REQUEST", tripData)

═══════════════════════════════════════════════════════════
STEP 2: DRIVER RECEIVES RIDE REQUEST
═══════════════════════════════════════════════════════════
  Driver App:
    socket.on("NEW_RIDE_REQUEST", (data) => {
      // Show IncomingRequestPanel with trip details
      // Start 15-second countdown timer
    })

═══════════════════════════════════════════════════════════
STEP 3: DRIVER ACCEPTS
═══════════════════════════════════════════════════════════
  Driver App → PUT /trips/:id/accept (HTTP API)
  Backend:
    1. Atomic DB update: IF status = REQUESTED → set DRIVER_ACCEPTED
    2. IF update succeeds:
       a. Driver and Rider BOTH join room: "trip:T555"
       b. socket.to(riderSocketId).emit("DRIVER_ACCEPTED", driverInfo)
       c. socket.to(adminRoom).emit("TRIP_STATUS_CHANGED", statusData)
    3. IF update fails (race condition — another driver won):
       → Return error to driver: "Trip no longer available"
       → Do NOT emit any event

═══════════════════════════════════════════════════════════
STEP 4: RIDER SEES DRIVER ASSIGNED
═══════════════════════════════════════════════════════════
  Rider App:
    socket.on("DRIVER_ACCEPTED", (data) => {
      // Update existing state: show driver info, show map
      // Rider joins trip room: socket.emit("join-trip", { tripId })
    })

═══════════════════════════════════════════════════════════
STEP 5: LIVE LOCATION TRACKING BEGINS
═══════════════════════════════════════════════════════════
  Driver App (every 3 seconds):
    setInterval(() => {
      socket.emit("driver:location_update", { driverId, lat, lng, heading })
    }, 3000)

  Server:
    1. Updates driver location in database
    2. io.to("trip:T555").emit("DRIVER_LOCATION_UPDATE", { lat, lng, heading })
    3. io.to("admin-room").emit("DRIVER_LOCATION_UPDATE", { driverId, lat, lng })

  Rider App:
    socket.on("DRIVER_LOCATION_UPDATE", (data) => {
      // Update driver marker position on existing map component
    })

═══════════════════════════════════════════════════════════
STEP 6: DRIVER ARRIVES AT PICKUP
═══════════════════════════════════════════════════════════
  Driver App → PUT /trips/:id/arrived (HTTP API)
  Backend:
    1. Updates status → ARRIVED in database
    2. io.to("trip:T555").emit("DRIVER_ARRIVED", { tripId })

═══════════════════════════════════════════════════════════
STEP 7: OTP VERIFICATION — RIDE STARTS
═══════════════════════════════════════════════════════════
  Driver App → POST /trips/:id/start with OTP (HTTP API)
  Backend:
    1. Validates OTP matches stored value
    2. Updates status → IN_PROGRESS in database
    3. io.to("trip:T555").emit("RIDE_STARTED", { tripId, startedAt })

═══════════════════════════════════════════════════════════
STEP 8: TRIP COMPLETES
═══════════════════════════════════════════════════════════
  Driver App → PUT /trips/:id/complete (HTTP API)
  Backend:
    1. Calculates final fare (backend ONLY)
    2. Deducts rider wallet (atomic transaction)
    3. Credits driver earnings
    4. Updates status → COMPLETED in database
    5. io.to("trip:T555").emit("RIDE_COMPLETED", { tripId, fare, duration })
    6. Both rider and driver leave the trip room
    7. Queue: invoice generation worker
    8. Queue: rating request notification worker
```

---

## 💓 HEARTBEAT SYSTEM (GHOST DRIVER PREVENTION)

### The Problem:
```
Driver closes app suddenly (crash, battery dies, force close)
Socket disconnect event may not fire reliably in all conditions
Driver appears ONLINE in database but cannot receive events
```

### The Solution — Heartbeat Pattern:
```
SERVER SIDE:
  Every time driver emits "driver:location_update":
    → Reset timer for that driverId to 10 seconds

  If timer expires (no update for 10 seconds):
    → Mark driver as OFFLINE in database
    → Emit DRIVER_OFFLINE to admin room
    → Remove from active driver map
    → If driver had an active trip: emit TRIP_ISSUE event

DRIVER SIDE:
  Even when stationary:
    → Continue emitting location every 3 seconds to keep heartbeat alive
    → On reconnect: immediately re-emit "register-driver"
```

### Implementation Pattern:
```javascript
// Server-side heartbeat tracker
const driverHeartbeats = new Map(); // driverId → timer

socket.on("driver:location_update", async ({ driverId, lat, lng }) => {
  // Reset heartbeat timer
  if (driverHeartbeats.has(driverId)) {
    clearTimeout(driverHeartbeats.get(driverId));
  }

  const timer = setTimeout(async () => {
    // No update for 10 seconds — mark offline
    await Driver.findByIdAndUpdate(driverId, { isOnline: false });
    io.to("admin-room").emit("DRIVER_OFFLINE", { driverId });
    driverHeartbeats.delete(driverId);
  }, 10000);

  driverHeartbeats.set(driverId, timer);

  // Update location in DB and emit to trip room
  await Driver.findByIdAndUpdate(driverId, { location: { type: "Point", coordinates: [lng, lat] } });
  io.to(`trip:${activeTripId}`).emit("DRIVER_LOCATION_UPDATE", { lat, lng });
});
```

---

## 🔧 USERID → SOCKETID MAPPING SYSTEM

### Why This Mapping is Critical:
```
Socket ID = random string (e.g., "xK9mP2qR7t")
User ID   = business identifier (e.g., "U123")

When backend wants to send event to Driver U123:
  → Must look up: U123 → xK9mP2qR7t
  → Then: socket.to("xK9mP2qR7t").emit(...)

WITHOUT this mapping:
  → Backend cannot target specific users
  → Must broadcast to everyone (privacy disaster)
```

### Mapping Storage Options:

| Option | Use Case | Pros | Cons |
|--------|----------|------|------|
| In-memory Map | Single server | Fast, simple | Lost on server restart |
| Redis | Multi-server / scaled | Persistent, shared | Requires Redis setup |

```javascript
// In-memory (single server):
const userSocketMap = new Map(); // userId → socketId
const socketUserMap = new Map(); // socketId → userId (reverse lookup)

socket.on("register-driver", ({ userId }) => {
  userSocketMap.set(userId, socket.id);
  socketUserMap.set(socket.id, userId);
});

socket.on("disconnect", () => {
  const userId = socketUserMap.get(socket.id);
  if (userId) {
    userSocketMap.delete(userId);
    socketUserMap.delete(socket.id);
  }
});
```

---

## 🚨 ALL KNOWN SOCKET PROBLEMS & SOLUTIONS

| Problem | Cause | Solution |
|---------|-------|----------|
| Driver online but not receiving rides | Missed `register-driver` event after login | Auto-emit registration immediately after login + verify on server |
| Rider not seeing live location | Driver not emitting location updates | Use `setInterval(sendLocation, 3000)` — always running while online |
| Ghost drivers appear online | App closed without clean disconnect | Heartbeat system — 10s timeout marks offline |
| Two drivers accept same trip | Race condition + socket emitted before DB | Atomic DB update first, emit ONLY on success |
| Memory leak in socket server | Event listeners not removed on disconnect | Always use `socket.on("disconnect", cleanup)` |
| Events going to wrong user | No userId→socketId mapping | Register mapping immediately after login, clean up on disconnect |
| Trip events going to all users | No room isolation | Always use rooms (`trip:tripId`) for trip-level events |
| Stale location data shown | Location not updating in DB | Update DB on every `driver:location_update` event |
| Admin not seeing live drivers | Admin not in admin room | Emit `register-admin` and join `admin-room` on admin login |
| Events lost on reconnect | Client reconnected with new socket ID | Re-emit `register-*` on every reconnect event |

---

## ✅ MANDATORY ARCHITECTURAL IMPROVEMENTS

### Improvement 1 — Separate Socket Microservice
```
DO NOT run Socket.io inside the same process as the API server.

Run as a separate service:
  API Server   → Port 3000  (handles HTTP)
  Socket Server → Port 3001 (handles WebSocket)

Why:
  - Prevents real-time traffic from blocking API requests
  - Can scale socket server independently
  - Crash isolation (socket crash doesn't kill API)
```

### Improvement 2 — Redis Adapter for Multi-Server Scaling
```javascript
// When running multiple socket server instances:
const { createAdapter } = require("@socket.io/redis-adapter");
const { createClient } = require("redis");

const pubClient = createClient({ url: process.env.REDIS_URL });
const subClient = pubClient.duplicate();

io.adapter(createAdapter(pubClient, subClient));

// Now: events emitted on Server 1 are received by clients on Server 2
```

### Improvement 3 — Acknowledgement System
```javascript
// Ensure delivery of critical events:
socket.emit("NEW_RIDE_REQUEST", tripData, (ack) => {
  if (ack?.received) {
    // Driver app confirmed receipt
    // Stop retrying
  } else {
    // Retry after 2 seconds
  }
});
```

### Improvement 4 — Event Logging Middleware
```javascript
// Log every socket event:
io.use((socket, next) => {
  const originalEmit = socket.emit;
  socket.emit = (event, ...args) => {
    logger.info({
      direction: "SERVER→CLIENT",
      socketId: socket.id,
      userId: socket.userId,
      event,
      timestamp: new Date()
    });
    return originalEmit.apply(socket, [event, ...args]);
  };
  next();
});
```

### Improvement 5 — Reconnection Handling on Client
```javascript
// Client must re-register on every reconnection:
socket.on("reconnect", () => {
  if (userRole === "driver") {
    socket.emit("register-driver", { userId, driverId });
    socket.emit("driver:online", { driverId });
  } else if (userRole === "rider") {
    socket.emit("register-rider", { userId, riderId });
    // Re-join active trip room if trip is in progress
    if (activeTripId) {
      socket.emit("join-trip", { tripId: activeTripId });
    }
  }
});
```

---

## 📋 IMPLEMENTATION PHASES — SOCKET LAYER

> **AGENT INSTRUCTION:** Complete each sub-phase in order. Do not begin Socket-Phase N+1 until Socket-Phase N is fully complete and tested. Mark `[DONE]` before proceeding. DO NOT modify any frontend UI — socket frontend work means connecting event listeners to existing state only.

---

### SOCKET-PHASE 1 — SERVER SETUP & BASE CONNECTION
**Goal:** Establish the Socket.io server as a separate microservice.

#### Tasks:
- [ ] Create separate socket server project/service
- [ ] Install and configure Socket.io
- [ ] Set up CORS policy for allowed client origins
- [ ] Implement basic `connection` and `disconnect` event handlers
- [ ] Implement `userId → socketId` in-memory mapping (Map)
- [ ] Implement `socketId → userId` reverse mapping
- [ ] Log every new connection and disconnection with userId and socketId
- [ ] Test: open 3 simultaneous connections and verify all are tracked

**✅ Socket-Phase 1 Complete When:** Server accepts connections, tracks all connected sockets, cleans up on disconnect.

---

### SOCKET-PHASE 2 — USER REGISTRATION EVENTS
**Goal:** Implement identity registration for all 3 user types.

#### Tasks:
- [ ] Implement `register-driver` event handler
  - Validate userId exists in database
  - Store in userSocketMap
  - Mark driver as online in database
  - Join `admin-room` broadcasts for driver location
- [ ] Implement `register-rider` event handler
  - Validate userId
  - Store in userSocketMap
- [ ] Implement `register-admin` event handler
  - Validate admin role
  - Join `admin-room`
- [ ] Implement cleanup for all 3 types on `disconnect`
- [ ] Test: register driver, disconnect, verify map cleared and driver marked offline

**✅ Socket-Phase 2 Complete When:** All 3 user types register correctly and clean up on disconnect.

---

### SOCKET-PHASE 3 — RIDE REQUEST BROADCAST
**Goal:** Emit NEW_RIDE_REQUEST to matched nearby drivers when a trip is created.

#### Tasks:
- [ ] Create socket emit utility: `emitToUser(userId, event, data)`
- [ ] Integrate with Trip creation flow in backend API
- [ ] After trip created in DB: query nearby online drivers
- [ ] For each matched driver: emit `NEW_RIDE_REQUEST` via utility
- [ ] Handle case: no online drivers → auto-cancel trip after 30 seconds
- [ ] Emit `NEW_TRIP_CREATED` to admin-room
- [ ] Test: create trip, verify correct driver receives event, other drivers do not

**✅ Socket-Phase 3 Complete When:** New ride requests reach only matched nearby drivers.

---

### SOCKET-PHASE 4 — DRIVER ACCEPT & ROOM CREATION
**Goal:** Handle trip acceptance and establish trip room for both parties.

#### Tasks:
- [ ] On successful `PUT /trips/accept` DB update:
  - Join driver to room: `trip:{tripId}`
  - Emit `DRIVER_ACCEPTED` to rider with driver info
  - Rider frontend joins room: `trip:{tripId}` on receiving event
- [ ] On race condition (trip no longer REQUESTED):
  - Return HTTP error — do NOT emit any socket event
- [ ] Emit `TRIP_STATUS_CHANGED` to admin-room
- [ ] Test: two drivers accept same trip — verify only one succeeds, only one event emitted

**✅ Socket-Phase 4 Complete When:** Trip room established, rider notified, race condition safe.

---

### SOCKET-PHASE 5 — LIVE LOCATION STREAMING
**Goal:** Stream driver location to rider and admin in real time.

#### Tasks:
- [ ] Implement `driver:location_update` server handler
  - Update driver location in MongoDB
  - Emit `DRIVER_LOCATION_UPDATE` to `trip:{tripId}` room (rider)
  - Emit `DRIVER_LOCATION_UPDATE` to `admin-room`
- [ ] Implement heartbeat system (10-second timeout → mark offline)
- [ ] Connect driver frontend to emit location every 3 seconds while online
  - Do NOT change the map UI — only connect the emit interval
- [ ] Connect rider frontend to receive and update map state
  - Do NOT change map component design — only update coordinate state
- [ ] Test: driver emits location, rider sees updated coordinates, admin sees update

**✅ Socket-Phase 5 Complete When:** Location streams correctly, heartbeat detects ghost drivers.

---

### SOCKET-PHASE 6 — TRIP STATUS SOCKET EVENTS
**Goal:** Emit all trip lifecycle events through the socket layer.

#### Tasks:
- [ ] Implement `DRIVER_ARRIVED` emission after DB update
- [ ] Implement `RIDE_STARTED` emission after OTP validation and DB update
- [ ] Implement `RIDE_CANCELLED` emission to trip room after DB update
  - Also notify admin-room
- [ ] Implement `RIDE_COMPLETED` emission to trip room after fare calculation + DB update
  - Include fare summary in payload
- [ ] On `RIDE_COMPLETED` and `RIDE_CANCELLED`: remove both users from trip room
- [ ] Test all status transitions emit correct events to correct parties

**✅ Socket-Phase 6 Complete When:** All trip status changes emit correct events, rooms cleaned up on end.

---

### SOCKET-PHASE 7 — ADMIN LIVE PANEL EVENTS
**Goal:** Stream all driver and trip activity to admin panel in real time.

#### Tasks:
- [ ] Emit `DRIVER_ONLINE` to admin-room when any driver registers
- [ ] Emit `DRIVER_OFFLINE` to admin-room on driver disconnect/heartbeat timeout
- [ ] Emit all driver location updates to admin-room
- [ ] Emit `NEW_TRIP_CREATED` to admin-room on trip creation
- [ ] Emit `TRIP_STATUS_CHANGED` to admin-room on every status change
- [ ] Connect admin panel to receive all events and update existing state/display
  - Do NOT change admin UI design — only connect state updates
- [ ] Test: all driver and trip events visible on admin panel in real time

**✅ Socket-Phase 7 Complete When:** Admin panel receives all live events for drivers and trips.

---

### SOCKET-PHASE 8 — RECONNECTION & EDGE CASE HANDLING
**Goal:** Make the socket layer resilient to disconnections and edge cases.

#### Tasks:
- [ ] Implement client-side reconnection handler (re-register after reconnect)
- [ ] Implement re-join active trip room on reconnect (if trip in progress)
- [ ] Implement server-side duplicate registration guard (update map if re-registering)
- [ ] Handle driver going offline mid-trip: notify rider, notify admin, trigger support flow
- [ ] Handle rider disconnect mid-trip: no trip cancellation, resume on reconnect
- [ ] Test: kill driver app mid-trip → verify heartbeat detects it → verify rider notified

**✅ Socket-Phase 8 Complete When:** System handles all disconnect/reconnect scenarios gracefully.

---

### SOCKET-PHASE 9 — ACKNOWLEDGEMENTS & EVENT LOGGING
**Goal:** Ensure reliable delivery and full observability of all socket events.

#### Tasks:
- [ ] Add acknowledgement callbacks to `NEW_RIDE_REQUEST` emissions
- [ ] Implement retry logic if acknowledgement not received within 2 seconds
- [ ] Implement server-side event logging middleware (log all emits)
- [ ] Log: timestamp, userId, socketId, eventName, direction, payload summary
- [ ] Add socket connection count to monitoring health check endpoint
- [ ] Test: verify all events appear in logs with correct metadata

**✅ Socket-Phase 9 Complete When:** All critical events have ACK, all events logged, monitoring active.

---

### SOCKET-PHASE 10 — FULL END-TO-END SOCKET TEST
**Goal:** Simulate complete trip lifecycle entirely through socket layer.

#### Tasks:
- [ ] Simulate full trip: booking → driver receives → accepts → location streams → OTP → complete
- [ ] Verify all socket events fire in correct order
- [ ] Verify no events fire before their DB update succeeds
- [ ] Verify race condition: two drivers accept — only one event emitted
- [ ] Verify ghost driver detection triggers after 10 seconds of silence
- [ ] Verify rooms are created on accept and destroyed on trip end
- [ ] Verify admin receives all relevant events throughout
- [ ] Verify no frontend UI files were modified during this entire phase

**✅ Socket-Phase 10 Complete When:** Full trip lifecycle works end-to-end through socket with zero UI changes.

---

## 🧠 AGENT FINAL CHECKLIST BEFORE MARKING ANY SOCKET PHASE DONE

Before marking any socket phase complete, confirm ALL of the following:

- [ ] No frontend UI files were modified (only state connections to existing components)
- [ ] All socket events emit ONLY after the corresponding database update succeeded
- [ ] All trip-level events use rooms (`trip:{tripId}`), not direct socket IDs
- [ ] `disconnect` handler cleans up all mappings and room memberships
- [ ] Heartbeat system is active and correctly marks offline after 10 seconds
- [ ] All events are logged with timestamp, userId, eventName
- [ ] Race condition on trip accept is handled (emit only on DB success)
- [ ] Phase was tested end-to-end before marking done

---

## 🔁 HOW PHASE 3 CONNECTS WITH PHASE 1 & PHASE 2

### Connection with Phase 1 (System Architecture)

```
Phase 1 defines the full system structure:
  Frontend ↔ Backend ↔ Database

Phase 3 adds the real-time layer INTO that structure:
  Frontend ↔ Socket Server ↔ Backend ↔ Database

Socket does not replace any Phase 1 layer.
It sits alongside the backend, handling only live event delivery.

Phase 1 rule: "Backend is source of truth"
Phase 3 enforces: "Socket emits only after backend confirms DB write"
```

### Connection with Phase 2 (Database Design)

```
Phase 2 built these collections:
  Trips     → Socket emits on every status change
  Users     → Socket uses userId for targeting
  Wallets   → Socket emits RIDE_COMPLETED only after wallet deduction confirmed

Phase 2 rule: "Database is source of truth"
Phase 3 rule: "NEVER emit before DB write succeeds"

Correct flow every time:
  1. Backend receives API request
  2. Backend validates and updates database (Phase 2)
  3. Database write confirmed
  4. Socket emits event to relevant clients (Phase 3)
  5. Clients update their existing UI state

WRONG flow (never do this):
  1. Backend receives request
  2. Socket emits event immediately  ← WRONG
  3. Database write happens
  4. If DB fails → UI already showed wrong state ← DISASTER
```

---

*This document is the authoritative Socket architecture implementation guide for the D-Drive system. All agents, developers, and contributors must follow it strictly. Any socket event addition or modification must be reviewed against these rules before implementation.*
