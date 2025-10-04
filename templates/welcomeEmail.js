const welcomeEmail = (name) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Our Service</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333333;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }
        .header {
          background-color: #3498db;
          padding: 20px;
          text-align: center;
          color: white;
        }
        .content {
          padding: 20px;
          background-color: #f9f9f9;
        }
        .features {
          margin: 20px 0;
          padding: 0;
        }
        .feature {
          margin-bottom: 10px;
          padding-left: 20px;
          position: relative;
        }
        .feature:before {
          content: "✓";
          color: #3498db;
          position: absolute;
          left: 0;
        }
        .button {
          display: inline-block;
          background-color: #3498db;
          color: white;
          text-decoration: none;
          padding: 10px 20px;
          margin: 20px 0;
          border-radius: 5px;
          font-weight: bold;
        }
        .footer {
          text-align: center;
          padding: 10px;
          font-size: 12px;
          color: #777777;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to Our Service!</h1>
        </div>
        <div class="content">
          <h2>Hello ${name},</h2>
          <p>Thank you for confirming your email address. Your account is now active and ready to use!</p>
          <p>Here are some things you can do with your new account:</p>
          <ul class="features">
            <li class="feature">Explore our products and services</li>
            <li class="feature">Update your profile information</li>
            <li class="feature">Connect with other users</li>
            <li class="feature">Get personalized recommendations</li>
          </ul>
          <p>
            <a href="${process.env.WEBSITE_URL || 'https://example.com'}" class="button">Get Started</a>
          </p>
          <p>If you have any questions or need assistance, please don't hesitate to contact our support team.</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} Email System. All rights reserved.</p>
          <p>This is an automated message, please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

module.exports = welcomeEmail;