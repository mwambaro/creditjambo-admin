import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
    deviceId: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, default: '' },
    verified: { type: Boolean, default: false }
}, { timestamps: true });

const Device = mongoose.model('Device', deviceSchema);

export default Device;
