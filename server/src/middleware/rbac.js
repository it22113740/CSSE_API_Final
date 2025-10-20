const logger = require('../config/logger');

/**
 * Role-based access control middleware
 * @param {Array<string>} allowedRoles - Array of roles allowed to access the route
 * @returns {Function} Express middleware
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required'
        });
      }

      if (!allowedRoles.includes(req.user.role)) {
        logger.warn(`Unauthorized access attempt by ${req.user.email} with role ${req.user.role}`);
        return res.status(403).json({
          success: false,
          message: 'You do not have permission to access this resource'
        });
      }

      next();
    } catch (error) {
      logger.error(`Authorization error: ${error.message}`);
      return res.status(500).json({
        success: false,
        message: 'Authorization check failed'
      });
    }
  };
};

/**
 * Check if user is admin
 */
const requireAdmin = authorize('admin');

/**
 * Check if user is staff (admin, nurse, doctor, receptionist)
 */
const requireStaff = authorize('admin', 'staff', 'doctor');

/**
 * Check if user is doctor or admin
 */
const requireDoctor = authorize('admin', 'doctor');

/**
 * Check if user is patient
 */
const requirePatient = authorize('patient');

/**
 * Allow both staff and patient
 */
const requireStaffOrPatient = authorize('admin', 'staff', 'doctor', 'patient');

module.exports = {
  authorize,
  requireAdmin,
  requireStaff,
  requireDoctor,
  requirePatient,
  requireStaffOrPatient
};

