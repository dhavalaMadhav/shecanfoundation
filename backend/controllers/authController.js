const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Sign Token helper
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'she_can_foundation_super_secret_jwt_key_2026_change_in_production', {
    expiresIn: '30d'
  });
};

// @desc    Admin login credentials verification
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400);
    return next(new Error('Please enter both admin username and password'));
  }

  try {
    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user) {
      res.status(401);
      return next(new Error('Invalid username or password'));
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401);
      return next(new Error('Invalid username or password'));
    }

    res.json({
      success: true,
      token: generateToken(user._id),
      user: {
        id: user._id,
        username: user.username
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin signup/registration
// @route   POST /api/auth/signup
// @access  Public
const signup = async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400);
    return next(new Error('Please enter both admin username and password'));
  }

  if (password.length < 6) {
    res.status(400);
    return next(new Error('Password must be at least 6 characters long'));
  }

  try {
    const lowercaseUsername = username.toLowerCase().trim();
    
    // Check if user already exists
    const userExists = await User.findOne({ username: lowercaseUsername });
    if (userExists) {
      res.status(400);
      return next(new Error('Username is already registered'));
    }

    // Hash password with bcryptjs
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user in MongoDB
    const user = await User.create({
      username: lowercaseUsername,
      password: hashedPassword
    });

    res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: {
        id: user._id,
        username: user.username
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in admin details
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { login, signup, getMe };
