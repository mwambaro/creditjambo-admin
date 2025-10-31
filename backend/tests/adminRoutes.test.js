// __tests__/adminRoutes.test.js
import request from "supertest";
import express from "express";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import adminRoutes from "../src/routes/adminRoutes.js";
import User from "../src/models/User.js";
import Device from "../src/models/Device.js";
import Transaction from "../src/models/Transaction.js";
import adminAuth from "../src/middlewares/adminAuth.js";
import jwt from "jsonwebtoken";



// Mock adminAuth middleware to simulate logged-in admin
jest.mock("../src/middlewares/adminAuth.js", () => jest.fn((req, res, next) => next()));

let mongoServer;
let app;
let token;
let adminUser;

beforeAll(async () => {
  // Start in-memory MongoDB
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  // Create a user with isAdmin: true
  adminUser = new User({
    fullName: "Super Admin",
    email: "admin@creditjambo.com",
    phoneNumber: "+250 700 000000",
    password: "hashedpassword",
    isAdmin: true,
  });
  await adminUser.save();

  // Generate JWT for testing
  token = jwt.sign({ id: adminUser._id, email: adminUser.email, isAdmin: true }, "adminSecret", { expiresIn: "1h" });

  // Setup Express app
  app = express();
  app.use(express.json());
  app.use("/api/admin", adminRoutes);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  // Clean all collections except the admin user
  await User.deleteMany({ _id: { $ne: adminUser._id } });
  await Device.deleteMany({});
  await Transaction.deleteMany({});
});

describe("Admin Routes (using isAdmin user)", () => {
  it("should list all users", async () => {
    const user = new User({
      fullName: "Test User",
      email: "user@example.com",
      phoneNumber: "+123456789",
      password: "hashed",
    });
    await user.save();

    const res = await request(app)
      .get("/api/admin/users")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2); // includes admin
    expect(res.body.some(u => u.fullName === "Test User")).toBe(true);
    expect(res.body.some(u => u.password)).toBe(false); // passwords not returned
  });

  it("should list all devices", async () => {
    const user = new User({
      fullName: "Device User",
      email: "device@example.com",
      phoneNumber: "+987654321",
      password: "hashed",
    });
    await user.save();

    const device = new Device({
      deviceId: "device123",
      userId: user._id,
      verified: false,
    });
    await device.save();

    const res = await request(app)
      .get("/api/admin/devices")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].deviceId).toBe("device123");
    expect(res.body[0].userId.fullName).toBe("Device User");
  });

  it("should verify a device by deviceId and mark user as verified", async () => {
    const user = new User({
      fullName: "Device User",
      email: "device@example.com",
      phoneNumber: "+987654321",
      password: "hashed",
      verified: false,
    });
    await user.save();

    const device = new Device({
      deviceId: "device123",
      userId: user._id,
      verified: false,
    });
    await device.save();

    const res = await request(app)
      .post(`/api/admin/verify-device/${device.deviceId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Device verified successfully");

    const updatedDevice = await Device.findOne({ deviceId: "device123" });
    const updatedUser = await User.findById(user._id);
    expect(updatedDevice.verified).toBe(true);
    expect(updatedUser.verified).toBe(true);
  });

  it("should list all transactions", async () => {
    const user = new User({
      fullName: "Transaction User",
      email: "tx@example.com",
      phoneNumber: "+55555555",
      password: "hashed",
    });
    await user.save();

    const transaction = new Transaction({
      userId: user._id,
      type: "deposit",
      amount: 500,
      balanceAfter: 500,
    });
    await transaction.save();

    const res = await request(app)
      .get("/api/admin/transactions")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].amount).toBe(500);
    expect(res.body[0].userId.fullName).toBe("Transaction User");
  });
});
