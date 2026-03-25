// Email Templates for Booking Notifications

const EMAIL_TEMPLATES = {
  // Template for confirmed bookings
  confirmed: {
    subject: 'Booking Confirmed! - {{reference}}',
    message: `
Dear {{firstName}} {{lastName}},

We are pleased to inform you that your booking has been CONFIRMED!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BOOKING REFERENCE: {{reference}}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SESSION DETAILS:
• Session Type: {{sessionType}}
• Date: {{eventDate}}
• Time: {{eventTime}}
• Duration: {{duration}}
• Format: {{format}}
• Location: {{location}}

EVENT INFORMATION:
• Event: {{eventTitle}}
• Organization: {{organization}}
• Audience Size: {{audienceSize}}

NEXT STEPS:
1. You will receive a calendar invitation shortly
2. We may contact you for additional event logistics
3. Please ensure your venue/platform is ready for the session

If you have any questions or need to make changes, please reply to this email.

We look forward to creating impact with you!

Warm regards,
Bisola Badejo's Team
Iyaloja of Fields | CEO, Celebration Church International

---
This is an automated message. Please do not reply directly to this email if you need to contact us.
    `
  },

  // Template for declined/rejected bookings
  declined: {
    subject: 'Booking Update - {{reference}}',
    message: `
Dear {{firstName}} {{lastName}},

Thank you for your interest in booking Bisola Badejo for your event.

After careful consideration, we regret to inform you that we are unable to confirm your booking at this time.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BOOKING REFERENCE: {{reference}}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR REQUEST:
• Session Type: {{sessionType}}
• Preferred Date: {{eventDate}}
• Event: {{eventTitle}}
• Organization: {{organization}}

REASON:
This could be due to scheduling conflicts or other commitments during your requested period.

WHAT'S NEXT:
• You're welcome to submit a new booking request for different dates
• We encourage you to check back for future availability
• Follow us on social media for updates on upcoming events

We appreciate your understanding and hope to work with you in the future.

Warm regards,
Bisola Badejo's Team
Iyaloja of Fields | CEO, Celebration Church International

---
This is an automated message. Please do not reply directly to this email if you need to contact us.
    `
  },

  // Thank you for booking (sent on submission)
  thankYou: {
    subject: 'Booking Received - {{reference}}',
    message: `
Dear {{firstName}} {{lastName}},

Thank you for submitting your booking request! We have received your inquiry and will review it shortly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BOOKING REFERENCE: {{reference}}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR REQUEST:
• Session Type: {{sessionType}}
• Preferred Date: {{eventDate}}
• Event: {{eventTitle}}
• Organization: {{organization}}

WHAT HAPPENS NEXT:
• Our team will review your request within 24-48 hours
• You will receive another email once we have an update
• We may reach out for additional details if needed

In the meantime, feel free to learn more about Bisola Badejo:
• Track Records: https://bisolabadejo.com/track.html
• About Her: https://bisolabadejo.com/about.html

Thank you for considering Bisola Badejo for your event!

Warm regards,
Bisola Badejo's Team

---
This is an automated message. Please do not reply directly to this email if you need to contact us.
    `
  }
};

// Helper function to format session type
function formatSessionTypeEmail(type) {
  const types = {
    'corporate-training': 'Corporate Training',
    'speaking-conference': 'Speaking Engagement (Conference/Summit)',
    'speaking-church': 'Speaking Engagement (Church/Ministry)',
    'speaking-women': "Women's Event",
    'workshop': 'Workshop Facilitation',
    'panel': 'Panel Discussion'
  };
  return types[type] || type;
}

// Helper function to format date
function formatDateEmail(date) {
  if (!date) return 'TBD';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(date).toLocaleDateString('en-US', options);
}

// Helper function to format time
function formatTimeEmail(time) {
  if (!time || time === 'flexible') return 'Flexible timing';
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

// Helper function to format duration
function formatDurationEmail(duration) {
  const durations = {
    '30': '30 minutes',
    '60': '1 hour',
    '90': '1.5 hours',
    '120': '2 hours',
    '180': '3 hours',
    '240': '4 hours',
    '480': 'Full Day (8 hours)',
    'multi': 'Multi-Day Program'
  };
  return durations[duration] || duration;
}

// Helper function to format format
function formatFormatEmail(format) {
  const formats = {
    'in-person': 'In-Person',
    'virtual': 'Virtual',
    'hybrid': 'Hybrid (In-Person + Virtual)'
  };
  return formats[format] || format;
}

// Prepare template data from booking
function prepareEmailData(booking, templateType) {
  const template = EMAIL_TEMPLATES[templateType];
  
  return {
    reference: booking.id,
    firstName: booking.firstName,
    lastName: booking.lastName,
    email: booking.email,
    phone: booking.phone || 'Not provided',
    organization: booking.organization,
    role: booking.role || 'Not specified',
    sessionType: formatSessionTypeEmail(booking.sessionType),
    eventDate: formatDateEmail(booking.eventDate),
    altDate: booking.altDate ? formatDateEmail(booking.altDate) : 'Not specified',
    eventTime: formatTimeEmail(booking.eventTime),
    duration: formatDurationEmail(booking.duration),
    format: formatFormatEmail(booking.format),
    eventTitle: booking.eventTitle || 'Not specified',
    audienceSize: booking.audienceSize || 'Not specified',
    targetAudience: booking.targetAudience || 'Not specified',
    location: booking.location || 'Not specified',
    topics: booking.topics || 'Not specified',
    notes: booking.notes || 'None',
    budget: booking.budget || 'TBD'
  };
}
