# Fix EmailJS Template - Add OTP to Email

Your email is being sent, but the OTP code is missing because the EmailJS template doesn't have the `{{otp}}` variable.

## Quick Fix (2 minutes):

1. **Go to EmailJS Dashboard**
   - Visit https://dashboard.emailjs.com/
   - Login to your account

2. **Edit Your Template**
   - Go to **"Email Templates"**
   - Click on your template: `template_zxboe8g`
   - Click **"Edit"**

3. **Add the OTP Variable**
   - In your email template body, add this line where you want the OTP to appear:
   ```
   {{otp}}
   ```
   
   Or use this complete template:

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

4. **Save the Template**
   - Click **"Save"** at the bottom
   - The template will be updated immediately

5. **Test Again**
   - Go back to your app
   - Click "Continue with Google"
   - Check your email - the OTP should now appear!

## Alternative Template Variables

If `{{otp}}` doesn't work, try these variable names (we're sending all of them):
- `{{otp}}` - The OTP code (recommended)
- `{{message}}` - Contains "Your OTP code is: [OTP]"
- `{{to_email}}` - Recipient email
- `{{email}}` - Recipient email

## Verify Template Variables

In EmailJS template editor, you should see available variables listed. Make sure `{{otp}}` is in the list. If not, the variable name might be different - check what variables are available in your template settings.

## Still Not Working?

1. Check EmailJS dashboard → **"Logs"** to see if emails are being sent
2. Verify the template ID matches: `template_zxboe8g`
3. Make sure you saved the template after editing
4. Try using `{{message}}` instead of `{{otp}}` as a temporary workaround

