// controllers/user.controller.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
// Controller to add a new user
exports.addUser = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required' });
        }
        const emailTaken = await User.exists({ email });
        if (emailTaken) {
            return res.status(409).json({ message: 'Email already in use' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword, phone });
        await newUser.save();
        const { password: _, ...safeUser } = newUser.toObject();
        res.status(201).json({ message: 'User added successfully', user: safeUser });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
// Controller to get all users

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json({ message: 'List of users', users });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}                       
// Controller to get one user by ID
exports.getOneUser = async (req, res) => {
    try {
        const { id } = req.params;
        const userToGet = await User.findById(id).select('-password');
        userToGet
            ? res.status(200).json({ message: 'User found', user: userToGet })
            : res.status(404).json({ message: 'User not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
// Controller to update a user by ID
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = { ...req.body };
        if (updates.email) {
            const emailTaken = await User.exists({ email: updates.email, _id: { $ne: id } });
            if (emailTaken) {
                return res.status(409).json({ message: 'Email already in use' });
            }
        }
        if (updates.password) {
            updates.password = await bcrypt.hash(updates.password, 10);
        }
        const updatedUser = await User.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true,
            context: 'query'
        });
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User updated' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
// Controller to delete a user by ID
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};