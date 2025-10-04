// In-memory storage for OTPs
const otpStorage = new Map();

// Generate a random 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Store OTP with expiration (10 minutes)
const storeOTP = (email, otp) => {
  const expiresAt = new Date();
  expiresAt.setMinutes(expiresAt.getMinutes() + 10); // 10 minutes expiration
  
  otpStorage.set(email, {
    otp,
    expiresAt
  });
  
  // Set timeout to automatically remove the OTP after expiration
  setTimeout(() => {
    if (otpStorage.has(email) && otpStorage.get(email).otp === otp) {
      otpStorage.delete(email);
    }
  }, 10 * 60 * 1000); // 10 minutes in milliseconds
  
  return { otp, expiresAt };
};

// Verify OTP
const verifyOTP = (email, otp) => {
  if (!otpStorage.has(email)) {
    return { valid: false, message: 'No OTP found for this email' };
  }
  
  const storedData = otpStorage.get(email);
  
  if (new Date() > storedData.expiresAt) {
    otpStorage.delete(email); // Clean up expired OTP
    return { valid: false, message: 'OTP has expired' };
  }
  
  if (storedData.otp !== otp) {
    return { valid: false, message: 'Invalid OTP' };
  }
  
  // OTP is valid, remove it after successful verification
  otpStorage.delete(email);
  return { valid: true, message: 'OTP verified successfully' };
};

module.exports = {
  generateOTP,
  storeOTP,
  verifyOTP
};