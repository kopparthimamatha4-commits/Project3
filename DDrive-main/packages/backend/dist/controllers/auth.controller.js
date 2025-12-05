"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signup = exports.login = void 0;
const login = (req, res) => {
    res.json({ token: 'mock-jwt-token', user: { id: 1, name: 'Test User', role: 'rider' } });
};
exports.login = login;
const signup = (req, res) => {
    res.json({ token: 'mock-jwt-token', user: { id: 1, name: 'Test User', role: 'rider' } });
};
exports.signup = signup;
