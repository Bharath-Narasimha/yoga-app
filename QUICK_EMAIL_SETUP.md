# Quick Email Setup - Get OTP Working in 5 Minutes

## Option 1: EmailJS (Recommended - Free, No Backend Needed)

### Step 1: Create EmailJS Account (2 minutes)
1. Go to https://www.emailjs.com/
2. Click "Sign Up" (it's free - 200 emails/month)
3. Verify your email address

### Step 2: Add Email Service (1 minute)
1. After logging in, click **"Add New Service"**
2. Choose **"Gmail"** (or your email provider)
3. Click **"Connect Account"** and authorize EmailJS to send emails from your Gmail
4. **Copy the Service ID** (looks like: `service_xxxxx`)

### Step 3: Create Email Template (1 minute)
1. Go to **"Email Templates"** → **"Create New Template"**
2. Use this exact template:

**Template Name:** OTP Verification

**Subject:**
```
Your Yoga Studio OTP Code
```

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

3. Click **"Save"**
4. **Copy the Template ID** (looks like: `template_xxxxx`)

### Step 4: Get Public Key (30 seconds)
1. Go to **"Account"** → **"General"**
2. Find **"Public Key"** and copy it (looks like: `xxxxxxxxxxxxx`)

### Step 5: Update Config File (30 seconds)
1. Open `src/config/emailjs.js`
2. Replace the values:
   ```javascript
   export const EMAILJS_CONFIG = {
     PUBLIC_KEY: 'paste-your-public-key-here',
     SERVICE_ID: 'paste-your-service-id-here',
     TEMPLATE_ID: 'paste-your-template-id-here',
     USE_EMAILJS: true, // IMPORTANT: Change to true
   }
   ```

3. Save the file
4. Restart your dev server: `npm run dev`

### Step 6: Test
1. Go to `/auth` page
2. Click "Continue with Google"
3. Check your email inbox (bharathgoud.n48@gmail.com) for the OTP!

---

## Option 2: Alternative - Use Console for Now

If you want to test immediately without setting up EmailJS:

1. The OTP is already being logged to the browser console
2. Open DevTools (F12) → Console tab
3. Click "Continue with Google"
4. You'll see the OTP code in the console
5. Copy and paste it into the OTP input fields

---

## Troubleshooting

**Email not received?**
- Check spam/junk folder
- Verify EmailJS service is connected properly
- Check EmailJS dashboard for sent emails log
- Make sure `USE_EMAILJS: true` in config

**EmailJS errors?**
- Verify all three IDs are correct (Public Key, Service ID, Template ID)
- Make sure template variables match: `{{otp}}` and `{{email}}`
- Check browser console for specific error messages

**Still not working?**
- Use console method for now (Option 2 above)
- Check `EMAILJS_SETUP.md` for detailed instructions

