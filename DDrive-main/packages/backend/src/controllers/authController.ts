import { Request, Response } from 'express';
import { userService } from '../services/userService';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key_123';

export const signup = async (req: Request, res: Response) => {
    try {
        const { name, email, phone, password, role } = req.body;

        if (!name || !email || !password || !phone) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const existingUser = await userService.findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const newUser = await userService.createUser({
            name,
            email,
            phone,
            passwordHash,
            role: role || 'rider'
        });

        const token = jwt.sign(
            { id: newUser.id, email: newUser.email, role: newUser.role },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        const { passwordHash: _, ...userWithoutPassword } = newUser;

        res.status(201).json({
            user: userWithoutPassword,
            token
        });

    } catch (error) {
        console.error('Signup Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        console.log('Login attempt:', { email, passwordProvided: !!password });

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }

        const user = await userService.findUserByEmail(email);
        if (!user) {
            console.log(`Login failed: User not found for email '${email}'`);
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            console.log(`Login failed: Password mismatch for user '${email}'`);
            console.log(`Debug: Hash in DB: ${user.passwordHash.substring(0, 10)}...`);
            console.log(`Debug: Provided Password Length: ${password.length}`);
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        const { passwordHash: _, ...userWithoutPassword } = user;

        res.json({
            user: userWithoutPassword,
            token
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
