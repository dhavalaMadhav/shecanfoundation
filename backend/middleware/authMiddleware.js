const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Support Authorization header bearer token
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401);
    return next(new Error('Not authorized, security token is missing'));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'she_can_foundation_super_secret_jwt_key_2026_change_in_production');
    
    // Attach current admin to request context
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      res.status(401);
      return next(new Error('Not authorized, session user does not exist'));
    }
    
    next();
  } catch (error) {
    res.status(401);
    return next(new Error('Not authorized, session token is invalid or expired'));
  }
};

module.exports = { protect };
