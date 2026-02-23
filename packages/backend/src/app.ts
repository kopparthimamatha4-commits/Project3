import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes';
import tripRoutes from './routes/tripRoutes';
import authRoutes from './routes/authRoutes';
import dataRoutes from './routes/dataRoutes';
import vehicleRoutes from './routes/vehicleRoutes';
import walletRoutes from './routes/walletRoutes';
import settingsRoutes from './routes/settingsRoutes';
import riderRoutes from './routes/rider.routes';
import driverRoutes from './routes/driver.routes';
import driverProfileRoutes from './routes/driverProfile';
import driverDocumentsRoutes from './routes/driverDocuments';
import notificationsRoutes from './routes/notifications';
import adminRoutes from './routes/admin.routes';
import uploadRoutes from './routes/upload';

import mapRoutes from './routes/map.routes';
import locationRoutes from './routes/location.routes';

import bookingRoutes from './routes/booking.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.get('/', (req: Request, res: Response) => {
    res.send('D-Drive API is running');
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/data', dataRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/rider', riderRoutes);
app.use('/api/driver', driverRoutes);
app.use('/api/drivers', driverRoutes);

// JSON Data Routes (Mock/Development)
app.use('/api/driver-profile', driverProfileRoutes);
app.use('/api/driver-documents', driverDocumentsRoutes);
app.use('/api/notifications-data', notificationsRoutes);

app.use('/api/maps', mapRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error('❌ Global Error Handler:', err);
    res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

export default app;
