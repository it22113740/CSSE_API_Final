const bcrypt = require('bcryptjs');

/**
 * Hash a password
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 */
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

/**
 * Compare password with hash
 * @param {string} password - Plain text password
 * @param {string} hash - Hashed password
 * @returns {Promise<boolean>} True if match
 */
const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

/**
 * Validate password strength
 * Min 8 characters, at least one number and one special character
 * @param {string} password - Password to validate
 * @returns {boolean} True if valid
 */
const validatePasswordStrength = (password) => {
  if (!password || password.length < 8) {
    return false;
  }
  
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  return hasNumber && hasSpecialChar;
};

module.exports = {
  hashPassword,
  comparePassword,
  validatePasswordStrength
};

