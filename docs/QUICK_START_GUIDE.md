# 🚀 Quick Start Guide

## Prerequisites
- ✅ Node.js installed
- ✅ MongoDB Atlas account
- ✅ Backend running on port 4001
- ✅ Frontend running on port 3000

---

## 🏃 Quick Start (5 Minutes)

### Step 1: Verify Servers are Running

**Backend:**
```bash
cd packages/backend
npm run dev
# Should see: "D-Drive Backend running on port 4001"
# Should see: "MongoDB Connected"
```

**Frontend:**
```bash
cd packages/frontend
npm run dev
# Should see: "ready - started server on 0.0.0.0:3000"
```

---

### Step 2: Test Existing User Login

1. **Open Browser:** `http://localhost:3000/login`

2. **Select Role:** Click "Rider"

3. **Enter Phone:** Use a seeded phone number from database
   - Example: `9876543210`
   - Or check DB: `db.users.findOne({ role: 'rider' })`

4. **Send OTP:** Click "Send OTP" button

5. **Get OTP:** Check browser console (F12)
   - Look for: `dev_otp: "123456"`

6. **Verify OTP:** Enter the OTP and click "Verify"

7. **Success!** Should redirect to `/rider/dashboard`
   - Should see seeded profile data
   - Should see saved vehicles
   - Should see booking history

---

### Step 3: Test New User Signup

1. **Open Browser:** `http://localhost:3000/signup`

2. **Select Role:** Click "Rider" or "Driver"

3. **Fill Form:**
   ```
   Full Name: Test User
   Email: test@example.com
   Phone: 8888888888 (new number)
   Gender: Male
   Password: password123
   Confirm Password: password123
   ✓ Accept Terms
   ```

4. **Send OTP:** Click "Send OTP" next to phone field

5. **Get OTP:** Check browser console
   - Look for: `dev_otp: "123456"`

6. **Verify OTP:** Enter OTP and click "Verify"

7. **Complete Signup:** Click "Sign Up" button

8. **Success!** Should redirect to dashboard
   - New user created in database
   - Profile automatically created
   - Ready to use the app

---

### Step 4: Verify in Database

**Check User Created:**
```javascript
// MongoDB Compass or Shell
db.users.findOne({ phone: "8888888888" })
```

**Check Profile Created:**
```javascript
// For Rider
db.riderProfiles.findOne({ userId: ObjectId("USER_ID") })

// For Driver
db.driverProfiles.findOne({ userId: ObjectId("USER_ID") })
```

---

## 🧪 Test CRUD Operations

### Test Vehicle Management (Rider)

1. **Login as Rider**

2. **Go to Vehicles Page**

3. **Add Vehicle:**
   ```
   Model: Swift
   Brand: Maruti
   Year: 2022
   Color: White
   Plate: TS09AB1234
   Transmission: Manual
   Fuel: Petrol
   Seats: 5
   ```

4. **Verify:** Vehicle appears in list immediately

5. **Edit Vehicle:** Change color to "Red"

6. **Verify:** Changes saved and displayed

7. **Delete Vehicle:** Click delete button

8. **Verify:** Vehicle removed from list

---

### Test Booking Flow (Rider)

1. **Go to Dashboard**

2. **Enter Locations:**
   - Pickup: Madhapur, Hyderabad
   - Dropoff: Gachibowli, Hyderabad

3. **Select Vehicle:** Choose from your vehicles

4. **Get Fare Estimate:** Should show estimated fare

5. **Create Booking:** Click "Find Driver"

6. **Verify:** Booking created and visible in history

---

### Test Driver Dashboard

1. **Login as Driver**

2. **Go Online:** Toggle online status

3. **View Earnings:** Should show today's earnings

4. **View Trips:** Should show trip history

5. **Upload Documents:**
   - License
   - PCC
   - Vehicle RC

6. **Verify:** Documents uploaded to Cloudinary

---

## 🔍 Troubleshooting

### Issue: "Cannot connect to backend"
**Solution:**
```bash
# Check if backend is running
netstat -ano | findstr "4001"

# Restart backend
cd packages/backend
npm run dev
```

### Issue: "Invalid OTP"
**Solution:**
- OTP expires in 5 minutes
- Request new OTP
- Check console for dev_otp

### Issue: "User not found"
**Solution:**
- Verify phone number is correct
- Check database for user
- Try signing up as new user

### Issue: "Token expired"
**Solution:**
- Tokens expire in 7 days
- Login again to get new token
- Clear localStorage and retry

### Issue: "Profile not loading"
**Solution:**
- Check network tab for API errors
- Verify token in localStorage
- Check backend logs

---

## 📊 Quick Verification Checklist

### ✅ Backend Health:
- [ ] Server running on port 4001
- [ ] MongoDB connected
- [ ] No errors in console
- [ ] API endpoints responding

### ✅ Frontend Health:
- [ ] Server running on port 3000
- [ ] No build errors
- [ ] Pages loading correctly
- [ ] API calls working

### ✅ Authentication:
- [ ] OTP sent successfully
- [ ] OTP verified correctly
- [ ] Token stored in localStorage
- [ ] User data loaded

### ✅ Data Flow:
- [ ] Existing users see seeded data
- [ ] New users get profiles created
- [ ] CRUD operations work
- [ ] No data leakage

---

## 🎯 Test Scenarios

### Scenario 1: Existing Rider Login
```
1. Login with seeded phone
2. Verify OTP
3. Dashboard loads
4. See saved vehicles
5. See booking history
6. Profile shows correct data
```

### Scenario 2: New Driver Signup
```
1. Signup with new phone
2. Select "Driver" role
3. Verify OTP
4. Complete profile
5. Dashboard loads
6. Upload documents
7. Go online
```

### Scenario 3: Create Booking
```
1. Login as rider
2. Select pickup/dropoff
3. Choose vehicle
4. Get fare estimate
5. Create booking
6. View in history
```

### Scenario 4: Driver Earnings
```
1. Login as driver
2. View today's earnings
3. Check weekly chart
4. View trip history
5. Request payout
```

---

## 🔐 Security Tests

### Test 1: Unauthorized Access
```
1. Open incognito window
2. Try to access /rider/dashboard
3. Should redirect to /login
```

### Test 2: Wrong Role Access
```
1. Login as rider
2. Try to access /driver/dashboard
3. Should redirect to /rider/dashboard
```

### Test 3: Invalid Token
```
1. Login successfully
2. Modify token in localStorage
3. Refresh page
4. Should redirect to login
```

### Test 4: Input Validation
```
1. Try invalid phone (9 digits)
2. Should show validation error
3. Try invalid email
4. Should show validation error
```

---

## 📱 Browser Testing

### Chrome DevTools:
```
F12 → Console
- Check for errors
- View API responses
- See OTP in dev mode

F12 → Network
- Monitor API calls
- Check response times
- Verify payloads

F12 → Application → Local Storage
- Check token
- Check user data
- Check profile data
```

---

## 🎨 UI Testing

### Test Responsive Design:
```
1. Desktop (1920x1080)
2. Tablet (768x1024)
3. Mobile (375x667)
```

### Test User Flows:
```
1. Signup → Dashboard → Profile
2. Login → Create Booking → History
3. Driver → Go Online → Accept Ride
```

---

## 📈 Performance Testing

### Check Load Times:
```
- Homepage: < 1s
- Dashboard: < 2s
- API calls: < 500ms
- Image loads: < 1s
```

### Check Memory Usage:
```
- Initial load: ~50MB
- After navigation: ~80MB
- No memory leaks
```

---

## ✅ Success Criteria

### Authentication:
- ✅ Existing users login successfully
- ✅ New users signup successfully
- ✅ Tokens stored correctly
- ✅ Sessions persist

### Data:
- ✅ Seeded data loads for existing users
- ✅ New profiles created automatically
- ✅ CRUD operations work
- ✅ No cross-user data

### Security:
- ✅ Routes protected
- ✅ Inputs validated
- ✅ Tokens verified
- ✅ Users isolated

### Performance:
- ✅ Fast load times
- ✅ Optimized queries
- ✅ Minimal memory usage
- ✅ No lag

---

## 🚀 Ready to Go!

**Everything is set up and ready for testing!**

1. ✅ Backend running on port 4001
2. ✅ Frontend running on port 3000
3. ✅ MongoDB connected with seeded data
4. ✅ All security features enabled
5. ✅ All optimizations applied

**Start testing now:** `http://localhost:3000`

---

## 📞 Need Help?

**Check Documentation:**
- `AUTHENTICATION_GUIDE.md` - API docs
- `AUTHENTICATION_TESTING.md` - Detailed tests
- `API_INTEGRATION_GUIDE.md` - Frontend integration
- `SECURITY_OPTIMIZATION_GUIDE.md` - Security details
- `COMPLETE_IMPLEMENTATION.md` - Full summary

**Common Commands:**
```bash
# Restart backend
cd packages/backend && npm run dev

# Restart frontend
cd packages/frontend && npm run dev

# Check database
mongosh "YOUR_MONGO_URI"

# Clear localStorage
localStorage.clear()
```

**Happy Testing! 🎉**
