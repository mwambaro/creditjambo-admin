import jwt from 'jsonwebtoken';
import { jwtSecret } from '../config.js';
import User from '../models/User.js';

async function adminAuthenticate(req, res, next) {
    try {
        const auth = req.headers.authorization;
        if (!auth) return res.status(401).json({ message: 'Missing auth' });
        const token = auth.split(' ')[1];
        const payload = jwt.verify(token, jwtSecret);
        if (!payload) return res.status(401).json({ message: 'Invalid token' });
        const user = await User.findById(payload.id);
        if (!user) return res.status(401).json({ message: 'User not found' });
        if (!user.isAdmin) return res.status(403).json({ message: 'Admin only' });
        req.user = user;
        next();
    } catch (err) {
      res.status(401).json({ message: 'Auth failed' });
    }
}

export default adminAuthenticate;
