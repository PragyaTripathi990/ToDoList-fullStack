import bcrypt from 'bcrypt';
import User from '../models/userSchema.js';
import genToken from '../config/token.js';

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'Email already registered' });
        }
        if (!password || password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const createdUser = await User.create({ name, email, password: hashedPassword });
        const token = await genToken(createdUser._id);
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 10 * 24 * 60 * 60 * 1000,
            secure: false,
            sameSite: 'strict'
        });
        const userWithoutPassword = createdUser.toObject();
        delete userWithoutPassword.password;
        return res.status(201).json(userWithoutPassword);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res.status(401).json({ message: 'Unregistered email' });
        }
        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' });
        }
        const token = await genToken(existingUser._id);
        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            maxAge: 10 * 24 * 60 * 60 * 1000,
            sameSite: 'strict'
        });
        const userWithoutPassword = existingUser.toObject();
        delete userWithoutPassword.password;
        return res.status(200).json(userWithoutPassword);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

export const logout = async (req, res) => {
    try {
        res.clearCookie('token');
        return res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

