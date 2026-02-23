import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
    user?: any;
}

export const protect = (req: AuthRequest, res: Response, next: NextFunction) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        res.status(401).json({ success: false, message: 'Not authorized to access this route' });
        return;
    }

    try {
        // console.log(`[Auth] Verifying token...`);
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallbacksecret');
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ success: false, message: 'Not authorized - Invalid Token' });
    }
};

export const authorize = (...roles: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user || !roles.includes(req.user.role)) {
            res.status(403).json({ success: false, message: `User role ${req.user?.role} is not authorized` });
            return;
        }
        next();
    };
};
