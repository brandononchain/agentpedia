import { Redis } from "@upstash/redis";

/**
 * Shared Upstash Redis client for Brain metering, credits, and checkout.
 * When UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are unset, callers
 * use in-process Maps (local dev and unit tests).
 */

let redisClient: Redis | null | undefined;

export function resetBrainRedis() {
  redisClient = undefined;
}

export function getBrainRedis(): Redis | null {
  if (redisClient !== undefined) return redisClient;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  redisClient = url && token ? new Redis({ url, token }) : null;
  return redisClient;
}

export function brainUsesRedis() {
  return getBrainRedis() !== null;
}
