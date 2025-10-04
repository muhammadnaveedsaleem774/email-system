const express = require('express');
const router = express.Router();
const {
  sendConfirmationEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail,
  verifyPasswordResetOTP,
  confirmEmail
} = require('../controllers/emailController');

// Routes
router.post('/send-confirmation', sendConfirmationEmail);
router.post('/send-welcome', sendWelcomeEmail);
router.post('/send-password-reset', sendPasswordResetEmail);
router.post('/verify-otp', verifyPasswordResetOTP);
router.get('/confirm/:token', confirmEmail);

module.exports = router;