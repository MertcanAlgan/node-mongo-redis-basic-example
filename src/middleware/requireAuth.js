import { verifyToken } from '../utils/jwt.js';
import { getRedisClient } from '../config/redis.js';

export const requireAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const token = authHeader.substring(7);

        const redis = getRedisClient();
        const isBlacklisted = await redis.get(`bl:${token}`);

        if (isBlacklisted) {
            return res.status(401).json({ error: 'Token has been revoked' });
        }

        const decoded = verifyToken(token);
        req.userId = decoded.userId;

        next();
    } catch (error) {
        return res.status(401).json({ error: error.message || 'Invalid token' });
    }
};

