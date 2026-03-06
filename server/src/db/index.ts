import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import dotenv from 'dotenv'
import path from 'path'

const envPath = path.resolve(process.cwd(), '..', '.env');
console.log('Loading .env from:', envPath);

dotenv.config({ path: envPath });

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined');
}

console.log('DB: Creating pool with:', connectionString);

const pool = new Pool({
  connectionString: connectionString,
});

export const db = drizzle(pool);
/*
import {drizzle} from 'drizzle-orm/node-postgres'
import {Pool} from 'pg'
import 'dotenv/config'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export const db = drizzle(pool);*/