require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const app = express();

// Connect to MongoDB Database
connectDB().then(() => {
  // Database seed function
  seedAdmin();
});

// Seed default administrator if not present
const seedAdmin = async () => {
  try {
    const adminUser = (process.env.ADMIN_USERNAME || 'admin').toLowerCase();
    const adminExists = await User.findOne({ username: adminUser });
    if (!adminExists) {
      const adminPass = process.env.ADMIN_PASSWORD || 'adminpassword123';
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(adminPass, salt);
      
      await User.create({
        username: adminUser,
        password: hashedPassword
      });
      console.log(`👤 [DB Seed] Admin user account "${adminUser}" created successfully.`);
    } else {
      console.log(`👤 [DB Seed] Admin account verification passed: User exists.`);
    }
  } catch (error) {
    console.error(`❌ [DB Seed Error] Initial admin generation failed: ${error.message}`);
  }
};

// 1. Security Headers Configuration (Helmet)
app.use(
  helmet({
    crossOriginResourcePolicy: false, // Allows cross-origin image/file fetching for resumes
  })
);

// 2. CORS Configurations
const allowedOrigins = [process.env.FRONTEND_URL || 'http://localhost:5173'];
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV !== 'production') {
        return callback(null, true);
      }
      return callback(new Error('CORS Policy: Request origin blocked by server rules'), false);
    },
    credentials: true,
  })
);

// 3. Request Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Serves Secure Files Statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 5. Rate Limit Configuration
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 Minutes
  max: 150, // Max 150 requests per IP per window
  message: {
    success: false,
    message: 'Too many server requests from this IP. Please try again in 15 minutes.'
  }
});
app.use('/api', globalLimiter);

// Specific spam blocker limit on volunteer registration endpoint (max 10 applications per hour per IP)
const submissionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 Hour
  max: 10,
  message: {
    success: false,
    message: 'Spam prevention rule: You can only submit up to 10 application requests per hour.'
  }
});
app.use('/api/submissions', (req, res, next) => {
  if (req.method === 'POST') {
    return submissionLimiter(req, res, next);
  }
  next();
});

// 6. Router Hookups
app.use('/api/auth', require('./routes/auth'));
app.use('/api/submissions', require('./routes/submissions'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ success: true, status: 'healthy', timestamp: new Date() });
});

// Root route welcome message
app.get('/', (req, res) => {
  res.send('Welcome to She Can Foundation API Platform');
});

// 7. Error Middleware Hook (Must be mapped last)
app.use(errorHandler);

// Launch configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server launched successfully! Listening on Port ${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
});
