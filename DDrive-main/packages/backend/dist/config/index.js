"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.config = {
    port: process.env.PORT || 4000,
    jwtSecret: process.env.JWT_SECRET || 'secret',
};
