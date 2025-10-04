const express = require('express');
const router = express.Router();
const {
  register,
  confirmUserEmail,
  login,
  requestPasswordReset,
  resetPassword,
  logout
} = require('../controllers/authController');

// Auth routes
router.post('/register', register);
router.get('/confirm/:token', confirmUserEmail);
router.post('/login', login);
router.post('/request-password-reset', requestPasswordReset);
router.post('/reset-password', resetPassword);
router.post('/logout', logout);

module.exports = router;