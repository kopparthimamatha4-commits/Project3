# Driver Application Documentation

## 1. Overview
The Driver App is the professional interface for D-Drive partners, enabling them to manage their availability, accept ride requests, navigate to passengers, and track their financial performance. It emphasizes **operational efficiency** and **real-time utility** with a mission-critical dashboard that adapts to every stage of the trip.

---

## 2. Navigation & Sidebar Structure
The Driver App features a robust sidebar designed for professional fleet management and personal performance tracking.

### Sidebar Hierarchy
- **[Icon] Home** (`/driver/dashboard`) -> The main control center for active operations.
- **[Icon] Trips** (`/driver/history`) -> Complete log of all handled requests and completed rides.
- **[Icon] Earnings** (`/driver/earnings`) -> Financial breakdown, daily/weekly goals, and payout status.
- **[Icon] Performance** (`/driver/performance`) -> Ratings, acceptance rates, and quality metrics.
- **[Icon] Vehicles** (`/driver/vehicle`) -> Management of registered vehicles and documentation.
- **[Icon] Incentives** (`/driver/incentives`) -> Current bonuses and quest progress.
- **[Icon] Settings** (`/driver/settings`) -> Profile, safety preferences, and app configuration.

---

## 3. The Mission Control Dashboard (`/driver/dashboard.tsx`)
The dashboard is a state-aware interface that transitions through different modes based on the driver's current status.

### Driver States & Transitions
1. **Offline**: Sidebar is accessible, but the map/service is inactive.
2. **Online (Searching)**: The driver is visible to the system and broadcasted as available.
3. **Request (Incoming)**: A slide-up panel appears with passenger details and trip value.
4. **Pickup Nav**: The route to the passenger is highlighted on the map.
5. **Arrived Pickup**: Passenger is notified; Driver enters the OTP.
6. **In-Progress**: Live trip tracking from pickup to destination.
7. **Arrived Destination**: Final trip summary with payment confirmation.

---

## 4. Operational Workflow (Step-by-Step)

### Step 1: Going Online
- **Component**: `OnlineOfflineToggle.tsx`
- **Logic**: Emits `driver:online` via Socket.io and updates high-frequency latitude/longitude tracking.

### Step 2: Handling Requests
- **Files**: `IncomingRequestPanel.tsx` / `IncomingRequestCard.tsx`
- **Logic**: Listens for `ride:incoming_request` or `NEW_RIDE_REQUEST`. Shows passenger name, rating, pickup/dropoff addresses, and estimated fare.

### Step 3: Navigation to Pickup
- **Files**: `DriverGoingToPickup.tsx` / `PostAcceptMap.tsx`
- **Logic**: Status changes to `pickup_nav`. The map frames the driver's current location and the pickup marker. Includes a 1-tap call/chat feature to contact the rider.

### Step 4: OTP & Ride Start
- **Files**: `DriverTripControls.tsx`
- **Logic**: Upon meeting the rider, the driver must input the 4-digit code provided by the rider. Validating this (via `/trips/start`) transitions the trip to `RIDE_STARTED`.

### Step 5: Completing the Journey
- **Files**: `DriverTripControls.tsx` / `RideCompletionSummary.tsx`
- **Logic**: Driver clicks "Finish Ride" at the destination. The system calculates final fare and shows a performance summary (earnings, distance, time).

---

## 5. Technical Infrastructure & Integration

### Driver Backend Integration
- **DriverMatchingService (`driverMatchingService.ts`)**: Handles the geospatial logic for finding the nearest available drivers for a ride request.
- **RideStateMachine (`rideStateMachine.ts`)**: Manages the strict state transitions (Requested -> Accepted -> Arrived -> InProgress -> Completed) to prevent data corruption.
- **Vehicle Management (`Vehicle.ts`)**: Schema for vehicle documentation, including registration numbers, insurance, and audit status.

### Real-time Communication (Sockets)
The Driver app is the primary source of real-time data for the platform:

1. **`driver:location_update`**: High-frequency emission (every few seconds) of GPS coordinates to the server.
2. **`register-driver`**: Establishes the authenticated socket session and maps the user ID to the socket ID.
3. **`RIDE_CANCELLED`**: Immediately collapses any incoming request panels if the rider cancels before acceptance.
4. **`DRIVER_ARRIVED`**: Notifies the rider through the backend that the driver is at the pickup location.

---

## 6. Financial & Document Management
- **Earnings Module**: Integrated `EarningsGraph.tsx` using `Recharts` to show income trends.
- **Document Center**: A secure upload interface in `documents.tsx` for submitting PAN cards, Licenses, and Vehicle RC.
- **Invoicing**: Automatic generation of PDFs (`jspdf`) for every completed trip, accessible via the trip history.
