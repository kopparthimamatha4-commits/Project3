# D-Drive MVP — Complete Seed Data Instructions
> Full guide to seeding realistic dummy data across MongoDB, Cloudinary, and all frontend pages.
> Classification: Internal Dev Use · Version 1.1 · February 2026

---

## ⚠️ Core Concept (Read First)

```
RIDER  = Owns the vehicle
         → Uploads: Vehicle info, Vehicle photos, RC document, Insurance document
         → Their vehicle is what the driver will drive during the trip

DRIVER = Professional driver only — owns NO vehicle in this platform
         → Uploads: Aadhaar card, PAN card, Driving Licence, Profile photo only
         → A driver gets assigned to a rider's vehicle for each trip

TRIP   = Rider's vehicle + Assigned driver + Rider as passenger
```

This is what makes D-Drive different from Uber/Ola.

---

## Table of Contents
1. [Overview & Architecture](#1-overview--architecture)
2. [Prerequisites & Setup](#2-prerequisites--setup)
3. [Cloudinary Asset Upload Strategy](#3-cloudinary-asset-upload-strategy)
4. [MongoDB Schemas Reference](#4-mongodb-schemas-reference)
5. [Seed Data Definitions (All Users)](#5-seed-data-definitions-all-users)
6. [Seed Script — Master Runner](#6-seed-script--master-runner)
7. [Backend API Routes & Data Retrieval](#7-backend-api-routes--data-retrieval)
8. [Frontend Page → Data Mapping](#8-frontend-page--data-mapping)
9. [Socket.io Events & Dummy Simulation](#9-socketio-events--dummy-simulation)
10. [Execution Checklist](#10-execution-checklist)

---

## 1. Overview & Architecture

### Seeded Users
| Email | Phone | Role | Name |
|---|---|---|---|
| rajesh.kumar@example.com | 9876543210 | rider | Rajesh Kumar |
| priya.sharma@example.com | 9876543211 | rider | Priya Sharma |
| vikram.singh@example.com | 9876543212 | driver | Vikram Singh |
| amit.patel@example.com | 9876543213 | driver | Amit Patel |
| admin@ddrive.com | 0000000000 | admin | Admin User |

**Password for all**: `password123` (bcrypt hashed before insert)

### Corrected Data Ownership

| Data Type | Owner | Why |
|---|---|---|
| Vehicle info (make, model, reg, color) | **RIDER** | Rider owns the car |
| Vehicle photos (front, back, interior) | **RIDER** | Their car, their photos |
| RC document image | **RIDER** | Registration Certificate belongs to car owner |
| Insurance document image | **RIDER** | Policy taken by car owner |
| Aadhaar card | **DRIVER** | Personal identity document of driver |
| PAN card | **DRIVER** | Personal tax document of driver |
| Driving Licence | **DRIVER** | Driver's personal licence |
| Profile photo/avatar | **BOTH** | Everyone has a profile photo |

### Data Relationships
```
Users
  ├── RIDERS
  │     ├── Vehicles  (rider owns 1 vehicle — uploads photos + RC + insurance)
  │     ├── WalletTransactions (top-ups + fare deductions)
  │     ├── Trips (as passenger in their own car)
  │     ├── Ratings (rates the driver post-trip)
  │     ├── Notifications
  │     └── SupportTickets
  │
  ├── DRIVERS
  │     ├── Documents (Aadhaar, PAN, Driving Licence — personal only)
  │     ├── Trips (as driver, assigned to ride rider's vehicle)
  │     ├── Transactions (earnings + payouts)
  │     ├── Ratings (rates the rider post-trip)
  │     └── Notifications
  │
  └── ADMIN
        ├── Verifies Driver Documents (Aadhaar, PAN, Licence)
        ├── Verifies Rider Vehicle Documents (RC, Insurance)
        ├── Manages all Trips, Users, Financials
        └── Resolves SupportTickets

Trips
  └── rider   (ref → User[rider])    ← passenger + car owner
  └── driver  (ref → User[driver])   ← professional who drives
  └── vehicle (ref → Vehicle)        ← rider's car being driven
```

---

## 2. Prerequisites & Setup

### Required Packages
```bash
npm install mongoose bcryptjs cloudinary dotenv axios
```

### `.env` Variables Required
```env
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/ddrive
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret
```

### File Structure for Seed Scripts
```
/seed/
  index.js                ← Master runner (runs all seeds in dependency order)
  cloudinary.setup.js     ← Uploads all assets to Cloudinary, saves URLs to JSON
  01.users.js             ← Seeds all 5 users
  02.vehicles.js          ← Seeds vehicles — RIDER OWNED
  03.rider_documents.js   ← Seeds vehicle documents — RIDER UPLOADED (RC + Insurance)
  04.driver_documents.js  ← Seeds personal documents — DRIVER UPLOADED (Aadhaar, PAN, Licence)
  05.trips.js             ← Seeds 8 trips
  06.transactions.js      ← Seeds all financial transactions
  07.ratings.js           ← Seeds post-trip ratings (bidirectional)
  08.notifications.js     ← Seeds notification history per user
  09.support.js           ← Seeds support tickets
  utils/
    ids.js                ← Pre-defined ObjectIds for cross-referencing
```

---

## 3. Cloudinary Asset Upload Strategy

### Cloudinary Folder Structure
```
ddrive/
  users/
    riders/
      rajesh_kumar_avatar.jpg
      priya_sharma_avatar.jpg
    drivers/
      vikram_singh_avatar.jpg
      amit_patel_avatar.jpg
    admin/
      admin_avatar.jpg

  vehicles/
    rajesh/
      rajesh_honda_city_front.jpg       ← Rajesh's Honda City front
      rajesh_honda_city_back.jpg        ← Rajesh's Honda City rear
      rajesh_honda_city_interior.jpg    ← Rajesh's Honda City interior
    priya/
      priya_hyundai_i20_front.jpg       ← Priya's Hyundai i20 front
      priya_hyundai_i20_back.jpg        ← Priya's Hyundai i20 rear
      priya_hyundai_i20_interior.jpg    ← Priya's Hyundai i20 interior

  documents/
    riders/
      rajesh_rc.jpg                     ← Rajesh's vehicle RC
      rajesh_insurance.jpg              ← Rajesh's vehicle insurance
      priya_rc.jpg                      ← Priya's vehicle RC
      priya_insurance.jpg               ← Priya's vehicle insurance (PENDING)
    drivers/
      vikram_aadhaar.jpg                ← Vikram's Aadhaar card
      vikram_pan.jpg                    ← Vikram's PAN card
      vikram_licence.jpg                ← Vikram's Driving Licence
      amit_aadhaar.jpg                  ← Amit's Aadhaar card
      amit_pan.jpg                      ← Amit's PAN card
      amit_licence.jpg                  ← Amit's Driving Licence (PENDING)
```

### Cloudinary Setup Script (`seed/cloudinary.setup.js`)
```javascript
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function uploadFromUrl(url, publicId, folder) {
  try {
    const result = await cloudinary.uploader.upload(url, {
      public_id: publicId,
      folder: `ddrive/${folder}`,
      overwrite: true,
    });
    console.log(`  ✅ ${publicId}`);
    return result.secure_url;
  } catch (err) {
    console.error(`  ❌ Failed: ${publicId} — ${err.message}`);
    return `https://placehold.co/400x400/1F2937/ffffff?text=${publicId}`;
  }
}

const assets = [
  // ── PROFILE PHOTOS (all 5 users) ──────────────────────────────
  { url: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&size=400&background=0D9488&color=fff&bold=true', id: 'rajesh_kumar_avatar', folder: 'users/riders' },
  { url: 'https://ui-avatars.com/api/?name=Priya+Sharma&size=400&background=7C3AED&color=fff&bold=true', id: 'priya_sharma_avatar', folder: 'users/riders' },
  { url: 'https://ui-avatars.com/api/?name=Vikram+Singh&size=400&background=2563EB&color=fff&bold=true', id: 'vikram_singh_avatar', folder: 'users/drivers' },
  { url: 'https://ui-avatars.com/api/?name=Amit+Patel&size=400&background=D97706&color=fff&bold=true', id: 'amit_patel_avatar', folder: 'users/drivers' },
  { url: 'https://ui-avatars.com/api/?name=Admin+User&size=400&background=312E81&color=fff&bold=true', id: 'admin_avatar', folder: 'users/admin' },

  // ── RAJESH'S VEHICLE PHOTOS (Honda City) — uploaded by rider ──
  { url: 'https://placehold.co/800x500/1D4ED8/ffffff?text=Honda+City+ZX+2023+MH+04+EF+7890', id: 'rajesh_honda_city_front', folder: 'vehicles/rajesh' },
  { url: 'https://placehold.co/800x500/1E40AF/ffffff?text=Honda+City+Rear+View+White', id: 'rajesh_honda_city_back', folder: 'vehicles/rajesh' },
  { url: 'https://placehold.co/800x500/1E3A8A/ffffff?text=Honda+City+Interior+Beige+Seats', id: 'rajesh_honda_city_interior', folder: 'vehicles/rajesh' },

  // ── PRIYA'S VEHICLE PHOTOS (Hyundai i20) — uploaded by rider ──
  { url: 'https://placehold.co/800x500/6D28D9/ffffff?text=Hyundai+i20+Asta+2022+MH+01+GH+2345', id: 'priya_hyundai_i20_front', folder: 'vehicles/priya' },
  { url: 'https://placehold.co/800x500/5B21B6/ffffff?text=Hyundai+i20+Rear+View+Silver', id: 'priya_hyundai_i20_back', folder: 'vehicles/priya' },
  { url: 'https://placehold.co/800x500/4C1D95/ffffff?text=Hyundai+i20+Interior+Black+Fabric', id: 'priya_hyundai_i20_interior', folder: 'vehicles/priya' },

  // ── RIDER VEHICLE DOCUMENTS — uploaded by riders for their cars ──
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=REGISTRATION+CERTIFICATE+Rajesh+Kumar+MH+04+EF+7890+Honda+City+ZX+2023', id: 'rajesh_rc', folder: 'documents/riders' },
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=VEHICLE+INSURANCE+POLICY+Rajesh+Kumar+MH+04+EF+7890+ICICI+GEN+2023+112233+Valid+Sep+2026', id: 'rajesh_insurance', folder: 'documents/riders' },
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=REGISTRATION+CERTIFICATE+Priya+Sharma+MH+01+GH+2345+Hyundai+i20+Asta+2022', id: 'priya_rc', folder: 'documents/riders' },
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=VEHICLE+INSURANCE+Priya+Sharma+MH+01+GH+2345+PENDING+VERIFICATION', id: 'priya_insurance', folder: 'documents/riders' },

  // ── DRIVER PERSONAL DOCUMENTS — uploaded by drivers (personal only, no vehicle) ──
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=AADHAAR+CARD+Vikram+Singh+DOB+12+Mar+1990+No+4532+8891+2340', id: 'vikram_aadhaar', folder: 'documents/drivers' },
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=PAN+CARD+Vikram+Singh+PAN+ABCVS1234K+DOB+12+03+1990', id: 'vikram_pan', folder: 'documents/drivers' },
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=DRIVING+LICENCE+Vikram+Singh+DL+MH0220190012345+Valid+Mar+2029+Class+LMV', id: 'vikram_licence', folder: 'documents/drivers' },
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=AADHAAR+CARD+Amit+Patel+DOB+25+Jul+1993+No+7821+3345+6789', id: 'amit_aadhaar', folder: 'documents/drivers' },
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=PAN+CARD+Amit+Patel+PAN+DEFAP5678L+DOB+25+07+1993', id: 'amit_pan', folder: 'documents/drivers' },
  { url: 'https://placehold.co/1200x800/111827/ffffff?text=DRIVING+LICENCE+Amit+Patel+DL+GJ0120180078901+PENDING+VERIFICATION+Class+LMV', id: 'amit_licence', folder: 'documents/drivers' },
];

async function uploadAllAssets() {
  console.log('🖼️  Uploading 22 assets to Cloudinary...\n');
  const urls = {};
  for (const asset of assets) {
    urls[asset.id] = await uploadFromUrl(asset.url, asset.id, asset.folder);
  }
  require('fs').writeFileSync(
    require('path').join(__dirname, 'cloudinary_urls.json'),
    JSON.stringify(urls, null, 2)
  );
  console.log(`\n✅ All 22 assets uploaded. URLs saved to seed/cloudinary_urls.json`);
  return urls;
}

module.exports = { uploadAllAssets };
if (require.main === module) uploadAllAssets();
```

**Total Cloudinary assets: 22**
- 5 profile avatars (riders + drivers + admin)
- 6 vehicle photos (3 per rider's car — front, rear, interior)
- 4 rider vehicle documents (RC + Insurance per rider, 1 intentionally pending)
- 6 driver personal documents (Aadhaar + PAN + Licence per driver, 1 licence intentionally pending)

---

## 4. MongoDB Schemas Reference

### User Schema
```javascript
// models/User.js
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  password: String,           // bcrypt hashed
  role: { type: String, enum: ['rider', 'driver', 'admin'] },
  avatar: String,             // Cloudinary URL — ALL users have this

  // ── RIDER-SPECIFIC fields ──────────────────────────────────
  walletBalance: Number,      // INR balance for fare payments
  totalTrips: Number,
  averageRating: Number,      // rating received FROM drivers

  // ── DRIVER-SPECIFIC fields ────────────────────────────────
  driverStatus: { type: String, enum: ['offline', 'online', 'on_trip'] },
  totalTrips: Number,
  averageRating: Number,      // rating received FROM riders
  licenceNumber: String,      // DL number for quick display
  accountDetails: {
    bankName: String,
    accountNumber: String,    // masked e.g. "****3456"
    ifscCode: String,
  },

  // ── SHARED fields ─────────────────────────────────────────
  isVerified: Boolean,        // admin approved their documents
  isActive: Boolean,
  isBlocked: Boolean,
  city: String,
  address: String,
  emergencyContacts: [{ name: String, phone: String }],
  createdAt: Date,
  updatedAt: Date,
}
```

### Vehicle Schema — OWNED BY RIDER
```javascript
// models/Vehicle.js
// ⚠️ 'owner' is ALWAYS a RIDER ObjectId — never a driver
{
  _id: ObjectId,
  owner: { type: ObjectId, ref: 'User' },    // ← RIDER who owns this car
  make: String,
  model: String,
  variant: String,
  year: Number,
  color: String,
  fuelType: { type: String, enum: ['petrol', 'diesel', 'cng', 'electric', 'hybrid'] },
  registrationNumber: String,
  vehicleType: { type: String, enum: ['sedan', 'suv', 'hatchback', 'luxury', 'mpv'] },
  seatingCapacity: Number,
  hasAC: Boolean,
  photos: [String],           // Cloudinary URLs — uploaded by rider
  isVerified: Boolean,        // admin verified RC + insurance
  isActive: Boolean,
  createdAt: Date,
}
```

### Document Schema — Two Categories
```javascript
// models/Document.js
{
  _id: ObjectId,
  user: { type: ObjectId, ref: 'User' },

  // Distinguishes who uploaded it and what type it is
  documentCategory: {
    type: String,
    enum: [
      'rider_vehicle_doc',     // RC, Insurance — uploaded by RIDER for their vehicle
      'driver_personal_doc',   // Aadhaar, PAN, Driving Licence — uploaded by DRIVER
    ]
  },

  documentType: {
    type: String,
    enum: [
      'vehicle_rc',            // rider_vehicle_doc
      'vehicle_insurance',     // rider_vehicle_doc
      'aadhaar',               // driver_personal_doc
      'pan_card',              // driver_personal_doc
      'driving_licence',       // driver_personal_doc
    ]
  },

  vehicle: { type: ObjectId, ref: 'Vehicle' }, // populated for rider_vehicle_doc only
  documentNumber: String,
  imageUrl: String,            // Cloudinary URL
  expiryDate: Date,            // for insurance + driving licence
  status: { type: String, enum: ['pending', 'verified', 'rejected'] },
  rejectionReason: String,
  verifiedAt: Date,
  verifiedBy: { type: ObjectId, ref: 'User' }, // admin
  createdAt: Date,
}
```

### Trip Schema
```javascript
// models/Trip.js
{
  _id: ObjectId,
  rider: { type: ObjectId, ref: 'User' },    // car owner / passenger
  driver: { type: ObjectId, ref: 'User' },   // professional driver assigned
  vehicle: { type: ObjectId, ref: 'Vehicle' }, // RIDER'S vehicle (not driver's)
  serviceType: { type: String, enum: ['point_to_point', 'hourly', 'outstation', 'scheduled', 'night_emergency'] },
  status: { type: String, enum: ['REQUESTED', 'DRIVER_ACCEPTED', 'DRIVER_ARRIVED', 'RIDE_STARTED', 'COMPLETED', 'CANCELLED'] },
  pickup: { address: String, coordinates: { lat: Number, lng: Number } },
  dropoff: { address: String, coordinates: { lat: Number, lng: Number } },
  otp: String,
  fareDetails: {
    baseFare: Number, distanceKm: Number, distanceFare: Number,
    timeFare: Number, surgeMultiplier: Number, waitingCharges: Number,
    nightSurcharge: Number, totalFare: Number,
    platformCommission: Number, driverEarnings: Number,
  },
  duration: Number,
  distanceKm: Number,
  startedAt: Date,
  completedAt: Date,
  cancelledAt: Date,
  cancellationReason: String,
  invoiceUrl: String,
  createdAt: Date,
}
```

---

## 5. Seed Data Definitions (All Users)

### Pre-Defined ObjectIds (`seed/utils/ids.js`)
```javascript
const mongoose = require('mongoose');

module.exports = {
  // Users
  RAJESH_ID: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c001'),
  PRIYA_ID:  new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c002'),
  VIKRAM_ID: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c003'),
  AMIT_ID:   new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c004'),
  ADMIN_ID:  new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c005'),

  // Vehicles — RIDER OWNED
  RAJESH_VEHICLE_ID: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c010'), // Rajesh's Honda City
  PRIYA_VEHICLE_ID:  new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c011'), // Priya's Hyundai i20

  // Trips
  TRIP_001: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c020'), // COMPLETED  — Rajesh Honda City, Vikram drives
  TRIP_002: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c021'), // COMPLETED  — Rajesh Honda City, Amit drives
  TRIP_003: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c022'), // COMPLETED  — Priya i20, Vikram drives (night)
  TRIP_004: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c023'), // COMPLETED  — Priya i20, Amit drives (outstation)
  TRIP_005: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c024'), // CANCELLED  — Rajesh Honda City
  TRIP_006: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c025'), // DRIVER_ACCEPTED — Priya i20, Vikram heading over
  TRIP_007: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c026'), // RIDE_STARTED   — Rajesh Honda City, Amit driving now
  TRIP_008: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c027'), // COMPLETED  — Rajesh Honda City, Vikram (outstation)
};
```

---

### Users Seed Data (`seed/01.users.js`)
```javascript
const bcrypt = require('bcryptjs');
const IDS = require('./utils/ids');
const URLS = require('./cloudinary_urls.json');

const hashedPassword = bcrypt.hashSync('password123', 10);

module.exports = [
  // ─── RIDERS (car owners) ────────────────────────────────────
  {
    _id: IDS.RAJESH_ID,
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '9876543210',
    password: hashedPassword,
    role: 'rider',
    avatar: URLS['rajesh_kumar_avatar'],
    isVerified: true,         // vehicle RC + insurance both verified
    isActive: true,
    isBlocked: false,
    walletBalance: 1250.00,
    averageRating: 4.7,       // rating given to Rajesh by drivers
    totalTrips: 6,
    city: 'Mumbai',
    address: '204, Lodha Palava, Dombivli East, Mumbai 421204',
    emergencyContacts: [
      { name: 'Sunita Kumar', phone: '9876500001' },
      { name: 'Ramesh Kumar', phone: '9876500002' },
    ],
    createdAt: new Date('2025-11-15T08:30:00Z'),
  },
  {
    _id: IDS.PRIYA_ID,
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '9876543211',
    password: hashedPassword,
    role: 'rider',
    avatar: URLS['priya_sharma_avatar'],
    isVerified: true,         // RC verified; insurance still pending
    isActive: true,
    isBlocked: false,
    walletBalance: 380.50,
    averageRating: 4.9,
    totalTrips: 3,
    city: 'Mumbai',
    address: '1102, Oberoi Exquisite, Goregaon East, Mumbai 400063',
    emergencyContacts: [
      { name: 'Anita Sharma', phone: '9876500003' },
    ],
    createdAt: new Date('2025-12-02T10:00:00Z'),
  },

  // ─── DRIVERS (professional drivers — no vehicle) ─────────────
  {
    _id: IDS.VIKRAM_ID,
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    phone: '9876543212',
    password: hashedPassword,
    role: 'driver',
    avatar: URLS['vikram_singh_avatar'],
    isVerified: true,         // all 3 personal docs verified
    isActive: true,
    isBlocked: false,
    driverStatus: 'online',
    averageRating: 4.8,
    totalTrips: 142,
    licenceNumber: 'MH0220190012345',
    city: 'Mumbai',
    address: '45, Shivaji Nagar, Govandi, Mumbai 400043',
    accountDetails: {
      bankName: 'State Bank of India',
      accountNumber: '****3456',
      ifscCode: 'SBIN0001234',
    },
    emergencyContacts: [{ name: 'Meena Singh', phone: '9876500004' }],
    createdAt: new Date('2025-10-01T09:00:00Z'),
  },
  {
    _id: IDS.AMIT_ID,
    name: 'Amit Patel',
    email: 'amit.patel@example.com',
    phone: '9876543213',
    password: hashedPassword,
    role: 'driver',
    avatar: URLS['amit_patel_avatar'],
    isVerified: false,        // driving licence pending — flag visible in admin
    isActive: true,
    isBlocked: false,
    driverStatus: 'on_trip',
    averageRating: 4.6,
    totalTrips: 89,
    licenceNumber: 'GJ0120180078901',
    city: 'Mumbai',
    address: '78, Sahyadri CHS, Andheri West, Mumbai 400058',
    accountDetails: {
      bankName: 'HDFC Bank',
      accountNumber: '****7890',
      ifscCode: 'HDFC0002345',
    },
    emergencyContacts: [{ name: 'Kavita Patel', phone: '9876500005' }],
    createdAt: new Date('2025-10-20T11:00:00Z'),
  },

  // ─── ADMIN ──────────────────────────────────────────────────
  {
    _id: IDS.ADMIN_ID,
    name: 'Admin User',
    email: 'admin@ddrive.com',
    phone: '0000000000',
    password: hashedPassword,
    role: 'admin',
    avatar: URLS['admin_avatar'],
    isVerified: true,
    isActive: true,
    isBlocked: false,
    city: 'Mumbai',
    createdAt: new Date('2025-09-01T00:00:00Z'),
  },
];
```

---

### Vehicles Seed Data (`seed/02.vehicles.js`)
```javascript
// ⚠️ ALL vehicles belong to RIDERS
// The 'owner' field is always a RIDER's _id — never a driver
const IDS = require('./utils/ids');
const URLS = require('./cloudinary_urls.json');

module.exports = [
  // ─── RAJESH'S VEHICLE — Honda City ZX ───────────────────────
  {
    _id: IDS.RAJESH_VEHICLE_ID,
    owner: IDS.RAJESH_ID,            // ← RIDER Rajesh owns this
    make: 'Honda',
    model: 'City',
    variant: 'ZX CVT',
    year: 2023,
    color: 'Platinum White Pearl',
    fuelType: 'petrol',
    registrationNumber: 'MH 04 EF 7890',
    vehicleType: 'sedan',
    seatingCapacity: 5,
    hasAC: true,
    photos: [
      URLS['rajesh_honda_city_front'],
      URLS['rajesh_honda_city_back'],
      URLS['rajesh_honda_city_interior'],
    ],
    isVerified: true,
    isActive: true,
    createdAt: new Date('2025-11-15T09:00:00Z'),
  },

  // ─── PRIYA'S VEHICLE — Hyundai i20 Asta ─────────────────────
  {
    _id: IDS.PRIYA_VEHICLE_ID,
    owner: IDS.PRIYA_ID,             // ← RIDER Priya owns this
    make: 'Hyundai',
    model: 'i20',
    variant: 'Asta (O) Turbo DCT',
    year: 2022,
    color: 'Starry Night',
    fuelType: 'petrol',
    registrationNumber: 'MH 01 GH 2345',
    vehicleType: 'hatchback',
    seatingCapacity: 5,
    hasAC: true,
    photos: [
      URLS['priya_hyundai_i20_front'],
      URLS['priya_hyundai_i20_back'],
      URLS['priya_hyundai_i20_interior'],
    ],
    isVerified: true,
    isActive: true,
    createdAt: new Date('2025-12-02T10:30:00Z'),
  },
];
```

---

### Rider Vehicle Documents (`seed/03.rider_documents.js`)
```javascript
// ⚠️ These are vehicle ownership documents uploaded by RIDERS
// documentCategory: 'rider_vehicle_doc'
// This has NOTHING to do with the driver
const IDS = require('./utils/ids');
const URLS = require('./cloudinary_urls.json');

module.exports = [
  // ─── RAJESH'S VEHICLE DOCUMENTS ────────────────────────────
  {
    user: IDS.RAJESH_ID,
    documentCategory: 'rider_vehicle_doc',
    documentType: 'vehicle_rc',
    vehicle: IDS.RAJESH_VEHICLE_ID,
    documentNumber: 'MH042023RC7890',
    imageUrl: URLS['rajesh_rc'],
    status: 'verified',
    verifiedAt: new Date('2025-11-17T11:00:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-11-15T09:30:00Z'),
  },
  {
    user: IDS.RAJESH_ID,
    documentCategory: 'rider_vehicle_doc',
    documentType: 'vehicle_insurance',
    vehicle: IDS.RAJESH_VEHICLE_ID,
    documentNumber: 'ICICI-GEN-2023-112233',
    imageUrl: URLS['rajesh_insurance'],
    expiryDate: new Date('2026-09-14'),
    status: 'verified',
    verifiedAt: new Date('2025-11-17T11:05:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-11-15T09:35:00Z'),
  },

  // ─── PRIYA'S VEHICLE DOCUMENTS ──────────────────────────────
  {
    user: IDS.PRIYA_ID,
    documentCategory: 'rider_vehicle_doc',
    documentType: 'vehicle_rc',
    vehicle: IDS.PRIYA_VEHICLE_ID,
    documentNumber: 'MH012022RC2345',
    imageUrl: URLS['priya_rc'],
    status: 'verified',
    verifiedAt: new Date('2025-12-04T14:00:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-12-02T11:00:00Z'),
  },
  {
    user: IDS.PRIYA_ID,
    documentCategory: 'rider_vehicle_doc',
    documentType: 'vehicle_insurance',
    vehicle: IDS.PRIYA_VEHICLE_ID,
    documentNumber: 'HDFC-GEN-2022-445566',
    imageUrl: URLS['priya_insurance'],
    expiryDate: new Date('2026-11-30'),
    // ⬇️ INTENTIONALLY PENDING — fills admin verification queue
    status: 'pending',
    createdAt: new Date('2025-12-02T11:05:00Z'),
  },
];
```

---

### Driver Personal Documents (`seed/04.driver_documents.js`)
```javascript
// ⚠️ These are PERSONAL IDENTITY documents uploaded by DRIVERS only
// documentCategory: 'driver_personal_doc'
// Drivers do NOT upload RC or Insurance — they own no vehicle
const IDS = require('./utils/ids');
const URLS = require('./cloudinary_urls.json');

module.exports = [
  // ─── VIKRAM'S PERSONAL DOCUMENTS ────────────────────────────
  {
    user: IDS.VIKRAM_ID,
    documentCategory: 'driver_personal_doc',
    documentType: 'aadhaar',
    documentNumber: '4532 8891 2340',
    imageUrl: URLS['vikram_aadhaar'],
    status: 'verified',
    verifiedAt: new Date('2025-10-03T12:00:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-01T10:00:00Z'),
  },
  {
    user: IDS.VIKRAM_ID,
    documentCategory: 'driver_personal_doc',
    documentType: 'pan_card',
    documentNumber: 'ABCVS1234K',
    imageUrl: URLS['vikram_pan'],
    status: 'verified',
    verifiedAt: new Date('2025-10-03T12:05:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-01T10:05:00Z'),
  },
  {
    user: IDS.VIKRAM_ID,
    documentCategory: 'driver_personal_doc',
    documentType: 'driving_licence',
    documentNumber: 'MH0220190012345',
    imageUrl: URLS['vikram_licence'],
    expiryDate: new Date('2029-03-11'),
    status: 'verified',
    verifiedAt: new Date('2025-10-03T12:10:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-01T10:10:00Z'),
  },

  // ─── AMIT'S PERSONAL DOCUMENTS ──────────────────────────────
  {
    user: IDS.AMIT_ID,
    documentCategory: 'driver_personal_doc',
    documentType: 'aadhaar',
    documentNumber: '7821 3345 6789',
    imageUrl: URLS['amit_aadhaar'],
    status: 'verified',
    verifiedAt: new Date('2025-10-22T14:00:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-20T12:00:00Z'),
  },
  {
    user: IDS.AMIT_ID,
    documentCategory: 'driver_personal_doc',
    documentType: 'pan_card',
    documentNumber: 'DEFAP5678L',
    imageUrl: URLS['amit_pan'],
    status: 'verified',
    verifiedAt: new Date('2025-10-22T14:05:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-20T12:05:00Z'),
  },
  {
    user: IDS.AMIT_ID,
    documentCategory: 'driver_personal_doc',
    documentType: 'driving_licence',
    documentNumber: 'GJ0120180078901',
    imageUrl: URLS['amit_licence'],
    expiryDate: new Date('2028-07-24'),
    // ⬇️ INTENTIONALLY PENDING — fills admin driver verification queue
    status: 'pending',
    createdAt: new Date('2025-10-20T12:10:00Z'),
  },
];
```

---

### Trips Seed Data (`seed/05.trips.js`)
```javascript
// IMPORTANT: vehicle field ALWAYS = the RIDER's vehicle
// The driver is just the professional assigned to drive that vehicle
const IDS = require('./utils/ids');

module.exports = [
  // ─── TRIP 001: COMPLETED — Rajesh's Honda City, Vikram drives ───
  {
    _id: IDS.TRIP_001,
    rider: IDS.RAJESH_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.RAJESH_VEHICLE_ID,  // ← Rajesh's Honda City
    serviceType: 'point_to_point',
    status: 'COMPLETED',
    pickup: { address: '204, Lodha Palava, Dombivli East, Mumbai', coordinates: { lat: 19.2183, lng: 73.0872 } },
    dropoff: { address: 'Chhatrapati Shivaji Maharaj Terminus, Mumbai', coordinates: { lat: 18.9401, lng: 72.8354 } },
    otp: '4821',
    fareDetails: { baseFare: 50, distanceKm: 42.3, distanceFare: 211.50, timeFare: 45, surgeMultiplier: 1.0, waitingCharges: 0, nightSurcharge: 0, totalFare: 306.50, platformCommission: 61.30, driverEarnings: 245.20 },
    duration: 68, distanceKm: 42.3,
    startedAt: new Date('2025-12-10T09:15:00Z'),
    completedAt: new Date('2025-12-10T10:23:00Z'),
    invoiceUrl: 'https://placehold.co/800x1100/111827/ffffff?text=Invoice+TRIP001+Rajesh+Kumar+Rs306.50',
    createdAt: new Date('2025-12-10T09:00:00Z'),
  },

  // ─── TRIP 002: COMPLETED — Rajesh's Honda City, Amit drives (hourly) ───
  {
    _id: IDS.TRIP_002,
    rider: IDS.RAJESH_ID,
    driver: IDS.AMIT_ID,
    vehicle: IDS.RAJESH_VEHICLE_ID,  // ← Same Rajesh's Honda City, different driver
    serviceType: 'hourly',
    status: 'COMPLETED',
    pickup: { address: '204, Lodha Palava, Dombivli East, Mumbai', coordinates: { lat: 19.2183, lng: 73.0872 } },
    dropoff: { address: 'Navi Mumbai APMC Market, Vashi', coordinates: { lat: 19.0793, lng: 73.0097 } },
    otp: '7312',
    fareDetails: { baseFare: 150, distanceKm: 22.1, distanceFare: 110.50, timeFare: 120, surgeMultiplier: 1.2, waitingCharges: 16, nightSurcharge: 0, totalFare: 475.80, platformCommission: 95.16, driverEarnings: 380.64 },
    duration: 120, distanceKm: 22.1,
    startedAt: new Date('2026-01-05T14:00:00Z'),
    completedAt: new Date('2026-01-05T16:00:00Z'),
    invoiceUrl: 'https://placehold.co/800x1100/111827/ffffff?text=Invoice+TRIP002+Rajesh+Kumar+Rs475.80',
    createdAt: new Date('2026-01-05T13:45:00Z'),
  },

  // ─── TRIP 003: COMPLETED — Priya's Hyundai i20, Vikram drives (night) ───
  {
    _id: IDS.TRIP_003,
    rider: IDS.PRIYA_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.PRIYA_VEHICLE_ID,   // ← Priya's Hyundai i20
    serviceType: 'night_emergency',
    status: 'COMPLETED',
    pickup: { address: '1102, Oberoi Exquisite, Goregaon East, Mumbai', coordinates: { lat: 19.1548, lng: 72.8494 } },
    dropoff: { address: 'Bandra Kurla Complex, Mumbai', coordinates: { lat: 19.0652, lng: 72.8680 } },
    otp: '5594',
    fareDetails: { baseFare: 50, distanceKm: 14.7, distanceFare: 73.50, timeFare: 30, surgeMultiplier: 1.5, waitingCharges: 0, nightSurcharge: 45, totalFare: 297, platformCommission: 74.25, driverEarnings: 222.75 },
    duration: 28, distanceKm: 14.7,
    startedAt: new Date('2026-01-12T23:45:00Z'),
    completedAt: new Date('2026-01-13T00:13:00Z'),
    invoiceUrl: 'https://placehold.co/800x1100/111827/ffffff?text=Invoice+TRIP003+Priya+Sharma+Rs297',
    createdAt: new Date('2026-01-12T23:30:00Z'),
  },

  // ─── TRIP 004: COMPLETED — Priya's i20, Amit drives (outstation) ───
  {
    _id: IDS.TRIP_004,
    rider: IDS.PRIYA_ID,
    driver: IDS.AMIT_ID,
    vehicle: IDS.PRIYA_VEHICLE_ID,   // ← Priya's i20 taken to Pune
    serviceType: 'outstation',
    status: 'COMPLETED',
    pickup: { address: '1102, Oberoi Exquisite, Goregaon East, Mumbai', coordinates: { lat: 19.1548, lng: 72.8494 } },
    dropoff: { address: 'Pune Airport, Lohegaon, Pune', coordinates: { lat: 18.5788, lng: 73.9108 } },
    otp: '9043',
    fareDetails: { baseFare: 200, distanceKm: 152, distanceFare: 912, timeFare: 0, surgeMultiplier: 1.0, waitingCharges: 0, nightSurcharge: 0, totalFare: 1412, platformCommission: 211.80, driverEarnings: 1200.20 },
    duration: 195, distanceKm: 152,
    startedAt: new Date('2026-01-20T07:00:00Z'),
    completedAt: new Date('2026-01-20T10:15:00Z'),
    invoiceUrl: 'https://placehold.co/800x1100/111827/ffffff?text=Invoice+TRIP004+Priya+Sharma+Rs1412',
    createdAt: new Date('2026-01-20T06:45:00Z'),
  },

  // ─── TRIP 005: CANCELLED — Rajesh's Honda City ───
  {
    _id: IDS.TRIP_005,
    rider: IDS.RAJESH_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.RAJESH_VEHICLE_ID,
    serviceType: 'point_to_point',
    status: 'CANCELLED',
    pickup: { address: 'Phoenix Palladium Mall, Lower Parel, Mumbai', coordinates: { lat: 18.9941, lng: 72.8266 } },
    dropoff: { address: 'Haji Ali Dargah, Mumbai', coordinates: { lat: 18.9825, lng: 72.8090 } },
    otp: '1122',
    fareDetails: { baseFare: 50, distanceKm: 3.2, distanceFare: 16, timeFare: 0, surgeMultiplier: 1.0, waitingCharges: 0, nightSurcharge: 0, totalFare: 0, platformCommission: 0, driverEarnings: 0 },
    duration: 0, distanceKm: 3.2,
    cancelledAt: new Date('2026-01-25T18:10:00Z'),
    cancellationReason: 'Rider cancelled before driver arrived — within free cancellation window',
    createdAt: new Date('2026-01-25T18:00:00Z'),
  },

  // ─── TRIP 006: DRIVER_ACCEPTED — Priya's i20, Vikram heading to pickup ───
  // Simulates Vikram walking/travelling to Priya's location to drive her i20
  {
    _id: IDS.TRIP_006,
    rider: IDS.PRIYA_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.PRIYA_VEHICLE_ID,   // ← Vikram will drive Priya's i20
    serviceType: 'point_to_point',
    status: 'DRIVER_ACCEPTED',
    pickup: { address: '1102, Oberoi Exquisite, Goregaon East, Mumbai', coordinates: { lat: 19.1548, lng: 72.8494 } },
    dropoff: { address: 'Juhu Beach, Mumbai', coordinates: { lat: 19.0990, lng: 72.8265 } },
    otp: '3366',
    fareDetails: { baseFare: 50, distanceKm: 8.4, distanceFare: 42, timeFare: 18, surgeMultiplier: 1.0, waitingCharges: 0, nightSurcharge: 0, totalFare: 110, platformCommission: 22, driverEarnings: 88 },
    distanceKm: 8.4,
    createdAt: new Date('2026-02-23T08:30:00Z'),
  },

  // ─── TRIP 007: RIDE_STARTED — Rajesh's Honda City, Amit currently driving ───
  // Amit is RIGHT NOW driving Rajesh's Honda City — active in-progress trip
  {
    _id: IDS.TRIP_007,
    rider: IDS.RAJESH_ID,
    driver: IDS.AMIT_ID,
    vehicle: IDS.RAJESH_VEHICLE_ID,  // ← Amit is driving Rajesh's Honda City
    serviceType: 'hourly',
    status: 'RIDE_STARTED',
    pickup: { address: 'Andheri Railway Station, Mumbai', coordinates: { lat: 19.1197, lng: 72.8466 } },
    dropoff: { address: 'NESCO IT Park, Goregaon West, Mumbai', coordinates: { lat: 19.1548, lng: 72.8395 } },
    otp: '8877',
    fareDetails: { baseFare: 150, distanceKm: 5.2, distanceFare: 26, timeFare: 60, surgeMultiplier: 1.0, waitingCharges: 0, nightSurcharge: 0, totalFare: 236, platformCommission: 47.20, driverEarnings: 188.80 },
    distanceKm: 5.2,
    startedAt: new Date('2026-02-23T09:05:00Z'),
    createdAt: new Date('2026-02-23T08:55:00Z'),
  },

  // ─── TRIP 008: COMPLETED — Rajesh's Honda City, Vikram drives (outstation) ───
  {
    _id: IDS.TRIP_008,
    rider: IDS.RAJESH_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.RAJESH_VEHICLE_ID,
    serviceType: 'outstation',
    status: 'COMPLETED',
    pickup: { address: '204, Lodha Palava, Dombivli East, Mumbai', coordinates: { lat: 19.2183, lng: 73.0872 } },
    dropoff: { address: 'Lavasa City Center, Pune', coordinates: { lat: 18.4068, lng: 73.5043 } },
    otp: '2255',
    fareDetails: { baseFare: 200, distanceKm: 108, distanceFare: 648, timeFare: 0, surgeMultiplier: 1.0, waitingCharges: 0, nightSurcharge: 0, totalFare: 1048, platformCommission: 157.20, driverEarnings: 890.80 },
    duration: 155, distanceKm: 108,
    startedAt: new Date('2026-02-15T06:30:00Z'),
    completedAt: new Date('2026-02-15T09:05:00Z'),
    invoiceUrl: 'https://placehold.co/800x1100/111827/ffffff?text=Invoice+TRIP008+Rajesh+Kumar+Rs1048',
    createdAt: new Date('2026-02-15T06:00:00Z'),
  },
];
```

---

### Transactions Seed Data (`seed/06.transactions.js`)
```javascript
const IDS = require('./utils/ids');

module.exports = [
  // ─── RIDER WALLET TOP-UPS ────────────────────────────────────
  { user: IDS.RAJESH_ID, type: 'wallet_topup', amount: 1000, balance_before: 0, balance_after: 1000, status: 'completed', description: 'First wallet top-up via card', paymentMethod: 'card', razorpayOrderId: 'order_RZP_003', createdAt: new Date('2025-11-14T12:00:00Z') },
  { user: IDS.RAJESH_ID, type: 'wallet_topup', amount: 500, balance_before: 750, balance_after: 1250, status: 'completed', description: 'Wallet recharged via UPI', paymentMethod: 'upi', razorpayOrderId: 'order_RZP_001', createdAt: new Date('2026-02-10T10:00:00Z') },
  { user: IDS.PRIYA_ID, type: 'wallet_topup', amount: 2000, balance_before: 0, balance_after: 2000, status: 'completed', description: 'First wallet top-up via UPI', paymentMethod: 'upi', razorpayOrderId: 'order_RZP_002', createdAt: new Date('2025-12-01T11:00:00Z') },

  // ─── RIDER FARE DEDUCTIONS (from wallet) ─────────────────────
  { trip: IDS.TRIP_001, user: IDS.RAJESH_ID, type: 'fare_deduction', amount: 306.50, balance_before: 900, balance_after: 593.50, status: 'completed', description: 'Honda City trip — Dombivli to CSMT', paymentMethod: 'wallet', createdAt: new Date('2025-12-10T10:23:00Z') },
  { trip: IDS.TRIP_002, user: IDS.RAJESH_ID, type: 'fare_deduction', amount: 475.80, balance_before: 1593.50, balance_after: 1117.70, status: 'completed', description: 'Honda City hourly trip — 2 hours', paymentMethod: 'wallet', createdAt: new Date('2026-01-05T16:00:00Z') },
  { trip: IDS.TRIP_003, user: IDS.PRIYA_ID, type: 'fare_deduction', amount: 297, balance_before: 2000, balance_after: 1703, status: 'completed', description: 'Hyundai i20 night trip — Goregaon to BKC', paymentMethod: 'wallet', createdAt: new Date('2026-01-13T00:13:00Z') },
  { trip: IDS.TRIP_004, user: IDS.PRIYA_ID, type: 'fare_deduction', amount: 1412, balance_before: 1703, balance_after: 291, status: 'completed', description: 'Hyundai i20 outstation — Mumbai to Pune', paymentMethod: 'wallet', createdAt: new Date('2026-01-20T10:15:00Z') },
  { trip: IDS.TRIP_008, user: IDS.RAJESH_ID, type: 'fare_deduction', amount: 1048, balance_before: 1750, balance_after: 702, status: 'completed', description: 'Honda City outstation — Dombivli to Lavasa', paymentMethod: 'wallet', createdAt: new Date('2026-02-15T09:05:00Z') },

  // ─── DRIVER EARNINGS ─────────────────────────────────────────
  { trip: IDS.TRIP_001, user: IDS.VIKRAM_ID, type: 'driver_earning', amount: 245.20, balance_before: 8200, balance_after: 8445.20, status: 'completed', description: 'Drove Rajesh Kumar\'s Honda City — Dombivli to CSMT', paymentMethod: 'wallet', createdAt: new Date('2025-12-10T10:23:00Z') },
  { trip: IDS.TRIP_002, user: IDS.AMIT_ID, type: 'driver_earning', amount: 380.64, balance_before: 5800, balance_after: 6180.64, status: 'completed', description: 'Drove Rajesh Kumar\'s Honda City — Hourly 2hrs', paymentMethod: 'wallet', createdAt: new Date('2026-01-05T16:00:00Z') },
  { trip: IDS.TRIP_003, user: IDS.VIKRAM_ID, type: 'driver_earning', amount: 222.75, balance_before: 8750, balance_after: 8972.75, status: 'completed', description: 'Drove Priya Sharma\'s Hyundai i20 — Night trip to BKC', paymentMethod: 'wallet', createdAt: new Date('2026-01-13T00:13:00Z') },
  { trip: IDS.TRIP_004, user: IDS.AMIT_ID, type: 'driver_earning', amount: 1200.20, balance_before: 6180, balance_after: 7380.20, status: 'completed', description: 'Drove Priya Sharma\'s Hyundai i20 — Mumbai to Pune', paymentMethod: 'wallet', createdAt: new Date('2026-01-20T10:15:00Z') },
  { trip: IDS.TRIP_008, user: IDS.VIKRAM_ID, type: 'driver_earning', amount: 890.80, balance_before: 9200, balance_after: 10090.80, status: 'completed', description: 'Drove Rajesh Kumar\'s Honda City — Dombivli to Lavasa', paymentMethod: 'wallet', createdAt: new Date('2026-02-15T09:05:00Z') },

  // ─── DRIVER PAYOUTS ───────────────────────────────────────────
  { user: IDS.VIKRAM_ID, type: 'payout', amount: 8500, balance_before: 9700, balance_after: 1200, status: 'completed', description: 'Weekly payout to SBI account ****3456', paymentMethod: 'razorpay', razorpayOrderId: 'payout_RZP_VIK_001', createdAt: new Date('2026-02-17T10:00:00Z') },
  { user: IDS.AMIT_ID, type: 'payout', amount: 7200, balance_before: 7400, balance_after: 200, status: 'pending', description: 'Weekly payout to HDFC account ****7890 — processing', paymentMethod: 'razorpay', razorpayOrderId: 'payout_RZP_AMT_001', createdAt: new Date('2026-02-22T10:00:00Z') },
];
```

---

### Ratings Seed Data (`seed/07.ratings.js`)
```javascript
const IDS = require('./utils/ids');

module.exports = [
  // ─── RIDER → DRIVER ratings ──────────────────────────────────
  { trip: IDS.TRIP_001, givenBy: IDS.RAJESH_ID, givenTo: IDS.VIKRAM_ID, rating: 5, review: 'Vikram was extremely professional. Knew all the best routes to CSMT and handled my Honda City with care!', createdAt: new Date('2025-12-10T10:30:00Z') },
  { trip: IDS.TRIP_002, givenBy: IDS.RAJESH_ID, givenTo: IDS.AMIT_ID, rating: 4, review: 'Good driver, took care of my car well. Slight delay at pickup but handled the hourly booking smoothly.', createdAt: new Date('2026-01-05T16:10:00Z') },
  { trip: IDS.TRIP_003, givenBy: IDS.PRIYA_ID, givenTo: IDS.VIKRAM_ID, rating: 5, review: 'Felt completely safe travelling alone late at night. Vikram drove my i20 carefully and was reassuring throughout.', createdAt: new Date('2026-01-13T00:20:00Z') },
  { trip: IDS.TRIP_004, givenBy: IDS.PRIYA_ID, givenTo: IDS.AMIT_ID, rating: 5, review: 'Amit drove my i20 all the way to Pune flawlessly. The ghats can be tricky but he handled them perfectly. No scratches, no issues!', createdAt: new Date('2026-01-20T10:30:00Z') },
  { trip: IDS.TRIP_008, givenBy: IDS.RAJESH_ID, givenTo: IDS.VIKRAM_ID, rating: 4, review: 'Great outstation drive to Lavasa. Vikram was punctual and drove my Honda City carefully on the mountain roads.', createdAt: new Date('2026-02-15T09:20:00Z') },

  // ─── DRIVER → RIDER ratings ──────────────────────────────────
  { trip: IDS.TRIP_001, givenBy: IDS.VIKRAM_ID, givenTo: IDS.RAJESH_ID, rating: 5, review: 'Very polite and well-prepared rider. Car was clean and fueled. OTP provided instantly on arrival.', createdAt: new Date('2025-12-10T10:35:00Z') },
  { trip: IDS.TRIP_002, givenBy: IDS.AMIT_ID, givenTo: IDS.RAJESH_ID, rating: 4, review: 'Friendly rider with clear instructions for all the stops. Good experience.', createdAt: new Date('2026-01-05T16:15:00Z') },
  { trip: IDS.TRIP_003, givenBy: IDS.VIKRAM_ID, givenTo: IDS.PRIYA_ID, rating: 5, review: 'Respectful and patient. Car was well maintained. Good rider for late-night trips.', createdAt: new Date('2026-01-13T00:25:00Z') },
  { trip: IDS.TRIP_004, givenBy: IDS.AMIT_ID, givenTo: IDS.PRIYA_ID, rating: 5, review: 'Excellent rider for the long outstation run. Very courteous throughout the 3-hour drive.', createdAt: new Date('2026-01-20T10:32:00Z') },
];
```

---

### Notifications Seed Data (`seed/08.notifications.js`)
```javascript
const IDS = require('./utils/ids');

module.exports = [
  // ─── RAJESH (rider) ──────────────────────────────────────────
  { user: IDS.RAJESH_ID, type: 'booking_confirmed', title: 'Booking Confirmed', message: 'Finding a driver for your Honda City. Please be ready near your vehicle.', isRead: true, data: { tripId: IDS.TRIP_001 }, createdAt: new Date('2025-12-10T09:00:00Z') },
  { user: IDS.RAJESH_ID, type: 'driver_accepted', title: 'Driver Assigned!', message: 'Vikram Singh will drive your Honda City. He is on his way. ETA: 8 mins. Your OTP: 4821', isRead: true, data: { tripId: IDS.TRIP_001, driverName: 'Vikram Singh', eta: 8, otp: '4821' }, createdAt: new Date('2025-12-10T09:02:00Z') },
  { user: IDS.RAJESH_ID, type: 'trip_completed', title: 'Trip Completed', message: 'Honda City trip to CSMT complete. ₹306.50 deducted. Invoice ready to download.', isRead: true, data: { tripId: IDS.TRIP_001, fare: 306.50 }, createdAt: new Date('2025-12-10T10:23:00Z') },
  { user: IDS.RAJESH_ID, type: 'trip_completed', title: 'Trip Completed', message: 'Outstation Honda City trip to Lavasa complete. ₹1,048 deducted. Invoice ready.', isRead: true, data: { tripId: IDS.TRIP_008, fare: 1048 }, createdAt: new Date('2026-02-15T09:05:00Z') },
  { user: IDS.RAJESH_ID, type: 'wallet_topup', title: 'Wallet Recharged', message: 'Your D-Drive wallet has been recharged with ₹500 via UPI.', isRead: false, data: { amount: 500 }, createdAt: new Date('2026-02-10T10:00:00Z') },
  { user: IDS.RAJESH_ID, type: 'driver_accepted', title: 'Driver Assigned — Trip Ongoing', message: 'Amit Patel is now driving your Honda City. OTP 8877 verified. Trip started.', isRead: false, data: { tripId: IDS.TRIP_007, driverName: 'Amit Patel', otp: '8877' }, createdAt: new Date('2026-02-23T09:05:00Z') },

  // ─── PRIYA (rider) ───────────────────────────────────────────
  { user: IDS.PRIYA_ID, type: 'driver_accepted', title: 'Driver Assigned!', message: 'Vikram Singh is heading to your Hyundai i20. ETA: 5 mins. Your OTP: 3366', isRead: false, data: { tripId: IDS.TRIP_006, driverName: 'Vikram Singh', eta: 5, otp: '3366' }, createdAt: new Date('2026-02-23T08:32:00Z') },
  { user: IDS.PRIYA_ID, type: 'trip_completed', title: 'Trip Completed', message: 'i20 night trip to BKC complete. ₹297 deducted.', isRead: true, data: { tripId: IDS.TRIP_003, fare: 297 }, createdAt: new Date('2026-01-13T00:13:00Z') },
  { user: IDS.PRIYA_ID, type: 'document_pending', title: 'Insurance Document Pending', message: 'Your Hyundai i20 insurance document is under admin review. We\'ll notify you once approved.', isRead: true, data: { documentType: 'vehicle_insurance' }, createdAt: new Date('2025-12-03T09:00:00Z') },
  { user: IDS.PRIYA_ID, type: 'trip_completed', title: 'Trip Completed', message: 'Outstation i20 trip to Pune complete. ₹1,412 deducted.', isRead: true, data: { tripId: IDS.TRIP_004, fare: 1412 }, createdAt: new Date('2026-01-20T10:15:00Z') },

  // ─── VIKRAM (driver) ─────────────────────────────────────────
  { user: IDS.VIKRAM_ID, type: 'new_request', title: 'New Drive Request', message: 'Rajesh Kumar needs you to drive his Honda City from Dombivli to CSMT. Earn ₹245.20', isRead: true, data: { tripId: IDS.TRIP_001, vehicleInfo: 'Honda City ZX · MH 04 EF 7890' }, createdAt: new Date('2025-12-10T09:01:00Z') },
  { user: IDS.VIKRAM_ID, type: 'payout_processed', title: 'Payout Successful!', message: 'Weekly payout of ₹8,500 sent to SBI account ****3456.', isRead: true, data: { amount: 8500 }, createdAt: new Date('2026-02-17T10:00:00Z') },
  { user: IDS.VIKRAM_ID, type: 'new_request', title: 'New Drive Request', message: 'Priya Sharma needs you to drive her Hyundai i20 from Goregaon to Juhu. Earn ₹88', isRead: false, data: { tripId: IDS.TRIP_006, vehicleInfo: 'Hyundai i20 Asta · MH 01 GH 2345' }, createdAt: new Date('2026-02-23T08:30:00Z') },
  { user: IDS.VIKRAM_ID, type: 'document_verified', title: 'All Documents Verified ✅', message: 'Your Aadhaar, PAN, and Driving Licence have been verified. You can now accept ride requests.', isRead: true, data: {}, createdAt: new Date('2025-10-03T12:15:00Z') },

  // ─── AMIT (driver) ───────────────────────────────────────────
  { user: IDS.AMIT_ID, type: 'new_request', title: 'New Drive Request', message: 'Rajesh Kumar needs you to drive his Honda City — Hourly booking 2hrs. Earn ₹380.64', isRead: true, data: { tripId: IDS.TRIP_002, vehicleInfo: 'Honda City ZX · MH 04 EF 7890' }, createdAt: new Date('2026-01-05T13:46:00Z') },
  { user: IDS.AMIT_ID, type: 'payout_pending', title: 'Payout Processing', message: 'Weekly payout of ₹7,200 is being processed to HDFC ****7890. Expected within 24 hours.', isRead: false, data: { amount: 7200 }, createdAt: new Date('2026-02-22T10:00:00Z') },
  { user: IDS.AMIT_ID, type: 'document_pending', title: 'Driving Licence Under Review', message: 'Your Driving Licence is pending admin verification. Existing trips are unaffected.', isRead: true, data: { documentType: 'driving_licence' }, createdAt: new Date('2025-10-21T09:00:00Z') },
];
```

---

### Support Tickets Seed Data (`seed/09.support.js`)
```javascript
const IDS = require('./utils/ids');

module.exports = [
  {
    user: IDS.RAJESH_ID, trip: IDS.TRIP_005,
    category: 'trip_issue',
    subject: 'Cancellation charge applied incorrectly',
    description: 'I cancelled before the driver had even left their location. I should be within the free cancellation window.',
    status: 'resolved', priority: 'medium',
    resolvedAt: new Date('2026-01-26T14:00:00Z'),
    resolvedBy: IDS.ADMIN_ID,
    resolution: 'Trip log reviewed. Cancellation was within free window. No charge applied. Ticket closed.',
    createdAt: new Date('2026-01-25T18:30:00Z'),
  },
  {
    user: IDS.PRIYA_ID, trip: IDS.TRIP_003,
    category: 'driver_behavior',
    subject: 'Driver took slightly longer route in my i20',
    description: 'Route showed a small deviation from the optimal path at night. Reached safely but wanted to flag it.',
    status: 'closed', priority: 'low',
    resolvedAt: new Date('2026-01-15T10:00:00Z'),
    resolvedBy: IDS.ADMIN_ID,
    resolution: 'GPS log reviewed. Minor 0.8km detour due to road construction near Andheri. No policy violation. ₹20 wallet credit issued as goodwill.',
    createdAt: new Date('2026-01-13T09:00:00Z'),
  },
  {
    user: IDS.VIKRAM_ID, trip: null,
    category: 'payment_issue',
    subject: 'Weekly payout delayed by 2 days again',
    description: 'Second time this month my payout has been 2 days late. Scheduled Monday, received Wednesday. Please investigate.',
    status: 'in_progress', priority: 'high',
    createdAt: new Date('2026-02-19T08:00:00Z'),
  },
  {
    user: IDS.AMIT_ID, trip: null,
    category: 'app_issue',
    subject: 'Driving Licence shows pending for 4 months',
    description: 'I uploaded my Driving Licence during registration. It has been 4 months and the status still shows pending. Please verify urgently.',
    status: 'open', priority: 'high',
    createdAt: new Date('2026-02-20T11:00:00Z'),
  },
];
```

---

## 6. Seed Script — Master Runner (`seed/index.js`)

```javascript
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Document = require('../models/Document');
const Trip = require('../models/Trip');
const Transaction = require('../models/Transaction');
const Rating = require('../models/Rating');
const Notification = require('../models/Notification');
const SupportTicket = require('../models/SupportTicket');

async function runSeed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Step 1: Upload Cloudinary assets
    console.log('📸 Step 1: Uploading Cloudinary assets...');
    const { uploadAllAssets } = require('./cloudinary.setup');
    await uploadAllAssets();

    // Step 2: Clear all collections
    console.log('\n🗑️  Step 2: Clearing all collections...');
    await Promise.all([
      User.deleteMany({}), Vehicle.deleteMany({}), Document.deleteMany({}),
      Trip.deleteMany({}), Transaction.deleteMany({}), Rating.deleteMany({}),
      Notification.deleteMany({}), SupportTicket.deleteMany({}),
    ]);
    console.log('  ✅ Done');

    // Steps 3–11: Insert in strict dependency order
    const steps = [
      { label: 'Users (5)',                                 Model: User,          file: './01.users' },
      { label: 'Vehicles (2 — rider-owned)',                Model: Vehicle,       file: './02.vehicles' },
      { label: 'Rider Vehicle Documents (4 — RC+Insurance)',Model: Document,      file: './03.rider_documents' },
      { label: 'Driver Personal Documents (6 — personal)',  Model: Document,      file: './04.driver_documents' },
      { label: 'Trips (8)',                                 Model: Trip,          file: './05.trips' },
      { label: 'Transactions (16)',                         Model: Transaction,   file: './06.transactions' },
      { label: 'Ratings (9)',                               Model: Rating,        file: './07.ratings' },
      { label: 'Notifications (17)',                        Model: Notification,  file: './08.notifications' },
      { label: 'Support Tickets (4)',                       Model: SupportTicket, file: './09.support' },
    ];

    for (let i = 0; i < steps.length; i++) {
      const { label, Model, file } = steps[i];
      console.log(`\n📦 Step ${i + 3}: Seeding ${label}...`);
      const data = require(file);
      await Model.insertMany(data);
      console.log(`  ✅ Done`);
    }

    console.log('\n\n✅✅✅  ALL SEED DATA INSERTED SUCCESSFULLY  ✅✅✅\n');
    console.log('📊 Summary:');
    console.log('  Users:          5  (2 riders with vehicles, 2 drivers personal only, 1 admin)');
    console.log('  Vehicles:       2  (Rajesh\'s Honda City + Priya\'s Hyundai i20)');
    console.log('  Documents:     10  (4 rider vehicle docs + 6 driver personal docs)');
    console.log('                     → 2 intentionally PENDING for admin queue');
    console.log('  Trips:          8  (5 completed, 1 cancelled, 1 accepted, 1 in-progress)');
    console.log('  Transactions:  16  (3 top-ups, 5 fare deductions, 5 driver earnings, 2 payouts)');
    console.log('  Ratings:        9  (bidirectional, realistic reviews)');
    console.log('  Notifications: 17  (across all users, mix of read/unread)');
    console.log('  Support:        4  (open, in_progress, resolved, closed)');
    console.log('\n  Cloudinary:    22  assets (5 avatars + 6 vehicle photos + 4 rider docs + 6 driver docs)');
    process.exit(0);
  } catch (err) {
    console.error('\n❌ Seed failed:', err.message);
    process.exit(1);
  }
}

runSeed();
```

---

## 7. Backend API Routes & Data Retrieval

### Corrected Query Patterns

```javascript
// GET rider's vehicle
const vehicle = await Vehicle.findOne({ owner: riderId });
// → Honda City for Rajesh, Hyundai i20 for Priya

// GET rider's vehicle documents (RC + Insurance)
const vehicleDocs = await Document.find({
  user: riderId,
  documentCategory: 'rider_vehicle_doc'
}).populate('vehicle', 'make model registrationNumber');

// GET driver's personal documents (Aadhaar, PAN, Licence ONLY)
const personalDocs = await Document.find({
  user: driverId,
  documentCategory: 'driver_personal_doc'
});
// → NEVER returns RC or Insurance — drivers don't have those

// GET admin verification queue (both types pending)
const pending = await Document.find({ status: 'pending' })
  .populate('user', 'name avatar phone role')
  .populate('vehicle', 'make model registrationNumber');
// → Returns: Priya's vehicle_insurance + Amit's driving_licence

// GET trip with full context
const trip = await Trip.findById(tripId)
  .populate('rider', 'name avatar phone walletBalance')
  .populate('driver', 'name avatar phone averageRating licenceNumber')
  .populate('vehicle', 'make model variant color registrationNumber photos');
// → "Rajesh Kumar riding in his Honda City ZX, driven by Amit Patel"

// Admin dashboard stats
const stats = {
  activeTrips: await Trip.countDocuments({ status: { $in: ['DRIVER_ACCEPTED','DRIVER_ARRIVED','RIDE_STARTED'] } }),
  onlineDrivers: await User.countDocuments({ role: 'driver', driverStatus: { $in: ['online','on_trip'] } }),
  pendingVerifications: await Document.countDocuments({ status: 'pending' }),  // → 2
  totalRevenue: (await Trip.aggregate([
    { $match: { status: 'COMPLETED' } },
    { $group: { _id: null, total: { $sum: '$fareDetails.totalFare' } } }
  ]))[0]?.total || 0,
  platformCommission: (await Trip.aggregate([
    { $match: { status: 'COMPLETED' } },
    { $group: { _id: null, total: { $sum: '$fareDetails.platformCommission' } } }
  ]))[0]?.total || 0,
};
```

---

## 8. Frontend Page → Data Mapping

### RIDER APP

#### `/rider/dashboard`
| Component | Data Source | Visible Data |
|---|---|---|
| Profile header | `User.findById` | Name + Cloudinary avatar |
| Wallet balance | `user.walletBalance` | ₹1,250 (Rajesh) / ₹380.50 (Priya) |
| **My Vehicle card** | `Vehicle.findOne({owner})` | **Honda City ZX · MH 04 EF 7890** |
| Vehicle photos | `vehicle.photos[]` | 3 Cloudinary car photos |
| Active trip panel | `Trip.findOne({rider, status:ACTIVE})` | TRIP_007 — Amit currently driving Honda City |
| Driver on active trip | `.populate('driver')` | Amit Patel, 4.6⭐, on_trip status |
| **OTP shown to rider** | `trip.otp` | **8877** — Rajesh sees this, already shared with Amit |
| Vehicle on active trip | `.populate('vehicle')` | Honda City ZX — confirms it's their car |

#### `/rider/documents` — Vehicle Documents Only
```
⚠️ This page shows VEHICLE DOCUMENTS — RC and Insurance uploaded by the rider.
   There is NO Aadhaar or PAN here. Those are driver-only documents.
```
| Component | Data Source | Visible Data |
|---|---|---|
| **Vehicle section header** | `Vehicle.findOne({owner})` | Honda City ZX, MH 04 EF 7890 |
| **RC card** | `Document.findOne({user, documentType:'vehicle_rc'})` | ✅ Verified, doc number, image |
| **Insurance card** | `Document.findOne({user, documentType:'vehicle_insurance'})` | Rajesh: ✅ Verified, expires Sep 2026 |
| Priya's insurance | Same query for Priya | ⏳ Pending Verification badge |
| Document image viewer | `document.imageUrl` | Cloudinary RC / Insurance document |
| Upload new doc button | POST `/documents` with `documentCategory:'rider_vehicle_doc'` | File upload UI |

#### `/rider/rides`
| Component | Data Source | Visible Data |
|---|---|---|
| Trip cards | `Trip.find({rider}).populate('driver vehicle')` | Rajesh: 6 trips; Priya: 3 trips |
| **Vehicle per trip** | `trip.vehicle.make + model + registrationNumber` | "Honda City ZX · MH 04 EF 7890" on every Rajesh trip |
| Driver per trip | `trip.driver.name + avatar` | Vikram or Amit |
| Fare | `trip.fareDetails.totalFare` | ₹306.50, ₹475.80, ₹1,048, ₹1,412 etc. |

#### `/rider/wallet`
| Component | Data Source | Visible Data |
|---|---|---|
| Balance | `user.walletBalance` | ₹1,250 / ₹380.50 |
| Transaction list | `Transaction.find({user})` | Top-ups (+) and fare deductions (-) |
| Trip context | `.populate('trip', 'pickup dropoff vehicle')` | "Honda City — Dombivli to CSMT" |

---

### DRIVER APP

#### `/driver/dashboard`
| Component | Data Source | Visible Data |
|---|---|---|
| Online/Offline toggle | `user.driverStatus` | Vikram: ONLINE; Amit: ON_TRIP |
| **Incoming request panel** | Socket `NEW_RIDE_REQUEST` | TRIP_006: "Priya Sharma's **Hyundai i20** needs a driver" |
| **Vehicle info on request** | `trip.vehicle (rider's car)` | Shows i20 details — so Vikram knows what car he'll drive |
| Active trip (Amit) | `Trip.findOne({driver, status:'RIDE_STARTED'})` | "Driving Rajesh's Honda City · MH 04 EF 7890" |
| Rider info | `.populate('rider')` | Rajesh Kumar — the car owner |

#### `/driver/settings` — Personal Documents Only
```
⚠️ This page shows PERSONAL DOCUMENTS ONLY — Aadhaar, PAN, Driving Licence.
   There is NO vehicle section, NO RC, NO insurance.
   Drivers own no vehicle on this platform.
```
| Component | Data Source | Visible Data |
|---|---|---|
| **Aadhaar card** | `Document.findOne({user, documentType:'aadhaar'})` | Vikram: ✅ Verified |
| **PAN card** | `Document.findOne({user, documentType:'pan_card'})` | Vikram: ✅ Verified |
| **Driving Licence** | `Document.findOne({user, documentType:'driving_licence'})` | Vikram: ✅ Verified (Amit: ⏳ Pending) |
| Licence number | `user.licenceNumber` | MH0220190012345 |
| Document image | `document.imageUrl` | Cloudinary Aadhaar / PAN / Licence images |
| Bank account | `user.accountDetails` | SBI ****3456 / HDFC ****7890 |

#### `/driver/trips`
| Component | Data Source | Visible Data |
|---|---|---|
| Trip cards | `Trip.find({driver}).populate('rider vehicle')` | Shows rider name + which car Vikram/Amit drove |
| **Vehicle driven** | `trip.vehicle.make + model + registrationNumber` | "Drove Honda City ZX · MH 04 EF 7890" |
| Rider name | `trip.rider.name` | Rajesh Kumar / Priya Sharma |
| Earning | `trip.fareDetails.driverEarnings` | ₹245.20, ₹222.75, ₹890.80 etc. |

---

### ADMIN PANEL

#### `/admin/verifications` — Both Doc Types in Queue
```
Admin sees TWO categories in the verification queue:
  → rider_vehicle_doc  (Priya's vehicle insurance — PENDING)
  → driver_personal_doc (Amit's driving licence — PENDING)
Both are labelled clearly with user type and context.
```
| Component | Data Source | Visible Data |
|---|---|---|
| Pending queue | `Document.find({status:'pending'}).populate('user vehicle')` | 2 items |
| **Item 1** | Priya's insurance | Type: "Vehicle Insurance (Rider)" · Vehicle: Hyundai i20 · MH 01 GH 2345 |
| **Item 2** | Amit's licence | Type: "Driving Licence (Driver)" · No vehicle (driver has none) |
| User context badge | `document.documentCategory` | Rider icon or Driver icon label |
| Document image | `document.imageUrl` | Full Cloudinary image in viewer panel |
| Stats | Aggregate by status | Pending: 2, Verified: 8, Rejected: 0 |

#### `/admin/drivers`
| Component | Data Source | Visible Data |
|---|---|---|
| Driver table | `User.find({role:'driver'})` | Vikram (Online, ✅ all docs) + Amit (On Trip, ❌ licence pending) |
| **No vehicle column** | — | Correct — drivers have no vehicle |
| Doc completeness | `Document.find({user, documentCategory:'driver_personal_doc'})` | 3/3 verified (Vikram) vs 2/3 verified (Amit) |

#### `/admin/users` (Riders)
| Component | Data Source | Visible Data |
|---|---|---|
| Rider table | `User.find({role:'rider'})` | Rajesh + Priya |
| **Vehicle column** | `Vehicle.findOne({owner})` | Honda City ZX / Hyundai i20 Asta |
| Doc completeness | `Document.find({user, documentCategory:'rider_vehicle_doc'})` | Rajesh: 2/2 ✅; Priya: 1/2 (insurance pending) |

#### `/admin/bookings`
| Component | Data Source | Visible Data |
|---|---|---|
| Trip row layout | `Trip.populate('rider driver vehicle')` | **Rider (car owner) \| Driver \| Vehicle (rider's car)** |
| Vehicle column | `trip.vehicle` | Always shows rider's car — Honda City or Hyundai i20 |
| Concept clarity | — | Each row confirms "Rider's car + Assigned driver" model |

---

## 9. Socket.io Events & Dummy Simulation

```javascript
// dev-simulator.js
const IDS = require('./seed/utils/ids');

// TRIP_006 — Vikram is walking/travelling toward Priya's location (DRIVER_ACCEPTED)
let vikramLat = 19.1500, vikramLng = 72.8450;
setInterval(() => {
  vikramLat += 0.0003;
  io.to(`ride:${IDS.TRIP_006}`).emit('DRIVER_LOCATION_UPDATE', {
    tripId: IDS.TRIP_006.toString(),
    driverName: 'Vikram Singh',
    // Note: no vehicle here — Vikram hasn't reached the car yet
    // He arrives at Priya's location, then drives her i20
    coordinates: { lat: vikramLat, lng: vikramLng },
    timestamp: new Date(),
  });
}, 4000);

// TRIP_007 — Amit is driving Rajesh's Honda City (RIDE_STARTED)
let amitLat = 19.1200, amitLng = 72.8470;
setInterval(() => {
  amitLat += 0.0004;
  io.to(`ride:${IDS.TRIP_007}`).emit('DRIVER_LOCATION_UPDATE', {
    tripId: IDS.TRIP_007.toString(),
    driverName: 'Amit Patel',
    vehicle: 'Honda City ZX · MH 04 EF 7890', // Rajesh's car
    coordinates: { lat: amitLat, lng: amitLng },
    timestamp: new Date(),
  });
}, 4000);
```

---

## 10. Execution Checklist

```
☐  1. Add .env with MONGODB_URI + Cloudinary credentials
☐  2. Run:  node seed/cloudinary.setup.js
       → Verify: seed/cloudinary_urls.json created with exactly 22 keys:
           5 avatars + 6 vehicle photos + 4 rider docs + 6 driver docs + 1 admin

☐  3. Run:  node seed/index.js
       → Verify: full success summary printed

☐  4. MongoDB Check:
       ☐  Users: 5
       ☐  Vehicles: 2  — owner field = RIDER ObjectId (not driver)
       ☐  Documents: 10 — 4 with category 'rider_vehicle_doc', 6 with 'driver_personal_doc'
       ☐  Trips: 8  — vehicle field = RIDER's vehicle ObjectId
       ☐  Transactions: 16
       ☐  Ratings: 9
       ☐  Notifications: 17
       ☐  SupportTickets: 4

☐  5. Login and page tests:

    RIDER — rajesh.kumar@example.com / password123
       ☐  /rider/dashboard    → Honda City ZX card visible + Amit driving it (active trip)
       ☐  /rider/documents    → Shows RC + Insurance (NOT Aadhaar/PAN)
       ☐  /rider/wallet       → ₹1,250 balance + transaction list
       ☐  /rider/rides        → Each trip shows "Honda City ZX · MH 04 EF 7890"

    RIDER — priya.sharma@example.com / password123
       ☐  /rider/dashboard    → Hyundai i20 card + active TRIP_006 (Vikram coming)
       ☐  /rider/documents    → RC ✅ verified; Insurance ⏳ pending badge

    DRIVER — vikram.singh@example.com / password123
       ☐  /driver/dashboard   → Online status; incoming request for Priya's i20
       ☐  /driver/settings    → Aadhaar ✅, PAN ✅, Driving Licence ✅ — NO RC or Insurance here
       ☐  /driver/trips       → Each trip shows "Drove [Rider]'s [Car]"
       ☐  /driver/earnings    → ₹8,500 payout complete; current balance shown

    DRIVER — amit.patel@example.com / password123
       ☐  /driver/dashboard   → On Trip status; driving Rajesh's Honda City (TRIP_007)
       ☐  /driver/settings    → Aadhaar ✅, PAN ✅, Driving Licence ⏳ PENDING

    ADMIN — admin@ddrive.com / password123
       ☐  /admin              → Active: 2 trips, Online: 1 driver (Vikram), Pending: 2 verifications
       ☐  /admin/verifications → Queue shows Priya's insurance (rider) + Amit's licence (driver)
       ☐  /admin/drivers      → No vehicle column — drivers own no vehicles ✅
       ☐  /admin/users        → Rider table shows registered vehicle per rider
       ☐  /admin/bookings     → Trip rows: Rider (owner) | Driver | Vehicle (rider's car)
```

---

## Final Data Count Summary

| Collection | Count | Key Notes |
|---|---|---|
| Users | 5 | 2 riders (own vehicles), 2 drivers (personal docs only), 1 admin |
| Vehicles | 2 | **Rider-owned only** — Honda City (Rajesh) + Hyundai i20 (Priya) |
| Documents | 10 | 4 **rider_vehicle_doc** (RC+Insurance per rider) · 6 **driver_personal_doc** (Aadhaar+PAN+Licence per driver) |
| Trips | 8 | vehicle field always = rider's car · driver is just the assigned professional |
| Transactions | 16 | Rider deductions + Driver earnings all balanced |
| Ratings | 9 | Bidirectional per completed trip |
| Notifications | 17 | Contextual: riders see OTP/vehicle, drivers see "which car to drive" |
| Support Tickets | 4 | All 4 statuses: open, in_progress, resolved, closed |
| **Cloudinary Assets** | **22** | 5 avatars + 6 vehicle photos + 4 rider vehicle docs + 6 driver personal docs |

> **Guiding principle:** The vehicle always belongs to the rider. The driver is a hired professional who drives the rider's own car to the rider's destination. Every schema field, every API query, every UI page, and every Cloudinary folder reflects this.

---
*D-Drive Technologies Pvt. Ltd. — Seed Data Instructions v1.1 — February 2026*
*Internal Use Only*
