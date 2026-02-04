
# DDrive Database Setup & Seeding Guide

## 📋 Overview

This guide explains the MongoDB database structure for the **DDrive** platform - a driver booking service where vehicle owners (Riders) hire chauffeurs (Drivers).

## 🗄️ Database: `DDriveDatabase`

### Collections

1. **users** - Core authentication and user identity
2. **riderProfiles** - Rider-specific profile data
3. **driverProfiles** - Driver-specific profile data  
4. **vehicles** - Rider-owned vehicles
5. **documents** - All document uploads (DL, PCC, RC, etc.)
6. **bookings** - Trip requests and history
7. **earnings** - Driver earnings ledger
8. **locations** - Saved places (Home, Office, etc.)
9. **notifications** - User notifications
10. **activityLogs** - Audit trail

---

## 🏗️ Schema Architecture

### Normalized Design
- **User** is the base entity (authentication)
- **RiderProfile** and **DriverProfile** extend User with role-specific data
- **Vehicle** belongs to Rider
- **Document** can belong to Driver, Rider, or Vehicle
- **Booking** links Rider + Driver + Vehicle
- **Earning** tracks driver payments per booking

### Key Relationships
```
User (Rider) 
  ├─ RiderProfile
  ├─ Vehicles[]
  │   └─ Documents[] (RC)
  ├─ Locations[] (Saved Places)
  └─ Bookings[]

User (Driver)
  ├─ DriverProfile
  │   └─ Documents[] (DL, PCC)
  ├─ Bookings[]
  └─ Earnings[]
```

---

## 🚀 Running the Seed Script

### Prerequisites
1. MongoDB Atlas cluster created
2. Database named `DDriveDatabase` created
3. `.env` file updated with connection string

### Steps

1. **Update .env file**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/DDriveDatabase?retryWrites=true&w=majority
```

2. **Install dependencies** (if not already done)
```bash
cd packages/backend
npm install
```

3. **Run the seed script**
```bash
npx ts-node src/scripts/seed.ts
```

### What Gets Created

#### 20 Drivers
- Full profiles with experience (2-15 years)
- Transmission expertise (manual/automatic/both)
- Driving License + Police Clearance documents
- Current GPS location (Hyderabad/Bangalore)
- Online/offline status
- Rating (3.5-5.0)
- Profile images (dummy Cloudinary URLs)

#### 15 Riders
- Full profiles with emergency contacts
- 1-3 vehicles each (total ~30 vehicles)
- Vehicle documents (RC)
- Saved locations (Home, Office)
- Profile images (dummy Cloudinary URLs)

#### 50 Bookings
- Mix of completed and cancelled trips
- Realistic routes between Hyderabad/Bangalore locations
- Fare calculations based on distance
- Payment records

#### Driver Earnings
- Linked to completed bookings
- 80% of fare goes to driver
- Processed payment status

#### Notifications
- Sample notifications for drivers and riders

---

## 📊 Sample Data Characteristics

### Realistic Indian Context
- **Names**: Common Indian names (male/female)
- **Phone**: +91 format
- **Locations**: Real coordinates from Hyderabad & Bangalore
  - Hitech City, Gachibowli, Madhapur, Banjara Hills (Hyderabad)
  - Koramangala, Indiranagar, Whitefield (Bangalore)
- **Vehicles**: Popular Indian car brands (Maruti, Hyundai, Honda, etc.)
- **Plate Numbers**: Telangana (TS) format

### Dummy Cloudinary URLs
Format: `https://res.cloudinary.com/ddrive/{role}/{id}/{file}.jpg`

Examples:
- `https://res.cloudinary.com/ddrive/driver/507f1f77bcf86cd799439011/profile.jpg`
- `https://res.cloudinary.com/ddrive/rider/507f1f77bcf86cd799439012/profile.jpg`
- `https://res.cloudinary.com/ddrive/vehicle/507f1f77bcf86cd799439013/rc.jpg`

---

## 🔍 Verifying the Seed

### Using MongoDB Compass
1. Connect to your cluster
2. Select `DDriveDatabase`
3. Check collection counts:
   - users: 35 (20 drivers + 15 riders)
   - driverProfiles: 20
   - riderProfiles: 15
   - vehicles: ~30-45
   - documents: ~100+
   - bookings: 50
   - earnings: ~35-40
   - locations: 30
   - notifications: 15+

### Using MongoDB Shell
```javascript
use DDriveDatabase

db.users.countDocuments({ role: 'driver' })  // Should be 20
db.users.countDocuments({ role: 'rider' })   // Should be 15
db.bookings.countDocuments({ status: 'completed' })
db.driverProfiles.find({ isOnline: true }).count()
```

---

## 🧪 Testing Queries

### Find online drivers near a location
```javascript
db.driverProfiles.find({
  isOnline: true,
  currentLocation: {
    $near: {
      $geometry: {
        type: "Point",
        coordinates: [78.3908, 17.4485] // Hitech City
      },
      $maxDistance: 5000 // 5km
    }
  }
})
```

### Get rider's vehicles with documents
```javascript
db.vehicles.aggregate([
  { $match: { riderId: ObjectId("...") } },
  { $lookup: {
      from: "documents",
      localField: "documents",
      foreignField: "_id",
      as: "documentDetails"
  }}
])
```

### Driver earnings summary
```javascript
db.earnings.aggregate([
  { $match: { driverId: ObjectId("...") } },
  { $group: {
      _id: "$driverId",
      totalEarnings: { $sum: "$amount" },
      tripCount: { $sum: 1 }
  }}
])
```

---

## 🔄 Re-seeding

To clear and re-seed the database:

```bash
# The seed script automatically clears existing data before inserting
npx ts-node src/scripts/seed.ts
```

**Warning**: This will delete all existing data in the collections!

---

## 📝 Notes

- All passwords are hashed using bcrypt (default: `password123`)
- Timestamps are automatically managed by Mongoose
- Geo-spatial indexes are created for driver location queries
- Document status is randomized (mostly 'verified', some 'pending')
- Trip dates are randomized within the last 90 days

---

## 🐛 Troubleshooting

### "Connection refused"
- Check if MongoDB URI is correct in `.env`
- Verify IP whitelist in MongoDB Atlas

### "Duplicate key error"
- Database already has data with same unique fields
- Run seed script again (it clears data first)

### "Module not found"
- Run `npm install` in backend directory
- Check all model files are created

---

## 📞 Support

For issues or questions, refer to the main project documentation.
