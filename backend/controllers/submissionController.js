const Submission = require('../models/Submission');
const Sentiment = require('sentiment');
const transporter = require('../config/mailer');
const fs = require('fs');
const path = require('path');

const sentimentAnalyzer = new Sentiment();

// Helper to escape values for secure CSV generation
const escapeCSV = (val) => {
  if (val === null || val === undefined) return '';
  let str = String(val).replace(/"/g, '""');
  if (str.includes(',') || str.includes('\n') || str.includes('"') || str.includes('\r')) {
    return `"${str}"`;
  }
  return str;
};

// @desc    Submit volunteer contact form
// @route   POST /api/submissions
// @access  Public
const createSubmission = async (req, res, next) => {
  try {
    const { name, email, phone, city, message, interestArea } = req.body;

    if (!name || !email || !phone || !city || !message || !interestArea) {
      res.status(400);
      return next(new Error('Please fill out all mandatory volunteer fields'));
    }

    // 1. Process AI Sentiment Analysis
    const sentimentResult = sentimentAnalyzer.analyze(message);
    const score = sentimentResult.score;
    const comparative = sentimentResult.comparative;
    let label = 'Neutral';
    if (score > 1) label = 'Positive';
    else if (score < -1) label = 'Negative';

    // 2. Process File Upload (if exists)
    let resumeUrl = null;
    let resumeFilename = null;
    if (req.file) {
      resumeFilename = req.file.filename;
      resumeUrl = `/uploads/${req.file.filename}`;
    }

    // 3. Save to Database
    const submission = await Submission.create({
      name,
      email,
      phone,
      city,
      message,
      interestArea,
      resumeUrl,
      resumeFilename,
      sentiment: { score, comparative, label }
    });

    // 4. Send email notifications asynchronously
    // Send admin notification
    const adminMailOptions = {
      from: '"She Can Foundation Alerts" <alerts@shecanfoundation.org>',
      to: process.env.ADMIN_EMAIL || 'admin@shecanfoundation.org',
      subject: `🚨 New Volunteer Application: ${name} (${interestArea})`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="color: #4f46e5; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">New Volunteer Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>City:</strong> ${city}</p>
          <p><strong>Area of Interest:</strong> ${interestArea}</p>
          <p><strong>Message:</strong></p>
          <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #818cf8; font-style: italic;">
            ${message}
          </div>
          <div style="margin-top: 15px; padding: 10px; background-color: ${label === 'Positive' ? '#d1fae5' : label === 'Negative' ? '#fee2e2' : '#f1f5f9'}; border-radius: 6px;">
            <strong>AI Sentiment Analysis:</strong> ${label} (Score: ${score})
          </div>
          ${resumeUrl ? `<p>📄 <strong>Resume Attached:</strong> <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/api${resumeUrl}" style="color: #4f46e5; text-decoration: underline;">Download Resume</a></p>` : '<p><em>No Resume uploaded</em></p>'}
          <p style="margin-top: 20px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px;">Submitted on: ${new Date().toLocaleString()}</p>
        </div>
      `
    };

    // Send candidate acknowledgement
    const userMailOptions = {
      from: '"She Can Foundation" <info@shecanfoundation.org>',
      to: email,
      subject: `Thank you for reaching out to She Can Foundation, ${name}!`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <div style="text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 15px; margin-bottom: 15px;">
             <h1 style="color: #db2777; margin: 0; font-size: 24px;">She Can Foundation</h1>
             <p style="color: #64748b; margin: 5px 0 0 0; font-size: 14px;">Empowering Girls, Restructuring Futures</p>
          </div>
          <p>Dear ${name},</p>
          <p>Thank you so much for your interest in volunteering with the She Can Foundation under our <strong>${interestArea}</strong> program!</p>
          <p>We have successfully received your form submission. Our coordination team reviews candidate profiles weekly and will get in touch with you at the email address or phone number provided if we find an alignment with our active projects.</p>
          <p>Together, we are making an impact by enabling opportunities, training, and leadership channels for women across regions.</p>
          <p>Warm regards,</p>
          <p><strong>The Volunteer Operations Team</strong><br/>She Can Foundation</p>
        </div>
      `
    };

    // Dispatch mails
    transporter.sendMail(adminMailOptions).catch(err => console.error('Admin Email failed:', err.message));
    transporter.sendMail(userMailOptions).catch(err => console.error('User Email failed:', err.message));

    res.status(201).json({
      success: true,
      message: 'Volunteer form submitted successfully',
      data: submission
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all submissions (Paginated, Searchable, Filterable)
// @route   GET /api/submissions
// @access  Private
const getSubmissions = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', interestArea = '', startDate = '', endDate = '' } = req.query;

    const query = {};

    // 1. Text Search Filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ];
    }

    // 2. Area of Interest Filter
    if (interestArea) {
      query.interestArea = interestArea;
    }

    // 3. Date Range Filter
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) {
        query.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        // Extend to end of that day
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.createdAt.$lte = end;
      }
    }

    // Execution
    const skipCount = (parseInt(page) - 1) * parseInt(limit);
    const submissions = await Submission.find(query)
      .sort({ createdAt: -1 })
      .skip(skipCount)
      .limit(parseInt(limit));

    const total = await Submission.countDocuments(query);

    res.json({
      success: true,
      data: submissions,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get details of one submission
// @route   GET /api/submissions/:id
// @access  Private
const getSubmissionDetails = async (req, res, next) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      res.status(404);
      return next(new Error('Submission record not found'));
    }
    res.json({
      success: true,
      data: submission
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a volunteer record
// @route   DELETE /api/submissions/:id
// @access  Private
const deleteSubmission = async (req, res, next) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      res.status(404);
      return next(new Error('Submission record not found'));
    }

    // 1. Delete associated resume file from disk
    if (submission.resumeFilename) {
      const filePath = path.join(__dirname, '../uploads', submission.resumeFilename);
      fs.unlink(filePath, (err) => {
        if (err && err.code !== 'ENOENT') {
          console.error(`Failed to delete resume file: ${filePath}`, err);
        }
      });
    }

    // 2. Remove document
    await Submission.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Volunteer submission and files removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Export submissions as CSV
// @route   GET /api/submissions/export/csv
// @access  Private
const exportCSV = async (req, res, next) => {
  try {
    const { interestArea = '', startDate = '', endDate = '' } = req.query;
    const query = {};

    if (interestArea) query.interestArea = interestArea;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.createdAt.$lte = end;
      }
    }

    const submissions = await Submission.find(query).sort({ createdAt: -1 });

    // Build RFC compliant CSV String
    const headers = ['ID', 'Name', 'Email', 'Phone', 'City', 'Interest Area', 'Sentiment Label', 'Sentiment Score', 'Message', 'Created At'];
    let csvContent = headers.join(',') + '\r\n';

    submissions.forEach(sub => {
      const row = [
        sub._id,
        sub.name,
        sub.email,
        sub.phone,
        sub.city,
        sub.interestArea,
        sub.sentiment.label,
        sub.sentiment.score,
        sub.message,
        sub.createdAt.toISOString()
      ];
      csvContent += row.map(val => escapeCSV(val)).join(',') + '\r\n';
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=shecan_submissions_${Date.now()}.csv`);
    res.status(200).send(csvContent);
  } catch (error) {
    next(error);
  }
};

// @desc    Retrieve analytics dashboards data
// @route   GET /api/submissions/analytics/dashboard
// @access  Private
const getAnalytics = async (req, res, next) => {
  try {
    const totalSubmissions = await Submission.countDocuments();

    // 1. Sentiment Count breakdown
    const sentimentAgg = await Submission.aggregate([
      { $group: { _id: '$sentiment.label', count: { $sum: 1 } } }
    ]);
    const sentimentStats = { Positive: 0, Neutral: 0, Negative: 0 };
    sentimentAgg.forEach(item => {
      if (sentimentStats[item._id] !== undefined) {
        sentimentStats[item._id] = item.count;
      }
    });

    // 2. Interest Area breakdown
    const interestAgg = await Submission.aggregate([
      { $group: { _id: '$interestArea', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    const interestStats = interestAgg.map(item => ({
      name: item._id,
      count: item.count
    }));

    // 3. Submissions over last 7 days trend
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const trendAgg = await Submission.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Format 7-day array to ensure days with 0 records show up in charts
    const trendStats = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      const dateStr = date.toISOString().split('T')[0];
      const match = trendAgg.find(item => item._id === dateStr);
      trendStats.push({
        date: dateStr,
        count: match ? match.count : 0
      });
    }

    // 4. Retrieve recent activity logs (Latest 5 applications)
    const recentActivity = await Submission.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name interestArea createdAt sentiment.label');

    res.json({
      success: true,
      data: {
        totalSubmissions,
        sentimentStats,
        interestStats,
        trendStats,
        recentActivity
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSubmission,
  getSubmissions,
  getSubmissionDetails,
  deleteSubmission,
  exportCSV,
  getAnalytics
};
