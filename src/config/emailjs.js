// EmailJS Configuration
// Quick Setup Guide: See QUICK_EMAIL_SETUP.md
// 
// To enable email sending:
// 1. Sign up at https://www.emailjs.com/ (free - 200 emails/month)
// 2. Add Gmail service and get Service ID
// 3. Create email template with {{otp}} variable
// 4. Get Public Key from Account settings
// 5. Fill in the values below and set USE_EMAILJS: true

export const EMAILJS_CONFIG = {
  // Your EmailJS Public Key (from Account → General)
  PUBLIC_KEY: 'zfQDW6Dm0ktJYWRLK',
  
  // Your EmailJS Service ID (from Email Services)
  SERVICE_ID: 'service_iae17tj',
  
  // Your EmailJS Template ID (from Email Templates)
  TEMPLATE_ID: 'template_zxboe8g',
  
  // Set to true to send real emails via EmailJS
  // Set to false to only log OTP to console (for testing)
  USE_EMAILJS: true, // ⚠️ Change to true after filling in the values above
}

