import { env } from "$env/dynamic/private";
import { Pool } from "pg";
import { Redis } from "@upstash/redis";

export const redis = new Redis({
    url: env.UPSTASH_REDIS_REST_URL,
    token: env.UPSTASH_REDIS_REST_TOKEN
});

export const db = new Pool({
    connectionString: env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false,
    }
});