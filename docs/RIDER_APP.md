# Rider Application Documentation

## 1. Overview
The Rider App is the customer-facing interface of D-Drive, designed for seamless ride booking, tracking, and management. It prioritizes a **premium user experience** with simplified navigation, real-time feedback, and high-fidelity map integration.

---

## 2. Navigation & Sidebar Structure
The Rider app uses a dual-navigation approach: a persistent **Sidebar** for desktop users and a **Bottom Navigation Bar** for mobile users to ensure maximum usability across devices.

### Sidebar Hierarchy (Desktop)
- **[Icon] Home** (`/rider/dashboard`) -> Main booking interface and active trip tracker.
- **[Icon] My Rides** (`/rider/rides`) -> History of completed and cancelled bookings.
- **[Icon] Wallet** (`/rider/wallet`) -> Balance management, transaction history, and payment methods.
- **[Icon] Documents** (`/rider/documents`) -> User verification and identification documents.
- **[Icon] Help & Support** (`/rider/support`) -> Support tickets, FAQs, and live chat.
- **[Icon] Settings** (`/rider/settings`) -> Profile management, security, and app preferences.

### Bottom Navigation (Mobile)
- **Home**: Quick access to booking.
- **Rides**: Recent trip history.
- **Wallet**: Payment status.
- **Support**: Instant help.

---

## 3. Core Page Breakdown

### A. Dashboard & Booking Heart (`/rider/dashboard.tsx`)
The central hub for the entire application. It manages the complex state machine of a ride lifecycle.

#### UI Components
- **MapContainer**: A high-performance map that switches between "Idle", "Preview", "Finding", and "Live Tracking" modes.
- **MobileHome / DesktopBookingFlow**: Adaptive interfaces for starting a new request.
- **OnboardingStatusCard**: Shows the user's progress through the platform's initial setup.

---

### B. Activity & Trip History (`/rider/activity.tsx` & `/rider/rides.tsx`)
Detailed access to the rider's journey log.

#### Features
- **Trip Statistics**: Summary of total distance, rides, and spend.
- **Review System**: Ability to view past ratings given to drivers.
- **Invoice Downloads**: Detailed fare breakdowns for tax and reimbursement purposes.

---

### C. Wallet & Payments (`/rider/wallet.tsx`)
Financial management for the rider.

#### Components
- **Balance Card**: Quick view of available credits.
- **Transaction List**: Real-time log of every fare payment and top-up.
- **Payment Method Manager**: Integration for credit cards and digital wallets.

---

## 4. The Request-to-Ride Workflow (Step-by-Step)

The booking flow is a multi-state process coordinated between the **Frontend React state** and the **Backend TripService**.

### Step 1: Destination Selection
- **Files**: `MobileLocationSelection.tsx` / `DesktopBookingFlow.tsx`
- **Logic**: Uses `resolveCoordinates` to convert address strings into precise `lat/lng` via the `/locations/search` API.

### Step 2: Fare Estimation & Vehicle Selection
- **Files**: `FareEstimateCard.tsx` / `RideTypeSelector.tsx`
- **Logic**: Calls `/trips/estimate` and `/trips/quote` to get real-time pricing based on distance and traffic.

### Step 3: Finding Nearby Drivers
- **Files**: `FindingDriversPanel.tsx` / `MobileSearching.tsx`
- **Logic**: Creates a trip record (`POST /trips`) with status `REQUESTED`. The backend emits `NEW_RIDE_REQUEST` to drivers within a 15km radius.

### Step 4: Driver Assigned (The "Match" State)
- **Files**: `RiderDriverAssigned.tsx` / `PostAcceptMap.tsx`
- **Logic**: Once a driver accepts (`DRIVER_ACCEPTED`), the rider receives the driver's profile, vehicle details, and an **OTP**. The map initiates live tracking from the driver's location to the pickup point.

### Step 5: Trip In-Progress
- **Files**: `DesktopRideInProgress.tsx` / `MobileTracking.tsx`
- **Logic**: Changes to `RIDE_STARTED` status after OTP verification. The map switches to show the route from pickup to dropoff.

### Step 6: Completion & Feedback
- **Files**: `TripCompletedScreen.tsx` / `RatingModal.tsx`
- **Logic**: Status becomes `COMPLETED`. Rider is prompted to rate the driver and optionally add a tip.

---

## 5. Technical Infrastructure & Integration

### Frontend Stack
- **Core**: Next.js (React)
- **Styling**: Tailwind CSS with custom Glassmorphism tokens.
- **Real-time**: `socket.io-client` for persistent two-way communication.
- **Icons**: `Lucide-React` & `Iconly` premium sets.

### Backend Architecture (Coordination Layer)
- **TripService (`tripService.ts`)**: The orchestrator. It manages the Socket.io server logic, tracks driver locations, and controls the state transitions of every `Trip` document.
- **Schema Reference (`Trip.ts`)**:
    - `rider`: Reference to User.
    - `driver`: Reference to User (assigned after acceptance).
    - `pickup / dropoff`: Geolocation objects (coordinates + address).
    - `status`: State enum (REQUESTED, DRIVER_ACCEPTED, etc.).
    - `fareDetails`: Breakdown of distance, base fare, and total price.

### Real-time Communication (Sockets)
The Rider and Driver applications communicate through the central `TripService` using specific event rooms:

1. **`join-ride(rideId)`**: Syncs the frontend to a specific trip's event stream.
2. **`DRIVER_LOCATION_UPDATE`**: Received by the rider to update the driver's position on the map.
3. **`DRIVER_ACCEPTED`**: Triggers the UI transition from "Searching" to "Driver Assigned".
4. **`RIDE_STARTED`**: Confirms valid OTP submission and starts the journey tracking.

---

## 6. Security & Safety
- **OTP Verification**: A 4-digit security code generated by the rider app that MUST be entered by the driver to start the ride.
- **RoleGuard**: Enforces that only users with the `rider` role can access booking routes.
- **Safety Toolkit**: Integrated module for emergency SOS and real-time trip sharing.
