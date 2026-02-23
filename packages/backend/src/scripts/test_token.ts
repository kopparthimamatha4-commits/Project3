import dotenv from 'dotenv';
dotenv.config();
import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'fallbacksecret';
console.log('Using secret:', secret);

const token = jwt.sign(
    { id: 'ac4d8488-3f67-4929-b5a0-0f6f4628ad83', role: 'driver' },
    secret,
    { expiresIn: '1h' }
);

console.log('TOKEN:', token);
