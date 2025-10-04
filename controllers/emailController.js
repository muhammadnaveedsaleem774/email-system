const { sendEmail } = require('../config/email');
const { generateOTP, storeOTP, verifyOTP } = require('../models/otpModel');
const confirmationEmailTemplate = require('../templates/confirmationEmail');
const welcomeEmailTemplate = require('../templates/welcomeEmail');
const resetPasswordEmailTemplate = require('../templates/resetPasswordEmail');

// Send confirmation email
const sendConfirmationEmail = async (req, res) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required'
      });
    }
    
    // Generate a confirmation token (in a real app, this would be stored in a database)
    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    
    // Create confirmation link
    const confirmationLink = `${process.env.BASE_URL || req.protocol + '://' + req.get('host')}/api/confirm/${token}`;
    
    // Generate email content
    const html = confirmationEmailTemplate(name, confirmationLink);
    
    // Send email
    await sendEmail({
      email,
      subject: 'Confirm Your Email Address',
      html
    });
    
    res.status(200).json({
      success: true,
      message: 'Confirmation email sent successfully',
      token // In a real app, you wouldn't return this to the client
    });
  } catch (error) {
    console.error('Error sending confirmation email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send confirmation email',
      error: error.message
    });
  }
};

// Send welcome email
const sendWelcomeEmail = async (req, res) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required'
      });
    }
    
    // Generate email content
    const html = welcomeEmailTemplate(name);
    
    // Send email
    await sendEmail({
      email,
      subject: 'Welcome to Our Service!',
      html
    });
    
    res.status(200).json({
      success: true,
      message: 'Welcome email sent successfully'
    });
  } catch (error) {
    console.error('Error sending welcome email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send welcome email',
      error: error.message
    });
  }
};

// Send password reset email with OTP
const sendPasswordResetEmail = async (req, res) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required'
      });
    }
    
    // Generate OTP
    const otp = generateOTP();
    
    // Store OTP with expiration
    const otpData = storeOTP(email, otp);
    
    // Generate email content
    const html = resetPasswordEmailTemplate(name, otp);
    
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
    console.error('Error sending password reset email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send password reset email',
      error: error.message
    });
  }
};

// Verify OTP
const verifyPasswordResetOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Email and OTP are required'
      });
    }
    
    // Verify OTP
    const result = verifyOTP(email, otp);
    
    if (result.valid) {
      res.status(200).json({
        success: true,
        message: result.message
      });
    } else {
      res.status(400).json({
        success: false,
        message: result.message
      });
    }
  } catch (error) {
    console.error('Error verifying OTP:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify OTP',
      error: error.message
    });
  }
};

// Confirm email (simulate confirmation)
const confirmEmail = async (req, res) => {
  try {
    const { token } = req.params;
    
    // In a real app, you would validate the token against a database
    // For this demo, we'll just redirect to a success page
    
    res.redirect(`/confirmation-success.html?token=${token}`);
  } catch (error) {
    console.error('Error confirming email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to confirm email',
      error: error.message
    });
  }
};

module.exports = {
  sendConfirmationEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail,
  verifyPasswordResetOTP,
  confirmEmail
};