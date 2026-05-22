import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
    let token;

    // Check if the request has an Authorization header that starts with "Bearer"
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get the token from the header (it looks like "Bearer xxxxx.yyyyy.zzzzz")
            // We split it by space and take the 2nd part (the actual token)
            token = req.headers.authorization.split(' ')[1];

            // Verify the signature of the token using our secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch the user from the database using the ID inside the token payload
            // We use .select('-password') to make sure we don't accidentally pass the password forward
            req.user = await User.findById(decoded.id).select('-password');

            // The user is valid! Let them pass to the next function (the controller)
            next();
        } catch (error) {
            res.status(401).json({ message: "Not authorized, token failed or expired!" });
        }
    }

    if (!token) {
        res.status(401).json({ message: "Not authorized, no token provided!" });
    }
};
