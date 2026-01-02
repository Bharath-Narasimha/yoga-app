# EmailJS Setup Instructions

To enable actual email sending for OTP verification, follow these steps:

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (200 emails/month free)

## Step 2: Create Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail recommended)
4. Follow the setup instructions to connect your email
5. Copy the **Service ID**

## Step 3: Create Email Template

1. Go to **Email Templates** in EmailJS dashboard
2. Click **Create New Template**
3. Use this template:

**Subject:** Your Yoga Studio OTP Code

**Content:**
```
Hello,

Your OTP code for Yoga Studio authentication is:

{{otp}}

This code will expire in 5 minutes.

If you didn't request this code, please ignore this email.

Best regards,
Yoga Studio Team
```

4. Make sure to use these variables:
   - `{{otp}}` - The OTP code
   - `{{email}}` or `{{to_email}}` - Recipient email

5. Copy the **Template ID**

## Step 4: Get Public Key

1. Go to **Account** → **General** in EmailJS dashboard
2. Copy your **Public Key**

## Step 5: Update Configuration

1. Open `src/config/emailjs.js`
2. Replace the following values:
   ```javascript
   export const EMAILJS_CONFIG = {
     PUBLIC_KEY: 'your-public-key-here',
     SERVICE_ID: 'your-service-id-here',
     TEMPLATE_ID: 'your-template-id-here',
     USE_EMAILJS: true, // Change to true to enable email sending
   }
   ```

## Step 6: Test

1. Restart your dev server: `npm run dev`
2. Go to the Auth page
3. Click "Continue with Google"
4. Check your email inbox for the OTP code

## Current Setup (Testing Mode)

Currently, the app is in testing mode. The OTP is:
- Logged to the browser console
- Sent to: **bharathgoud.n48@gmail.com** (hardcoded for testing)

To see the OTP:
1. Open browser DevTools (F12)
2. Go to Console tab
3. After clicking "Continue with Google", you'll see the OTP code

## Troubleshooting

- **OTP not received**: Check spam folder
- **EmailJS errors**: Verify all IDs are correct in `emailjs.js`
- **Console shows OTP**: This is normal in testing mode. Enable EmailJS to send actual emails.

