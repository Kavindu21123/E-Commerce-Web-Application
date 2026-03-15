// /utils/logger.js

const logAction = (action, userId, details = '') => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ACTION: ${action} | USER: ${userId} | DETAILS: ${details}`);
};

module.exports = logAction;
