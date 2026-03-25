// Admin Dashboard Logic with Email Automation
let currentFilter = 'all';
let currentBookingId = null;

document.addEventListener('DOMContentLoaded', function() {
  loadBookings();
  setupFilters();
  setupSearch();
});

function loadBookings() {
  const bookings = JSON.parse(localStorage.getItem('bisolaBookings') || '[]');
  updateStats(bookings);
  renderBookings(bookings);
}

function updateStats(bookings) {
  const total = bookings.length;
  const pending = bookings.filter(b => b.status === 'pending').length;
  const confirmed = bookings.filter(b => b.status === 'confirmed').length;
  const declined = bookings.filter(b => b.status === 'declined').length;

  document.getElementById('totalBookings').textContent = total;
  document.getElementById('pendingBookings').textContent = pending;
  document.getElementById('confirmedBookings').textContent = confirmed;
  document.getElementById('declinedBookings').textContent = declined;
}

function renderBookings(bookings) {
  const tbody = document.getElementById('bookingsTable');
  const noBookings = document.getElementById('noBookings');
  
  let filtered = bookings;
  
  if (currentFilter !== 'all') {
    filtered = bookings.filter(b => b.status === currentFilter);
  }
  
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  if (searchTerm) {
    filtered = filtered.filter(b => 
      b.firstName.toLowerCase().includes(searchTerm) ||
      b.lastName.toLowerCase().includes(searchTerm) ||
      b.organization.toLowerCase().includes(searchTerm) ||
      b.id.toLowerCase().includes(searchTerm)
    );
  }
  
  if (filtered.length === 0) {
    tbody.innerHTML = '';
    noBookings.style.display = 'block';
    return;
  }
  
  noBookings.style.display = 'none';
  
  tbody.innerHTML = filtered.map(booking => `
    <tr>
      <td><span class="ref-code">${booking.id}</span></td>
      <td>
        <div class="contact-name">${booking.firstName} ${booking.lastName}</div>
        <div class="contact-email">${booking.email}</div>
      </td>
      <td><span class="session-badge">${formatSessionType(booking.sessionType)}</span></td>
      <td>
        <div>${formatDate(booking.eventDate)}</div>
        <div style="font-size: 0.8rem; color: #9a9c98;">${formatTime(booking.eventTime)}</div>
      </td>
      <td>${booking.organization}</td>
      <td><span class="status-badge ${booking.status}">${getStatusIcon(booking.status)} ${booking.status}</span></td>
      <td>
        <div class="email-status ${booking.emailSent ? 'sent' : ''}">
          ${booking.emailSent ? '<span class="email-sent-badge">✓ Sent</span>' : '<span class="email-pending-badge">Pending</span>'}
        </div>
      </td>
      <td>
        <div class="action-btns">
          <button class="action-btn view" onclick="viewBooking('${booking.id}')">View</button>
          <button class="action-btn" onclick="deleteBooking('${booking.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function formatSessionType(type) {
  const types = {
    'corporate-training': 'Corporate Training',
    'speaking-conference': 'Speaking (Conference)',
    'speaking-church': 'Speaking (Church)',
    'speaking-women': "Women's Event",
    'workshop': 'Workshop',
    'panel': 'Panel Discussion'
  };
  return types[type] || type;
}

function formatDate(date) {
  if (!date) return 'TBD';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(date).toLocaleDateString('en-US', options);
}

function formatTime(time) {
  if (!time || time === 'flexible') return 'Flexible';
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

function getStatusIcon(status) {
  const icons = {
    pending: '⏳',
    confirmed: '✓',
    declined: '✗'
  };
  return icons[status] || '';
}

function setupFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.dataset.filter;
      loadBookings();
    });
  });
}

function setupSearch() {
  document.getElementById('searchInput').addEventListener('input', loadBookings);
}

function viewBooking(id) {
  const bookings = JSON.parse(localStorage.getItem('bisolaBookings') || '[]');
  const booking = bookings.find(b => b.id === id);
  
  if (!booking) return;
  
  currentBookingId = id;
  
  const durationLabels = {
    '30': '30 minutes',
    '60': '1 hour',
    '90': '1.5 hours',
    '120': '2 hours',
    '180': '3 hours',
    '240': '4 hours',
    '480': 'Full Day (8 hours)',
    'multi': 'Multi-Day'
  };
  
  const formatLabels = {
    'in-person': 'In-Person',
    'virtual': 'Virtual',
    'hybrid': 'Hybrid'
  };
  
  const targetAudienceLabels = {
    'corporate': 'Corporate/Business Professionals',
    'entrepreneurs': 'Entrepreneurs/Startup Founders',
    'church': 'Church/Ministry Leaders',
    'women': 'Women Only',
    'youth': 'Youth/Young Adults',
    'mixed': 'Mixed Audience',
    'other': 'Other'
  };
  
  document.getElementById('bookingDetail').innerHTML = `
    <div class="detail-section">
      <div class="detail-section-title">Reference & Status</div>
      <div class="detail-grid">
        <div class="detail-item">
          <div class="detail-label">Booking Reference</div>
          <div class="detail-value" style="color: #e8541a;">${booking.id}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Current Status</div>
          <div class="detail-value"><span class="status-badge ${booking.status}">${getStatusIcon(booking.status)} ${booking.status}</span></div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Submitted</div>
          <div class="detail-value">${new Date(booking.submittedAt).toLocaleString()}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Email Notification</div>
          <div class="detail-value">${booking.emailSent ? '<span style="color: #28a745;">✓ Sent</span>' : '<span style="color: #ffc107;">Pending</span>'}</div>
        </div>
      </div>
    </div>
    
    <div class="detail-section">
      <div class="detail-section-title">Session Details</div>
      <div class="detail-grid">
        <div class="detail-item">
          <div class="detail-label">Session Type</div>
          <div class="detail-value">${formatSessionType(booking.sessionType)}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Format</div>
          <div class="detail-value">${formatLabels[booking.format] || booking.format}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Preferred Date</div>
          <div class="detail-value">${formatDate(booking.eventDate)}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Alternative Date</div>
          <div class="detail-value">${booking.altDate ? formatDate(booking.altDate) : 'Not specified'}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Preferred Time</div>
          <div class="detail-value">${formatTime(booking.eventTime)}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Duration</div>
          <div class="detail-value">${durationLabels[booking.duration] || booking.duration}</div>
        </div>
      </div>
    </div>
    
    <div class="detail-section">
      <div class="detail-section-title">Event Information</div>
      <div class="detail-grid">
        <div class="detail-item detail-full">
          <div class="detail-label">Event Title</div>
          <div class="detail-value">${booking.eventTitle || 'Not specified'}</div>
        </div>
        <div class="detail-item detail-full">
          <div class="detail-label">Event Description</div>
          <textarea class="detail-textarea" readonly>${booking.eventDescription || 'Not specified'}</textarea>
        </div>
        <div class="detail-item">
          <div class="detail-label">Audience Size</div>
          <div class="detail-value">${booking.audienceSize || 'Not specified'}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Target Audience</div>
          <div class="detail-value">${targetAudienceLabels[booking.targetAudience] || booking.targetAudience || 'Not specified'}</div>
        </div>
        <div class="detail-item detail-full">
          <div class="detail-label">Location / Platform</div>
          <div class="detail-value">${booking.location || 'Not specified'}</div>
        </div>
        ${booking.topics ? `
        <div class="detail-item detail-full">
          <div class="detail-label">Topics to Cover</div>
          <textarea class="detail-textarea" readonly>${booking.topics}</textarea>
        </div>
        ` : ''}
      </div>
    </div>
    
    <div class="detail-section">
      <div class="detail-section-title">Contact Information</div>
      <div class="detail-grid">
        <div class="detail-item">
          <div class="detail-label">Name</div>
          <div class="detail-value">${booking.firstName} ${booking.lastName}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Role</div>
          <div class="detail-value">${booking.role || 'Not specified'}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Email</div>
          <div class="detail-value"><a href="mailto:${booking.email}" style="color: #e8541a;">${booking.email}</a></div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Phone</div>
          <div class="detail-value">${booking.phone || 'Not specified'}</div>
        </div>
        <div class="detail-item detail-full">
          <div class="detail-label">Organization</div>
          <div class="detail-value">${booking.organization}</div>
        </div>
        ${booking.notes ? `
        <div class="detail-item detail-full">
          <div class="detail-label">Additional Notes</div>
          <textarea class="detail-textarea" readonly>${booking.notes}</textarea>
        </div>
        ` : ''}
      </div>
    </div>
  `;
  
  // Show/hide action buttons based on current status
  const modal = document.getElementById('detailModal');
  const confirmBtn = modal.querySelector('.btn-confirm');
  const declineBtn = modal.querySelector('.btn-decline');
  
  if (booking.status === 'confirmed') {
    confirmBtn.style.display = 'none';
    declineBtn.querySelector('.btn-text').textContent = 'Revert to Pending';
    declineBtn.onclick = () => revertToPending();
  } else if (booking.status === 'declined') {
    declineBtn.style.display = 'none';
    confirmBtn.querySelector('.btn-text').textContent = 'Re-confirm Booking';
  } else {
    confirmBtn.style.display = '';
    declineBtn.style.display = '';
    confirmBtn.querySelector('.btn-text').textContent = 'Confirm Booking';
    declineBtn.querySelector('.btn-text').textContent = 'Decline';
    confirmBtn.onclick = () => updateStatus('confirmed');
    declineBtn.onclick = () => updateStatus('declined');
  }
  
  document.getElementById('detailModal').classList.add('show');
}

function revertToPending() {
  updateStatus('pending');
}

async function updateStatus(status) {
  if (!currentBookingId) return;
  
  let bookings = JSON.parse(localStorage.getItem('bisolaBookings') || '[]');
  const index = bookings.findIndex(b => b.id === currentBookingId);
  
  if (index !== -1) {
    const booking = bookings[index];
    const previousStatus = booking.status;
    
    // Show loading state
    const modal = document.getElementById('detailModal');
    const confirmBtn = modal.querySelector('.btn-confirm');
    const declineBtn = modal.querySelector('.btn-decline');
    const confirmBtnText = confirmBtn.querySelector('.btn-text');
    const confirmBtnLoading = confirmBtn.querySelector('.btn-loading');
    const declineBtnText = declineBtn.querySelector('.btn-text');
    const declineBtnLoading = declineBtn.querySelector('.btn-loading');
    
    // Determine which button was clicked
    const isConfirming = status === 'confirmed';
    const activeBtn = isConfirming ? confirmBtn : declineBtn;
    const activeBtnText = activeBtn.querySelector('.btn-text');
    const activeBtnLoading = activeBtn.querySelector('.btn-loading');
    
    activeBtnText.style.display = 'none';
    activeBtnLoading.style.display = 'inline';
    activeBtn.disabled = true;
    
    // Send email notification
    let emailSent = false;
    if (status === 'confirmed' || status === 'declined') {
      emailSent = await sendEmailNotification(booking, status);
    }
    
    // Update booking status
    bookings[index].status = status;
    bookings[index].statusUpdatedAt = new Date().toISOString();
    bookings[index].emailSent = emailSent || bookings[index].emailSent;
    
    localStorage.setItem('bisolaBookings', JSON.stringify(bookings));
    
    // Hide loading state
    activeBtnText.style.display = '';
    activeBtnLoading.style.display = 'none';
    activeBtn.disabled = false;
    
    closeDetailModal();
    loadBookings();
    
    // Show toast notification
    if (status === 'confirmed') {
      showToast('success', `Booking confirmed! ${emailSent ? 'Email notification sent.' : 'Email notification pending setup.'}`);
    } else if (status === 'declined') {
      showToast('success', `Booking declined. ${emailSent ? 'Rejection email sent.' : 'Rejection email pending setup.'}`);
    } else {
      showToast('info', 'Booking status reverted to pending.');
    }
  }
}

async function sendEmailNotification(booking, status) {
  // Check if email is configured
  if (!isEmailConfigured()) {
    return false;
  }
  
  try {
    const templateType = status === 'confirmed' ? 'confirmed' : 'declined';
    const template = EMAIL_TEMPLATES[templateType];
    const emailData = prepareEmailData(booking, templateType);
    
    const templateParams = {
      to_email: booking.email,
      to_name: `${booking.firstName} ${booking.lastName}`,
      from_name: EMAIL_CONFIG.senderName,
      reply_to: EMAIL_CONFIG.senderEmail,
      subject: template.subject.replace(/\{\{(\w+)\}\}/g, (match, key) => emailData[key] || match),
      message: template.message.replace(/\{\{(\w+)\}\}/g, (match, key) => emailData[key] || match)
    };
    
    await emailjs.send(
      EMAIL_CONFIG.serviceId,
      EMAIL_CONFIG.templateId,
      templateParams
    );
    return true;
  } catch (error) {
    return false;
  }
}

function showToast(type, message) {
  const toast = document.getElementById('toast');
  const toastIcon = toast.querySelector('.toast-icon');
  const toastMessage = toast.querySelector('.toast-message');
  
  // Set icon based on type
  const icons = {
    success: '✓',
    error: '✗',
    info: 'ℹ'
  };
  
  toastIcon.textContent = icons[type] || icons.info;
  toastMessage.textContent = message;
  toast.className = `toast show ${type}`;
  
  // Auto hide after 5 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 5000);
}

function closeDetailModal() {
  document.getElementById('detailModal').classList.remove('show');
  currentBookingId = null;
}

function deleteBooking(id) {
  if (!confirm('Are you sure you want to delete this booking? This action cannot be undone.')) return;
  
  let bookings = JSON.parse(localStorage.getItem('bisolaBookings') || '[]');
  bookings = bookings.filter(b => b.id !== id);
  localStorage.setItem('bisolaBookings', JSON.stringify(bookings));
  loadBookings();
  showToast('info', 'Booking deleted successfully.');
}

function logout() {
  window.location.href = 'index.html';
}

// Close modal on outside click
document.getElementById('detailModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeDetailModal();
  }
});
