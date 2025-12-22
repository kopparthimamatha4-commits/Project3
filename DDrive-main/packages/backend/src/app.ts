import express from 'express';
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

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
    res.send('D-Drive API is running');
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/data', dataRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/rider', riderRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/driver', driverProfileRoutes);
app.use('/api/driver', driverDocumentsRoutes);
app.use('/api/driver', notificationsRoutes);

app.get('/', (req, res) => {
    res.send('D-Drive API is running');
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default app;
