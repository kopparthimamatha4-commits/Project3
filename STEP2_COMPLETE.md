# ✅ STEP 2 COMPLETED: Cloudinary Integration

## 🎉 SUCCESS! Cloudinary integration is now fully set up

### Execution Summary
- **Status**: ✅ Successfully implemented
- **Cloudinary Account**: Connected (Cloud Name: ddtb2mcuv)
- **File Upload**: Fully functional
- **Storage**: Organized folder structure

---

## 📁 Files Created/Modified

### 1. Configuration
**File**: `packages/backend/src/config/cloudinary.ts`
- ✅ Cloudinary configuration with credentials
- ✅ Organized folder structure for different file types
- ✅ Upload presets for images and documents
- ✅ Multer storage configuration
- ✅ 10MB file size limit

**Folder Structure**:
```
ddrive/
├── riders/
│   └── profiles/          # Rider profile images
├── drivers/
│   └── profiles/          # Driver profile images
├── vehicles/              # Vehicle photos
└── documents/
    ├── licenses/          # Driver licenses
    ├── rc/                # Vehicle RC documents
    ├── insurance/         # Insurance documents
    ├── pcc/               # Police clearance certificates
    ├── aadhar/            # Aadhar cards
    └── other/             # Other documents
```

### 2. Utilities
**File**: `packages/backend/src/utils/cloudinaryUtils.ts`

**Functions**:
- ✅ `uploadToCloudinary()` - Generic upload function
- ✅ `uploadProfileImage()` - Upload rider/driver profile images
- ✅ `uploadVehicleImage()` - Upload vehicle photos
- ✅ `uploadDocument()` - Upload documents (DL, RC, Insurance, etc.)
- ✅ `deleteFromCloudinary()` - Delete files
- ✅ `extractPublicId()` - Extract public ID from URL
- ✅ `uploadMultipleFiles()` - Batch upload

### 3. Controllers
**File**: `packages/backend/src/controllers/uploadController.ts`

**Endpoints**:
- ✅ `uploadRiderProfileImage()` - Upload rider profile image
- ✅ `uploadDriverProfileImage()` - Upload driver profile image
- ✅ `uploadVehicleImages()` - Upload vehicle photos (up to 5)
- ✅ `uploadDocumentFile()` - Upload documents
- ✅ `deleteUploadedFile()` - Delete uploaded files
- ✅ `getUploadSignature()` - Get signature for client-side uploads

### 4. Routes
**File**: `packages/backend/src/routes/upload.ts`

**API Endpoints**:
```
POST   /api/upload/profile/rider        - Upload rider profile image
POST   /api/upload/profile/driver       - Upload driver profile image
POST   /api/upload/vehicle/:vehicleId   - Upload vehicle images
POST   /api/upload/document             - Upload document
DELETE /api/upload/file                 - Delete file
GET    /api/upload/signature            - Get upload signature
```

### 5. App Integration
**File**: `packages/backend/src/app.ts`
- ✅ Upload routes registered at `/api/upload`

---

## 🔐 Authentication

All upload endpoints require authentication via JWT token:
```
Authorization: Bearer <token>
```

---

## 📤 Upload Examples

### 1. Upload Rider Profile Image
```bash
POST /api/upload/profile/rider
Content-Type: multipart/form-data
Authorization: Bearer <token>

Body:
- profileImage: <image file>
```

**Response**:
```json
{
  "message": "Profile image uploaded successfully",
  "imageUrl": "https://res.cloudinary.com/ddtb2mcuv/image/upload/v1234/ddrive/riders/profiles/profile-1234.jpg",
  "profile": { ... }
}
```

### 2. Upload Driver Profile Image
```bash
POST /api/upload/profile/driver
Content-Type: multipart/form-data
Authorization: Bearer <token>

Body:
- profileImage: <image file>
```

### 3. Upload Vehicle Images
```bash
POST /api/upload/vehicle/:vehicleId
Content-Type: multipart/form-data
Authorization: Bearer <token>

Body:
- vehicleImages: <image file 1>
- vehicleImages: <image file 2>
- vehicleImages: <image file 3>
```

**Response**:
```json
{
  "message": "Vehicle images uploaded successfully",
  "imageUrls": [
    "https://res.cloudinary.com/ddtb2mcuv/image/upload/v1234/ddrive/vehicles/vehicle-1.jpg",
    "https://res.cloudinary.com/ddtb2mcuv/image/upload/v1234/ddrive/vehicles/vehicle-2.jpg"
  ],
  "vehicle": { ... }
}
```

### 4. Upload Document
```bash
POST /api/upload/document
Content-Type: multipart/form-data
Authorization: Bearer <token>

Body:
- document: <file>
- documentType: "DL" | "RC" | "INSURANCE" | "PCC" | "AADHAR" | "OTHER"
- ownerType: "driver" | "rider" | "vehicle"
- ownerId: <owner ID>
- expiryDate: "2027-12-31" (optional)
- metadata: { "documentNumber": "DL1234567890" } (optional, JSON string)
```

**Response**:
```json
{
  "message": "Document uploaded successfully",
  "documentUrl": "https://res.cloudinary.com/ddtb2mcuv/image/upload/v1234/ddrive/documents/licenses/license-1234.jpg",
  "document": { ... }
}
```

### 5. Delete File
```bash
DELETE /api/upload/file
Content-Type: application/json
Authorization: Bearer <token>

Body:
{
  "fileUrl": "https://res.cloudinary.com/ddtb2mcuv/image/upload/v1234/ddrive/vehicles/vehicle-1.jpg"
}
```

### 6. Get Upload Signature (for client-side uploads)
```bash
GET /api/upload/signature?folder=ddrive/riders/profiles
Authorization: Bearer <token>
```

**Response**:
```json
{
  "signature": "abc123...",
  "timestamp": 1234567890,
  "cloudName": "ddtb2mcuv",
  "apiKey": "691745276435989",
  "folder": "ddrive/riders/profiles"
}
```

---

## 🎨 Image Transformations

### Profile Images
- **Size**: 500x500px
- **Crop**: Fill with face detection
- **Quality**: Auto (good)

### Vehicle Images
- **Size**: 1200x800px (max)
- **Crop**: Limit (maintain aspect ratio)
- **Quality**: Auto (good)

### Documents
- **Size**: 1500x2000px (max)
- **Crop**: Limit
- **Quality**: Auto (best)
- **Formats**: JPG, PNG, PDF

---

## 📊 File Limits

- **Max File Size**: 10MB
- **Allowed Formats**: 
  - Images: JPG, JPEG, PNG, WEBP
  - Documents: JPG, JPEG, PNG, PDF
- **Max Vehicle Images**: 5 per upload

---

## 🔄 Database Integration

### Profile Images
- Automatically updates `RiderProfile.profileImage` or `DriverProfile.profileImage`

### Vehicle Images
- Appends to `Vehicle.photos` array

### Documents
- Creates new `Document` record
- Updates `DriverProfile.documents` array with reference

---

## 🌐 Frontend Integration Guide

### Using FormData (Recommended)

```typescript
// Upload profile image
const uploadProfileImage = async (file: File) => {
  const formData = new FormData();
  formData.append('profileImage', file);

  const response = await fetch('/api/upload/profile/rider', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });

  return response.json();
};

// Upload vehicle images
const uploadVehicleImages = async (vehicleId: string, files: File[]) => {
  const formData = new FormData();
  files.forEach(file => {
    formData.append('vehicleImages', file);
  });

  const response = await fetch(`/api/upload/vehicle/${vehicleId}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });

  return response.json();
};

// Upload document
const uploadDocument = async (file: File, documentType: string, metadata: any) => {
  const formData = new FormData();
  formData.append('document', file);
  formData.append('documentType', documentType);
  formData.append('ownerType', 'driver');
  formData.append('metadata', JSON.stringify(metadata));

  const response = await fetch('/api/upload/document', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });

  return response.json();
};
```

### Using Client-Side Upload (Direct to Cloudinary)

```typescript
// 1. Get signature from backend
const getSignature = async (folder: string) => {
  const response = await fetch(`/api/upload/signature?folder=${folder}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.json();
};

// 2. Upload directly to Cloudinary
const uploadToCloudinary = async (file: File, folder: string) => {
  const { signature, timestamp, cloudName, apiKey } = await getSignature(folder);

  const formData = new FormData();
  formData.append('file', file);
  formData.append('signature', signature);
  formData.append('timestamp', timestamp.toString());
  formData.append('api_key', apiKey);
  formData.append('folder', folder);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: 'POST',
      body: formData
    }
  );

  return response.json();
};
```

---

## ✅ Features Implemented

- ✅ Profile image uploads (riders & drivers)
- ✅ Vehicle photo uploads (multiple images)
- ✅ Document uploads (licenses, RC, insurance, etc.)
- ✅ Organized folder structure
- ✅ Automatic image optimization
- ✅ File size limits
- ✅ Format validation
- ✅ Database integration
- ✅ File deletion
- ✅ Client-side upload support
- ✅ Authentication required
- ✅ Error handling

---

## 🔒 Security

- ✅ All endpoints require JWT authentication
- ✅ File size limits (10MB)
- ✅ Format validation
- ✅ Ownership verification for vehicle uploads
- ✅ Secure signature generation for client-side uploads

---

## 🧪 Testing

### Test Profile Upload
```bash
curl -X POST http://localhost:4001/api/upload/profile/rider \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "profileImage=@/path/to/image.jpg"
```

### Test Vehicle Upload
```bash
curl -X POST http://localhost:4001/api/upload/vehicle/VEHICLE_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "vehicleImages=@/path/to/image1.jpg" \
  -F "vehicleImages=@/path/to/image2.jpg"
```

### Test Document Upload
```bash
curl -X POST http://localhost:4001/api/upload/document \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "document=@/path/to/license.jpg" \
  -F "documentType=DL" \
  -F "ownerType=driver" \
  -F "metadata={\"documentNumber\":\"DL1234567890\"}"
```

---

## 📝 Environment Variables

Make sure these are set in `.env`:
```
CLOUDINARY_CLOUD_NAME=ddtb2mcuv
CLOUDINARY_API_KEY=691745276435989
CLOUDINARY_API_SECRET=zOf6CVc7zBHqDx3LA64nA-4Da-4
```

---

## 🎊 Step 2 Complete!

Cloudinary integration is now fully functional. You can:
- Upload profile images for riders and drivers
- Upload vehicle photos
- Upload documents (licenses, RC, insurance, etc.)
- Delete uploaded files
- Use client-side uploads with signatures

**Next Steps:**
- ✅ Step 1: Database seeding - COMPLETE
- ✅ Step 2: Cloudinary integration - COMPLETE
- 🔜 Step 3: Admin Panel CRUD APIs

---

## 🔗 Related Files

- Configuration: `packages/backend/src/config/cloudinary.ts`
- Utilities: `packages/backend/src/utils/cloudinaryUtils.ts`
- Controllers: `packages/backend/src/controllers/uploadController.ts`
- Routes: `packages/backend/src/routes/upload.ts`
- App: `packages/backend/src/app.ts`
