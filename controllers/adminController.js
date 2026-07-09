const { exec } = require('child_process');
const User = require('../models/User');

// Hardcoded Secret/Key - CodeQL will detect this as a credential exposure issue
const ADMIN_API_KEY = "admin_super_secret_api_key_2026_xyz123";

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

// Vulnerable search endpoint
exports.searchUsers = async (req, res) => {
  try {
    // 1. Secret Key check (using the hardcoded credential)
    const apiKey = req.headers['x-admin-key'];
    if (!apiKey || apiKey !== ADMIN_API_KEY) {
      return res.status(401).json({ message: 'Unauthorized: Invalid Admin API Key.' });
    }

    const { username, hostToCheck } = req.query;

    let searchResult = [];
    let hostStatus = '';

    // 2. NoSQL Injection Vulnerability
    // Passing the query parameter directly without verifying it is a string.
    // If the client sends `?username[$ne]=null`, it will query all users instead of matching a specific username.
    if (username) {
      searchResult = await User.find({ username: username });
    }

    // 3. Command Injection Vulnerability
    // Directly executing a shell command using user input without sanitization.
    // An attacker can send `?hostToCheck=127.0.0.1; cat /etc/passwd` or similar malicious payload.
    if (hostToCheck) {
      // Wrap in promise for demo simplicity
      await new Promise((resolve) => {
        exec(`ping -c 1 ${hostToCheck}`, (error, stdout, stderr) => {
          if (error) {
            hostStatus = `Error running ping: ${error.message}`;
          } else {
            hostStatus = stdout || stderr;
          }
          resolve();
        });
      });
    }

    res.status(200).json({
      message: 'Admin search performed.',
      searchResult,
      hostStatus
    });

  } catch (err) {
    res.status(500).json({ message: 'Server error during admin search.', error: err.message });
  }
};
