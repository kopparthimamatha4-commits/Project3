# D-Drive Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## 1. Install Dependencies

### Backend
```bash
cd packages/backend
npm install
```

### Frontend
```bash
cd packages/frontend
npm install
```

## 2. Environment Setup

### Backend (.env)
Create `packages/backend/.env`:
```env
PORT=4000
NODE_ENV=development
JWT_SECRET=your-secret-key-here
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
Create `packages/frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:4000
```

## 3. Start Development Servers

### Terminal 1: Backend
```bash
cd packages/backend
npm run dev
```
✅ Backend running on http://localhost:4000

### Terminal 2: Frontend
```bash
cd packages/frontend
npm run dev
```
✅ Frontend running on http://localhost:3000

## 4. Test the Application

### Open Browser
Navigate to: http://localhost:3000

### Test Flow
1. **Login** → Use demo credentials
2. **Dashboard** → View map and booking panel
3. **Book Ride** → Select pickup/dropoff
4. **Watch Simulation** → See driver assignment
5. **Settings** → Manage saved places
6. **Wallet** → Add payment methods

### Test API Directly
```bash
# Health check
curl http://localhost:4000/api/health

# Get user profile
curl http://localhost:4000/api/users/1/profile

# Get nearby drivers
curl "http://localhost:4000/api/trips/drivers/nearby?lat=17.4485&lng=78.3908"
```

## 5. Available Features

### ✅ Phase 1: Trip Simulation
- Interactive map with pickup/dropoff selection
- Real-time driver search simulation
- Live driver location tracking
- Trip status updates (Searching → Assigned → Arriving → In Progress → Completed)
- Driver details display
- Trip rating system

### ✅ Phase 2: Account & Settings
- User profile management
- Saved places (Home, Work, Custom)
- Payment methods (UPI, Cards)
- Wallet balance & top-up
- Transaction history
- App preferences

## 6. Project Structure

```
DDrive-main/
├── packages/
│   ├── backend/           # Node.js + Express + Socket.IO
│   │   ├── src/
│   │   │   ├── models/    # Data models
│   │   │   ├── services/  # Business logic
│   │   │   ├── controllers/ # Request handlers
│   │   │   ├── routes/    # API endpoints
│   │   │   └── index.ts   # Server entry
│   │   └── README.md      # Backend docs
│   │
│   └── frontend/          # Next.js + React + TypeScript
│       ├── src/
│       │   ├── pages/     # App pages
│       │   ├── components/ # UI components
│       │   ├── hooks/     # Custom hooks
│       │   └── lib/       # API client
│       └── README.md      # Frontend docs
│
├── BACKEND_INTEGRATION.md # Integration guide
└── README.md              # Main docs
```

## 7. Common Commands

### Backend
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Run linter
```

### Frontend
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Run linter
```

## 8. Troubleshooting

### Port Already in Use
```bash
# Kill process on port 4000 (Backend)
npx kill-port 4000

# Kill process on port 3000 (Frontend)
npx kill-port 3000
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Rebuild TypeScript
npm run build
```

### Socket Connection Failed
- Ensure backend is running on port 4000
- Check CORS settings in backend
- Verify NEXT_PUBLIC_SOCKET_URL in frontend .env.local

## 9. Next Steps

### Connect Frontend to Backend
Replace mock data in `useTripSimulation.ts` with real API calls:
```typescript
import { tripApi } from '@/lib/api';
import { useSocket } from '@/hooks/useSocket';
```

### Add Authentication
- Implement JWT tokens
- Add login/signup flows
- Protect routes

### Database Integration
- Set up MongoDB or PostgreSQL
- Replace in-memory storage
- Add data persistence

### Deploy
- Backend: Railway, Render, or AWS
- Frontend: Vercel or Netlify
- Database: MongoDB Atlas or Supabase

## 10. Support

- **Backend API Docs**: `packages/backend/README.md`
- **API Testing Guide**: `packages/backend/API_TESTING.md`
- **Integration Guide**: `BACKEND_INTEGRATION.md`

## Status: ✅ Ready to Develop!

Both frontend and backend are fully operational and ready for development.
