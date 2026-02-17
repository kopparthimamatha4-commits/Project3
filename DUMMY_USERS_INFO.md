# D-Drive Dummy User Data Inventory

This document contains full profiles, vehicle details, and document requirements for the dummy users seeded in the database. Use this as a reference for testing flows and for your manual image/document preparation.

---

## 1. Rajesh Kumar (Rider)
**System ID:** `698c54054f29db69f7506f90`
**Role:** Rider

### Profile Info
- **Name:** Rajesh Kumar
- **Email:** rajesh.kumar@example.com
- **Phone:** `+91 98765 43210`
- **Membership:** Standard Member
- **Rating:** 4.8 ⭐
- **Profile Picture:** [View Dummy Pic](https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=256&h=256&fit=crop)
- **Home Address:** 12-4/A, Jubilee Hills, Hyderabad, Telangana - 500033
- **Work Address:** DLF Cyber City, Gachibowli, Hyderabad - 500032

### Saved Vehicles
1. **Honda City (Primary)**
   - Plate: `TS 09 AB 1234`
   - Color: Polar White
   - Category: Sedan
   - Status: Verified ✅
2. **Maruti Swift**
   - Plate: `TS 09 AB 5678`
   - Color: Phoenix Red
   - Category: Hatchback
   - Status: Verified ✅

---

## 2. Priya Sharma (Rider)
**System ID:** `698c54054f29db69f7506f92`
**Role:** Rider

### Profile Info
- **Name:** Priya Sharma
- **Email:** priya.sharma@example.com
- **Phone:** `+91 98765 43211`
- **Membership:** Gold Member
- **Rating:** 4.9 ⭐
- **Profile Picture:** [View Dummy Pic](https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&fit=crop)
- **Home Address:** Flat 402, Skyview Apts, Kondapur, Hyderabad - 500084
- **Emergency Contact:** Sunil Sharma (Father) | +91 98765 00001

### Saved Vehicles
1. **Hyundai Verna (Primary)**
   - Plate: `TS 08 CD 9999`
   - Color: Starry Night (Deep Blue)
   - Category: Sedan
   - Status: Verified ✅
2. **Tata Nexon**
   - Plate: `TS 08 EF 0001`
   - Color: Flame Red
   - Category: SUV
   - Status: Pending ⏳

---

## 3. Vikram Singh (Driver)
**System ID:** `698c54054f29db69f7506f95`
**Role:** Driver

### Profile Info
- **Name:** Vikram Singh
- **Email:** vikram.singh@example.com
- **Phone:** `+91 98765 43212`
- **Membership:** Standard Member
- **Rating:** 5.0 ⭐
- **Profile Picture:** [View Dummy Pic](https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&fit=crop)
- **Joined Date:** 16 Feb 2026
- **Status:** Active (Online)

### Driver Statistics
- **Total Trips:** 0
- **Acceptance Rate:** 100%
- **Completion Rate:** 100%

### Required Documents (Manual Preparation)
- [ ] **Driving License:** front_dl.jpg | back_dl.jpg
- [ ] **Police Clearance (PCC):** pcc_clearance.pdf
- [ ] **Aadhaar Card:** front_aadhaar.jpg | back_aadhaar.jpg
- [ ] **Bank Passbook/Cancelled Cheque:** bank_proof.jpg

---

## 4. Amit Patel (Driver)
**System ID:** `698c54054f29db69f7506f97`
**Role:** Driver

### Profile Info
- **Name:** Amit Patel
- **Email:** amit.patel@example.com
- **Phone:** `+91 98765 43213`
- **Membership:** Standard Member
- **Rating:** 4.7 ⭐
- **Profile Picture:** [View Dummy Pic](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&fit=crop)
- **Joined Date:** 16 Feb 2026
- **Status:** Active

### Driver Statistics
- **Total Trips:** 0
- **Acceptance Rate:** 98%
- **Completion Rate:** 100%

### Required Documents (Manual Preparation)
- [ ] **Driving License:** front_dl.jpg | back_dl.jpg
- [ ] **Vehicle RC:** rc_front.jpg | rc_back.jpg
- [ ] **Vehicle Insurance:** insurance_policy.pdf
- [ ] **PAN Card:** pan_card_front.jpg

---

## 5. System Admin
**System ID:** `698c54054f29db69f7506f99`
**Role:** Admin

### Profile Info
- **Name:** System Admin
- **Email:** admin@ddrive.com
- **Phone:** `+91 00000 00000`
- **Status:** active

---

## Image & Document Preparation Guide

To update these users with your manual files, you should prepare them with the following filenames and upload them through the profile pages or place them in the `packages/backend/uploads` directory (requires manual DB update for paths):

| Category | Recommended Filenames | Format |
| :--- | :--- | :--- |
| Profiles | `p_rajesh.jpg`, `p_priya.jpg`, `p_vikram.jpg`, `p_amit.jpg` | 512x512 JPG |
| Vehicles | `v_honda_city.jpg`, `v_verna.jpg`, `v_nexon.jpg` | Landscape JPG |
| Documents | `dl_front.jpg`, `rc_front.jpg`, `pcc_verify.pdf` | A4 Aspect Ratio |
