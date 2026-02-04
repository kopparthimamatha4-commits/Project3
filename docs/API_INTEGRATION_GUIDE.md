# Frontend API Integration Guide

## Overview
Complete frontend integration with backend APIs for all data operations including profiles, vehicles, documents, bookings, earnings, locations, and notifications.

---

## 📁 Service Files Created

### 1. **Profile Service** (`src/services/profile.service.ts`)
Manages rider and driver profiles.

**Functions:**
- `getRiderProfile()` - Get rider profile data
- `updateRiderProfile(data)` - Update rider profile
- `uploadRiderProfileImage(file)` - Upload profile picture
- `getDriverProfile()` - Get driver profile data
- `updateDriverProfile(data)` - Update driver profile
- `uploadDriverProfileImage(file)` - Upload profile picture
- `updateDriverLocation(location)` - Update driver GPS location
- `toggleDriverStatus(isOnline)` - Toggle online/offline status

**Usage:**
```typescript
import { profileService } from '@/services';

// Get rider profile
const { profile } = await profileService.getRiderProfile();

// Update profile
await profileService.updateRiderProfile({
  name: 'John Doe',
  preferences: { language: 'en' }
});

// Upload image
const file = event.target.files[0];
const { url } = await profileService.uploadRiderProfileImage(file);
```

---

### 2. **Vehicle Service** (`src/services/vehicle.service.ts`)
CRUD operations for rider vehicles.

**Functions:**
- `getVehicles()` - Get all vehicles
- `getVehicle(id)` - Get single vehicle
- `addVehicle(data)` - Add new vehicle
- `updateVehicle(id, data)` - Update vehicle
- `deleteVehicle(id)` - Delete vehicle
- `uploadVehicleImage(id, file)` - Upload vehicle image
- `toggleVehicleStatus(id, isActive)` - Activate/deactivate vehicle

**Usage:**
```typescript
import { vehicleService } from '@/services';

// Get all vehicles
const { vehicles } = await vehicleService.getVehicles();

// Add new vehicle
const { vehicle } = await vehicleService.addVehicle({
  vehicleModel: 'Swift',
  brand: 'Maruti',
  year: 2022,
  color: 'White',
  plateNumber: 'TS09AB1234',
  transmission: 'manual',
  fuelType: 'petrol',
  seatingCapacity: 5
});

// Delete vehicle
await vehicleService.deleteVehicle(vehicleId);
```

---

### 3. **Document Service** (`src/services/document.service.ts`)
Document upload and management for drivers.

**Functions:**
- `getDocuments()` - Get all documents
- `getDocument(id)` - Get single document
- `uploadDocument(data)` - Upload new document
- `updateDocument(id, data)` - Update document details
- `deleteDocument(id)` - Delete document
- `reuploadDocument(id, file)` - Re-upload rejected document
- `getDocumentsByType(type)` - Get documents by type
- `checkDocumentStatus()` - Check verification status

**Usage:**
```typescript
import { documentService } from '@/services';

// Upload driver license
const file = event.target.files[0];
const { document } = await documentService.uploadDocument({
  type: 'license',
  documentNumber: 'DL1234567890',
  expiryDate: '2025-12-31',
  file
});

// Check document status
const { hasAllDocuments, missing, verified } = 
  await documentService.checkDocumentStatus();
```

---

### 4. **Booking Service** (`src/services/booking.service.ts`)
Booking creation, management, and tracking.

**Functions:**
- `createBooking(data)` - Create new booking
- `getBookings(params)` - Get all bookings
- `getBooking(id)` - Get single booking
- `getActiveBooking()` - Get current active booking
- `cancelBooking(id, reason)` - Cancel booking
- `rateBooking(id, rating)` - Rate completed booking
- `getBookingHistory(params)` - Get booking history
- `acceptBooking(id)` - Driver: Accept booking
- `startTrip(id, otp)` - Driver: Start trip
- `completeTrip(id)` - Driver: Complete trip
- `getFareEstimate(data)` - Get fare estimate

**Usage:**
```typescript
import { bookingService } from '@/services';

// Create booking
const { booking } = await bookingService.createBooking({
  vehicleId: 'vehicle123',
  pickupLocation: {
    lat: 17.4400,
    lng: 78.3800,
    address: 'Madhapur, Hyderabad'
  },
  dropoffLocation: {
    lat: 17.4500,
    lng: 78.3900,
    address: 'Gachibowli, Hyderabad'
  },
  bookingType: 'daily'
});

// Get fare estimate
const { estimate } = await bookingService.getFareEstimate({
  pickupLocation: pickup,
  dropoffLocation: dropoff,
  bookingType: 'daily'
});
```

---

### 5. **Earnings Service** (`src/services/earnings.service.ts`)
Driver earnings tracking and payouts.

**Functions:**
- `getEarnings(params)` - Get all earnings
- `getEarningsSummary()` - Get earnings summary (today/week/month)
- `getEarningsByDateRange(start, end)` - Get earnings by date
- `getTodayEarnings()` - Get today's earnings
- `getWeeklyEarnings()` - Get weekly chart data
- `getMonthlyEarnings()` - Get monthly chart data
- `requestPayout(amount, method)` - Request payout

**Usage:**
```typescript
import { earningsService } from '@/services';

// Get earnings summary
const { summary } = await earningsService.getEarningsSummary();
console.log(summary.today.total); // Today's earnings
console.log(summary.week.trips); // This week's trips

// Get today's earnings
const { earnings, total, trips } = 
  await earningsService.getTodayEarnings();

// Request payout
await earningsService.requestPayout(5000, 'upi');
```

---

### 6. **Location Service** (`src/services/location.service.ts`)
Saved locations and geocoding.

**Functions:**
- `getSavedLocations()` - Get all saved locations
- `getSavedLocation(id)` - Get single location
- `addSavedLocation(data)` - Add new location
- `updateSavedLocation(id, data)` - Update location
- `deleteSavedLocation(id)` - Delete location
- `getLocationByLabel(label)` - Get home/office location
- `geocodeAddress(address)` - Convert address to coordinates
- `reverseGeocode(lat, lng)` - Convert coordinates to address
- `getNearbyDrivers(lat, lng, radius)` - Find nearby drivers

**Usage:**
```typescript
import { locationService } from '@/services';

// Add home location
const { location } = await locationService.addSavedLocation({
  label: 'home',
  address: 'Madhapur, Hyderabad',
  lat: 17.4400,
  lng: 78.3800
});

// Geocode address
const { results } = await locationService.geocodeAddress(
  'Gachibowli, Hyderabad'
);

// Find nearby drivers
const { drivers } = await locationService.getNearbyDrivers(
  17.4400, 78.3800, 5000
);
```

---

### 7. **Notification Service** (`src/services/notification.service.ts`)
User notifications management.

**Functions:**
- `getNotifications(params)` - Get all notifications
- `getUnreadCount()` - Get unread count
- `markAsRead(id)` - Mark as read
- `markAllAsRead()` - Mark all as read
- `deleteNotification(id)` - Delete notification
- `deleteAllNotifications()` - Delete all
- `getNotificationsByType(type)` - Get by type
- `subscribeToPush(subscription)` - Subscribe to push
- `unsubscribeFromPush()` - Unsubscribe

**Usage:**
```typescript
import { notificationService } from '@/services';

// Get notifications
const { notifications, unreadCount } = 
  await notificationService.getNotifications({ limit: 20 });

// Mark as read
await notificationService.markAsRead(notificationId);

// Mark all as read
await notificationService.markAllAsRead();
```

---

## 🎣 Custom React Hooks

All hooks are in `src/hooks/useApi.ts` and provide automatic loading/error states.

### Available Hooks:

```typescript
// Profile hooks
const { profile, loading, error, refetch } = useRiderProfile();
const { profile, loading, error, refetch } = useDriverProfile();

// Vehicle hook
const { vehicles, loading, error, refetch } = useVehicles();

// Document hook
const { documents, loading, error, refetch } = useDocuments();

// Booking hooks
const { bookings, total, loading, error, refetch } = useBookings({ status: 'completed' });
const { bookings, total, loading, error, refetch } = useBookingHistory({ limit: 10 });
const { booking, loading, error, refetch } = useActiveBooking();

// Earnings hooks
const { earnings, total, loading, error, refetch } = useEarnings();
const { summary, loading, error, refetch } = useEarningsSummary();

// Location hook
const { locations, loading, error, refetch } = useSavedLocations();

// Notification hook
const { notifications, total, unreadCount, loading, error, refetch } = useNotifications();
```

### Hook Usage Example:

```typescript
import { useRiderProfile, useVehicles } from '@/hooks/useApi';

function RiderDashboard() {
  const { profile, loading: profileLoading } = useRiderProfile();
  const { vehicles, loading: vehiclesLoading } = useVehicles();

  if (profileLoading || vehiclesLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Welcome {profile?.name}</h1>
      <p>You have {vehicles.length} vehicles</p>
    </div>
  );
}
```

---

## 🖼️ Cloudinary Image Rendering

All image URLs from the backend are Cloudinary URLs and can be rendered directly:

```typescript
// Profile image
<img src={profile.profileImage} alt="Profile" />

// Vehicle image
<img src={vehicle.images[0]} alt="Vehicle" />

// Document image
<img src={document.fileUrl} alt="Document" />
```

### Image Transformations:
Cloudinary URLs support transformations:

```typescript
// Thumbnail (150x150)
const thumbnail = profile.profileImage?.replace('/upload/', '/upload/w_150,h_150,c_fill/');

// Optimized quality
const optimized = image.replace('/upload/', '/upload/q_auto,f_auto/');

// Responsive
const responsive = image.replace('/upload/', '/upload/w_auto,dpr_auto/');
```

---

## 📊 Loading & Error States

All hooks and services handle loading and error states:

### With Hooks:
```typescript
const { data, loading, error, refetch } = useRiderProfile();

if (loading) return <Loader />;
if (error) return <Error message={error} />;
return <ProfileView profile={data} />;
```

### With Services:
```typescript
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

const handleSubmit = async () => {
  try {
    setLoading(true);
    setError(null);
    await vehicleService.addVehicle(formData);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

---

## 🔄 Data Refetching

All hooks provide a `refetch` function for manual data refresh:

```typescript
const { profile, refetch } = useRiderProfile();

// After updating profile
await profileService.updateRiderProfile(data);
refetch(); // Refresh data
```

---

## 📝 TypeScript Types

All services include full TypeScript interfaces:

```typescript
import type { 
  RiderProfile, 
  DriverProfile,
  Vehicle,
  Document,
  Booking,
  Earning,
  SavedLocation,
  Notification
} from '@/services';
```

---

## 🚀 Quick Start Examples

### Rider Profile Page:
```typescript
import { useRiderProfile, useVehicles } from '@/hooks/useApi';
import { profileService, vehicleService } from '@/services';

function RiderProfile() {
  const { profile, loading, refetch } = useRiderProfile();
  const { vehicles } = useVehicles();

  const handleUpdateProfile = async (data) => {
    await profileService.updateRiderProfile(data);
    refetch();
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1>{profile.name}</h1>
      <img src={profile.profileImage} alt="Profile" />
      <p>Vehicles: {vehicles.length}</p>
    </div>
  );
}
```

### Driver Dashboard:
```typescript
import { useDriverProfile, useEarningsSummary } from '@/hooks/useApi';

function DriverDashboard() {
  const { profile } = useDriverProfile();
  const { summary } = useEarningsSummary();

  return (
    <div>
      <h1>Welcome {profile?.name}</h1>
      <div>
        <h2>Today's Earnings</h2>
        <p>₹{summary?.today.total}</p>
        <p>{summary?.today.trips} trips</p>
      </div>
    </div>
  );
}
```

### Booking Flow:
```typescript
import { bookingService } from '@/services';

async function createBooking(pickupLocation, dropoffLocation, vehicleId) {
  // Get fare estimate
  const { estimate } = await bookingService.getFareEstimate({
    pickupLocation,
    dropoffLocation,
    bookingType: 'daily'
  });

  // Show estimate to user
  console.log('Estimated fare:', estimate.total);

  // Create booking
  const { booking } = await bookingService.createBooking({
    vehicleId,
    pickupLocation,
    dropoffLocation,
    bookingType: 'daily'
  });

  return booking;
}
```

---

## ✅ Features Implemented

- ✅ Profile retrieval and updates (GET/PUT)
- ✅ Vehicle CRUD operations
- ✅ Document uploads with file handling
- ✅ Booking creation and management
- ✅ Booking history and active bookings
- ✅ Earnings tracking and summaries
- ✅ Saved locations management
- ✅ Notifications with read/unread status
- ✅ Cloudinary image uploads and rendering
- ✅ Loading and error states
- ✅ TypeScript type safety
- ✅ Custom React hooks
- ✅ Efficient data fetching
- ✅ Automatic token attachment

---

## 📚 Files Created

### Services:
- `src/services/profile.service.ts`
- `src/services/vehicle.service.ts`
- `src/services/document.service.ts`
- `src/services/booking.service.ts`
- `src/services/earnings.service.ts`
- `src/services/location.service.ts`
- `src/services/notification.service.ts`
- `src/services/index.ts`

### Hooks:
- `src/hooks/useApi.ts`

---

## 🎯 Next Steps

1. ✅ **Services Created** - All API services implemented
2. ✅ **Hooks Created** - Custom hooks for data fetching
3. 🔄 **Update Components** - Use hooks in dashboard components
4. 🔄 **Test Integration** - Test all API calls
5. 🔄 **Error Handling** - Add user-friendly error messages
6. 🔄 **Loading States** - Add skeleton loaders
7. 🔄 **Optimistic Updates** - Update UI before API response

---

**All frontend API services are now ready to use!** 🚀
