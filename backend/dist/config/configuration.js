"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    port: parseInt(process.env.PORT ?? '5000', 10),
    mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/helpdesk_db',
    jwt: {
        secret: process.env.JWT_SECRET || 'helpdesk_super_secret_jwt_key_2026',
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
});
