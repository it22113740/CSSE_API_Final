const cloudinary = require('cloudinary').v2;
const config = require('./env');
const logger = require('./logger');

cloudinary.config({
  cloud_name: config.cloudinary.cloudName,
  api_key: config.cloudinary.apiKey,
  api_secret: config.cloudinary.apiSecret
});

// Test connection
if (config.cloudinary.cloudName && config.cloudinary.apiKey) {
  logger.info('Cloudinary configuration loaded');
} else {
  logger.warn('Cloudinary configuration incomplete - file uploads may not work');
}

module.exports = cloudinary;

