const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error retrieving profile.', error: err.message });
  }
};

// Secure update profile settings
exports.updateProfile = async (req, res) => {
  try {
    const { username, email } = req.body;

    // Validation
    if (!username && !email) {
      return res.status(400).json({ message: 'Please provide username or email to update.' });
    }

    const updateFields = {};
    
    // Explicitly validate and sanitize to avoid injection or object pollution
    if (username) {
      if (typeof username !== 'string' || username.trim().length < 3) {
        return res.status(400).json({ message: 'Username must be a string of at least 3 characters.' });
      }
      updateFields.username = username.trim();
    }

    if (email) {
      if (typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({ message: 'Please enter a valid email address.' });
      }
      updateFields.email = email.toLowerCase().trim();
    }

    // Secure database update using exact match ID
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updateFields },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.status(200).json({
      message: 'Profile updated successfully.',
      user: updatedUser
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error updating profile.', error: err.message });
  }
};

// Secure change password settings
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Please enter current and new passwords.' });
    }

    if (typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
      return res.status(400).json({ message: 'Invalid input types.' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters long.' });
    }

    // Find user safely
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid current password.' });
    }

    // Hash and update to new password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.status(200).json({ message: 'Password changed successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error changing password.', error: err.message });
  }
};
