import User from '../models/user.js';
import generateToken from '../utils/generateToken.js';

export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    const uniqueId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const newUser = await User.create({ name, email, password, uniqueId });
    res.status(201).json({ id: newUser._id, name: newUser.name, email: newUser.email, uniqueId: newUser.uniqueId, token: generateToken(newUser._id) });
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });

    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ id: user._id, name: user.name, email: user.email, uniqueId: user.uniqueId, token: generateToken(user._id) });

};
