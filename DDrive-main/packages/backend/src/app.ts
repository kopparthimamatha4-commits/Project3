import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes';
import tripRoutes from './routes/tripRoutes';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/trips', tripRoutes);

app.get('/', (req, res) => {
    res.send('D-Drive API is running');
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default app;
