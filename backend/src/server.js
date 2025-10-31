import express from "express";
import mongoose from "mongoose";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import { port, mongoUri, corsOrigin } from "./config.js";
import adminRoutes from "./routes/adminRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";
import apiLimiter from "./middlewares/rateLimiter.js";

async function start() {
    await mongoose.connect(mongoUri);
    const app = express();
    app.use(helmet());
    app.use(cors({ origin: corsOrigin, credentials: true }));
    app.use(express.json());
    app.use(cookieParser());
    app.use(apiLimiter);

    app.use('/api/admin', adminRoutes);
    app.get('/', (req, res) => res.json({ status: 'admin backend running' }));

    app.use(errorHandler);
    app.listen(port, () => console.log(`Admin backend listening on ${port}`));
}

start().catch(err => { console.error(err); process.exit(1); });
