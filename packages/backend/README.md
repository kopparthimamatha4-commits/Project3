# D-Drive Backend API

Backend service for the D-Drive ride-hailing platform.

## Features

### Phase 1: Trip Simulation & Booking
- ✅ Trip creation and management
- ✅ Driver assignment simulation
- ✅ Real-time trip status updates via Socket.IO
- ✅ Nearby drivers lookup
- ✅ Trip rating system
- ✅ Trip cancellation

### Phase 2: Account & Settings
- ✅ User profile management
- ✅ Saved places CRUD (Home, Work, etc.)
- ✅ Payment methods management (UPI, Cards)
- ✅ Wallet balance management
- ✅ Transaction history

## API Endpoints

### User Management
- `GET /api/users/:userId/profile` - Get user profile
- `PUT /api/users/:userId/profile` - Update user profile
- `POST /api/users/:userId/saved-places` - Add saved place
- `DELETE /api/users/:userId/saved-places/:placeId` - Remove saved place
- `POST /api/users/:userId/payment-methods` - Add payment method
- `DELETE /api/users/:userId/payment-methods/:methodId` - Remove payment method
- `POST /api/users/:userId/wallet/add` - Add money to wallet

### Trip Management
- `POST /api/trips` - Create new trip
- `GET /api/trips/:tripId` - Get trip details
- `GET /api/trips/rider/:riderId` - Get rider's trip history
- `PUT /api/trips/:tripId/status` - Update trip status
- `POST /api/trips/:tripId/cancel` - Cancel trip
- `POST /api/trips/:tripId/rate` - Rate completed trip
- `GET /api/trips/drivers/nearby?lat=X&lng=Y` - Get nearby drivers

### Transactions
- `GET /api/trips/transactions/user/:userId` - Get user transactions
- `GET /api/trips/transactions/:txId` - Get transaction details

### Health Check
- `GET /api/health` - API health status

## Socket.IO Events

### Client → Server
- `join-trip` - Join a trip room for real-time updates
- `driver-location-update` - Update driver location
- `trip-status-update` - Update trip status

### Server → Client
- `driver-location` - Receive driver location updates
- `trip-status` - Receive trip status updates

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=4000
NODE_ENV=development
JWT_SECRET=your-secret-key-here
FRONTEND_URL=http://localhost:3000
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm start
```

## Tech Stack
- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Real-time**: Socket.IO
- **Data Storage**: In-memory (for demo)
- **Validation**: Zod (planned)

## Data Models

### User
```typescript
{
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'rider' | 'driver' | 'admin';
  rating?: number;
  walletBalance?: number;
  savedPlaces?: SavedPlace[];
  paymentMethods?: PaymentMethod[];
}
```

### Trip
```typescript
{
  id: string;
  riderId: string;
  driverId?: string;
  pickup: Location;
  dropoff: Location;
  status: 'searching' | 'assigned' | 'arriving' | 'in_progress' | 'completed' | 'cancelled';
  vehicleType: string;
  fare: number;
  distance: number;
  duration: number;
  eta?: number;
  driver?: Driver;
  rating?: number;
}
```

### Transaction
```typescript
{
  id: string;
  userId: string;
  title: string;
  amount: number;
  type: 'credit' | 'debit';
  method: string;
  status: 'pending' | 'completed' | 'failed';
  tripId?: string;
}
```

## Development Notes

- Currently using in-memory storage for demo purposes
- Database integration (MongoDB/PostgreSQL) planned for production
- Authentication middleware to be added
- Rate limiting and security headers to be implemented
