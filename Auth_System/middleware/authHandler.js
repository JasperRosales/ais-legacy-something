import jwt from 'jsonwebtoken';
import UserModel from '../models/UserModel.js';

const authHandler = async (req, res, next) => {
    const token = req.cookies?.jwt;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: [{ result: 'Authentication cookie is required.' }]
        });
    }

    try {
        const { id } = jwt.verify(token, process.env.SECRET);
        const [user] = await UserModel.getUser(id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: [{ result: 'User not found.' }]
            });
        }

        req.user = user;
        next();
    } catch (err) {
        res.status(401).json({
            success: false,
            message: [{ result: 'Request is unauthorized.' }]
        });
    }
};

export default authHandler;
