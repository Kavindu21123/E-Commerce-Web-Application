// utils/formatPhoneNumber.js

function formatPhoneNumber(phoneNumber) {
  // Remove any spaces, dashes, etc.
  let cleanNumber = phoneNumber.replace(/\D/g, '');

  // If the number starts with 0, replace it with +94
  if (cleanNumber.startsWith('0')) {
    cleanNumber = '+94' + cleanNumber.slice(1);
  } else if (!cleanNumber.startsWith('+')) {
    // If it doesn't start with +, add +94
    cleanNumber = '+94' + cleanNumber;
  } else {
    cleanNumber = '+' + cleanNumber; // ensure + is present
  }

  return cleanNumber;
}

module.exports = formatPhoneNumber;
