# Email Setup Guide for Portfolio Contact Form

This guide will help you set up the email functionality so you can receive messages from your portfolio website's contact form.

## Quick Start

### 1. Configure SMTP Settings

Edit the `smtp.config.js` file with your email credentials:

```javascript
const SMTP_CONFIG = {
  // Your email where you want to receive messages
  recipientEmail: 'elvisraganya00@gmail.com',
  
  // For Gmail users:
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  
  auth: {
    user: 'elvisraganya00@gmail.com',  // Your email
    pass: 'your-app-password-here',     // Your app password (see below)
  },
  
  fromName: 'Elvis Raganya Portfolio',
  fromEmail: 'elvisraganya00@gmail.com',
};
```

### 2. Get Your Gmail App Password

**Important:** If you're using Gmail, you cannot use your regular password. You need an **App Password**:

1. Go to your Google Account: https://myaccount.google.com
2. Click on **Security** in the left sidebar
3. Enable **2-Step Verification** (if not already enabled)
4. Go back to Security and click on **App passwords**
5. Select **Mail** as the app and your device
6. Click **Generate**
7. Copy the 16-character password (it looks like: `abcd efgh ijkl mnop`)
8. Paste it in `smtp.config.js` (remove spaces: `abcdefghijklmnop`)

### 3. Start the Email Server

Open a terminal in your project folder and run:

```bash
node server.js
```

You should see output like:
```
🚀 Email Server for Portfolio Contact Form
Server running on: http://localhost:3001
```

### 4. Test the Configuration

Visit this URL in your browser to test:
```
http://localhost:3001/api/test-email
```

If everything is working, you'll see a success message.

### 5. Keep the Server Running

The email server needs to be running continuously to receive messages. Options:

#### Option A: Run in Background (Simple)
```bash
# Using nohup
nohup node server.js &

# Or using pm2 (install first: npm install -g pm2)
pm2 start server.js --name "portfolio-email"
```

#### Option B: Use a Process Manager (Recommended for Production)
```bash
# Install PM2 globally
npm install -g pm2

# Start the server with PM2
pm2 start server.js --name "portfolio-email"

# Save PM2 config
pm2 save

# Set up auto-start on boot
pm2 startup
```

#### Option C: Deploy to a Cloud Service
You can deploy the email server to:
- **Railway** (https://railway.app) - Free tier available
- **Render** (https://render.com) - Free tier available
- **Heroku** (https://heroku.com) - Free tier available
- **Vercel/Netlify Functions** - For serverless deployment

## Common SMTP Providers

### Gmail
```javascript
host: 'smtp.gmail.com',
port: 587,
secure: false,
```

### Outlook/Hotmail
```javascript
host: 'smtp-mail.outlook.com',
port: 587,
secure: false,
```

### Yahoo Mail
```javascript
host: 'smtp.mail.yahoo.com',
port: 587,
secure: false,
```

### Custom Domain (e.g., Namecheap, GoDaddy)
Check with your hosting provider for SMTP settings.

## Troubleshooting

### "Authentication failed" Error
- Make sure you're using an **App Password**, not your regular password
- Verify 2-Step Verification is enabled on your Google account
- Check that the email address in `auth.user` is correct

### "Could not connect" Error
- Check your internet connection
- Make sure the SMTP host and port are correct
- Some networks block SMTP ports - try a different network

### "Less secure app access" Error (Gmail)
- This is deprecated by Google. You **must** use App Passwords now.
- Do not enable "Less secure app access" - it's not secure.

### Emails Not Being Received
- Check your spam/junk folder
- Verify the `recipientEmail` in config is correct
- Check the server logs for errors

### Port Already in Use
If port 3001 is already in use, change it in `smtp.config.js`:
```javascript
const PORT = process.env.PORT || 3002; // Change to a different port
```

## Security Notes

1. **Never commit your password** to version control
2. The `smtp.config.js` file is in `.gitignore` by default
3. Consider using environment variables for production
4. The server includes rate limiting to prevent abuse

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/send-email` | POST | Send contact form message |
| `/api/health` | GET | Check server status |
| `/api/test-email` | GET | Test SMTP configuration |

## Development vs Production

### Development (Local)
- Frontend runs on: `http://localhost:5173`
- Backend runs on: `http://localhost:3001`
- CORS is enabled for local development

### Production
- Deploy both frontend and backend to the same domain, OR
- Configure CORS to allow your frontend domain, OR
- Use environment variables to set the API URL

## Need Help?

If you're still having issues:
1. Check the server console for detailed error messages
2. Visit `/api/test-email` to diagnose SMTP issues
3. Make sure your email provider allows SMTP access
