# API Testing Guide

## Base URL
```
http://localhost:4000/api
```

## Test Endpoints with cURL

### 1. Health Check
```bash
curl http://localhost:4000/api/health
```

### 2. Get User Profile
```bash
curl http://localhost:4000/api/users/1/profile
```

### 3. Update User Profile
```bash
curl -X PUT http://localhost:4000/api/users/1/profile \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Rider Name",
    "phone": "+91 99999 88888"
  }'
```

### 4. Add Saved Place
```bash
curl -X POST http://localhost:4000/api/users/1/saved-places \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Favorite Restaurant",
    "address": "123 Food Street, Hyderabad",
    "type": "other"
  }'
```

### 5. Remove Saved Place
```bash
curl -X DELETE http://localhost:4000/api/users/1/saved-places/PLACE_ID
```

### 6. Add Payment Method
```bash
curl -X POST http://localhost:4000/api/users/1/payment-methods \
  -H "Content-Type: application/json" \
  -d '{
    "type": "upi",
    "name": "PhonePe",
    "detail": "user@ybl"
  }'
```

### 7. Remove Payment Method
```bash
curl -X DELETE http://localhost:4000/api/users/1/payment-methods/METHOD_ID
```

### 8. Add Money to Wallet
```bash
curl -X POST http://localhost:4000/api/users/1/wallet/add \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 500
  }'
```

### 9. Create Trip
```bash
curl -X POST http://localhost:4000/api/trips \
  -H "Content-Type: application/json" \
  -d '{
    "riderId": "1",
    "pickup": {
      "lat": 17.4485,
      "lng": 78.3908,
      "name": "Hitech City",
      "address": "Hitech City, Hyderabad"
    },
    "dropoff": {
      "lat": 17.4239,
      "lng": 78.4738,
      "name": "Jubilee Hills",
      "address": "Jubilee Hills, Hyderabad"
    },
    "vehicleType": "Sedan",
    "fare": 250,
    "distance": 12,
    "duration": 45,
    "paymentMethod": "Wallet"
  }'
```

### 10. Get Trip Details
```bash
curl http://localhost:4000/api/trips/TRIP_ID
```

### 11. Get Rider Trip History
```bash
curl http://localhost:4000/api/trips/rider/1
```

### 12. Update Trip Status
```bash
curl -X PUT http://localhost:4000/api/trips/TRIP_ID/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in_progress"
  }'
```

### 13. Cancel Trip
```bash
curl -X POST http://localhost:4000/api/trips/TRIP_ID/cancel
```

### 14. Rate Trip
```bash
curl -X POST http://localhost:4000/api/trips/TRIP_ID/rate \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 5
  }'
```

### 15. Get Nearby Drivers
```bash
curl "http://localhost:4000/api/trips/drivers/nearby?lat=17.4485&lng=78.3908"
```

### 16. Get User Transactions
```bash
curl http://localhost:4000/api/trips/transactions/user/1
```

### 17. Get Transaction Details
```bash
curl http://localhost:4000/api/trips/transactions/TX_ID
```

## Socket.IO Testing

### Using JavaScript Client
```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:4000');

// Join trip room
socket.emit('join-trip', 'TRIP_ID');

// Listen for driver location updates
socket.on('driver-location', (location) => {
  console.log('Driver location:', location);
});

// Listen for trip status updates
socket.on('trip-status', (data) => {
  console.log('Trip status:', data);
});

// Send driver location update (for testing)
socket.emit('driver-location-update', {
  tripId: 'TRIP_ID',
  location: { lat: 17.4485, lng: 78.3908 }
});

// Send trip status update (for testing)
socket.emit('trip-status-update', {
  tripId: 'TRIP_ID',
  status: 'arriving',
  eta: 5
});
```

## Expected Responses

### User Profile
```json
{
  "id": "1",
  "name": "Demo Rider",
  "email": "rider@example.com",
  "phone": "+91 98765 43210",
  "role": "rider",
  "rating": 4.8,
  "walletBalance": 450,
  "savedPlaces": [...],
  "paymentMethods": [...],
  "createdAt": "2024-12-03T..."
}
```

### Trip Response
```json
{
  "id": "uuid",
  "riderId": "1",
  "pickup": {...},
  "dropoff": {...},
  "status": "searching",
  "vehicleType": "Sedan",
  "fare": 250,
  "distance": 12,
  "duration": 45,
  "createdAt": "2024-12-03T..."
}
```

### Nearby Drivers
```json
[
  {
    "id": "1",
    "name": "Rajesh Kumar",
    "rating": 4.8,
    "vehicleType": "Sedan",
    "vehicleModel": "Swift Dzire",
    "vehicleNumber": "TS 09 AB 1234",
    "phone": "+91 98765 12345",
    "currentLocation": { "lat": 17.4485, "lng": 78.3908 }
  }
]
```

## Testing Workflow

1. **Get User Profile** - Verify initial state
2. **Add Saved Place** - Test CRUD operations
3. **Add Payment Method** - Test wallet setup
4. **Add Money to Wallet** - Test wallet top-up
5. **Get Nearby Drivers** - Check available drivers
6. **Create Trip** - Start booking flow
7. **Wait 2 seconds** - Driver auto-assignment
8. **Get Trip Details** - Verify driver assigned
9. **Update Trip Status** - Simulate trip progression
10. **Rate Trip** - Complete the journey
11. **Get Transactions** - Verify payment recorded
