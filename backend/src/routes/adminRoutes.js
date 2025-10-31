import express from 'express';
import User from '../models/User.js';
import Device from '../models/Device.js';
import Transaction from '../models/Transaction.js';
import adminAuth from '../middlewares/adminAuth.js';
import { hashPassword, verifyPassword } from "../utils/hash.js";
import jwt from "jsonwebtoken";

const router = express.Router();

//Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
    
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ error: "Invalid credentials" });
    
        const isValid = verifyPassword(password, user.password);
        if (!isValid) return res.status(401).json({ error: "Invalid credentials" });
        if(!user.isAdmin)
        {
            return res.status(404).json({ error: "User is not Admin" });
        }
    
        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET || "adminsecret",
            { expiresIn: "1h" }
        );
    
        res.json({ token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

// List users
router.get('/users', adminAuth, async (req, res) => {
    const users = await User.find({}, '-password');
    res.json(users);
});

// List devices
router.get('/devices', adminAuth, async (req, res) => {
    const devices = await Device.find().populate('userId', 'fullName email phoneNumber');
    res.json(devices);
});

// Verify device by deviceId
router.post('/verify-device/:deviceId', adminAuth, async (req, res) => {
    const device = await Device.findOne({ deviceId: req.params.deviceId });
    if (!device) return res.status(404).json({ message: 'Device not found' });
    device.verified = true;
    await device.save();
    await User.findByIdAndUpdate(device.userId, { verified: true });
    res.json({ message: 'Device verified successfully' });
});

// List transactions
router.get('/transactions', adminAuth, async (req, res) => {
    const txs = await Transaction.find().populate('userId', 'fullName email phoneNumber');
    res.json(txs);
});

export default router;
