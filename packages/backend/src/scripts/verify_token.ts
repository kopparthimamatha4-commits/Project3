import dotenv from 'dotenv';
dotenv.config();
import jwt from 'jsonwebtoken';

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImFjNGQ4NDg4LTNmNjctNDkyOS1iNWEwLTBmNmY0NjI4YWQ4MyIsInJvbGUiOiJkcml2ZXIiLCJpYXQiOjE3NDAwNDg3MTEsImV4cCI6MTc0MDA1MjMxMX0.C837C_9p6GdtAfqRrb-OES48YHVd37i2AEFM-vuet';

const secret = process.env.JWT_SECRET || 'fallbacksecret';
console.log('Verifying with secret:', secret);

try {
    const decoded = jwt.verify(token, secret);
    console.log('SUCCESS:', decoded);
} catch (err: any) {
    console.log('FAILED:', err.message);
}
