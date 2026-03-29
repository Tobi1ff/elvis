const SMTP_CONFIG = {
  // Your email address where you want to receive messages
  recipientEmail: 'elvisraganya00@gmail.com',
  
  // SMTP Server Settings
  // For Gmail:
  host: 'smtp.gmail.com',
  port: 587, // or 465 for SSL
  secure: false, // true for 465, false for other ports
  
  // Authentication
  auth: {
    // Your email address (sender)
    user: 'hungrydevelopments@gmail.com',
    
    // Your email password or app password
    // For Gmail: Use an App Password, not your regular password
    pass: 'adyknpdiwthljloo', // Replace with your actual 16-character App Password
  },
  
  // Email Settings
  fromName: 'Elvis Raganya Portfolio',
  fromEmail: 'elvisraganya00@gmail.com',
  
  // Email Subject
  subjectPrefix: '[Portfolio Contact]',
};

// Change this line:
export default SMTP_CONFIG;


