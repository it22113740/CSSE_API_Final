const cloudinary = require('../config/cloudinary');
const logger = require('../config/logger');

/**
 * Upload file to Cloudinary
 * @param {string|Buffer} fileData - Local file path, base64 string, or Buffer
 * @param {Object} options - Upload options
 * @returns {Promise<Object>} Upload result with url and public_id
 */
const uploadFile = async (fileData, options = {}) => {
  try {
    const defaultOptions = {
      folder: 'hospital-management',
      resource_type: 'auto',
      ...options
    };

    let result;

    // Handle Buffer (from multer memory storage)
    if (Buffer.isBuffer(fileData)) {
      // Convert buffer to base64 data URI
      const base64Data = `data:image/jpeg;base64,${fileData.toString('base64')}`;
      result = await cloudinary.uploader.upload(base64Data, defaultOptions);
    } else {
      // Handle file path or base64 string
      result = await cloudinary.uploader.upload(fileData, defaultOptions);
    }
    
    logger.info(`File uploaded to Cloudinary: ${result.public_id}`);
    
    return {
      url: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      resourceType: result.resource_type
    };
  } catch (error) {
    logger.error(`Cloudinary upload error: ${error.message}`);
    throw new Error('Failed to upload file');
  }
};

/**
 * Upload medical record file
 * @param {string} filePath - File path
 * @param {string} patientId - Patient ID
 * @returns {Promise<Object>} Upload result
 */
const uploadMedicalRecord = async (filePath, patientId) => {
  return await uploadFile(filePath, {
    folder: `hospital-management/medical-records/${patientId}`,
    resource_type: 'auto'
  });
};

/**
 * Upload imaging file
 * @param {string} filePath - File path
 * @param {string} patientId - Patient ID
 * @returns {Promise<Object>} Upload result
 */
const uploadImagingFile = async (filePath, patientId) => {
  return await uploadFile(filePath, {
    folder: `hospital-management/imaging/${patientId}`,
    resource_type: 'image'
  });
};

/**
 * Upload lab result file
 * @param {string} filePath - File path
 * @param {string} patientId - Patient ID
 * @returns {Promise<Object>} Upload result
 */
const uploadLabResult = async (filePath, patientId) => {
  return await uploadFile(filePath, {
    folder: `hospital-management/lab-results/${patientId}`,
    resource_type: 'auto'
  });
};

/**
 * Upload profile image
 * @param {string} filePath - File path
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Upload result
 */
const uploadProfileImage = async (filePath, userId) => {
  return await uploadFile(filePath, {
    folder: `hospital-management/profiles/${userId}`,
    resource_type: 'image',
    transformation: [
      { width: 500, height: 500, crop: 'limit' },
      { quality: 'auto' }
    ]
  });
};

/**
 * Delete file from Cloudinary
 * @param {string} publicId - Cloudinary public ID
 * @returns {Promise<Object>} Deletion result
 */
const deleteFile = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    logger.info(`File deleted from Cloudinary: ${publicId}`);
    return result;
  } catch (error) {
    logger.error(`Cloudinary deletion error: ${error.message}`);
    throw new Error('Failed to delete file');
  }
};

/**
 * Delete multiple files from Cloudinary
 * @param {Array<string>} publicIds - Array of public IDs
 * @returns {Promise<Object>} Deletion result
 */
const deleteMultipleFiles = async (publicIds) => {
  try {
    const result = await cloudinary.api.delete_resources(publicIds);
    logger.info(`Multiple files deleted from Cloudinary: ${publicIds.length}`);
    return result;
  } catch (error) {
    logger.error(`Cloudinary batch deletion error: ${error.message}`);
    throw new Error('Failed to delete files');
  }
};

module.exports = {
  uploadFile,
  uploadMedicalRecord,
  uploadImagingFile,
  uploadLabResult,
  uploadProfileImage,
  deleteFile,
  deleteMultipleFiles
};

