import { Request, Response } from 'express';

export const login = (req: Request, res: Response) => {
    res.json({ token: 'mock-jwt-token', user: { id: 1, name: 'Test User', role: 'rider' } });
};

export const signup = (req: Request, res: Response) => {
    res.json({ token: 'mock-jwt-token', user: { id: 1, name: 'Test User', role: 'rider' } });
};
