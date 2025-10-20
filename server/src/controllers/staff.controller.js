const Staff = require('../models/Staff');
const User = require('../models/User');
const { hashPassword, comparePassword } = require('../utils/crypto');
const { generateToken } = require('../utils/jwt');
const logger = require('../config/logger');

/**
 * Staff login
 * POST /api/staff/login
 */
const staffLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email, role: { $in: ['staff', 'admin'] } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Verify password
    const isMatch = await comparePassword(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Get staff details
    const staff = await Staff.findOne({ userId: user._id });

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    if (staff) {
      staff.lastLogin = new Date();
      await staff.save();
    }

    // Generate token
    const token = generateToken({ userId: user._id, role: user.role });

    logger.info(`Staff logged in: ${user.email}`);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: user.role
        },
        staff
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Staff logout
 * POST /api/staff/logout
 */
const staffLogout = async (req, res, next) => {
  try {
    logger.info(`Staff logged out: ${req.user.email}`);

    res.json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all staff
 * GET /api/staff
 */
const getAllStaff = async (req, res, next) => {
  try {
    const { department, role, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (department) query.department = department;
    if (role) query.role = role;

    const staff = await Staff.find(query)
      .populate('userId', 'name email isActive')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Staff.countDocuments(query);

    res.json({
      success: true,
      data: {
        staff,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create staff member
 * POST /api/staff
 */
const createStaff = async (req, res, next) => {
  try {
    const { name, email, password, staffId, department, role } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Create user
    const passwordHash = await hashPassword(password);
    const user = await User.create({
      name,
      email,
      passwordHash,
      role: 'staff'
    });

    // Create staff profile
    const staff = await Staff.create({
      userId: user._id,
      staffId,
      department,
      role
    });

    logger.info(`Staff member created: ${staff._id}`);

    res.status(201).json({
      success: true,
      message: 'Staff member created successfully',
      data: { staff }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  staffLogin,
  staffLogout,
  getAllStaff,
  createStaff
};

