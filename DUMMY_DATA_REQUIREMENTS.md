# D-Drive Dummy Data Requirements

## Overview
This document lists all pages and sections for Rider, Driver, and Admin apps with their data requirements. All data should be:
- Stored in MongoDB
- Images/documents stored in Cloudinary
- Fully manageable via Admin Panel (CRUD operations)

---

## 🚗 RIDER APP

### 1. **Dashboard** (`/rider/dashboard`)
**Sections:**
- User Profile Header
  - Profile picture (Cloudinary)
  - Name, phone, email
  - Verification status
- Quick Actions
  - Book a ride
  - Saved locations
  - Recent trips
- Active Trip Card (if any)
  - Driver details
  - Vehicle info
  - ETA, distance
- Saved Locations
  - Home, Office, Other
  - Address, coordinates
- Recent Trips (last 3-5)
  - Pickup/dropoff
  - Date, time, fare
  - Driver name, rating

**Data Required:**
- User profile
- Saved locations (3-5 per user)
- Recent bookings (5-10 per user)
- Active booking (optional)

---

### 2. **Profile** (`/rider/profile`)
**Sections:**
- Profile Picture (Cloudinary)
- Personal Information
  - Full name
  - Email
  - Phone number
  - Date of birth
  - Gender
- Emergency Contacts (2-3)
  - Name, phone, relationship
- Verification Status
  - Email verified
  - Phone verified

**Data Required:**
- Complete user profile
- Emergency contacts
- Profile picture URL

---

### 3. **Wallet** (`/rider/wallet`)
**Sections:**
- Balance Overview
  - Current balance
  - Pending amount
- Transaction History
  - Date, time
  - Type (credit/debit)
  - Amount
  - Description
  - Payment method
- Payment Methods
  - Cards (last 4 digits, brand)
  - UPI IDs
  - Wallets
- Add Money Section

**Data Required:**
- Wallet balance
- 20-30 transactions per user
- 2-3 payment methods per user

---

### 4. **Rides/History** (`/rider/rides`)
**Sections:**
- Filters (All, Completed, Cancelled)
- Trip Cards
  - Trip ID
  - Date, time
  - Pickup/dropoff locations
  - Driver name, photo
  - Vehicle details
  - Distance, duration
  - Fare breakdown
  - Payment method
  - Rating given
  - Status

**Data Required:**
- 15-25 bookings per user
- Mix of completed/cancelled
- Driver details for each
- Vehicle details for each

---

### 5. **Settings** (`/rider/settings`)
**Sections:**
- Account Settings
  - Language preference
  - Currency
  - Timezone
- Notifications
  - Push notifications
  - Email notifications
  - SMS notifications
- Privacy
  - Location sharing
  - Activity status
- App Preferences
  - Theme (light/dark)
  - Map style

**Data Required:**
- User preferences object

---

### 6. **Notifications** (`/rider/notifications`)
**Sections:**
- Notification List
  - Title
  - Message
  - Timestamp
  - Read/unread status
  - Type (trip, promo, system)
  - Icon/image

**Data Required:**
- 10-20 notifications per user

---

### 7. **Support** (`/rider/support`)
**Sections:**
- FAQ Categories
- Help Topics
- Contact Support
- Chat History
  - Previous conversations
  - Messages
  - Timestamps
  - Status (open/closed)

**Data Required:**
- 2-3 support tickets per user
- 5-10 messages per ticket

---

### 8. **Promos** (`/rider/promos`)
**Sections:**
- Available Promos
  - Promo code
  - Description
  - Discount amount/percentage
  - Validity
  - Terms & conditions
  - Banner image (Cloudinary)
- Applied Promos
- Promo History

**Data Required:**
- 5-10 active promos
- 2-3 used promos per user

---

### 9. **Referrals** (`/rider/referrals`)
**Sections:**
- Referral Code
- Referral Stats
  - Total referrals
  - Successful referrals
  - Earnings from referrals
- Referral History
  - Referred user name
  - Date joined
  - Status
  - Reward earned

**Data Required:**
- Referral code
- 3-5 referral records per user

---

### 10. **Documents** (`/rider/documents`)
**Sections:**
- Uploaded Documents
  - Document type
  - Document number
  - Upload date
  - Expiry date
  - Status (verified/pending)
  - Document image (Cloudinary)

**Data Required:**
- 1-2 documents per user (ID proof)

---

### 11. **Safety** (`/rider/safety`)
**Sections:**
- Emergency Contacts
- Trusted Contacts
- Safety Features Info
- Incident Reports (if any)

**Data Required:**
- Emergency contacts (already in profile)
- 2-3 trusted contacts

---

### 12. **Services** (`/rider/services`)
**Sections:**
- Available Services
  - Instant Driver
  - Hourly Driver
  - Outstation Driver
  - Night Driver
- Service descriptions
- Pricing info

**Data Required:**
- Service catalog (static)

---

## 🚙 DRIVER APP

### 1. **Dashboard** (`/driver/dashboard`)
**Sections:**
- Driver Profile Header
  - Profile picture (Cloudinary)
  - Name, rating
  - Online/offline status
  - Verification badge
- Earnings Summary
  - Today's earnings
  - This week
  - This month
- Active Trip (if any)
  - Rider details
  - Pickup/dropoff
  - Fare
- Trip Stats
  - Trips today
  - Acceptance rate
  - Cancellation rate
- Quick Actions
  - Go online/offline
  - View earnings
  - Trip history

**Data Required:**
- Driver profile
- Earnings data
- Trip statistics
- Active booking (optional)

---

### 2. **Profile** (`/driver/profile`)
**Sections:**
- Profile Picture (Cloudinary)
- Personal Information
  - Full name
  - Email, phone
  - Date of birth
  - Address
  - License number
- Verification Status
  - Email verified
  - Phone verified
  - Background check status
- Rating & Reviews
  - Overall rating
  - Total trips
  - Recent reviews from riders

**Data Required:**
- Complete driver profile
- License details
- 5-10 reviews

---

### 3. **Vehicle** (`/driver/vehicle`)
**Sections:**
- Vehicle Details
  - Make, model, year
  - Color
  - Plate number
  - Vehicle type
  - Seating capacity
- Vehicle Photos (Cloudinary)
  - Front, back, side views
  - Interior
- Vehicle Documents
  - Registration certificate
  - Insurance
  - Pollution certificate
  - Expiry dates

**Data Required:**
- 1-2 vehicles per driver
- 4-6 vehicle photos per vehicle
- 3-4 vehicle documents per vehicle

---

### 4. **Documents** (`/driver/documents`)
**Sections:**
- Driver License
  - License number
  - Issue/expiry date
  - Front/back images (Cloudinary)
- Police Clearance Certificate
- Address Proof
- Vehicle Documents
  - RC
  - Insurance
  - Pollution certificate

**Data Required:**
- 5-7 documents per driver
- Document images (Cloudinary)

---

### 5. **Earnings** (`/driver/earnings`)
**Sections:**
- Earnings Overview
  - Total earnings
  - This week
  - This month
  - Last payout
- Earnings Breakdown
  - Trip earnings
  - Incentives
  - Tips
  - Deductions (platform fee)
- Earnings History (chart)
- Payout History
  - Date
  - Amount
  - Status
  - Payment method

**Data Required:**
- 30-50 trip earnings records
- 5-10 payout records
- Incentive records

---

### 6. **History/Trips** (`/driver/history`, `/driver/trips`)
**Sections:**
- Filters (All, Completed, Cancelled)
- Trip Cards
  - Trip ID
  - Date, time
  - Rider name, photo
  - Pickup/dropoff
  - Distance, duration
  - Fare earned
  - Payment method
  - Rating received
  - Status

**Data Required:**
- 20-30 bookings per driver
- Rider details for each
- Ratings from riders

---

### 7. **Notifications** (`/driver/notifications`)
**Sections:**
- Notification List
  - Trip requests
  - Earnings updates
  - System notifications
  - Promotional messages

**Data Required:**
- 15-25 notifications per driver

---

### 8. **Settings** (`/driver/settings`)
**Sections:**
- Account Settings
- Notification Preferences
- Privacy Settings
- App Preferences
- Availability Settings
  - Working hours
  - Service areas

**Data Required:**
- Driver preferences object

---

### 9. **Performance** (`/driver/performance`)
**Sections:**
- Performance Metrics
  - Acceptance rate
  - Cancellation rate
  - Average rating
  - On-time percentage
- Weekly/Monthly Stats
- Comparison with other drivers

**Data Required:**
- Performance statistics

---

### 10. **Incentives** (`/driver/incentives`)
**Sections:**
- Active Incentives
  - Description
  - Target
  - Progress
  - Reward amount
  - Validity
- Earned Incentives
- Incentive History

**Data Required:**
- 3-5 active incentives
- 5-10 earned incentives

---

### 11. **Help/Support** (`/driver/help`)
**Sections:**
- FAQ
- Contact Support
- Support Tickets
- Chat History

**Data Required:**
- 2-3 support tickets per driver

---

## 👨‍💼 ADMIN APP

### 1. **Dashboard** (`/admin`)
**Sections:**
- Overview Stats
  - Total users (riders/drivers)
  - Active trips
  - Total revenue
  - Platform growth
- Charts & Graphs
  - Revenue trends
  - User growth
  - Trip statistics
- Recent Activity
  - New signups
  - Recent bookings
  - Recent payouts
- Quick Actions
  - Manage users
  - View bookings
  - Financial reports

**Data Required:**
- Aggregated statistics
- Chart data (last 30 days)
- Recent activity logs

---

### 2. **Users Management** (`/admin/users`)
**Sections:**
- User List (Riders)
  - User ID
  - Name, email, phone
  - Profile picture
  - Join date
  - Total trips
  - Total spent
  - Status (active/blocked)
  - Verification status
- Filters & Search
- User Details Modal
  - Complete profile
  - Trip history
  - Wallet transactions
  - Documents
- Actions
  - View details
  - Edit profile
  - Block/unblock
  - Delete user

**Data Required:**
- All rider users (2 dummy riders minimum)
- Complete profile data for each

---

### 3. **Drivers Management** (`/admin/drivers`)
**Sections:**
- Driver List
  - Driver ID
  - Name, email, phone
  - Profile picture
  - Rating
  - Total trips
  - Total earnings
  - Status (active/blocked/offline)
  - Verification status
  - Vehicle details
- Filters & Search
- Driver Details Modal
  - Complete profile
  - Vehicle details
  - Documents
  - Trip history
  - Earnings breakdown
  - Performance metrics
- Actions
  - View details
  - Edit profile
  - Verify/reject documents
  - Block/unblock
  - Delete driver

**Data Required:**
- All driver users (2 dummy drivers minimum)
- Complete profile, vehicle, document data

---

### 4. **Bookings Management** (`/admin/bookings`)
**Sections:**
- Booking List
  - Booking ID
  - Date, time
  - Rider name
  - Driver name
  - Pickup/dropoff
  - Distance, duration
  - Fare
  - Status
  - Payment method
- Filters
  - Status (all, active, completed, cancelled)
  - Date range
  - Rider/driver
- Booking Details Modal
  - Complete trip details
  - Route map
  - Fare breakdown
  - Timeline
- Actions
  - View details
  - Cancel booking
  - Refund

**Data Required:**
- All bookings (30-50 total)
- Mix of statuses

---

### 5. **Financials** (`/admin/financials`)
**Sections:**
- Revenue Overview
  - Total revenue
  - This month
  - Platform commission
  - Driver earnings
- Revenue Charts
  - Daily/weekly/monthly
- Transaction List
  - Transaction ID
  - Type (booking, payout, refund)
  - Amount
  - User
  - Date
  - Status
- Payout Management
  - Pending payouts
  - Completed payouts
  - Driver wise breakdown

**Data Required:**
- All transactions
- Payout records

---

### 6. **Payments** (`/admin/payments`)
**Sections:**
- Payment Methods
- Payment Gateway Settings
- Refund Requests
- Failed Transactions

**Data Required:**
- Payment records
- Refund requests

---

### 7. **Analytics** (`/admin/analytics`)
**Sections:**
- User Analytics
  - New signups
  - Active users
  - User retention
- Trip Analytics
  - Total trips
  - Average trip distance
  - Peak hours
- Revenue Analytics
  - Revenue trends
  - Average fare
  - Commission earned
- Driver Analytics
  - Active drivers
  - Average rating
  - Earnings distribution

**Data Required:**
- Aggregated analytics data

---

### 8. **Settings** (`/admin/settings`)
**Sections:**
- Platform Settings
  - Commission rate
  - Cancellation policy
  - Pricing rules
- Admin Users
  - Admin list
  - Roles & permissions
- System Configuration
  - Email templates
  - SMS templates
  - Notification settings

**Data Required:**
- Platform configuration
- Admin users list

---

## 📊 DATABASE MODELS REQUIRED

### User Model
```
- _id
- name
- email
- phone
- password (hashed)
- role (rider/driver/admin)
- profilePicture (Cloudinary URL)
- dateOfBirth
- gender
- address
- emergencyContacts []
- isVerified
- isOnline (for drivers)
- status (active/blocked)
- createdAt
- updatedAt
```

### RiderProfile Model
```
- userId (ref: User)
- savedLocations []
- preferences {}
- totalTrips
- totalSpent
- averageRating
```

### DriverProfile Model
```
- userId (ref: User)
- licenseNumber
- licenseExpiry
- rating
- totalTrips
- totalEarnings
- acceptanceRate
- cancellationRate
- isVerified
- verificationStatus
- documents []
```

### Vehicle Model
```
- driverId (ref: User)
- make
- model
- year
- color
- plateNumber
- vehicleType
- seatingCapacity
- photos [] (Cloudinary URLs)
- documents []
```

### Booking Model
```
- riderId (ref: User)
- driverId (ref: User)
- vehicleId (ref: Vehicle)
- pickupLocation {}
- dropoffLocation {}
- distance
- duration
- fare
- fareBreakdown {}
- status
- paymentMethod
- rating
- review
- createdAt
- completedAt
```

### Wallet Model
```
- userId (ref: User)
- balance
- pendingAmount
- transactions []
```

### Transaction Model
```
- userId (ref: User)
- bookingId (ref: Booking)
- type (credit/debit)
- amount
- description
- paymentMethod
- status
- createdAt
```

### Document Model
```
- userId (ref: User)
- vehicleId (ref: Vehicle) [optional]
- type
- documentNumber
- issueDate
- expiryDate
- fileUrl (Cloudinary)
- status (pending/verified/rejected)
- uploadedAt
```

### Notification Model
```
- userId (ref: User)
- title
- message
- type
- isRead
- createdAt
```

### Promo Model
```
- code
- description
- discountType (percentage/fixed)
- discountValue
- minAmount
- maxDiscount
- validFrom
- validTo
- usageLimit
- usedCount
- isActive
```

---

## 🎯 DUMMY DATA SUMMARY

### Minimum Required:
- **2 Rider Users** with complete profiles
- **2 Driver Users** with complete profiles
- **1-2 Vehicles per driver**
- **30-50 Bookings** (mix of completed/cancelled, distributed across users)
- **20-30 Transactions per user**
- **5-10 Documents per driver**
- **10-20 Notifications per user**
- **5-10 Promos**
- **All images uploaded to Cloudinary**

### Admin Panel Should Allow:
✅ View all users (riders/drivers)
✅ Edit user profiles
✅ Upload/manage profile pictures
✅ View/manage vehicles
✅ Upload/manage vehicle photos
✅ View/verify/reject documents
✅ View all bookings
✅ View financial data
✅ Manage transactions
✅ Block/unblock users
✅ Delete users
✅ View analytics
✅ Manage promos
✅ Send notifications

---

## 📝 NEXT STEPS

1. Create seed script to populate MongoDB with dummy data
2. Upload all images to Cloudinary and get URLs
3. Implement full CRUD APIs in backend
4. Build Admin Panel management interfaces
5. Test all operations through Admin Panel
