import { createClient } from 'redis';

let redisClient = null;

const connectRedis = async () => {
    try {
        const redisUrl = process.env.REDIS_URI || 'redis://localhost:6379';
        redisClient = createClient({ url: redisUrl });

        redisClient.on('error', (err) => console.error('Redis Client Error', err));
        redisClient.on('connect', () => console.log('🔄 Connecting to Redis...'));
        redisClient.on('ready', () => console.log('✅ Redis connected successfully'));

        await redisClient.connect();
        return redisClient;
    } catch (error) {
        console.error('❌ Redis connection error:', error.message);
        process.exit(1);
    }
};

const getRedisClient = () => {
    if (!redisClient) {
        throw new Error('Redis client not initialized. Call connectRedis() first.');
    }
    return redisClient;
};

export { connectRedis, getRedisClient };

