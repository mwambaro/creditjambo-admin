// seedAdmin.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "./src/models/User.js"; // adjust path if needed
import {mongoUri} from "./src/config.js";
import { hashPassword, verifyPassword } from "./src/utils/hash.js";

dotenv.config();

async function seedAdmin() {
    try {
        await mongoose.connect(mongoUri);
        console.log("Connected to MongoDB.");

        const existingAdmin = await Admin.findOne({ email: "admin@creditjambo.com" });
        if (existingAdmin) {
            console.log("Admin user already exists.");
            process.exit(0);
        }

        const hashedPassword = hashPassword("Admin@1234");

        const admin = new Admin({
            fullName: "Super Admin",
            email: "admin@creditjambo.com",
            phoneNumber: "+25776177186",
            isAdmin: true,
            password: hashedPassword,
        });

        await admin.save();
        console.log("Admin user created successfully.");
        process.exit(0);
    } catch (err) {
        console.error("Error creating admin user:", err);
        process.exit(1);
    }
}

seedAdmin();
