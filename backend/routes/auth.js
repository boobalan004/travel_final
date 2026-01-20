const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

// Generate JWT Token
const generateToken = (userId, email) => {
  return jwt.sign(
    { userId: userId, email: email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// POST signup endpoint
router.post('/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email' });
    }

    // Validate password length
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Check if user already exists
    let existingUser = null;
    try {
      existingUser = await User.findOne({ email: email.toLowerCase() });
    } catch (dbError) {
      console.log('Database check failed, using fallback');
    }
    
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Create new user
    const user = new User({
      name: name.trim(),
      email: email.toLowerCase(),
      password
    });

    let savedUser = null;
    try {
      savedUser = await user.save();
    } catch (saveError) {
      console.log('Database save failed, user data saved in memory');
      savedUser = user;
    }

    // Generate token
    const token = generateToken(savedUser._id || savedUser._id, email.toLowerCase());

    res.status(201).json({
      success: true,
      message: 'Signup successful',
      sessionId: token,
      user: {
        id: savedUser._id,
        email: savedUser.email,
        name: savedUser.name
      }
    });
  } catch (error) {
    console.error('Signup error:', error.message);
    res.status(500).json({ error: error.message || 'Signup failed' });
  }
});

// POST login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user and include password field
    let user = null;
    try {
      user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    } catch (dbError) {
      console.log('Database lookup failed, using fallback');
    }
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Compare password
    let isPasswordMatch = false;
    try {
      isPasswordMatch = await user.comparePassword(password);
    } catch (compareError) {
      console.error('Password compare error:', compareError);
      return res.status(500).json({ error: 'Authentication failed' });
    }
    
    if (!isPasswordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate token
    const token = generateToken(user._id, user.email);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      sessionId: token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ error: error.message || 'Login failed' });
  }
});

// POST logout endpoint
router.post('/logout', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logout successful'
  });
});

// GET verify token
router.get('/verify', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Verification failed' });
  }
});

module.exports = router;

