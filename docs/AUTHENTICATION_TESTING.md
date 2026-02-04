# Authentication Testing Guide

## Prerequisites
1. Backend server running on `http://localhost:4001`
2. Frontend server running on `http://localhost:3000`
3. MongoDB database seeded with dummy data

## Test Scenarios

### 1. Rider Signup Flow

#### Steps:
1. Navigate to `http://localhost:3000/signup`
2. Select **"Rider"** role
3. Fill in the form:
   - Full Name: `Test Rider`
   - Email: `testrider@example.com`
   - Phone: `9876543210` (10 digits, no +91)
   - Gender: Select `Male` or `Female`
   - Password: `password123`
   - Confirm Password: `password123`
   - Accept Terms: ✓

4. Click **"Send OTP"** button next to phone field
5. Check browser console for OTP (in development mode)
6. Enter the OTP and click **"Verify"**
7. After verification, click **"Sign Up"**
8. Should redirect to `/rider/dashboard`

#### Expected Results:
- ✅ User created in `users` collection with role: 'rider'
- ✅ RiderProfile created in `riderProfiles` collection
- ✅ JWT token stored in localStorage
- ✅ User data stored in localStorage
- ✅ Redirected to Rider Dashboard
- ✅ Dashboard shows user name and profile data

#### Verify in Database:
```javascript
// In MongoDB Compass or Shell
db.users.findOne({ phone: "9876543210" })
db.riderProfiles.findOne({ userId: ObjectId("...") })
```

---

### 2. Driver Signup Flow

#### Steps:
1. Navigate to `http://localhost:3000/signup`
2. Select **"Driver"** role
3. Fill in the form:
   - Full Name: `Test Driver`
   - Email: `testdriver@example.com`
   - Phone: `9876543211` (different from rider)
   - Gender: Select `Male` or `Female`
   - Password: `password123`
   - Confirm Password: `password123`
   - Accept Terms: ✓

4. Click **"Send OTP"** button
5. Check console for OTP
6. Enter OTP and verify
7. Click **"Sign Up"**
8. Should redirect to `/driver/dashboard`

#### Expected Results:
- ✅ User created with role: 'driver'
- ✅ DriverProfile created in `driverProfiles` collection
- ✅ JWT token stored
- ✅ Redirected to Driver Dashboard
- ✅ Dashboard shows driver stats and controls

---

### 3. Rider Login Flow (OTP)

#### Steps:
1. Navigate to `http://localhost:3000/login`
2. Select **"Rider"** role
3. Toggle to **"Login with OTP"** method
4. Enter phone: `9876543210` (from signup test)
5. Click **"Send OTP"**
6. Check console for OTP
7. Enter OTP and click **"Verify"**
8. Should redirect to `/rider/dashboard`

#### Expected Results:
- ✅ OTP sent successfully
- ✅ OTP verified
- ✅ Existing user logged in
- ✅ Token refreshed
- ✅ Redirected to dashboard
- ✅ User data loaded

---

### 4. Driver Login Flow (OTP)

#### Steps:
1. Navigate to `http://localhost:3000/login`
2. Select **"Driver"** role
3. Toggle to **"Login with OTP"**
4. Enter phone: `9876543211`
5. Send and verify OTP
6. Should redirect to `/driver/dashboard`

#### Expected Results:
- ✅ Driver logged in successfully
- ✅ Driver dashboard loaded
- ✅ Profile data displayed

---

### 5. Protected Route Access

#### Test Unauthorized Access:
1. Open incognito/private browser window
2. Navigate to `http://localhost:3000/rider/dashboard`
3. Should redirect to `/login`

#### Test Wrong Role Access:
1. Login as Rider
2. Try to access `http://localhost:3000/driver/dashboard`
3. Should redirect back to `/rider/dashboard`

#### Expected Results:
- ✅ Unauthenticated users redirected to login
- ✅ Users redirected to their role-specific dashboard
- ✅ No access to other role dashboards

---

### 6. Session Persistence

#### Steps:
1. Login as Rider
2. Refresh the page
3. Navigate to different pages
4. Close and reopen browser
5. Navigate to `/rider/dashboard`

#### Expected Results:
- ✅ User stays logged in after refresh
- ✅ Token persists in localStorage
- ✅ User data loads from localStorage
- ✅ Background refresh fetches latest data

---

### 7. Logout Flow

#### Steps:
1. Login as any user
2. Navigate to profile or settings
3. Click **"Logout"** button
4. Should redirect to `/login`
5. Try accessing dashboard
6. Should redirect to login

#### Expected Results:
- ✅ Token removed from localStorage
- ✅ User data cleared
- ✅ Redirected to login
- ✅ Cannot access protected routes

---

## API Testing with cURL

### 1. Request OTP
```bash
curl -X POST http://localhost:4001/api/auth/request-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "9876543210"}'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "dev_otp": "123456"
}
```

### 2. Verify OTP (New User - Signup)
```bash
curl -X POST http://localhost:4001/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "otp": "123456",
    "role": "rider"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "phone": "9876543210",
    "role": "rider",
    "isVerified": true,
    "status": "active"
  },
  "profile": {
    "userId": "...",
    "name": "New Rider",
    ...
  },
  "isNewUser": true,
  "message": "Authentication successful"
}
```

### 3. Complete Signup
```bash
curl -X POST http://localhost:4001/api/auth/complete-signup \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "fullName": "Test Rider",
    "email": "test@example.com",
    "password": "password123",
    "gender": "male"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Profile completed successfully",
  "user": {
    "id": "...",
    "phone": "9876543210",
    "email": "test@example.com",
    "role": "rider"
  }
}
```

### 4. Get Current User
```bash
curl -X GET http://localhost:4001/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "success": true,
  "user": {
    "id": "...",
    "phone": "9876543210",
    "email": "test@example.com",
    "role": "rider",
    "isVerified": true,
    "status": "active"
  },
  "profile": {
    "userId": "...",
    "name": "Test Rider",
    "vehicles": [],
    "savedLocations": [],
    ...
  }
}
```

---

## Browser Console Testing

### Check Stored Data:
```javascript
// Check token
localStorage.getItem('token')

// Check user
JSON.parse(localStorage.getItem('user'))

// Check profile
JSON.parse(localStorage.getItem('profile'))

// Clear all auth data
localStorage.removeItem('token')
localStorage.removeItem('user')
localStorage.removeItem('profile')
```

---

## Common Issues & Solutions

### Issue: OTP not received
**Solution:** Check browser console for `dev_otp` in response

### Issue: "Invalid OTP" error
**Solution:** OTP expires in 5 minutes. Request new OTP

### Issue: Redirect loop
**Solution:** Clear localStorage and try again

### Issue: "Unauthorized" error
**Solution:** Token expired or invalid. Login again

### Issue: Dashboard not loading data
**Solution:** Check if profile was created. Verify in database

### Issue: Wrong dashboard after login
**Solution:** Check user role in localStorage matches expected role

---

## Database Verification Queries

### Check User Creation:
```javascript
db.users.find({ phone: "9876543210" }).pretty()
```

### Check Profile Creation:
```javascript
// For Rider
db.riderProfiles.find({ userId: ObjectId("USER_ID") }).pretty()

// For Driver
db.driverProfiles.find({ userId: ObjectId("USER_ID") }).pretty()
```

### Check All Test Users:
```javascript
db.users.find({ 
  phone: { $in: ["9876543210", "9876543211"] } 
}).pretty()
```

### Delete Test Users:
```javascript
// Delete user
db.users.deleteOne({ phone: "9876543210" })

// Delete profile
db.riderProfiles.deleteOne({ userId: ObjectId("USER_ID") })
db.driverProfiles.deleteOne({ userId: ObjectId("USER_ID") })
```

---

## Success Criteria

✅ **Signup:**
- New users can sign up as Rider or Driver
- OTP verification works
- User and Profile created in database
- Token issued and stored
- Redirected to correct dashboard

✅ **Login:**
- Existing users can login with OTP
- Token refreshed
- User data loaded
- Redirected to role-based dashboard

✅ **Authorization:**
- Protected routes require authentication
- Role-based access control works
- Unauthorized users redirected to login

✅ **Session Management:**
- Token persists across page refreshes
- User data cached in localStorage
- Background data refresh works
- Logout clears all data

✅ **Data Integration:**
- User data fetched from MongoDB
- Profile data displayed in dashboard
- Real-time updates work
- API calls include auth token

---

## Next Steps After Testing

1. Test with real phone numbers (integrate SMS API)
2. Add password reset flow
3. Implement 2FA for password login
4. Add email verification
5. Implement refresh tokens
6. Add rate limiting for OTP requests
7. Add CAPTCHA for security
8. Implement social login (Google, Facebook)
