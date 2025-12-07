import { config } from 'dotenv';

config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

export const PORT = process.env.PORT || 3000;
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const DB_URI = process.env.DB_URI;
export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRE = process.env.JWT_EXPIRE;
export const ARCJET_KEY = process.env.ARCJET_KEY;
export const ARCJET_ENV = process.env.ARCJET_ENV;
export const QSTASH_URL = process.env.QSTASH_URL;
export const QSTASH_TOKEN = process.env.QSTASH_TOKEN;
export const SERVER_URL = process.env.SERVER_URL;
export const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
// token -> eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGYwNzAwZDY5NTlhZmM1NjQ5MjFmNTIiLCJpYXQiOjE3NjA1ODc3ODksImV4cCI6MTc2MDY3NDE4OX0._XeapQI1OjaTWoQ_eFI3aIXM7drUzlt2OTOKhUZdNNE
// id -> 68f0700d6959afc564921f52