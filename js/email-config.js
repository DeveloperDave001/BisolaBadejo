// EmailJS Configuration
// Follow these steps to enable email notifications:
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Create an Email Service (Gmail, Outlook, etc.)
// 3. Create an Email Template with the variables below
// 4. Copy your Public Key, Service ID, Template ID, and paste below

const EMAIL_CONFIG = {
  // Your EmailJS Public Key (from Account > API Keys)
  publicKey: '3eYKbAxGx8GjvP8ex',
  
  // Your Email Service ID (from Email Services)
  serviceId: 'service_2a5up3r',
  
  // Your Email Template ID (from Email Templates)
  templateId: 'template_whhrx9l',
  
  // Enable/disable email notifications
  enabled: true,
  
  // Sender's name that appears in emails
  senderName: 'Bisola Badejo Bookings',
  
  // Reply-to email
  senderEmail: 'hello@bisolabadejo.com'
};

// Check if email is configured
function isEmailConfigured() {
  return EMAIL_CONFIG.enabled && 
         EMAIL_CONFIG.publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY' &&
         EMAIL_CONFIG.serviceId !== 'YOUR_SERVICE_ID' &&
         EMAIL_CONFIG.templateId !== 'YOUR_TEMPLATE_ID';
}

// Initialize EmailJS
if (isEmailConfigured()) {
  emailjs.init(EMAIL_CONFIG.publicKey);
}

// Dismiss setup banner
function dismissSetupBanner() {
  document.getElementById('emailSetupBanner').style.display = 'none';
  localStorage.setItem('emailSetupDismissed', 'true');
}

// Check if banner was dismissed
if (localStorage.getItem('emailSetupDismissed') === 'true') {
  document.addEventListener('DOMContentLoaded', function() {
    const banner = document.getElementById('emailSetupBanner');
    if (banner) banner.style.display = 'none';
  });
}
