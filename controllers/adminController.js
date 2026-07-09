const User = require('../models/User');

exports.getDashboard = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admins only.' });
    }
    res.status(200).json({ message: 'Welcome to the admin dashboard.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};
