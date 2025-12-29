"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.signup = void 0;
const userService_1 = require("../services/userService");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key_123';
const signup = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;
        if (!name || !email || !password || !phone) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        const existingUser = await userService_1.userService.findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }
        const passwordHash = await bcryptjs_1.default.hash(password, 10);
        const newUser = await userService_1.userService.createUser({
            name,
            email,
            phone,
            passwordHash,
            role: role || 'rider'
        });
        const token = jsonwebtoken_1.default.sign({ id: newUser.id, email: newUser.email, role: newUser.role }, JWT_SECRET, { expiresIn: '30d' });
        const { passwordHash: _, ...userWithoutPassword } = newUser;
        res.status(201).json({
            user: userWithoutPassword,
            token
        });
    }
    catch (error) {
        console.error('Signup Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.signup = signup;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('Login attempt:', { email, passwordProvided: !!password });
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }
        const user = await userService_1.userService.findUserByEmail(email);
        if (!user) {
            console.log(`Login failed: User not found for email '${email}'`);
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.passwordHash);
        if (!isMatch) {
            console.log(`Login failed: Password mismatch for user '${email}'`);
            console.log(`Debug: Hash in DB: ${user.passwordHash.substring(0, 10)}...`);
            console.log(`Debug: Provided Password Length: ${password.length}`);
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '30d' });
        const { passwordHash: _, ...userWithoutPassword } = user;
        res.json({
            user: userWithoutPassword,
            token
        });
    }
    catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.login = login;
