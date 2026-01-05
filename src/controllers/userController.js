import User from '../models/User.js';
import { getRedisClient } from '../config/redis.js';

const USER_CACHE_TTL = 120;

export const getMe = async (req, res) => {
    try {
        const userId = req.userId;
        const cacheKey = `user:${userId}`;

        const redis = getRedisClient();
        const cachedUser = await redis.get(cacheKey);

        if (cachedUser) {
            return res.json({
                user: JSON.parse(cachedUser),
                cached: true
            });
        }

        const user = await User.findById(userId).select('-passwordHash');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const userData = {
            id: user._id,
            email: user.email,
            name: user.name,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        };

        await redis.setEx(cacheKey, USER_CACHE_TTL, JSON.stringify(userData));

        res.json({
            user: userData,
            cached: false
        });
    } catch (error) {
        console.error('Get me error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateMe = async (req, res) => {
    try {
        const userId = req.userId;
        const { name } = req.body;

        const user = await User.findByIdAndUpdate(
            userId,
            { name: name || '' },
            { new: true, runValidators: true }
        ).select('-passwordHash');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const redis = getRedisClient();
        const cacheKey = `user:${userId}`;
        await redis.del(cacheKey);

        res.json({
            message: 'User updated successfully',
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        });
    } catch (error) {
        console.error('Update me error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

