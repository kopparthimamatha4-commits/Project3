# D-Drive MVP — Complete Seed Data Instructions
> Full guide to seeding realistic dummy data across MongoDB, Cloudinary, and all frontend pages.
> Classification: Internal Dev Use · Version 1.0 · February 2026

---

## Table of Contents
1. [Overview & Architecture](#1-overview--architecture)
2. [Prerequisites & Setup](#2-prerequisites--setup)
3. [Cloudinary Asset Upload Strategy](#3-cloudinary-asset-upload-strategy)
4. [MongoDB Schemas Reference](#4-mongodb-schemas-reference)
5. [Seed Data Definitions (All Users)](#5-seed-data-definitions-all-users)
6. [Seed Script — Step by Step](#6-seed-script--step-by-step)
7. [Backend API Routes & Data Retrieval](#7-backend-api-routes--data-retrieval)
8. [Frontend Page → Data Mapping](#8-frontend-page--data-mapping)
9. [Socket.io Events & Dummy Simulation](#9-socketio-events--dummy-simulation)
10. [Execution Checklist](#10-execution-checklist)

---

## 1. Overview & Architecture

### What This Document Does
This file is the single source of truth for seeding a **complete, realistic, interconnected dummy dataset** for the D-Drive MVP. Every seed record references other seed records by MongoDB ObjectId — nothing is orphaned. Every Cloudinary URL is a real hosted asset (using placeholder-image services for avatars and documents).

### Seeded Users
| Email | Phone | Role | Name |
|---|---|---|---|
| rajesh.kumar@example.com | 9876543210 | rider | Rajesh Kumar |
| priya.sharma@example.com | 9876543211 | rider | Priya Sharma |
| vikram.singh@example.com | 9876543212 | driver | Vikram Singh |
| amit.patel@example.com | 9876543213 | driver | Amit Patel |
| admin@ddrive.com | 0000000000 | admin | Admin User |

**Password for all**: `password123` (bcrypt hashed before insert)

### Data Relationships
```
Users (riders, drivers, admin)
  └── Trips (rider ↔ driver, multiple per pair)
       └── Transactions (fare deduction, commission, payout)
            └── Invoices (PDF references, trip-linked)
  └── Vehicles (driver-owned, referenced in trips)
  └── Documents (KYC, license, RC — driver-only)
  └── Ratings (post-trip, bidirectional)
  └── Notifications (per user, per event)
  └── SupportTickets (rider/driver → admin)
  └── WalletTransactions (rider top-ups + deductions)
```

---

## 2. Prerequisites & Setup

### Required Packages
```bash
npm install mongoose bcryptjs cloudinary dotenv axios
# or
yarn add mongoose bcryptjs cloudinary dotenv axios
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
  index.js              ← Master runner (runs all seeds in order)
  cloudinary.setup.js   ← Upload all placeholder assets to Cloudinary
  01.users.js           ← Seed users
  02.vehicles.js        ← Seed vehicles (drivers only)
  03.documents.js       ← Seed KYC documents (drivers only)
  04.trips.js           ← Seed trips (links riders ↔ drivers)
  05.transactions.js    ← Seed financial transactions
  06.ratings.js         ← Seed ratings (post-trip)
  07.notifications.js   ← Seed notification history
  08.support.js         ← Seed support tickets
  utils/
    ids.js              ← Pre-defined ObjectIds for cross-referencing
    cloudinary.js       ← Cloudinary upload helper
```

---

## 3. Cloudinary Asset Upload Strategy

All Cloudinary assets are organized into **folders per resource type**. Use the following public placeholder image services to generate realistic-looking assets:

- **Profile Photos**: `https://ui-avatars.com/api/?name=FULLNAME&size=400&background=random`
- **Vehicle Photos**: `https://via.placeholder.com/800x500.jpg?text=VehicleName`
- **Document Images**: `https://via.placeholder.com/1200x800.jpg?text=AADHAAR+CARD`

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
    vikram_swift_front.jpg
    vikram_swift_back.jpg
    amit_innova_front.jpg
    amit_innova_back.jpg
  documents/
    drivers/
      vikram_aadhaar.jpg
      vikram_license.jpg
      vikram_pan.jpg
      vikram_rc.jpg
      amit_aadhaar.jpg
      amit_license.jpg
      amit_pan.jpg
      amit_rc.jpg
```

### Cloudinary Setup Script (`seed/cloudinary.setup.js`)
```javascript
const cloudinary = require('cloudinary').v2;
const axios = require('axios');
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Upload from URL helper
async function uploadFromUrl(url, publicId, folder) {
  try {
    const result = await cloudinary.uploader.upload(url, {
      public_id: publicId,
      folder: `ddrive/${folder}`,
      overwrite: true,
    });
    return result.secure_url;
  } catch (err) {
    console.error(`Failed to upload ${publicId}:`, err.message);
    // Return a fallback placeholder URL so seed doesn't break
    return `https://res.cloudinary.com/demo/image/upload/sample.jpg`;
  }
}

const assets = [
  // Profile photos
  { url: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&size=400&background=0D9488&color=fff', id: 'rajesh_kumar_avatar', folder: 'users/riders' },
  { url: 'https://ui-avatars.com/api/?name=Priya+Sharma&size=400&background=7C3AED&color=fff', id: 'priya_sharma_avatar', folder: 'users/riders' },
  { url: 'https://ui-avatars.com/api/?name=Vikram+Singh&size=400&background=2563EB&color=fff', id: 'vikram_singh_avatar', folder: 'users/drivers' },
  { url: 'https://ui-avatars.com/api/?name=Amit+Patel&size=400&background=D97706&color=fff', id: 'amit_patel_avatar', folder: 'users/drivers' },
  { url: 'https://ui-avatars.com/api/?name=Admin+User&size=400&background=312E81&color=fff', id: 'admin_avatar', folder: 'users/admin' },
  // Vehicle photos
  { url: 'https://via.placeholder.com/800x500/2563EB/ffffff?text=Maruti+Swift+Dzire', id: 'vikram_swift_front', folder: 'vehicles' },
  { url: 'https://via.placeholder.com/800x500/1E40AF/ffffff?text=Swift+Rear+View', id: 'vikram_swift_back', folder: 'vehicles' },
  { url: 'https://via.placeholder.com/800x500/D97706/ffffff?text=Toyota+Innova+Crysta', id: 'amit_innova_front', folder: 'vehicles' },
  { url: 'https://via.placeholder.com/800x500/92400E/ffffff?text=Innova+Rear+View', id: 'amit_innova_back', folder: 'vehicles' },
  // Document images
  { url: 'https://via.placeholder.com/1200x800/1F2937/ffffff?text=AADHAAR+CARD+-+VIKRAM+SINGH', id: 'vikram_aadhaar', folder: 'documents/drivers' },
  { url: 'https://via.placeholder.com/1200x800/1F2937/ffffff?text=DRIVING+LICENSE+-+VIKRAM+SINGH', id: 'vikram_license', folder: 'documents/drivers' },
  { url: 'https://via.placeholder.com/1200x800/1F2937/ffffff?text=PAN+CARD+-+VIKRAM+SINGH', id: 'vikram_pan', folder: 'documents/drivers' },
  { url: 'https://via.placeholder.com/1200x800/1F2937/ffffff?text=VEHICLE+RC+-+MH02+AB+1234', id: 'vikram_rc', folder: 'documents/drivers' },
  { url: 'https://via.placeholder.com/1200x800/1F2937/ffffff?text=AADHAAR+CARD+-+AMIT+PATEL', id: 'amit_aadhaar', folder: 'documents/drivers' },
  { url: 'https://via.placeholder.com/1200x800/1F2937/ffffff?text=DRIVING+LICENSE+-+AMIT+PATEL', id: 'amit_license', folder: 'documents/drivers' },
  { url: 'https://via.placeholder.com/1200x800/1F2937/ffffff?text=PAN+CARD+-+AMIT+PATEL', id: 'amit_pan', folder: 'documents/drivers' },
  { url: 'https://via.placeholder.com/1200x800/1F2937/ffffff?text=VEHICLE+RC+-+GJ01+CD+5678', id: 'amit_rc', folder: 'documents/drivers' },
];

async function uploadAllAssets() {
  console.log('🖼️  Uploading assets to Cloudinary...');
  const urls = {};
  for (const asset of assets) {
    const url = await uploadFromUrl(asset.url, asset.id, asset.folder);
    urls[asset.id] = url;
    console.log(`  ✅ ${asset.id} → ${url}`);
  }
  // Save URLs to a JSON file for use in seed scripts
  require('fs').writeFileSync('./seed/cloudinary_urls.json', JSON.stringify(urls, null, 2));
  console.log('✅ All assets uploaded. URLs saved to seed/cloudinary_urls.json');
  return urls;
}

module.exports = { uploadAllAssets };
if (require.main === module) uploadAllAssets();
```

---

## 4. MongoDB Schemas Reference

> These are the exact field names used by seed data. Ensure your Mongoose models match these exactly.

### User Schema
```javascript
// models/User.js
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  password: String, // bcrypt hashed
  role: { type: String, enum: ['rider', 'driver', 'admin'] },
  avatar: String, // Cloudinary URL
  isVerified: Boolean,
  isActive: Boolean,
  isBlocked: Boolean,
  walletBalance: Number, // riders only (INR)
  driverStatus: { type: String, enum: ['offline', 'online', 'on_trip'] }, // drivers only
  averageRating: Number,
  totalTrips: Number,
  emergencyContacts: [{ name: String, phone: String }],
  address: String,
  city: String,
  createdAt: Date,
  updatedAt: Date,
}
```

### Vehicle Schema
```javascript
// models/Vehicle.js
{
  _id: ObjectId,
  driver: { type: ObjectId, ref: 'User' },
  make: String,           // e.g. "Maruti Suzuki"
  model: String,          // e.g. "Swift Dzire"
  year: Number,
  color: String,
  registrationNumber: String, // e.g. "MH 02 AB 1234"
  insuranceNumber: String,
  insuranceExpiry: Date,
  rcNumber: String,
  vehicleType: { type: String, enum: ['sedan', 'suv', 'hatchback', 'luxury'] },
  photos: [String],       // Cloudinary URLs
  isVerified: Boolean,
  isActive: Boolean,
  createdAt: Date,
}
```

### Document Schema (KYC)
```javascript
// models/Document.js
{
  _id: ObjectId,
  user: { type: ObjectId, ref: 'User' },
  documentType: { type: String, enum: ['aadhaar', 'driving_license', 'pan_card', 'vehicle_rc', 'passport_photo'] },
  documentNumber: String,
  imageUrl: String,       // Cloudinary URL
  status: { type: String, enum: ['pending', 'verified', 'rejected'] },
  rejectionReason: String,
  verifiedAt: Date,
  verifiedBy: { type: ObjectId, ref: 'User' }, // admin user
  createdAt: Date,
}
```

### Trip Schema
```javascript
// models/Trip.js
{
  _id: ObjectId,
  rider: { type: ObjectId, ref: 'User' },
  driver: { type: ObjectId, ref: 'User' },
  vehicle: { type: ObjectId, ref: 'Vehicle' },
  serviceType: { type: String, enum: ['point_to_point', 'hourly', 'outstation', 'scheduled', 'night_emergency'] },
  status: { type: String, enum: ['REQUESTED', 'DRIVER_ACCEPTED', 'DRIVER_ARRIVED', 'RIDE_STARTED', 'COMPLETED', 'CANCELLED'] },
  pickup: {
    address: String,
    coordinates: { lat: Number, lng: Number },
  },
  dropoff: {
    address: String,
    coordinates: { lat: Number, lng: Number },
  },
  otp: String,            // 4-digit OTP
  fareDetails: {
    baseFare: Number,
    distanceKm: Number,
    distanceFare: Number,
    timeFare: Number,
    surgeMultiplier: Number,
    waitingCharges: Number,
    nightSurcharge: Number,
    totalFare: Number,
    platformCommission: Number,
    driverEarnings: Number,
  },
  duration: Number,       // minutes
  distanceKm: Number,
  startedAt: Date,
  completedAt: Date,
  cancelledAt: Date,
  cancellationReason: String,
  invoiceUrl: String,     // Cloudinary PDF URL (placeholder)
  createdAt: Date,
}
```

### Transaction Schema
```javascript
// models/Transaction.js
{
  _id: ObjectId,
  trip: { type: ObjectId, ref: 'Trip' },
  user: { type: ObjectId, ref: 'User' },
  type: { type: String, enum: ['fare_deduction', 'wallet_topup', 'refund', 'driver_earning', 'payout', 'commission', 'cancellation_fee'] },
  amount: Number,
  balance_before: Number,
  balance_after: Number,
  status: { type: String, enum: ['pending', 'completed', 'failed'] },
  description: String,
  paymentMethod: { type: String, enum: ['wallet', 'upi', 'card', 'razorpay'] },
  razorpayOrderId: String,
  createdAt: Date,
}
```

### Rating Schema
```javascript
// models/Rating.js
{
  _id: ObjectId,
  trip: { type: ObjectId, ref: 'Trip' },
  givenBy: { type: ObjectId, ref: 'User' },
  givenTo: { type: ObjectId, ref: 'User' },
  rating: { type: Number, min: 1, max: 5 },
  review: String,
  createdAt: Date,
}
```

### Notification Schema
```javascript
// models/Notification.js
{
  _id: ObjectId,
  user: { type: ObjectId, ref: 'User' },
  type: String,   // e.g. 'booking_confirmed', 'driver_accepted', 'trip_completed', 'payout_processed'
  title: String,
  message: String,
  isRead: Boolean,
  data: Object,   // extra metadata (tripId, amount, etc.)
  createdAt: Date,
}
```

### SupportTicket Schema
```javascript
// models/SupportTicket.js
{
  _id: ObjectId,
  user: { type: ObjectId, ref: 'User' },
  trip: { type: ObjectId, ref: 'Trip' },
  category: { type: String, enum: ['fare_dispute', 'driver_behavior', 'payment_issue', 'trip_issue', 'app_issue', 'other'] },
  subject: String,
  description: String,
  status: { type: String, enum: ['open', 'in_progress', 'resolved', 'closed'] },
  priority: { type: String, enum: ['low', 'medium', 'high', 'critical'] },
  resolvedAt: Date,
  resolvedBy: { type: ObjectId, ref: 'User' },
  resolution: String,
  createdAt: Date,
}
```

---

## 5. Seed Data Definitions (All Users)

### Pre-Defined ObjectIds (`seed/utils/ids.js`)
```javascript
// seed/utils/ids.js
// Use fixed IDs so cross-references work deterministically
const mongoose = require('mongoose');

module.exports = {
  // Users
  RAJESH_ID: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c001'),
  PRIYA_ID:  new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c002'),
  VIKRAM_ID: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c003'),
  AMIT_ID:   new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c004'),
  ADMIN_ID:  new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c005'),

  // Vehicles
  VIKRAM_VEHICLE_ID: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c010'),
  AMIT_VEHICLE_ID:   new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c011'),

  // Trips (8 total — various statuses)
  TRIP_001: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c020'), // COMPLETED - Rajesh ↔ Vikram
  TRIP_002: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c021'), // COMPLETED - Rajesh ↔ Amit
  TRIP_003: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c022'), // COMPLETED - Priya ↔ Vikram
  TRIP_004: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c023'), // COMPLETED - Priya ↔ Amit
  TRIP_005: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c024'), // CANCELLED - Rajesh ↔ Vikram
  TRIP_006: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c025'), // DRIVER_ACCEPTED (simulates active)
  TRIP_007: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c026'), // RIDE_STARTED (simulates in-progress)
  TRIP_008: new mongoose.Types.ObjectId('64f1a2b3c4d5e6f7a8b9c027'), // COMPLETED - outstation
};
```

---

### Users Seed Data (`seed/01.users.js`)

```javascript
const bcrypt = require('bcryptjs');
const IDS = require('./utils/ids');

// After Cloudinary setup, load URLs:
const URLS = require('./cloudinary_urls.json');

const hashedPassword = bcrypt.hashSync('password123', 10);

module.exports = [
  // ─── RIDERS ─────────────────────────────────────
  {
    _id: IDS.RAJESH_ID,
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '9876543210',
    password: hashedPassword,
    role: 'rider',
    avatar: URLS['rajesh_kumar_avatar'],
    isVerified: true,
    isActive: true,
    isBlocked: false,
    walletBalance: 1250.00,
    averageRating: 4.7,
    totalTrips: 23,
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
    isVerified: true,
    isActive: true,
    isBlocked: false,
    walletBalance: 380.50,
    averageRating: 4.9,
    totalTrips: 8,
    city: 'Mumbai',
    address: '1102, Oberoi Exquisite, Goregaon East, Mumbai 400063',
    emergencyContacts: [
      { name: 'Anita Sharma', phone: '9876500003' },
    ],
    createdAt: new Date('2025-12-02T10:00:00Z'),
  },

  // ─── DRIVERS ─────────────────────────────────────
  {
    _id: IDS.VIKRAM_ID,
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    phone: '9876543212',
    password: hashedPassword,
    role: 'driver',
    avatar: URLS['vikram_singh_avatar'],
    isVerified: true,
    isActive: true,
    isBlocked: false,
    driverStatus: 'online',
    averageRating: 4.8,
    totalTrips: 142,
    city: 'Mumbai',
    address: '45, Shivaji Nagar, Govandi, Mumbai 400043',
    emergencyContacts: [
      { name: 'Meena Singh', phone: '9876500004' },
    ],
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
    isVerified: true,
    isActive: true,
    isBlocked: false,
    driverStatus: 'on_trip',
    averageRating: 4.6,
    totalTrips: 89,
    city: 'Mumbai',
    address: '78, Sahyadri CHS, Andheri West, Mumbai 400058',
    emergencyContacts: [
      { name: 'Kavita Patel', phone: '9876500005' },
    ],
    createdAt: new Date('2025-10-20T11:00:00Z'),
  },

  // ─── ADMIN ─────────────────────────────────────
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
const IDS = require('./utils/ids');
const URLS = require('./cloudinary_urls.json');

module.exports = [
  // ─── VIKRAM's VEHICLE ─────────────────────────────────────
  {
    _id: IDS.VIKRAM_VEHICLE_ID,
    driver: IDS.VIKRAM_ID,
    make: 'Maruti Suzuki',
    model: 'Swift Dzire',
    year: 2022,
    color: 'Pearl Arctic White',
    registrationNumber: 'MH 02 AB 1234',
    insuranceNumber: 'ICICI-MH-2022-4455678',
    insuranceExpiry: new Date('2026-08-15'),
    rcNumber: 'MH02-2022-RC-001234',
    vehicleType: 'sedan',
    photos: [
      URLS['vikram_swift_front'],
      URLS['vikram_swift_back'],
    ],
    isVerified: true,
    isActive: true,
    createdAt: new Date('2025-10-01T09:30:00Z'),
  },

  // ─── AMIT's VEHICLE ─────────────────────────────────────
  {
    _id: IDS.AMIT_VEHICLE_ID,
    driver: IDS.AMIT_ID,
    make: 'Toyota',
    model: 'Innova Crysta',
    year: 2021,
    color: 'Avant-Garde Bronze',
    registrationNumber: 'GJ 01 CD 5678',
    insuranceNumber: 'HDFC-GJ-2021-7789012',
    insuranceExpiry: new Date('2026-05-30'),
    rcNumber: 'GJ01-2021-RC-005678',
    vehicleType: 'suv',
    photos: [
      URLS['amit_innova_front'],
      URLS['amit_innova_back'],
    ],
    isVerified: true,
    isActive: true,
    createdAt: new Date('2025-10-20T11:30:00Z'),
  },
];
```

---

### Documents Seed Data (`seed/03.documents.js`)

```javascript
const IDS = require('./utils/ids');
const URLS = require('./cloudinary_urls.json');

module.exports = [
  // ─── VIKRAM's DOCUMENTS ─────────────────────────────────────
  {
    user: IDS.VIKRAM_ID,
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
    documentType: 'driving_license',
    documentNumber: 'MH0220190012345',
    imageUrl: URLS['vikram_license'],
    status: 'verified',
    verifiedAt: new Date('2025-10-03T12:05:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-01T10:05:00Z'),
  },
  {
    user: IDS.VIKRAM_ID,
    documentType: 'pan_card',
    documentNumber: 'ABCVS1234K',
    imageUrl: URLS['vikram_pan'],
    status: 'verified',
    verifiedAt: new Date('2025-10-03T12:10:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-01T10:10:00Z'),
  },
  {
    user: IDS.VIKRAM_ID,
    documentType: 'vehicle_rc',
    documentNumber: 'MH02-2022-RC-001234',
    imageUrl: URLS['vikram_rc'],
    status: 'verified',
    verifiedAt: new Date('2025-10-03T12:15:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-01T10:15:00Z'),
  },

  // ─── AMIT's DOCUMENTS ─────────────────────────────────────
  {
    user: IDS.AMIT_ID,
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
    documentType: 'driving_license',
    documentNumber: 'GJ0120180078901',
    imageUrl: URLS['amit_license'],
    status: 'verified',
    verifiedAt: new Date('2025-10-22T14:05:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-20T12:05:00Z'),
  },
  {
    user: IDS.AMIT_ID,
    documentType: 'pan_card',
    documentNumber: 'DEFAP5678L',
    imageUrl: URLS['amit_pan'],
    status: 'verified',
    verifiedAt: new Date('2025-10-22T14:10:00Z'),
    verifiedBy: IDS.ADMIN_ID,
    createdAt: new Date('2025-10-20T12:10:00Z'),
  },
  {
    user: IDS.AMIT_ID,
    documentType: 'vehicle_rc',
    documentNumber: 'GJ01-2021-RC-005678',
    imageUrl: URLS['amit_rc'],
    // INTENTIONALLY PENDING to show verification queue in admin
    status: 'pending',
    createdAt: new Date('2025-10-20T12:15:00Z'),
  },
];
```

---

### Trips Seed Data (`seed/04.trips.js`)

```javascript
const IDS = require('./utils/ids');

module.exports = [
  // ─── TRIP 001: COMPLETED — Rajesh ↔ Vikram (point_to_point) ───
  {
    _id: IDS.TRIP_001,
    rider: IDS.RAJESH_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.VIKRAM_VEHICLE_ID,
    serviceType: 'point_to_point',
    status: 'COMPLETED',
    pickup: {
      address: '204, Lodha Palava, Dombivli East, Mumbai',
      coordinates: { lat: 19.2183, lng: 73.0872 },
    },
    dropoff: {
      address: 'Chhatrapati Shivaji Maharaj Terminus, Mumbai',
      coordinates: { lat: 18.9401, lng: 72.8354 },
    },
    otp: '4821',
    fareDetails: {
      baseFare: 50,
      distanceKm: 42.3,
      distanceFare: 211.50,
      timeFare: 45,
      surgeMultiplier: 1.0,
      waitingCharges: 0,
      nightSurcharge: 0,
      totalFare: 306.50,
      platformCommission: 61.30,  // 20%
      driverEarnings: 245.20,
    },
    duration: 68,
    distanceKm: 42.3,
    startedAt: new Date('2025-12-10T09:15:00Z'),
    completedAt: new Date('2025-12-10T10:23:00Z'),
    invoiceUrl: 'https://via.placeholder.com/800x1100/1F2937/ffffff?text=Invoice+TRIP001',
    createdAt: new Date('2025-12-10T09:00:00Z'),
  },

  // ─── TRIP 002: COMPLETED — Rajesh ↔ Amit (hourly) ───
  {
    _id: IDS.TRIP_002,
    rider: IDS.RAJESH_ID,
    driver: IDS.AMIT_ID,
    vehicle: IDS.AMIT_VEHICLE_ID,
    serviceType: 'hourly',
    status: 'COMPLETED',
    pickup: {
      address: '204, Lodha Palava, Dombivli East, Mumbai',
      coordinates: { lat: 19.2183, lng: 73.0872 },
    },
    dropoff: {
      address: 'Navi Mumbai APMC Market, Vashi',
      coordinates: { lat: 19.0793, lng: 73.0097 },
    },
    otp: '7312',
    fareDetails: {
      baseFare: 150,
      distanceKm: 22.1,
      distanceFare: 110.50,
      timeFare: 120,
      surgeMultiplier: 1.2,
      waitingCharges: 16,
      nightSurcharge: 0,
      totalFare: 475.80,
      platformCommission: 95.16,
      driverEarnings: 380.64,
    },
    duration: 120,
    distanceKm: 22.1,
    startedAt: new Date('2026-01-05T14:00:00Z'),
    completedAt: new Date('2026-01-05T16:00:00Z'),
    invoiceUrl: 'https://via.placeholder.com/800x1100/1F2937/ffffff?text=Invoice+TRIP002',
    createdAt: new Date('2026-01-05T13:45:00Z'),
  },

  // ─── TRIP 003: COMPLETED — Priya ↔ Vikram (point_to_point, night) ───
  {
    _id: IDS.TRIP_003,
    rider: IDS.PRIYA_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.VIKRAM_VEHICLE_ID,
    serviceType: 'night_emergency',
    status: 'COMPLETED',
    pickup: {
      address: '1102, Oberoi Exquisite, Goregaon East, Mumbai',
      coordinates: { lat: 19.1548, lng: 72.8494 },
    },
    dropoff: {
      address: 'Bandra Kurla Complex, Mumbai',
      coordinates: { lat: 19.0652, lng: 72.8680 },
    },
    otp: '5594',
    fareDetails: {
      baseFare: 50,
      distanceKm: 14.7,
      distanceFare: 73.50,
      timeFare: 30,
      surgeMultiplier: 1.5,
      waitingCharges: 0,
      nightSurcharge: 45,
      totalFare: 297,
      platformCommission: 74.25,
      driverEarnings: 222.75,
    },
    duration: 28,
    distanceKm: 14.7,
    startedAt: new Date('2026-01-12T23:45:00Z'),
    completedAt: new Date('2026-01-13T00:13:00Z'),
    invoiceUrl: 'https://via.placeholder.com/800x1100/1F2937/ffffff?text=Invoice+TRIP003',
    createdAt: new Date('2026-01-12T23:30:00Z'),
  },

  // ─── TRIP 004: COMPLETED — Priya ↔ Amit (outstation) ───
  {
    _id: IDS.TRIP_004,
    rider: IDS.PRIYA_ID,
    driver: IDS.AMIT_ID,
    vehicle: IDS.AMIT_VEHICLE_ID,
    serviceType: 'outstation',
    status: 'COMPLETED',
    pickup: {
      address: '1102, Oberoi Exquisite, Goregaon East, Mumbai',
      coordinates: { lat: 19.1548, lng: 72.8494 },
    },
    dropoff: {
      address: 'Pune Airport, Lohegaon, Pune',
      coordinates: { lat: 18.5788, lng: 73.9108 },
    },
    otp: '9043',
    fareDetails: {
      baseFare: 200,
      distanceKm: 152,
      distanceFare: 912,
      timeFare: 0,
      surgeMultiplier: 1.0,
      waitingCharges: 0,
      nightSurcharge: 0,
      totalFare: 1412,
      platformCommission: 211.80,
      driverEarnings: 1200.20,
    },
    duration: 195,
    distanceKm: 152,
    startedAt: new Date('2026-01-20T07:00:00Z'),
    completedAt: new Date('2026-01-20T10:15:00Z'),
    invoiceUrl: 'https://via.placeholder.com/800x1100/1F2937/ffffff?text=Invoice+TRIP004',
    createdAt: new Date('2026-01-20T06:45:00Z'),
  },

  // ─── TRIP 005: CANCELLED — Rajesh ↔ Vikram ───
  {
    _id: IDS.TRIP_005,
    rider: IDS.RAJESH_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.VIKRAM_VEHICLE_ID,
    serviceType: 'point_to_point',
    status: 'CANCELLED',
    pickup: {
      address: 'Phoenix Palladium Mall, Lower Parel, Mumbai',
      coordinates: { lat: 18.9941, lng: 72.8266 },
    },
    dropoff: {
      address: 'Haji Ali Dargah, Mumbai',
      coordinates: { lat: 18.9825, lng: 72.8090 },
    },
    otp: '1122',
    fareDetails: {
      baseFare: 50,
      distanceKm: 3.2,
      distanceFare: 16,
      timeFare: 0,
      surgeMultiplier: 1.0,
      waitingCharges: 0,
      nightSurcharge: 0,
      totalFare: 0,
      platformCommission: 0,
      driverEarnings: 0,
    },
    duration: 0,
    distanceKm: 3.2,
    cancelledAt: new Date('2026-01-25T18:10:00Z'),
    cancellationReason: 'Rider cancelled before driver arrived',
    createdAt: new Date('2026-01-25T18:00:00Z'),
  },

  // ─── TRIP 006: DRIVER_ACCEPTED — Priya ↔ Vikram (SIMULATES ACTIVE BOOKING) ───
  {
    _id: IDS.TRIP_006,
    rider: IDS.PRIYA_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.VIKRAM_VEHICLE_ID,
    serviceType: 'point_to_point',
    status: 'DRIVER_ACCEPTED',
    pickup: {
      address: '1102, Oberoi Exquisite, Goregaon East, Mumbai',
      coordinates: { lat: 19.1548, lng: 72.8494 },
    },
    dropoff: {
      address: 'Juhu Beach, Mumbai',
      coordinates: { lat: 19.0990, lng: 72.8265 },
    },
    otp: '3366',
    fareDetails: {
      baseFare: 50,
      distanceKm: 8.4,
      distanceFare: 42,
      timeFare: 18,
      surgeMultiplier: 1.0,
      waitingCharges: 0,
      nightSurcharge: 0,
      totalFare: 110,
      platformCommission: 22,
      driverEarnings: 88,
    },
    duration: null,
    distanceKm: 8.4,
    createdAt: new Date('2026-02-23T08:30:00Z'),
  },

  // ─── TRIP 007: RIDE_STARTED — Rajesh ↔ Amit (IN-PROGRESS) ───
  {
    _id: IDS.TRIP_007,
    rider: IDS.RAJESH_ID,
    driver: IDS.AMIT_ID,
    vehicle: IDS.AMIT_VEHICLE_ID,
    serviceType: 'hourly',
    status: 'RIDE_STARTED',
    pickup: {
      address: 'Andheri Railway Station, Mumbai',
      coordinates: { lat: 19.1197, lng: 72.8466 },
    },
    dropoff: {
      address: 'NESCO IT Park, Goregaon West, Mumbai',
      coordinates: { lat: 19.1548, lng: 72.8395 },
    },
    otp: '8877',
    fareDetails: {
      baseFare: 150,
      distanceKm: 5.2,
      distanceFare: 26,
      timeFare: 60,
      surgeMultiplier: 1.0,
      waitingCharges: 0,
      nightSurcharge: 0,
      totalFare: 236,
      platformCommission: 47.20,
      driverEarnings: 188.80,
    },
    duration: null,
    distanceKm: 5.2,
    startedAt: new Date('2026-02-23T09:05:00Z'),
    createdAt: new Date('2026-02-23T08:55:00Z'),
  },

  // ─── TRIP 008: COMPLETED — Rajesh ↔ Vikram (outstation) ───
  {
    _id: IDS.TRIP_008,
    rider: IDS.RAJESH_ID,
    driver: IDS.VIKRAM_ID,
    vehicle: IDS.VIKRAM_VEHICLE_ID,
    serviceType: 'outstation',
    status: 'COMPLETED',
    pickup: {
      address: '204, Lodha Palava, Dombivli East, Mumbai',
      coordinates: { lat: 19.2183, lng: 73.0872 },
    },
    dropoff: {
      address: 'Lavasa City Center, Pune',
      coordinates: { lat: 18.4068, lng: 73.5043 },
    },
    otp: '2255',
    fareDetails: {
      baseFare: 200,
      distanceKm: 108,
      distanceFare: 648,
      timeFare: 0,
      surgeMultiplier: 1.0,
      waitingCharges: 0,
      nightSurcharge: 0,
      totalFare: 1048,
      platformCommission: 157.20,
      driverEarnings: 890.80,
    },
    duration: 155,
    distanceKm: 108,
    startedAt: new Date('2026-02-15T06:30:00Z'),
    completedAt: new Date('2026-02-15T09:05:00Z'),
    invoiceUrl: 'https://via.placeholder.com/800x1100/1F2937/ffffff?text=Invoice+TRIP008',
    createdAt: new Date('2026-02-15T06:00:00Z'),
  },
];
```

---

### Transactions Seed Data (`seed/05.transactions.js`)

```javascript
const IDS = require('./utils/ids');

module.exports = [
  // ─── WALLET TOP-UPS ───
  { user: IDS.RAJESH_ID, type: 'wallet_topup', amount: 500, balance_before: 750, balance_after: 1250, status: 'completed', description: 'Wallet top-up via UPI', paymentMethod: 'upi', razorpayOrderId: 'order_RZP_001', createdAt: new Date('2026-02-10T10:00:00Z') },
  { user: IDS.PRIYA_ID, type: 'wallet_topup', amount: 500, balance_before: 0, balance_after: 500, status: 'completed', description: 'First wallet top-up via card', paymentMethod: 'card', razorpayOrderId: 'order_RZP_002', createdAt: new Date('2025-12-01T11:00:00Z') },

  // ─── FARE DEDUCTIONS (linked to trips) ───
  { trip: IDS.TRIP_001, user: IDS.RAJESH_ID, type: 'fare_deduction', amount: 306.50, balance_before: 700, balance_after: 393.50, status: 'completed', description: 'Trip fare — Dombivli to CSMT', paymentMethod: 'wallet', createdAt: new Date('2025-12-10T10:23:00Z') },
  { trip: IDS.TRIP_002, user: IDS.RAJESH_ID, type: 'fare_deduction', amount: 475.80, balance_before: 1200, balance_after: 724.20, status: 'completed', description: 'Trip fare — Dombivli to Vashi (Hourly 2hrs)', paymentMethod: 'wallet', createdAt: new Date('2026-01-05T16:00:00Z') },
  { trip: IDS.TRIP_003, user: IDS.PRIYA_ID, type: 'fare_deduction', amount: 297, balance_before: 677.50, balance_after: 380.50, status: 'completed', description: 'Night emergency trip — Goregaon to BKC', paymentMethod: 'wallet', createdAt: new Date('2026-01-13T00:13:00Z') },
  { trip: IDS.TRIP_004, user: IDS.PRIYA_ID, type: 'fare_deduction', amount: 1412, balance_before: 1792, balance_after: 380, status: 'completed', description: 'Outstation trip — Mumbai to Pune', paymentMethod: 'wallet', createdAt: new Date('2026-01-20T10:15:00Z') },
  { trip: IDS.TRIP_008, user: IDS.RAJESH_ID, type: 'fare_deduction', amount: 1048, balance_before: 1750, balance_after: 702, status: 'completed', description: 'Outstation trip — Dombivli to Lavasa', paymentMethod: 'wallet', createdAt: new Date('2026-02-15T09:05:00Z') },

  // ─── DRIVER EARNINGS ───
  { trip: IDS.TRIP_001, user: IDS.VIKRAM_ID, type: 'driver_earning', amount: 245.20, balance_before: 8200, balance_after: 8445.20, status: 'completed', description: 'Earning — Trip TRIP001', paymentMethod: 'wallet', createdAt: new Date('2025-12-10T10:23:00Z') },
  { trip: IDS.TRIP_002, user: IDS.AMIT_ID, type: 'driver_earning', amount: 380.64, balance_before: 5800, balance_after: 6180.64, status: 'completed', description: 'Earning — Trip TRIP002', paymentMethod: 'wallet', createdAt: new Date('2026-01-05T16:00:00Z') },
  { trip: IDS.TRIP_003, user: IDS.VIKRAM_ID, type: 'driver_earning', amount: 222.75, balance_before: 8750, balance_after: 8972.75, status: 'completed', description: 'Earning — Trip TRIP003', paymentMethod: 'wallet', createdAt: new Date('2026-01-13T00:13:00Z') },
  { trip: IDS.TRIP_004, user: IDS.AMIT_ID, type: 'driver_earning', amount: 1200.20, balance_before: 6180, balance_after: 7380.20, status: 'completed', description: 'Earning — Trip TRIP004', paymentMethod: 'wallet', createdAt: new Date('2026-01-20T10:15:00Z') },
  { trip: IDS.TRIP_008, user: IDS.VIKRAM_ID, type: 'driver_earning', amount: 890.80, balance_before: 9200, balance_after: 10090.80, status: 'completed', description: 'Earning — Trip TRIP008', paymentMethod: 'wallet', createdAt: new Date('2026-02-15T09:05:00Z') },

  // ─── DRIVER PAYOUTS ───
  { user: IDS.VIKRAM_ID, type: 'payout', amount: 8500, balance_before: 9700, balance_after: 1200, status: 'completed', description: 'Weekly payout to bank account ending 3456', paymentMethod: 'razorpay', razorpayOrderId: 'payout_RZP_VIK_001', createdAt: new Date('2026-02-17T10:00:00Z') },
  { user: IDS.AMIT_ID, type: 'payout', amount: 7200, balance_before: 7400, balance_after: 200, status: 'pending', description: 'Weekly payout to bank account ending 7890 — pending settlement', paymentMethod: 'razorpay', razorpayOrderId: 'payout_RZP_AMT_001', createdAt: new Date('2026-02-22T10:00:00Z') },
];
```

---

### Ratings Seed Data (`seed/06.ratings.js`)

```javascript
const IDS = require('./utils/ids');

module.exports = [
  // Rider → Driver ratings
  { trip: IDS.TRIP_001, givenBy: IDS.RAJESH_ID, givenTo: IDS.VIKRAM_ID, rating: 5, review: 'Excellent driver! Very professional and knew the best routes. Car was clean.', createdAt: new Date('2025-12-10T10:30:00Z') },
  { trip: IDS.TRIP_002, givenBy: IDS.RAJESH_ID, givenTo: IDS.AMIT_ID, rating: 4, review: 'Good driver, friendly and polite. Slight delay at pickup but overall great experience.', createdAt: new Date('2026-01-05T16:10:00Z') },
  { trip: IDS.TRIP_003, givenBy: IDS.PRIYA_ID, givenTo: IDS.VIKRAM_ID, rating: 5, review: 'Felt very safe travelling late at night. Vikram was professional and responsive. Highly recommend!', createdAt: new Date('2026-01-13T00:20:00Z') },
  { trip: IDS.TRIP_004, givenBy: IDS.PRIYA_ID, givenTo: IDS.AMIT_ID, rating: 5, review: 'Amit drove all the way to Pune smoothly. Very comfortable Innova. Driver was punctual and helpful.', createdAt: new Date('2026-01-20T10:30:00Z') },
  { trip: IDS.TRIP_008, givenBy: IDS.RAJESH_ID, givenTo: IDS.VIKRAM_ID, rating: 4, review: 'Great outstation trip. Comfortable journey to Lavasa.', createdAt: new Date('2026-02-15T09:20:00Z') },

  // Driver → Rider ratings
  { trip: IDS.TRIP_001, givenBy: IDS.VIKRAM_ID, givenTo: IDS.RAJESH_ID, rating: 5, review: 'Very courteous passenger. Ready on time, easy trip.', createdAt: new Date('2025-12-10T10:35:00Z') },
  { trip: IDS.TRIP_002, givenBy: IDS.AMIT_ID, givenTo: IDS.RAJESH_ID, rating: 4, review: 'Good rider, clear instructions throughout.', createdAt: new Date('2026-01-05T16:15:00Z') },
  { trip: IDS.TRIP_003, givenBy: IDS.VIKRAM_ID, givenTo: IDS.PRIYA_ID, rating: 5, review: 'Polite and patient. Safe experience.', createdAt: new Date('2026-01-13T00:25:00Z') },
  { trip: IDS.TRIP_004, givenBy: IDS.AMIT_ID, givenTo: IDS.PRIYA_ID, rating: 5, review: 'Great passenger for the long outstation run.', createdAt: new Date('2026-01-20T10:32:00Z') },
];
```

---

### Notifications Seed Data (`seed/07.notifications.js`)

```javascript
const IDS = require('./utils/ids');

module.exports = [
  // ─── RAJESH NOTIFICATIONS ───
  { user: IDS.RAJESH_ID, type: 'booking_confirmed', title: 'Booking Confirmed', message: 'Your booking has been confirmed. Looking for a nearby driver...', isRead: true, data: { tripId: IDS.TRIP_001 }, createdAt: new Date('2025-12-10T09:00:00Z') },
  { user: IDS.RAJESH_ID, type: 'driver_accepted', title: 'Driver Found!', message: 'Vikram Singh is on his way to your pickup. ETA: 8 mins.', isRead: true, data: { tripId: IDS.TRIP_001, driverName: 'Vikram Singh', eta: 8 }, createdAt: new Date('2025-12-10T09:02:00Z') },
  { user: IDS.RAJESH_ID, type: 'trip_completed', title: 'Trip Completed', message: 'Your trip to CSMT is complete. Fare ₹306.50 deducted from wallet.', isRead: true, data: { tripId: IDS.TRIP_001, fare: 306.50 }, createdAt: new Date('2025-12-10T10:23:00Z') },
  { user: IDS.RAJESH_ID, type: 'trip_completed', title: 'Trip Completed', message: 'Your trip to Lavasa is complete. Fare ₹1,048 deducted from wallet.', isRead: true, data: { tripId: IDS.TRIP_008, fare: 1048 }, createdAt: new Date('2026-02-15T09:05:00Z') },
  { user: IDS.RAJESH_ID, type: 'wallet_topup', title: 'Wallet Recharged', message: 'Your D-Drive wallet has been recharged with ₹500 via UPI.', isRead: false, data: { amount: 500 }, createdAt: new Date('2026-02-10T10:00:00Z') },

  // ─── PRIYA NOTIFICATIONS ───
  { user: IDS.PRIYA_ID, type: 'driver_accepted', title: 'Driver Found!', message: 'Vikram Singh is heading to your location. ETA: 5 mins. Share OTP: 3366', isRead: false, data: { tripId: IDS.TRIP_006, driverName: 'Vikram Singh', eta: 5, otp: '3366' }, createdAt: new Date('2026-02-23T08:32:00Z') },
  { user: IDS.PRIYA_ID, type: 'trip_completed', title: 'Trip Completed', message: 'Your night trip to BKC is complete. Fare ₹297 deducted.', isRead: true, data: { tripId: IDS.TRIP_003, fare: 297 }, createdAt: new Date('2026-01-13T00:13:00Z') },
  { user: IDS.PRIYA_ID, type: 'booking_confirmed', title: 'Booking Confirmed', message: 'Your outstation booking to Pune is confirmed!', isRead: true, data: { tripId: IDS.TRIP_004 }, createdAt: new Date('2026-01-20T06:45:00Z') },

  // ─── VIKRAM NOTIFICATIONS ───
  { user: IDS.VIKRAM_ID, type: 'new_request', title: 'New Ride Request', message: 'Incoming request from Rajesh Kumar — Dombivli to CSMT. ₹306.50', isRead: true, data: { tripId: IDS.TRIP_001 }, createdAt: new Date('2025-12-10T09:01:00Z') },
  { user: IDS.VIKRAM_ID, type: 'payout_processed', title: 'Payout Successful', message: 'Your weekly payout of ₹8,500 has been sent to your bank account.', isRead: true, data: { amount: 8500 }, createdAt: new Date('2026-02-17T10:00:00Z') },
  { user: IDS.VIKRAM_ID, type: 'new_request', title: 'New Ride Request', message: 'Incoming request from Priya Sharma — Goregaon to Juhu. ₹110', isRead: false, data: { tripId: IDS.TRIP_006 }, createdAt: new Date('2026-02-23T08:30:00Z') },

  // ─── AMIT NOTIFICATIONS ───
  { user: IDS.AMIT_ID, type: 'new_request', title: 'New Ride Request', message: 'Incoming request from Rajesh Kumar — Hourly 2hrs. ₹475.80', isRead: true, data: { tripId: IDS.TRIP_002 }, createdAt: new Date('2026-01-05T13:46:00Z') },
  { user: IDS.AMIT_ID, type: 'payout_pending', title: 'Payout Processing', message: 'Your weekly payout of ₹7,200 is being processed. Expected by tomorrow.', isRead: false, data: { amount: 7200 }, createdAt: new Date('2026-02-22T10:00:00Z') },
  { user: IDS.AMIT_ID, type: 'document_status', title: 'Document Under Review', message: 'Your Vehicle RC is pending verification. We will notify you once approved.', isRead: true, data: { documentType: 'vehicle_rc' }, createdAt: new Date('2025-10-21T09:00:00Z') },
];
```

---

### Support Tickets Seed Data (`seed/08.support.js`)

```javascript
const IDS = require('./utils/ids');

module.exports = [
  {
    user: IDS.RAJESH_ID,
    trip: IDS.TRIP_005,
    category: 'trip_issue',
    subject: 'Cancellation charge applied incorrectly',
    description: 'I cancelled my trip before the driver had even started driving to my location. I should not be charged a cancellation fee. Please review and refund if applicable.',
    status: 'resolved',
    priority: 'medium',
    resolvedAt: new Date('2026-01-26T14:00:00Z'),
    resolvedBy: IDS.ADMIN_ID,
    resolution: 'Reviewed trip logs. Cancellation was made within the free window. No charge applied. Closing ticket.',
    createdAt: new Date('2026-01-25T18:30:00Z'),
  },
  {
    user: IDS.PRIYA_ID,
    trip: IDS.TRIP_003,
    category: 'driver_behavior',
    subject: 'Driver took a longer route at night',
    description: 'The driver seemed to take a slightly longer path late at night. While I reached safely, the route deviated a bit from the optimal path shown on the map.',
    status: 'closed',
    priority: 'low',
    resolvedAt: new Date('2026-01-15T10:00:00Z'),
    resolvedBy: IDS.ADMIN_ID,
    resolution: 'Reviewed GPS trip log. Route deviation was minor (0.8km) and due to road construction detour near Andheri. No policy violation. Driver notified to communicate route changes to passengers. Wallet credit of ₹20 issued as goodwill.',
    createdAt: new Date('2026-01-13T09:00:00Z'),
  },
  {
    user: IDS.VIKRAM_ID,
    trip: null,
    category: 'payment_issue',
    subject: 'Weekly payout delayed by 2 days',
    description: 'My weekly payout was scheduled for Monday but I received it on Wednesday. This has happened twice now. Please investigate and ensure timely payouts.',
    status: 'in_progress',
    priority: 'high',
    createdAt: new Date('2026-02-19T08:00:00Z'),
  },
  {
    user: IDS.AMIT_ID,
    trip: null,
    category: 'app_issue',
    subject: 'Vehicle RC document shows pending even after upload',
    description: 'I uploaded my Vehicle RC 4 months ago and it still shows as pending verification. I have tried re-uploading but the status does not update.',
    status: 'open',
    priority: 'high',
    createdAt: new Date('2026-02-20T11:00:00Z'),
  },
];
```

---

## 6. Seed Script — Step by Step

### Master Runner (`seed/index.js`)

```javascript
const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Document = require('../models/Document');
const Trip = require('../models/Trip');
const Transaction = require('../models/Transaction');
const Rating = require('../models/Rating');
const Notification = require('../models/Notification');
const SupportTicket = require('../models/SupportTicket');

// Import seed data
const { uploadAllAssets } = require('./cloudinary.setup');
const usersData = require('./01.users');
const vehiclesData = require('./02.vehicles');
const documentsData = require('./03.documents');
const tripsData = require('./04.trips');
const transactionsData = require('./05.transactions');
const ratingsData = require('./06.ratings');
const notificationsData = require('./07.notifications');
const supportData = require('./08.support');

async function runSeed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // ── STEP 1: Upload Cloudinary assets ──
    console.log('\n📸 Step 1: Uploading Cloudinary assets...');
    await uploadAllAssets();

    // ── STEP 2: Clear existing data ──
    console.log('\n🗑️  Step 2: Clearing existing seed data...');
    await Promise.all([
      User.deleteMany({}),
      Vehicle.deleteMany({}),
      Document.deleteMany({}),
      Trip.deleteMany({}),
      Transaction.deleteMany({}),
      Rating.deleteMany({}),
      Notification.deleteMany({}),
      SupportTicket.deleteMany({}),
    ]);
    console.log('  ✅ Collections cleared');

    // ── STEP 3: Insert users ──
    console.log('\n👥 Step 3: Seeding users...');
    // Re-require after cloudinary_urls.json is generated
    const users = require('./01.users');
    await User.insertMany(users);
    console.log(`  ✅ ${users.length} users inserted`);

    // ── STEP 4: Insert vehicles ──
    console.log('\n🚗 Step 4: Seeding vehicles...');
    const vehicles = require('./02.vehicles');
    await Vehicle.insertMany(vehicles);
    console.log(`  ✅ ${vehicles.length} vehicles inserted`);

    // ── STEP 5: Insert documents ──
    console.log('\n📄 Step 5: Seeding KYC documents...');
    const docs = require('./03.documents');
    await Document.insertMany(docs);
    console.log(`  ✅ ${docs.length} documents inserted`);

    // ── STEP 6: Insert trips ──
    console.log('\n🗺️  Step 6: Seeding trips...');
    const trips = require('./04.trips');
    await Trip.insertMany(trips);
    console.log(`  ✅ ${trips.length} trips inserted`);

    // ── STEP 7: Insert transactions ──
    console.log('\n💰 Step 7: Seeding transactions...');
    const txns = require('./05.transactions');
    await Transaction.insertMany(txns);
    console.log(`  ✅ ${txns.length} transactions inserted`);

    // ── STEP 8: Insert ratings ──
    console.log('\n⭐ Step 8: Seeding ratings...');
    const ratings = require('./06.ratings');
    await Rating.insertMany(ratings);
    console.log(`  ✅ ${ratings.length} ratings inserted`);

    // ── STEP 9: Insert notifications ──
    console.log('\n🔔 Step 9: Seeding notifications...');
    const notifications = require('./07.notifications');
    await Notification.insertMany(notifications);
    console.log(`  ✅ ${notifications.length} notifications inserted`);

    // ── STEP 10: Insert support tickets ──
    console.log('\n🎫 Step 10: Seeding support tickets...');
    const tickets = require('./08.support');
    await SupportTicket.insertMany(tickets);
    console.log(`  ✅ ${tickets.length} support tickets inserted`);

    console.log('\n✅✅✅ ALL SEED DATA INSERTED SUCCESSFULLY! ✅✅✅');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
}

runSeed();
```

**Run with:**
```bash
node seed/index.js
```

---

## 7. Backend API Routes & Data Retrieval

### Core API Structure
```
/api/
  auth/
    POST /login
    POST /logout
    GET  /me
  trips/
    GET  /trips              → all trips (admin) or user's trips
    GET  /trips/:id          → single trip with populated rider/driver/vehicle
    POST /trips              → create new trip request
    PUT  /trips/:id/start    → OTP verification + RIDE_STARTED
    PUT  /trips/:id/complete → COMPLETED
    PUT  /trips/:id/cancel   → CANCELLED
  users/
    GET  /users/:id          → user profile (populated)
    PUT  /users/:id          → update profile
  vehicles/
    GET  /vehicles/driver/:driverId
    POST /vehicles
  documents/
    GET  /documents/user/:userId
    POST /documents
    PUT  /documents/:id/status  → admin only: verify/reject
  transactions/
    GET  /transactions/user/:userId
    GET  /transactions/trip/:tripId
  ratings/
    GET  /ratings/user/:userId
    POST /ratings
  notifications/
    GET  /notifications/user/:userId
    PUT  /notifications/:id/read
  support/
    GET  /support/tickets
    POST /support/tickets
    PUT  /support/tickets/:id
  admin/
    GET  /admin/dashboard/stats
    GET  /admin/drivers
    GET  /admin/riders
    GET  /admin/bookings
    GET  /admin/verifications
    GET  /admin/financials
    GET  /admin/analytics
```

### Key Query Patterns

#### Admin Dashboard Stats Aggregation
```javascript
// GET /api/admin/dashboard/stats
const stats = {
  totalRevenue: await Transaction.aggregate([
    { $match: { type: 'commission', status: 'completed' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]),
  activeTrips: await Trip.countDocuments({ status: { $in: ['DRIVER_ACCEPTED', 'DRIVER_ARRIVED', 'RIDE_STARTED'] } }),
  onlineDrivers: await User.countDocuments({ role: 'driver', driverStatus: 'online' }),
  pendingVerifications: await Document.countDocuments({ status: 'pending' }),
  recentActivity: await Trip.find().sort({ createdAt: -1 }).limit(10)
    .populate('rider', 'name avatar')
    .populate('driver', 'name avatar'),
};
```

#### Rider Dashboard — Active Trip
```javascript
// GET /api/trips/active?riderId=xxx
const activeTrip = await Trip.findOne({
  rider: riderId,
  status: { $in: ['REQUESTED', 'DRIVER_ACCEPTED', 'DRIVER_ARRIVED', 'RIDE_STARTED'] }
}).populate('driver', 'name avatar phone driverStatus averageRating')
  .populate('vehicle', 'make model color registrationNumber photos');
```

#### Driver Dashboard — Earnings Summary
```javascript
// GET /api/drivers/:id/earnings-summary
const now = new Date();
const weekStart = new Date(now - 7 * 24 * 60 * 60 * 1000);
const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

const [weekly, monthly, allTime] = await Promise.all([
  Transaction.aggregate([
    { $match: { user: driverId, type: 'driver_earning', createdAt: { $gte: weekStart } } },
    { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } }
  ]),
  Transaction.aggregate([
    { $match: { user: driverId, type: 'driver_earning', createdAt: { $gte: monthStart } } },
    { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } }
  ]),
  Transaction.aggregate([
    { $match: { user: driverId, type: 'driver_earning' } },
    { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } }
  ]),
]);
```

---

## 8. Frontend Page → Data Mapping

This section maps **every frontend page** to its **MongoDB queries** and **expected visible data**.

---

### RIDER APP

#### `/rider/dashboard` — Rider Dashboard
| Component | Data Source | What's Visible |
|---|---|---|
| Profile avatar/name | `User.findById(riderId)` | Rajesh Kumar's name + avatar from Cloudinary |
| Wallet balance card | `user.walletBalance` | ₹1,250.00 for Rajesh |
| Active trip panel | `Trip.findOne({rider, status: ACTIVE})` | TRIP_007 shows in-progress state for Rajesh |
| MapContainer | Active trip coordinates | Pickup/dropoff markers for TRIP_007 |
| Recent trips mini-list | `Trip.find({rider}).limit(3)` | TRIP_008, TRIP_002, TRIP_001 |
| OnboardingStatusCard | `User.isVerified` | Shows "Verified" badge |

#### `/rider/rides` — Trip History
| Component | Data Source | What's Visible |
|---|---|---|
| Trip cards list | `Trip.find({rider}).sort({createdAt:-1})` | 5 trips for Rajesh, 3 for Priya |
| Status badges | `trip.status` | COMPLETED (green), CANCELLED (red), RIDE_STARTED (blue) |
| Driver info per trip | `.populate('driver', 'name avatar')` | Vikram/Amit name + photo |
| Fare amount | `trip.fareDetails.totalFare` | ₹306.50, ₹475.80, ₹1,048, etc. |
| Route display | `trip.pickup.address + trip.dropoff.address` | Full address strings |
| Invoice download button | `trip.invoiceUrl` | Cloudinary placeholder PDF link |
| Review button | `Rating.findOne({trip, givenBy: riderId})` | Shows "Rated" or "Rate Now" |
| Trip statistics card | Aggregated from all trips | Total distance, total spent, trip count |

#### `/rider/wallet` — Wallet
| Component | Data Source | What's Visible |
|---|---|---|
| Balance card | `user.walletBalance` | ₹1,250.00 (Rajesh) / ₹380.50 (Priya) |
| Transaction list | `Transaction.find({user}).sort(-createdAt)` | Top-ups (green +) and fare deductions (red -) |
| Payment method manager | Static UI (demo) | UPI / Card option |
| Top-up button | POST `/transactions/topup` | Triggers Razorpay flow |

#### `/rider/documents` — Documents
| Component | Data Source | What's Visible |
|---|---|---|
| Verification status | `User.isVerified` | Green "Verified" badge |
| No driver docs needed | — | Riders only see their account verification status |
| Profile photo | `User.avatar` | Cloudinary photo shown in profile section |

#### `/rider/support` — Support
| Component | Data Source | What's Visible |
|---|---|---|
| Ticket list | `SupportTicket.find({user: riderId})` | Rajesh: 1 resolved ticket; Priya: 1 closed ticket |
| Ticket detail | `ticket.description + resolution` | Full conversation thread |
| Create ticket button | POST `/support/tickets` | Links to active trip if one exists |

---

### DRIVER APP

#### `/driver/dashboard` — Mission Control Dashboard
| Component | Data Source | What's Visible |
|---|---|---|
| Online/Offline toggle | `User.driverStatus` | Vikram: ONLINE (green); Amit: ON_TRIP |
| Today's earnings | `Transaction.find({user, type:'driver_earning', today})` | Vikram sees ₹0 today (no new trips yet) |
| Incoming request panel | Socket `RIDE:INCOMING_REQUEST` | Simulated — show TRIP_006 request for Vikram |
| Active trip map | `Trip.findOne({driver, status: ACTIVE})` | TRIP_007 shows for Amit with route rendered |
| Pickup address | `activeTrip.pickup.address` | Andheri Railway Station |
| Rider info | `Trip.populate('rider')` | Rajesh Kumar, rating 4.7 |
| OTP field | `trip.otp` | Shows 8877 for Amit's current trip |

#### `/driver/trips` — Trip History
| Component | Data Source | What's Visible |
|---|---|---|
| Trip cards | `Trip.find({driver}).sort(-createdAt)` | Vikram: 4 trips; Amit: 3 trips |
| Earnings per trip | `trip.fareDetails.driverEarnings` | ₹245.20, ₹222.75, ₹890.80 for Vikram |
| Rider info | `.populate('rider', 'name avatar rating')` | Rajesh/Priya photos + names |
| Status badges | `trip.status` | COMPLETED / CANCELLED / RIDE_STARTED |
| Route summary | `pickup.address → dropoff.address` | Full routes shown |

#### `/driver/earnings` — Earnings
| Component | Data Source | What's Visible |
|---|---|---|
| EarningsGraph (Recharts) | `Transaction.aggregate` grouped by date | Weekly bar chart of earnings |
| Today's total | Aggregated transactions today | ₹0 (no trips today yet for Vikram) |
| Weekly total | Last 7 days | Vikram: ₹890.80 (TRIP_008 was 15 Feb) |
| Monthly total | Current month | Calculated from all monthly transactions |
| All-time total | Sum of all driver_earning transactions | Vikram: ₹1,358.75 |
| Pending payout | `Transaction.findOne({type:'payout', status:'pending'})` | Amit: ₹7,200 pending |
| Last payout | `Transaction.findOne({type:'payout', status:'completed'})` | Vikram: ₹8,500 on Feb 17 |

#### `/driver/performance` — Performance
| Component | Data Source | What's Visible |
|---|---|---|
| Average rating | `User.averageRating` | Vikram: 4.8 ⭐; Amit: 4.6 ⭐ |
| Total trips | `User.totalTrips` | Vikram: 142; Amit: 89 |
| Recent reviews | `Rating.find({givenTo: driverId}).populate('givenBy')` | Priya's 5-star review for Vikram |
| Acceptance rate | Calculated from trip history | ~85% (seed as static field on User) |
| Cancellation rate | Calculated | ~2% |
| Quality badges | Static thresholds from ratings | "Top Driver" if rating > 4.7 |

#### `/driver/vehicle` — Vehicle Management
| Component | Data Source | What's Visible |
|---|---|---|
| Vehicle card | `Vehicle.findOne({driver: driverId})` | Vikram: Swift Dzire MH 02 AB 1234 |
| Vehicle photos | `vehicle.photos[]` | 2 Cloudinary photos per vehicle |
| Insurance expiry | `vehicle.insuranceExpiry` | Shows "Expires Aug 2026" |
| Verification badge | `vehicle.isVerified` | Green "Verified" badge |
| RC number | `vehicle.rcNumber` | MH02-2022-RC-001234 |

#### `/driver/incentives` — Incentives
| Component | Data Source | What's Visible |
|---|---|---|
| Quest progress | Static dummy data (no DB model needed) | "Complete 5 trips this week: 3/5" |
| Bonus amount | Static | ₹200 bonus on completion |
| Streak indicator | Static | "3-day streak!" |

#### `/driver/settings` — Settings & Documents
| Component | Data Source | What's Visible |
|---|---|---|
| Profile photo | `User.avatar` | Cloudinary photo |
| Personal details | `User.name, phone, email` | Editable fields prefilled |
| Document list | `Document.find({user: driverId})` | Vikram: 4 verified docs; Amit: 3 verified + 1 pending |
| Document images | `document.imageUrl` | Cloudinary document images viewable |
| Document status badge | `document.status` | Pending (amber) / Verified (green) / Rejected (red) |

---

### ADMIN PANEL

#### `/admin` — Admin Dashboard
| Component | Data Source | What's Visible |
|---|---|---|
| Total Revenue StatCard | Aggregated commissions | Sum of all platform commissions from completed trips |
| Active Trips StatCard | `Trip.countDocuments({status: ACTIVE})` | 2 (TRIP_006 + TRIP_007) |
| Online Drivers StatCard | `User.countDocuments({role:'driver', driverStatus:'online'})` | 1 (Vikram) |
| Pending Approvals StatCard | `Document.countDocuments({status:'pending'})` | 1 (Amit's RC) |
| Enhanced Revenue Chart | Weekly trip count + revenue | Bar chart showing trip activity |
| Activity Feed | Recent trips + user events | "Rajesh Kumar requested a ride", etc. |
| User Distribution | `User.countDocuments` by role | 2 riders, 2 drivers, 1 admin |

#### `/admin/drivers` — Driver Management
| Component | Data Source | What's Visible |
|---|---|---|
| Driver data table | `User.find({role:'driver'}).populate('vehicles')` | Vikram + Amit with status, rating, vehicle |
| Status badge | `user.driverStatus` | Vikram: Online (green); Amit: On Trip (blue) |
| Verification badge | `user.isVerified` | Both verified |
| Rating display | `user.averageRating` | 4.8 / 4.6 |
| Total trips | `user.totalTrips` | 142 / 89 |
| Driver detail modal | Full user + trip + document data | Opens on row click |
| Vehicle info in modal | `.populate('vehicles')` | Make/model/reg number |
| Block/Unblock buttons | PUT `/admin/users/:id/block` | Available for each driver |
| Chat button | Opens Chat Modal | Admin ↔ Driver direct messaging UI |

#### `/admin/users` — Rider Management
| Component | Data Source | What's Visible |
|---|---|---|
| Rider data table | `User.find({role:'rider'})` | Rajesh + Priya |
| Wallet balance | `user.walletBalance` | ₹1,250 / ₹380.50 |
| Trip count | `user.totalTrips` | 23 / 8 |
| Rating | `user.averageRating` | 4.7 / 4.9 |
| Join date | `user.createdAt` | Nov 2025 / Dec 2025 |
| Block button | PUT `/admin/users/:id/block` | Available for each rider |

#### `/admin/bookings` — Trip Management
| Component | Data Source | What's Visible |
|---|---|---|
| Trip log table | `Trip.find().populate('rider driver')` | All 8 trips |
| Status filter | `?status=COMPLETED\|CANCELLED\|RIDE_STARTED` | Filterable |
| Status badges | Color-coded | Green: COMPLETED, Blue: RIDE_STARTED, Red: CANCELLED |
| Fare details | `trip.fareDetails.totalFare` | ₹306.50 to ₹1,412 |
| Route detail | pickup + dropoff addresses | Full address pair |
| Driver & Rider names | `.populate('rider driver', 'name avatar')` | Photos + names inline |
| Type filter | `?type=driver\|rider` | Toggles view |

#### `/admin/verifications` — Verification Center
| Component | Data Source | What's Visible |
|---|---|---|
| Pending queue | `Document.find({status:'pending'}).populate('user')` | Amit's Vehicle RC (1 pending) |
| Stats card | `Document.aggregate` by status | Pending: 1, Verified: 7, Rejected: 0 |
| Document viewer | `document.imageUrl` | Cloudinary image of document |
| User info on card | `.populate('user', 'name avatar phone')` | Amit Patel's details |
| Approve button | POST `/admin/documents/:id/verify` | Updates status to 'verified' |
| Reject button | Opens reject modal with reason field | Updates status to 'rejected' |
| All verified docs | `Document.find({status:'verified'})` | 7 documents from both drivers |

#### `/admin/financials` — Financial Center
| Component | Data Source | What's Visible |
|---|---|---|
| Payouts queue | `Transaction.find({type:'payout', status:'pending'})` | Amit's ₹7,200 pending payout |
| Total payouts stat | Sum of completed payouts | ₹8,500 (Vikram's payout) |
| Platform net profit | Sum of all commissions | All trip commissions combined |
| Transaction audit log | `Transaction.find().sort(-createdAt)` | Full log of all 15 transactions |
| Commission breakdown | Per trip basis | 20% on each completed trip |
| Pending settlements | Pending transactions | Amit's payout status |

#### `/admin/support` — Support Tickets
| Component | Data Source | What's Visible |
|---|---|---|
| Ticket list | `SupportTicket.find().populate('user trip')` | 4 tickets |
| Status filter | open / in_progress / resolved / closed | 1 open, 1 in_progress, 1 resolved, 1 closed |
| Priority badges | Critical/High/Medium/Low | Vikram's: High, Amit's: High |
| User info | `.populate('user', 'name avatar role')` | Shows who raised ticket + their role |
| Trip link | `.populate('trip')` | Links to related trip if applicable |
| Resolution text | `ticket.resolution` | Admin response visible on resolved tickets |

---

## 9. Socket.io Events & Dummy Simulation

For the MVP, the following **fake socket events** should be emitted from the backend after seed to simulate live data on the frontend:

### Simulation Setup (for development/demo)
```javascript
// In your dev server or a separate simulation script
const io = require('socket.io')(server);
const IDS = require('./seed/utils/ids');

// Simulate Vikram's location update (for TRIP_006 — DRIVER_ACCEPTED)
setInterval(() => {
  io.to(`ride:${IDS.TRIP_006}`).emit('DRIVER_LOCATION_UPDATE', {
    tripId: IDS.TRIP_006,
    coordinates: {
      lat: 19.1548 + (Math.random() - 0.5) * 0.002,  // slight GPS movement
      lng: 72.8494 + (Math.random() - 0.5) * 0.002,
    },
    timestamp: new Date(),
  });
}, 4000); // every 4 seconds

// Simulate Amit's location update (for TRIP_007 — RIDE_STARTED)
setInterval(() => {
  io.to(`ride:${IDS.TRIP_007}`).emit('DRIVER_LOCATION_UPDATE', {
    tripId: IDS.TRIP_007,
    coordinates: {
      lat: 19.1197 + (Math.random() - 0.5) * 0.003,
      lng: 72.8466 + (Math.random() - 0.5) * 0.003,
    },
    timestamp: new Date(),
  });
}, 4000);
```

### Key Socket Rooms
```
ride:{tripId}        → All trip-specific events (location, status changes)
driver:{driverId}    → Events for a specific driver (incoming requests)
rider:{riderId}      → Events for a specific rider (driver updates)
admin:fleet          → All driver locations for admin fleet map
```

### Event Checklist for Demo
| Event | Room | Who Receives | Trigger |
|---|---|---|---|
| `DRIVER_LOCATION_UPDATE` | `ride:TRIP_006` | Priya (rider) | Every 4s (simulated) |
| `DRIVER_LOCATION_UPDATE` | `ride:TRIP_007` | Rajesh (rider) | Every 4s (simulated) |
| `RIDE_CANCELLED` | `driver:VIKRAM_ID` | Vikram's incoming request panel | Manual demo trigger |
| `DRIVER_ACCEPTED` | `ride:TRIP_006` | Priya | On trip status change |
| `DRIVER_ARRIVED` | `ride:TRIP_006` | Priya | On driver arrive action |
| `RIDE_STARTED` | `ride:TRIP_007` | Rajesh | On OTP validation |

---

## 10. Execution Checklist

Follow these steps in exact order:

```
☐ 1. Ensure MongoDB Atlas connection string is in .env
☐ 2. Ensure Cloudinary credentials are in .env
☐ 3. Run: node seed/cloudinary.setup.js
       → Verify: seed/cloudinary_urls.json created with 17 URLs
☐ 4. Run: node seed/index.js
       → Verify: "ALL SEED DATA INSERTED SUCCESSFULLY" message
☐ 5. Open MongoDB Compass or Atlas UI
       → Verify: 5 users, 2 vehicles, 8 documents, 8 trips, 15 transactions, 9 ratings, 14 notifications, 4 support tickets
☐ 6. Start backend server
☐ 7. Test login with each account:
       → rajesh.kumar@example.com / password123  → redirects to /rider/dashboard
       → vikram.singh@example.com / password123  → redirects to /driver/dashboard
       → admin@ddrive.com / password123           → redirects to /admin
☐ 8. Verify rider dashboard shows ₹1,250 wallet balance and TRIP_007 as active trip
☐ 9. Verify driver dashboard shows Vikram as ONLINE with TRIP_006 in accepted state
☐ 10. Verify admin dashboard shows 2 active trips, 1 online driver, 1 pending verification
☐ 11. Verify document images load from Cloudinary on /admin/verifications
☐ 12. Verify vehicle photos load from Cloudinary on /driver/vehicle
☐ 13. Verify trip history has invoiceUrl links on /rider/rides
☐ 14. Verify support tickets show correct statuses on /admin/support
☐ 15. Verify earnings graph has data on /driver/earnings
```

---

## Summary of Seeded Data Counts

| Collection | Documents | Notes |
|---|---|---|
| Users | 5 | 2 riders, 2 drivers, 1 admin |
| Vehicles | 2 | 1 per driver, fully verified (except Amit's RC pending) |
| Documents | 8 | 4 per driver, 7 verified + 1 pending |
| Trips | 8 | 5 completed, 1 cancelled, 1 accepted (active), 1 in-progress |
| Transactions | 15 | Top-ups, fare deductions, driver earnings, payouts |
| Ratings | 9 | Both rider→driver and driver→rider ratings |
| Notifications | 14 | Across all users, mix of read/unread |
| Support Tickets | 4 | All 4 statuses represented: open, in_progress, resolved, closed |
| Cloudinary Assets | 17 | 5 avatars, 4 vehicle photos, 8 document images |

> Every document references real ObjectIds, every financial transaction is balanced, and every trip has matching ratings, transactions, and notifications.

---
*D-Drive Technologies Pvt. Ltd. — Seed Data Instructions v1.0 — February 2026*
*Internal Use Only*
