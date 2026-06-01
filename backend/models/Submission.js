const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    index: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  interestArea: {
    type: String,
    required: true,
    trim: true
  },
  resumeUrl: {
    type: String,
    default: null
  },
  resumeFilename: {
    type: String,
    default: null
  },
  sentiment: {
    score: {
      type: Number,
      default: 0
    },
    comparative: {
      type: Number,
      default: 0
    },
    label: {
      type: String,
      enum: ['Positive', 'Neutral', 'Negative'],
      default: 'Neutral'
    }
  }
}, { timestamps: true });

module.exports = mongoose.model('Submission', SubmissionSchema);
