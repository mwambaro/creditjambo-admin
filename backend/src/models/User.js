import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String },
    password: { type: String, required: true },
    balance: { type: Number, default: 0 },
    verified: { type: Boolean, default: false },
    isAdmin: { type: Boolean, default: false },
    transactions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Transaction' }],
    devices: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Device' }]
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;
