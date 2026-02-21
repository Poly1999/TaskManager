import { Buffer } from 'node:buffer';
import User from '../models/userModel.js';
import bcrypt from 'bcrypt';

export default async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (
            !req.headers.authorization ||
            req.headers.authorization?.indexOf('Basic ') === -1
        ) {
            return res
                .status(401)
                .json({ message: 'Invalid authorization header' });
        }

        const base64Credentials = authHeader.split(' ')[1];
        const credentials = Buffer.from(base64Credentials, 'base64').toString(
            'ascii'
        );
        const [email, password] = credentials.split(':');

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: 'User not found' });

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid)
            return res
                .status(400)
                .json({ message: 'Invalid password or email' });

        // attach user to request object
        req.user = user._doc;

        next();
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
};
