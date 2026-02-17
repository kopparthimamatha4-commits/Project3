# D-Drive Ride Lifecycle Implementation (Phases 7, 8, 9)

This document summarizes the technical implementation of the ride lifecycle following the state machine introduction. It covers OTP verification, ride start, completion, payment calculations, and cancellation logic.

## Phase 7: OTP & Ride Start

### Backend Implementation
- **TripService (`startRide`)**: 
    - Validates the 4-digit OTP provided by the driver.
    - Uses `RideStateMachine.transition` to move status from `DRIVER_ARRIVED` to `RIDE_STARTED`.
    - Records `otpMatched: true` and `startedAt` timestamp in the timeline.
- **TripController (`startRide`)**: Endpoint `POST /trips/:tripId/start` handles the request and returns the updated ride data.

### Frontend Implementation (Driver)
- **OTP Input**: Added a keypad interface for drivers to enter the rider's OTP upon arrival.
- **API Call**: Invokes the `/start` endpoint. On success, transitions local state to `in_progress`.
- **Location Tracking**: Continuous background emission of driver coordinates to the rider via Socket.IO.

### Frontend Implementation (Rider)
- **Real-time Sync**: Listens for `RIDE_STATUS_UPDATE`. On `RIDE_STARTED`, shifts view to `RIDE_IN_PROGRESS`.
- **Map Focus**: The map automatically adjusts to emphasize the route from current location to dropoff.

## Phase 8: Ride Completion & Payment

### Backend logic (`initiatePayment`)
- **Fare Calculation**: Calculates final fare (currently using estimate/frontend input).
- **Driver Earnings**: Automatically calculates and records driver earnings (80% of final fare).
- **Financial Records**:
    - Creates a `debit` transaction for the rider.
    - Creates a `credit` transaction for the driver.
    - Updates driver's lifetime statistics (total earnings, total trips).
- **State Transition**: Moves status to `RIDE_COMPLETED`.

### Payment Flow
- **Driver**: Clicks "Complete Ride" which triggers the payment initiation.
- **Rider**: Receives the completion event and sees a receipt/breakdown.
- **Cash/Online**: Supports multiple payment methods recorded in the trip document.

## Phase 9: Cancellation & Timeout

### Cancellation Logic (`cancelTrip`)
- **Authorization**: Ensures only the assigned rider or driver (or admin) can cancel.
- **Penalty System**:
    - **Rider**: If cancelling after driver arrival, a flat penalty of ₹50 is applied and recorded as a transaction.
    - **Driver**: Cancellation increments the driver's cancellation count in statistics.
- **Cleanup**: Automatically clears `currentRideId` for both users to allow booking new rides.

### Request Expiration (Timeout)
- **Automatic Timeout**: Added a 2-minute timer to `requestRide`.
- **State Transition**: If no driver accepts within 120 seconds, the ride status transitions to `EXPIRED` via the State Machine.
- **Cleanup**: Informs the rider and clears the booking state.

## Technical Summary

| Feature | Backend Tool | Socket Event | State Change |
|---------|--------------|--------------|--------------|
| **Start Ride** | `tripService.startRide` | `RIDE_STATUS_UPDATE` | `DRIVER_ARRIVED` → `RIDE_STARTED` |
| **Complete Ride** | `tripService.initiatePayment` | `RIDE_STATUS_UPDATE` | `RIDE_STARTED` → `RIDE_COMPLETED` |
| **Expire Ride** | `setTimeout` helper | `RIDE_STATUS_UPDATE` | `REQUESTED` → `EXPIRED` |
| **Cancel Ride** | `tripService.cancelTrip` | `RIDE_STATUS_UPDATE` | `ANY` → `CANCELLED` |

## Next Steps (Phase 10 & 11)
- **Review System**: Implement post-ride ratings for both riders and drivers.
- **Admin Dashboard**: Real-time monitoring of all active rides and disputes.
- **Wallet Integration**: Real-time balance updates based on ride transactions.
