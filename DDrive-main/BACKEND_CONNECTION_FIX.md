# ⚠️ BACKEND CONNECTION ERROR - Quick Fix

## Error
```
Failed to load resource: net::ERR_CONNECTION_REFUSED
:4000/api/wallet/user/1
:4000/api/data/help
:4000/api/settings/user/1
```

## Problem
The backend server on port 4000 is **NOT RUNNING** or not accessible.

## Root Cause
You ran `npm restart` which:
1. Stops any running servers
2. Runs `npm start` (uses compiled `dist/index.js`)
3. But the compiled version might be outdated or not running properly

## ✅ SOLUTION

### Step 1: Stop ALL Backend Processes
You have multiple backend processes running. Stop them all:

**In your terminal:**
1. Find all Node processes
2. Kill them all
3. Start fresh

**Windows Command:**
```powershell
# Stop all node processes
taskkill /F /IM node.exe

# OR use Ctrl+C in each terminal running npm run dev
```

### Step 2: Start Backend in Dev Mode
Navigate to backend directory and start dev server:

```powershell
cd c:\Users\Admin\OneDrive\Desktop\DDrive\DDrive-main\packages\backend
npm run dev
```

This will:
- ✅ Run TypeScript directly with ts-node-dev
- ✅ Watch for file changes
- ✅ Auto-reload on changes
- ✅ Start server on port 4000

### Step 3: Verify Backend is Running
You should see:
```
🚀 D-Drive Backend running on port 4000
📡 Socket.IO enabled for real-time updates
```

### Step 4: Test API Endpoints
Open browser and test:
```
http://localhost:4000/api/wallet/user/1
http://localhost:4000/api/data/help
http://localhost:4000/api/settings/user/1
```

All should return JSON data (not 404 or connection refused).

---

## Why This Happened

### `npm restart` vs `npm run dev`

**`npm restart`**:
- Runs `npm stop` then `npm start`
- Uses `node dist/index.js` (compiled JavaScript)
- Requires `npm run build` first
- No auto-reload
- ❌ Not recommended for development

**`npm run dev`** ✅:
- Uses `ts-node-dev` 
- Runs TypeScript directly
- Auto-reloads on file changes
- ✅ Recommended for development

---

## Quick Commands

### Stop Everything
```powershell
# Windows
taskkill /F /IM node.exe
```

### Start Backend (Dev Mode)
```powershell
cd packages/backend
npm run dev
```

### Start Frontend
```powershell
cd packages/frontend
npm run dev
```

---

## Expected Output

### Backend Terminal:
```
> backend@1.0.0 dev
> ts-node-dev --respawn --transpile-only src/index.ts

[INFO] 12:00:00 ts-node-dev ver. 2.0.0 (using ts-node ver. 10.9.1, typescript ver. 5.0.4)
🚀 D-Drive Backend running on port 4000
📡 Socket.IO enabled for real-time updates
```

### Frontend Terminal:
```
> frontend@1.0.0 dev
> next dev

- ready started server on 0.0.0.0:3000, url: http://localhost:3000
- event compiled client and server successfully
```

---

## Troubleshooting

### If Port 4000 is Already in Use:
```powershell
# Find process using port 4000
netstat -ano | findstr :4000

# Kill that process (replace PID with actual number)
taskkill /F /PID <PID>
```

### If Backend Won't Start:
1. Check for syntax errors in TypeScript files
2. Run `npm install` in backend directory
3. Check `.env` file exists
4. Verify all dependencies installed

### If API Still Not Working:
1. Clear browser cache (Ctrl + Shift + R)
2. Check browser console for errors
3. Verify backend terminal shows no errors
4. Test API directly in browser

---

## ✅ Correct Setup

### Terminal 1 (Backend):
```powershell
cd c:\Users\Admin\OneDrive\Desktop\DDrive\DDrive-main\packages\backend
npm run dev
```

### Terminal 2 (Frontend):
```powershell
cd c:\Users\Admin\OneDrive\Desktop\DDrive\DDrive-main\packages\frontend
npm run dev
```

---

## Summary

**Problem**: Backend not running (ERR_CONNECTION_REFUSED)
**Cause**: Used `npm restart` instead of `npm run dev`
**Solution**: 
1. Stop all Node processes
2. Run `npm run dev` in backend directory
3. Verify server starts on port 4000
4. Test API endpoints

**DO NOT use `npm restart` for development!**
**ALWAYS use `npm run dev` for development!**

---

## After Fix

Once backend is running, refresh your frontend:
```
http://localhost:3000/rider/dashboard
```

All API calls should work:
- ✅ Wallet data loads
- ✅ Help center loads
- ✅ Settings load
- ✅ No connection errors

**The backend must be running on port 4000 for the frontend to work!** 🚀
