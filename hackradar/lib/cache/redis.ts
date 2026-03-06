import { Redis } from '@upstash/redis'

// Simple mock if env vars are missing during local dev without Upstash
const isConfigured = !!process.env.UPSTASH_REDIS_REST_URL && !!process.env.UPSTASH_REDIS_REST_TOKEN

export const redis = isConfigured
    ? new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
    : null

export async function getCachedHackathons(cacheKey: string) {
    if (!redis) return null

    try {
        return await redis.get(cacheKey)
    } catch (error) {
        console.warn('Redis cache get failed:', error)
        return null
    }
}

export async function setCachedHackathons(cacheKey: string, data: any, ttlSeconds: number = 3600) {
    if (!redis) return

    try {
        await redis.set(cacheKey, data, { ex: ttlSeconds })
    } catch (error) {
        console.warn('Redis cache set failed:', error)
    }
}

export async function clearCachePattern(pattern: string) {
    if (!redis) return

    try {
        const keys = await redis.keys(pattern)
        if (keys.length > 0) {
            await redis.del(...keys)
        }
    } catch (error) {
        console.warn('Redis cache clear failed:', error)
    }
}
