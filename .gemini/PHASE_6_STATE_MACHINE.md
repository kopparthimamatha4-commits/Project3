# Phase 6 - Ride Status State Machine

## ✅ Implementation Complete

### 🎯 Objective
Maintain synchronized ride lifecycle across all apps with validated state transitions and timeline tracking.

---

## 🔄 State Machine Architecture

### Ride States

```
REQUESTED → Initial state when rider creates ride
DRIVER_ACCEPTED → Driver accepts the ride
DRIVER_ON_THE_WAY → Driver navigating to pickup
DRIVER_ARRIVED → Driver at pickup location
RIDE_STARTED → OTP verified, ride begins
ARRIVED_AT_DESTINATION → Driver at dropoff
RIDE_COMPLETED → Ride finished
PAYMENT_COMPLETED → Payment processed
CANCELLED → Ride cancelled by rider/driver
EXPIRED → No driver accepted within timeout
```

### Valid Transitions

```typescript
const VALID_TRANSITIONS = {
    'REQUESTED': ['DRIVER_ACCEPTED', 'EXPIRED', 'CANCELLED'],
    'DRIVER_ACCEPTED': ['DRIVER_ON_THE_WAY', 'CANCELLED'],
    'DRIVER_ON_THE_WAY': ['DRIVER_ARRIVED', 'CANCELLED'],
    'DRIVER_ARRIVED': ['RIDE_STARTED', 'CANCELLED'],
    'RIDE_STARTED': ['ARRIVED_AT_DESTINATION', 'CANCELLED'],
    'ARRIVED_AT_DESTINATION': ['RIDE_COMPLETED', 'CANCELLED'],
    'RIDE_COMPLETED': ['PAYMENT_COMPLETED'],
    'PAYMENT_COMPLETED': [],
    'CANCELLED': [],
    'EXPIRED': []
};
```

---

## 🏗️ Backend Implementation

### 1. Updated Trip Model

**File**: `packages/backend/src/models/Trip.ts`

**Added Timeline Interface:**
```typescript
export interface ITimeline {
    status: string;
    timestamp: Date;
    metadata?: any;
}
```

**Updated ITrip Interface:**
```typescript
export interface ITrip extends Document {
    // ... existing fields
    status:
    | 'REQUESTED'
    | 'DRIVER_ACCEPTED'
    | 'DRIVER_ON_THE_WAY'
    | 'DRIVER_ARRIVED'
    | 'RIDE_STARTED'
    | 'ARRIVED_AT_DESTINATION'
    | 'RIDE_COMPLETED'
    | 'PAYMENT_COMPLETED'
    | 'CANCELLED'
    | 'EXPIRED';
    
    // New fields
    finalFare?: number;
    actualDistance?: number;
    actualDuration?: number;
    cancellationReason?: string;
    cancellationPenalty?: number;
    cancelledAt?: Date;
    riderRating?: number;
    driverRating?: number;
    driverEarnings?: number;
    timeline: ITimeline[];
    // ... other fields
}
```

**Updated Schema:**
```typescript
const TripSchema = new Schema<ITrip>({
    // ... existing fields
    status: {
        type: String,
        enum: [
            'REQUESTED',
            'DRIVER_ACCEPTED',
            'DRIVER_ON_THE_WAY',
            'DRIVER_ARRIVED',
            'RIDE_STARTED',
            'ARRIVED_AT_DESTINATION',
            'RIDE_COMPLETED',
            'PAYMENT_COMPLETED',
            'CANCELLED',
            'EXPIRED'
        ],
        default: 'REQUESTED'
    },
    
    // Timeline tracking
    timeline: [{
        status: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        metadata: Schema.Types.Mixed
    }],
    
    // ... other fields
});

// New index for status queries
TripSchema.index({ status: 1, createdAt: -1 });
```

### 2. RideStateMachine Service

**File**: `packages/backend/src/services/rideStateMachine.ts`

```typescript
export class RideStateMachine {
    private static io: SocketIOServer | null = null;
    private static VALID_TRANSITIONS: Record<string, string[]> = { /* ... */ };

    /**
     * Set Socket.IO instance for real-time updates
     */
    static setSocket(socketIO: SocketIOServer) {
        this.io = socketIO;
        console.log('[StateMachine] Socket.IO instance set');
    }

    /**
     * Transition a ride to a new status
     */
    static async transition(
        rideId: string,
        newStatus: string,
        metadata?: any
    ): Promise<ITrip> {
        console.log('[StateMachine] ===== TRANSITION REQUESTED =====');
        console.log('[StateMachine] Ride ID:', rideId);
        console.log('[StateMachine] New Status:', newStatus);

        const ride = await Trip.findById(rideId).populate('rider', 'name email phone');
        if (!ride) throw new Error('Ride not found');

        const currentStatus = ride.status;

        // Validate transition
        if (!this.isValidTransition(currentStatus, newStatus)) {
            throw new Error(
                `Invalid transition from ${currentStatus} to ${newStatus}`
            );
        }

        // Update ride status
        ride.status = newStatus as any;

        // Add timeline entry
        if (!ride.timeline) ride.timeline = [];
        ride.timeline.push({
            status: newStatus,
            timestamp: new Date(),
            metadata
        });

        await ride.save();

        console.log('[StateMachine] Transition successful');

        // Emit real-time update
        this.emitStatusUpdate(ride);

        return ride;
    }

    /**
     * Check if a transition is valid
     */
    static isValidTransition(from: string, to: string): boolean {
        const validNextStates = this.VALID_TRANSITIONS[from] || [];
        return validNextStates.includes(to);
    }

    /**
     * Emit status update to all parties
     */
    static emitStatusUpdate(ride: ITrip) {
        if (!this.io) return;

        const roomId = `ride-${ride._id}`;
        const event = `RIDE_STATUS_${ride.status}`;

        // Emit generic status update
        this.io.to(roomId).emit('RIDE_STATUS_UPDATE', {
            rideId: ride._id,
            status: ride.status,
            timeline: ride.timeline,
            timestamp: new Date().toISOString()
        });

        // Emit specific status event
        this.io.to(roomId).emit(event, {
            ride: ride.toObject(),
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Helper methods
     */
    static isActiveState(status: string): boolean {
        const activeStates = [
            'REQUESTED', 'DRIVER_ACCEPTED', 'DRIVER_ON_THE_WAY',
            'DRIVER_ARRIVED', 'RIDE_STARTED', 'ARRIVED_AT_DESTINATION'
        ];
        return activeStates.includes(status);
    }

    static isTerminalState(status: string): boolean {
        const terminalStates = ['RIDE_COMPLETED', 'PAYMENT_COMPLETED', 'CANCELLED', 'EXPIRED'];
        return terminalStates.includes(status);
    }

    static getNextStates(currentStatus: string): string[] {
        return this.VALID_TRANSITIONS[currentStatus] || [];
    }
}
```

### 3. Updated tripService

**File**: `packages/backend/src/services/tripService.ts`

**Initialize Timeline on Ride Creation:**
```typescript
async requestRide(rideData: Partial<ITrip>): Promise<ITrip> {
    const newRide = new Trip({
        ...rideData,
        status: 'REQUESTED',
        otp: Math.floor(1000 + Math.random() * 9000).toString(),
        timeline: [{
            status: 'REQUESTED',
            timestamp: new Date(),
            metadata: { createdBy: rideData.rider }
        }],
        createdAt: new Date()
    });
    await newRide.save();
    // ...
}
```

**Use State Machine for Transitions:**
```typescript
async acceptRide(rideId: string, driverId: string, driverInfo: any): Promise<ITrip> {
    const ride = await Trip.findById(rideId);
    if (!ride) throw new Error('Ride not found');
    
    if (ride.status !== 'REQUESTED') {
        throw new Error('Ride not available for acceptance');
    }

    // Update ride with driver info
    ride.driver = new mongoose.Types.ObjectId(driverId);
    ride.driverInfo = driverInfo;
    await ride.save();

    // Use state machine for transition
    const { RideStateMachine } = await import('./rideStateMachine');
    const updatedRide = await RideStateMachine.transition(
        rideId,
        'DRIVER_ACCEPTED',
        { driverId, driverInfo, acceptedAt: new Date() }
    );

    // ... emit events
    return updatedRide;
}
```

### 4. Initialize State Machine

**File**: `packages/backend/src/index.ts`

```typescript
import { tripService } from './services/tripService';
import { RideStateMachine } from './services/rideStateMachine';

tripService.setSocket(io);
RideStateMachine.setSocket(io);
```

---

## 🎨 Frontend Implementation

### 1. Rider Dashboard Status Listener

**File**: `packages/frontend/src/pages/rider/dashboard.tsx`

```typescript
// Listen for ride status updates from state machine
socket.on('RIDE_STATUS_UPDATE', (data: any) => {
    console.log('[Rider Socket] ===== RIDE STATUS UPDATE =====');
    console.log('[Rider Socket] New Status:', data.status);
    console.log('[Rider Socket] Timeline:', data.timeline);

    // Update booking data with new status and timeline
    setBookingData((prev: any) => {
        if (!prev) return prev;
        return {
            ...prev,
            status: data.status,
            timeline: data.timeline
        };
    });

    // Update view based on status
    switch (data.status) {
        case 'DRIVER_ON_THE_WAY':
            setView('DRIVER_ON_THE_WAY');
            break;
        case 'DRIVER_ARRIVED':
            setView('DRIVER_ARRIVED');
            break;
        case 'RIDE_STARTED':
            setView('RIDE_IN_PROGRESS');
            break;
        case 'ARRIVED_AT_DESTINATION':
            setView('ARRIVED');
            break;
        case 'RIDE_COMPLETED':
            setView('COMPLETED');
            break;
        case 'PAYMENT_COMPLETED':
            setView('PAYMENT_CONFIRMED');
            break;
        case 'CANCELLED':
            setView('IDLE');
            setBookingData(null);
            setAssignedDriver(null);
            break;
        case 'EXPIRED':
            setView('IDLE');
            setBookingData(null);
            break;
    }

    console.log('[Rider Socket] ===== END STATUS UPDATE =====');
});
```

### 2. Timeline Display Component

```typescript
const RideTimeline = ({ timeline }: { timeline: ITimeline[] }) => {
    return (
        <div className="timeline">
            {timeline.map((entry, index) => (
                <div key={index} className="timeline-entry">
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                        <div className="timeline-status">
                            {formatStatus(entry.status)}
                        </div>
                        <div className="timeline-time">
                            {new Date(entry.timestamp).toLocaleTimeString()}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

const formatStatus = (status: string): string => {
    const statusMap: Record<string, string> = {
        'REQUESTED': 'Ride Requested',
        'DRIVER_ACCEPTED': 'Driver Accepted',
        'DRIVER_ON_THE_WAY': 'Driver On The Way',
        'DRIVER_ARRIVED': 'Driver Arrived',
        'RIDE_STARTED': 'Ride Started',
        'ARRIVED_AT_DESTINATION': 'Arrived at Destination',
        'RIDE_COMPLETED': 'Ride Completed',
        'PAYMENT_COMPLETED': 'Payment Completed',
        'CANCELLED': 'Cancelled',
        'EXPIRED': 'Expired'
    };
    return statusMap[status] || status;
};
```

---

## 📡 Real-Time Events

### Server → Client

```typescript
// Generic status update
'RIDE_STATUS_UPDATE' {
    rideId: string,
    status: string,
    timeline: ITimeline[],
    timestamp: string
}

// Specific status events
'RIDE_STATUS_REQUESTED'
'RIDE_STATUS_DRIVER_ACCEPTED'
'RIDE_STATUS_DRIVER_ON_THE_WAY'
'RIDE_STATUS_DRIVER_ARRIVED'
'RIDE_STATUS_RIDE_STARTED'
'RIDE_STATUS_ARRIVED_AT_DESTINATION'
'RIDE_STATUS_RIDE_COMPLETED'
'RIDE_STATUS_PAYMENT_COMPLETED'
'RIDE_STATUS_CANCELLED'
'RIDE_STATUS_EXPIRED'
```

---

## 🔐 Validation & Security

### State Transition Validation

```typescript
// Example: Attempting invalid transition
try {
    await RideStateMachine.transition(rideId, 'RIDE_COMPLETED', {});
} catch (error) {
    // Error: Invalid transition from REQUESTED to RIDE_COMPLETED
    // Allowed transitions: DRIVER_ACCEPTED, EXPIRED, CANCELLED
}
```

**Benefits:**
- ✅ Prevents invalid state changes
- ✅ Ensures logical flow
- ✅ Catches bugs early
- ✅ Maintains data integrity

### Timeline Tracking

**Every transition is recorded:**
```typescript
{
    status: 'DRIVER_ACCEPTED',
    timestamp: '2026-02-12T11:00:00Z',
    metadata: {
        driverId: '507f191e810c19729de860ea',
        driverInfo: { name: 'Rajesh', ... },
        acceptedAt: '2026-02-12T11:00:00Z'
    }
}
```

**Benefits:**
- ✅ Complete audit trail
- ✅ Debugging support
- ✅ Analytics data
- ✅ Dispute resolution

---

## 🧪 Testing

### Test Valid Transitions

```typescript
describe('RideStateMachine', () => {
    it('should allow REQUESTED → DRIVER_ACCEPTED', async () => {
        const ride = await createTestRide({ status: 'REQUESTED' });
        const updated = await RideStateMachine.transition(
            ride._id,
            'DRIVER_ACCEPTED'
        );
        expect(updated.status).toBe('DRIVER_ACCEPTED');
        expect(updated.timeline).toHaveLength(2);
    });

    it('should reject REQUESTED → RIDE_STARTED', async () => {
        const ride = await createTestRide({ status: 'REQUESTED' });
        await expect(
            RideStateMachine.transition(ride._id, 'RIDE_STARTED')
        ).rejects.toThrow('Invalid transition');
    });
});
```

### Test Timeline Tracking

```typescript
it('should track timeline correctly', async () => {
    const ride = await createTestRide({ status: 'REQUESTED' });
    
    await RideStateMachine.transition(ride._id, 'DRIVER_ACCEPTED', {
        driverId: 'driver123'
    });
    
    const updated = await Trip.findById(ride._id);
    expect(updated.timeline).toHaveLength(2);
    expect(updated.timeline[1].status).toBe('DRIVER_ACCEPTED');
    expect(updated.timeline[1].metadata.driverId).toBe('driver123');
});
```

---

## 📊 Database Schema

### Timeline Example

```json
{
    "_id": "507f1f77bcf86cd799439011",
    "status": "DRIVER_ARRIVED",
    "timeline": [
        {
            "status": "REQUESTED",
            "timestamp": "2026-02-12T10:55:00Z",
            "metadata": { "createdBy": "rider123" }
        },
        {
            "status": "DRIVER_ACCEPTED",
            "timestamp": "2026-02-12T10:56:00Z",
            "metadata": {
                "driverId": "driver456",
                "acceptedAt": "2026-02-12T10:56:00Z"
            }
        },
        {
            "status": "DRIVER_ON_THE_WAY",
            "timestamp": "2026-02-12T10:57:00Z",
            "metadata": { "startedNavigationAt": "2026-02-12T10:57:00Z" }
        },
        {
            "status": "DRIVER_ARRIVED",
            "timestamp": "2026-02-12T11:05:00Z",
            "metadata": { "arrivedAt": "2026-02-12T11:05:00Z" }
        }
    ]
}
```

---

## 🔄 State Transition Flow

```
┌─────────────┐
│  REQUESTED  │ ← Ride created
└──────┬──────┘
       │
       ├─→ EXPIRED (timeout)
       ├─→ CANCELLED (rider/driver)
       │
       ▼
┌──────────────────┐
│ DRIVER_ACCEPTED  │ ← Driver accepts
└──────┬───────────┘
       │
       ├─→ CANCELLED
       │
       ▼
┌──────────────────┐
│ DRIVER_ON_THE_WAY│ ← Driver navigating
└──────┬───────────┘
       │
       ├─→ CANCELLED
       │
       ▼
┌──────────────────┐
│ DRIVER_ARRIVED   │ ← Driver at pickup
└──────┬───────────┘
       │
       ├─→ CANCELLED
       │
       ▼
┌──────────────────┐
│  RIDE_STARTED    │ ← OTP verified
└──────┬───────────┘
       │
       ├─→ CANCELLED
       │
       ▼
┌────────────────────────┐
│ ARRIVED_AT_DESTINATION │ ← At dropoff
└──────┬─────────────────┘
       │
       ▼
┌──────────────────┐
│ RIDE_COMPLETED   │ ← Driver confirms
└──────┬───────────┘
       │
       ▼
┌──────────────────────┐
│ PAYMENT_COMPLETED    │ ← Payment processed
└──────────────────────┘
```

---

## ✅ Deliverables

### Backend
- ✅ **RideStateMachine Service** - Centralized state management
- ✅ **Timeline Tracking** - Complete audit trail
- ✅ **Validation Logic** - Prevents invalid transitions
- ✅ **Real-Time Emissions** - Status updates to all parties
- ✅ **Updated Trip Model** - New status enum and timeline field
- ✅ **Database Indexes** - Optimized status queries

### Frontend
- ✅ **Status Listener** - RIDE_STATUS_UPDATE handler
- ✅ **View Updates** - Automatic UI transitions
- ✅ **Timeline Display** - Visual ride progress
- ✅ **State Synchronization** - Real-time updates

---

## 🚀 Next Steps (Phase 7)

1. **OTP Verification & Ride Start**
   - OTP validation API
   - Transition to RIDE_STARTED
   - Map behavior updates

2. **Driver Navigation States**
   - DRIVER_ON_THE_WAY implementation
   - DRIVER_ARRIVED detection
   - Arrival notifications

3. **Ride Completion**
   - ARRIVED_AT_DESTINATION handling
   - RIDE_COMPLETED flow
   - Payment integration

---

## 📝 Summary

Phase 6 successfully implements a **complete ride status state machine** with:

- ✅ **10 Distinct States** - Clear ride lifecycle
- ✅ **Validated Transitions** - Prevents invalid state changes
- ✅ **Timeline Tracking** - Complete audit trail
- ✅ **Real-Time Updates** - Instant synchronization
- ✅ **Comprehensive Logging** - Full debug trail
- ✅ **Type Safety** - TypeScript enum validation

The state machine provides a **solid foundation** for all remaining phases and ensures **data integrity** throughout the ride lifecycle.
