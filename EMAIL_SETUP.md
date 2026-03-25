# EmailJS Setup Guide

This guide will help you configure EmailJS to enable automatic email notifications when booking status is updated.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Free tier includes 200 emails/month

## Step 2: Connect Your Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add Email Service**
3. Select your email provider:
   - **Gmail** (easiest) - Requires connecting your Google account
   - **Outlook/Hotmail**
   - **SMTP** - For any other email provider

4. Follow the authorization steps

## Step 3: Create Email Template

1. Go to **Email Templates**
2. Click **Add New Template**
3. Create a template with these variables (use exact names):

```
Subject: Booking Update - {{reference}}

Message:

Dear {{firstName}} {{lastName}},

{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━
Reference: {{reference}}
━━━━━━━━━━━━━━━━━━━━━━━━━━

Session Details:
• Type: {{sessionType}}
• Date: {{eventDate}}
• Time: {{eventTime}}

Best regards,
Bisola Badejo's Team
```

4. Save the template and note the **Template ID** (starts with `template_`)

## Step 4: Get Your API Keys

1. Go to **Account** > **API Keys**
2. Copy your:
   - **Public Key** (starts with `public_`)
   - **Service ID** (from Email Services page)
   - **Template ID** (from Email Templates page)

## Step 5: Update Configuration

Open `js/email-config.js` and replace the placeholder values:

```javascript
const EMAIL_CONFIG = {
  publicKey: 'YOUR_ACTUAL_PUBLIC_KEY',
  serviceId: 'YOUR_ACTUAL_SERVICE_ID',
  templateId: 'YOUR_ACTUAL_TEMPLATE_ID',
  enabled: true,  // Set to true to enable emails
  senderName: 'Bisola Badejo Bookings',
  senderEmail: 'hello@bisolabadejo.com'
};
```

## Step 6: Test It

1. Submit a booking on the website
2. Go to admin panel
3. Click "View" on any booking
4. Click "Confirm Booking" or "Decline"
5. Check if email is sent to the booking contact

## Email Templates

The system uses three email templates stored in `js/email-templates.js`:

- **Confirmed** - Sent when booking is confirmed
- **Declined** - Sent when booking is declined
- **Thank You** - Sent when booking is submitted (coming soon)

You can customize the email content in this file.

## Troubleshooting

### Emails not sending?
1. Check browser console for errors
2. Verify EmailJS credentials are correct
3. Check your email service is connected
4. Ensure `enabled: true` in config

### Using Gmail and getting errors?
- Gmail requires an **App Password** if you have 2FA enabled
- Generate one at: https://myaccount.google.com/apppasswords

## Alternative: Formspree

If EmailJS doesn't work for you, you can use Formspree instead:

1. Sign up at https://formspree.io/
2. Create a form and get your endpoint
3. Update the admin.js `sendEmailNotification` function to POST to Formspree

## Need Help?

Contact: hello@bisolabadejo.com
