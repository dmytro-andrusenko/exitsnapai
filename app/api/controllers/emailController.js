const nodemailer = require('nodemailer');
const { EMAIL_USER, EMAIL_PASS, EMAIL_HOST, EMAIL_PORT } = process.env;

// Создаем транспорт для отправки email
const transporter = nodemailer.createTransport({
  host: EMAIL_HOST,
  port: EMAIL_PORT,
  secure: true,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS
  }
});

exports.sendReportEmail = async (req, res) => {
  try {
    const { reportId, email, reportUrl, companyName } = req.body;

    if (!email || !reportUrl || !companyName) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    // HTML шаблон для email
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 30px;">
          <img src="https://your-domain.com/logo.png" alt="ExitSnap Logo" style="max-width: 200px;">
        </div>
        
        <h1 style="color: #333; text-align: center;">Your Exit Report is Ready</h1>
        
        <p style="color: #666; line-height: 1.6;">
          Thank you for using ExitSnap! Your comprehensive exit report for 
          <strong>${companyName}</strong> is now available.
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${reportUrl}" 
             style="background-color: #4CAF50; color: white; padding: 12px 24px; 
                    text-decoration: none; border-radius: 4px; font-weight: bold;">
            View Full Report
          </a>
        </div>
        
        <p style="color: #666; line-height: 1.6;">
          This link will remain active and you can access your report at any time.
          If you have any questions, please don't hesitate to contact our support team.
        </p>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #999; font-size: 12px; text-align: center;">
            This email was sent by ExitSnap. Please do not reply to this email.
          </p>
        </div>
      </div>
    `;

    // Отправляем email
    await transporter.sendMail({
      from: `"ExitSnap" <${EMAIL_USER}>`,
      to: email,
      subject: `Your Exit Report for ${companyName} is Ready`,
      html: emailHtml
    });

    res.json({
      success: true,
      message: 'Email sent successfully'
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email'
    });
  }
}; 