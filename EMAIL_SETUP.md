# Email Setup Guide - Contact Form

This guide will help you set up email functionality for the contact form using EmailJS.

## 📧 Why EmailJS?

EmailJS allows you to send emails directly from your frontend without needing a backend server. It's free for up to 200 emails per month and easy to set up.

## 🚀 Quick Setup Steps

### Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com](https://www.emailjs.com)
2. Click "Sign Up" (you can use Google, GitHub, or email)
3. Verify your email address

### Step 2: Add Email Service

1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider:
   - **Gmail** (recommended for personal use)
   - **Outlook/Hotmail**
   - **Yahoo**
   - **Custom SMTP**
4. Follow the setup instructions for your provider
5. **Note your Service ID** (you'll need this later)

**For Gmail:**
- You'll need to enable "Less secure app access" or use an App Password
- Google App Password: Go to Google Account → Security → 2-Step Verification → App passwords

### Step 3: Create Email Template

1. Go to **Email Templates** in your EmailJS dashboard
2. Click **Create New Template**
3. Use this template structure:

```
Subject: New Contact Form Message from {{from_name}}

From: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
Reply to: {{reply_to}}
```

**Template Variables Available:**
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{message}}` - Message content
- `{{to_name}}` - Your name (Joel Nkonye)
- `{{reply_to}}` - Reply-to email address

4. **Note your Template ID** (you'll need this later)

### Step 4: Get Your Public Key

1. Go to **Account** → **General** in EmailJS dashboard
2. Find your **Public Key** (also called API Key)
3. Copy this key

### Step 5: Update Your Code

1. Open `script.js` in your project
2. Find the `EMAILJS_CONFIG` section (around line 15)
3. Replace the placeholder values:

```javascript
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'your_actual_public_key_here', // Paste your Public Key
    SERVICE_ID: 'your_service_id_here',        // Paste your Service ID
    TEMPLATE_ID: 'your_template_id_here'       // Paste your Template ID
};
```

**Example:**
```javascript
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'abcdefghijklmnop',
    SERVICE_ID: 'service_gmail123',
    TEMPLATE_ID: 'template_xyz789'
};
```

### Step 6: Test the Form

1. Open your website in a browser
2. Fill out and submit the contact form
3. Check your email inbox for the message
4. Check the browser console (F12) for any errors

## ✅ Troubleshooting

### Form not sending emails?

1. **Check browser console** (F12 → Console tab) for error messages
2. **Verify configuration:**
   - Public Key is correct
   - Service ID matches your email service
   - Template ID matches your email template
3. **Check EmailJS dashboard:**
   - Go to Logs to see if emails were attempted
   - Check if you've exceeded your free tier limit (200/month)

### "Email service not configured" error?

- Make sure you've updated all three values in `EMAILJS_CONFIG`
- Check that you didn't leave any placeholder text like 'YOUR_PUBLIC_KEY'

### Gmail not working?

- Use an App Password instead of your regular password
- Make sure 2-Step Verification is enabled
- Try using a different email service (Outlook, etc.)

## 🔒 Security Best Practices

1. **Never commit your Public Key to public repositories**
   - Consider using environment variables
   - EmailJS Public Key is safe to expose (it's public by design)
   - But Service ID and Template ID should be kept private if possible

2. **Set up rate limiting** (in EmailJS dashboard)
   - Prevent spam/abuse
   - Free tier: 200 emails/month

3. **Enable reCAPTCHA** (optional, in EmailJS settings)
   - Add spam protection to your form

## 📊 EmailJS Free Tier Limits

- **200 emails per month**
- **2 email services**
- **10 email templates**
- Perfect for personal portfolios!

## 🔄 Alternative: Formspree

If you prefer Formspree instead:

1. Sign up at [https://formspree.io](https://formspree.io)
2. Create a new form
3. Get your form endpoint
4. Update the form `action` attribute in `index.html`
5. The code already supports Formspree (see commented code in script.js)

## 📝 Testing

After setup, test with:
- Valid email addresses
- Various message lengths
- Special characters in the message
- Check that reply-to works correctly

## 🎉 Success!

Once configured, your contact form will automatically send emails to your inbox whenever someone submits the form!

---

**Need help?** Check EmailJS documentation: [https://www.emailjs.com/docs](https://www.emailjs.com/docs)

