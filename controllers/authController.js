const jwt = require('jsonwebtoken');
const { createUser, getUserByEmail, confirmUser, updatePassword } = require('../models/userModel');
const { sendEmail } = require('../config/email');
const { generateOTP, storeOTP, verifyOTP } = require('../models/otpModel');
const confirmationEmailTemplate = require('../templates/confirmationEmail');
const welcomeEmailTemplate = require('../templates/welcomeEmail');
const resetPasswordEmailTemplate = require('../templates/resetPasswordEmail');
const logoutEmailTemplate = require('../templates/logoutEmail');

// Register a new user
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required'
      });
    }
    
    // Create user
    const result = createUser(name, email, password);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    // Generate a confirmation token
    const token = jwt.sign(
      { email },
      process.env.JWT_SECRET || 'muhammadnaveedsaleem223739',
      { expiresIn: '24h' }
    );
    
    // Create confirmation link
    const confirmationLink = `${process.env.BASE_URL || req.protocol + '://' + req.get('host')}/api/auth/confirm/${token}`;
    
    // Generate email content
    const html = confirmationEmailTemplate(name, confirmationLink);
    
    // Send email
    await sendEmail({
      email,
      subject: 'Confirm Your Email Address',
      html
    });
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please check your email to confirm your account.',
      user: result.user
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to register user',
      error: error.message
    });
  }
};

// Confirm user email
const confirmUserEmail = async (req, res) => {
  try {
    const { token } = req.params;
    
    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'muhammadnaveedsaleem223739'
    );
    
    // Confirm user
    const result = confirmUser(decoded.email);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    // Send welcome email
    const html = welcomeEmailTemplate(result.user.name);
    
    await sendEmail({
      email: result.user.email,
      subject: 'Welcome to Our Service!',
      html
    });
    
    // Redirect to confirmation success page
    res.redirect(`/confirmation-success.html?email=${encodeURIComponent(result.user.email)}`);
  } catch (error) {
    console.error('Error confirming email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to confirm email',
      error: error.message
    });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }
    
    // Get user
    const user = getUserByEmail(email);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Check if user is confirmed
    if (!user.isConfirmed) {
      return res.status(401).json({
        success: false,
        message: 'Please confirm your email before logging in'
      });
    }
    
    // Check password (in a real app, you would compare hashed passwords)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '1h' }
    );
    
    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: { ...user, password: undefined }
    });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to login',
      error: error.message
    });
  }
};

// Request password reset
const requestPasswordReset = async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }
    
    // Get user
    const user = getUserByEmail(email);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // Generate OTP
    const otp = generateOTP();
    
    // Store OTP with expiration
    const otpData = storeOTP(email, otp);
    
    // Generate email content
    const html = resetPasswordEmailTemplate(user.name, otp);
    
    // Send email
    await sendEmail({
      email,
      subject: 'Password Reset Request',
      html
    });
    
    res.status(200).json({
      success: true,
      message: 'Password reset email sent successfully',
      expiresAt: otpData.expiresAt
    });
  } catch (error) {
    console.error('Error requesting password reset:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to request password reset',
      error: error.message
    });
  }
};

// Reset password
const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    
    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Email, OTP, and new password are required'
      });
    }
    
    // Verify OTP
    const result = verifyOTP(email, otp);
    
    if (!result.valid) {
      return res.status(400).json({
        success: false,
        message: result.message
      });
    }
    
    // Update password
    const updateResult = updatePassword(email, newPassword);
    
    if (!updateResult.success) {
      return res.status(400).json(updateResult);
    }
    
    res.status(200).json({
      success: true,
      message: 'Password reset successfully'
    });
  } catch (error) {
    console.error('Error resetting password:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to reset password',
      error: error.message
    });
  }
};

// Logout user
const logout = async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }
    
    // Get user
    const user = getUserByEmail(email);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // Send logout notification email
    const html = logoutEmailTemplate(user.name);
    
    await sendEmail({
      email,
      subject: 'You have been logged out',
      html
    });
    
    res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    console.error('Error logging out:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to logout',
      error: error.message
    });
  }
};

module.exports = {
  register,
  confirmUserEmail,
  login,
  requestPasswordReset,
  resetPassword,
  logout
};