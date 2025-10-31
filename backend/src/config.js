import dotenv from "dotenv";
dotenv.config();

export const port = process.env.PORT || 5000;
export const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/creditjambo";
export const jwtSecret = process.env.JWT_SECRET || "adminsecret";
export const jwtExpiresIn = process.env.JWT_EXPIRES_IN || "15m";
export const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";
