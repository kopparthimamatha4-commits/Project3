# Authentication Implementation Guide

## Overview
Complete authentication system connecting frontend (Rider App + Driver App) with backend and MongoDB database.

## Architecture

### Backend Flow
```
1. Request OTP → POST /api/auth/request-otp
2. Verify OTP → POST /api/auth/verify-otp (creates user + profile)
3. Complete Signup → POST /api/auth/complete-signup (adds profile details)
4. Get Current User → GET /api/auth/me (protected)
```

### Frontend Flow
```
1. User selects role (Rider/Driver/Admin)
2. User enters phone number
3. System sends OTP
4. User verifies OTP → Creates basic user + profile in DB
5. User completes profile form (name, email, password, gender)
6. System calls completeSignup → Updates user + profile
7. Redirect to role-based dashboard
```

## API Endpoints

### Public Endpoints

#### 1. Request OTP
```
POST /api/auth/request-otp
Body: { phone: string }
Response: { success: boolean, message: string, dev_otp: string }
```

#### 2. Verify OTP
```
POST /api/auth/verify-otp
Body: { phone: string, otp: string, role?: 'rider' | 'driver' | 'admin' }
Response: {
  success: boolean,
  token?: string,
  user?: { id, phone, email, role, isVerified, status },
  profile?: RiderProfile | DriverProfile,
  isNewUser?: boolean,
  message?: string
}
```

### Protected Endpoints (Require Bearer Token)

#### 3. Complete Signup
```
POST /api/auth/complete-signup
Headers: { Authorization: Bearer <token> }
Body: {
  fullName: string,
  email?: string,
  gender?: string,
  password?: string
}
Response: { success: boolean, message: string, user: {...} }
```

#### 4. Update Profile
```
PUT /api/auth/update-profile
Headers: { Authorization: Bearer <token> }
Body: { ...any user fields }
Response: { success: boolean, user: {...} }
```

#### 5. Get Current User
```
GET /api/auth/me
Headers: { Authorization: Bearer <token> }
Response: {
  success: boolean,
  user: {...},
  profile: RiderProfile | DriverProfile
}
```

## Database Schema

### Collections Created on Signup

#### For Riders:
1. **users** collection:
   - phone, email, role: 'rider', password (hashed), isVerified, status

2. **riderProfiles** collection:
   - userId (ref to users), name, profileImage, preferences, vehicles[], savedLocations[], emergencyContact

#### For Drivers:
1. **users** collection:
   - phone, email, role: 'driver', password (hashed), isVerified, status

2. **driverProfiles** collection:
   - userId (ref to users), name, experienceYears, transmissionExpertise, rating, totalRatings, isOnline, documents[], currentLocation

## Frontend Integration

### Auth Service (`src/services/auth.service.ts`)

```typescript
import { authService } from '@/services/auth.service';

// Send OTP
const response = await authService.sendOtp(phone);

// Verify OTP (creates user if new)
const response = await authService.verifyOtp(phone, otp, role);
if (response.success && response.token) {
  authService.storeAuthData(response.token, response.user, response.profile);
}

// Complete signup
const response = await authService.completeSignup({
  fullName, email, phone, password, role, gender
});

// Get current user
const response = await authService.getCurrentUser();

// Logout
authService.logout();

// Check if authenticated
const isAuth = authService.isAuthenticated();
```

### Token Management

Tokens are stored in localStorage and automatically attached to all API requests via the `api` service:

```typescript
// Stored on login/signup
localStorage.setItem('token', token);
localStorage.setItem('user', JSON.stringify(user));
localStorage.setItem('profile', JSON.stringify(profile));

// Retrieved automatically by api.ts
headers['Authorization'] = `Bearer ${token}`;
```

## Security Features

1. **Password Hashing**: bcryptjs with 10 salt rounds
2. **JWT Tokens**: 7-day expiration
3. **OTP Verification**: 5-minute expiration, deleted after use
4. **Protected Routes**: Middleware validates JWT on protected endpoints
5. **Role-Based Access**: User role stored in JWT payload

## Testing the Flow

### 1. Signup Flow
```bash
# Step 1: Request OTP
curl -X POST http://localhost:4001/api/auth/request-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "+919876543210"}'

# Step 2: Verify OTP (creates user)
curl -X POST http://localhost:4001/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "+919876543210", "otp": "123456", "role": "rider"}'

# Step 3: Complete signup (use token from step 2)
curl -X POST http://localhost:4001/api/auth/complete-signup \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"fullName": "John Doe", "email": "john@example.com", "password": "password123", "gender": "male"}'
```

### 2. Login Flow
```bash
# Step 1: Request OTP
curl -X POST http://localhost:4001/api/auth/request-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "+919876543210"}'

# Step 2: Verify OTP (returns existing user)
curl -X POST http://localhost:4001/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "+919876543210", "otp": "123456"}'
```

## Environment Variables

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/DDriveDatabase
JWT_SECRET=your-super-secret-jwt-key
PORT=4001
```

## Error Handling

### Common Errors:
- **400**: Invalid OTP, missing required fields
- **401**: Unauthorized (no token or invalid token)
- **404**: User not found
- **500**: Server error

### Frontend Error Display:
```typescript
try {
  const response = await authService.verifyOtp(phone, otp, role);
} catch (error) {
  setStatus({ type: 'error', message: error.message });
}
```

## Next Steps

1. ✅ Backend authentication controllers implemented
2. ✅ Frontend auth service updated
3. ✅ Signup page integrated
4. 🔄 Login page needs similar updates
5. 🔄 Dashboard pages need to fetch user data
6. 🔄 Protected routes need authentication guards

## Files Modified

### Backend:
- `src/controllers/authController.ts` - Complete rewrite
- `src/routes/authRoutes.ts` - Added new endpoints
- `src/services/authService.ts` - Already implemented

### Frontend:
- `src/services/auth.service.ts` - Complete rewrite with TypeScript types
- `src/pages/signup.tsx` - Updated OTP verification and form submission
- `src/services/api.ts` - Already handles tokens

## Role-Based Redirects

After successful authentication:
- **Rider** → `/rider/dashboard`
- **Driver** → `/driver/dashboard`
- **Admin** → `/admin`
