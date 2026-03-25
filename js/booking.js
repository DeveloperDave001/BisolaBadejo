// Booking Form Logic
let currentStep = 1;
const totalSteps = 4;

document.addEventListener('DOMContentLoaded', function() {
  // Set minimum date to today
  const dateInputs = document.querySelectorAll('input[type="date"]');
  const today = new Date().toISOString().split('T')[0];
  dateInputs.forEach(input => {
    input.setAttribute('min', today);
  });

  // Handle session type selection
  const sessionTypes = document.querySelectorAll('input[name="sessionType"]');
  sessionTypes.forEach(type => {
    type.addEventListener('change', function() {
      document.querySelectorAll('.session-type-card').forEach(card => {
        card.classList.remove('selected');
      });
      this.closest('.session-type-card').classList.add('selected');
    });
  });
});

function nextStep() {
  const currentStepEl = document.querySelector(`.form-step[data-form-step="${currentStep}"]`);
  
  // Validate current step
  if (!validateStep(currentStep)) {
    return;
  }

  if (currentStep < totalSteps) {
    currentStep++;
    updateSteps();
  }
}

function prevStep() {
  if (currentStep > 1) {
    currentStep--;
    updateSteps();
  }
}

function updateSteps() {
  // Update step indicators
  document.querySelectorAll('.step').forEach((step, index) => {
    const stepNum = index + 1;
    if (stepNum < currentStep) {
      step.classList.add('completed');
      step.classList.remove('active');
    } else if (stepNum === currentStep) {
      step.classList.add('active');
      step.classList.remove('completed');
    } else {
      step.classList.remove('active', 'completed');
    }
  });

  // Update form steps
  document.querySelectorAll('.form-step').forEach(step => {
    const stepNum = parseInt(step.dataset.formStep);
    if (stepNum === currentStep) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
}

function validateStep(step) {
  const currentStepEl = document.querySelector(`.form-step[data-form-step="${step}"]`);
  const requiredFields = currentStepEl.querySelectorAll('[required]');
  let isValid = true;

  requiredFields.forEach(field => {
    if (!field.value) {
      isValid = false;
      field.classList.add('error');
    } else {
      field.classList.remove('error');
    }
  });

  // Special validation for radio groups
  if (step === 1) {
    const sessionType = document.querySelector('input[name="sessionType"]:checked');
    if (!sessionType) {
      isValid = false;
      alert('Please select a session type');
    }
  }

  if (step === 2) {
    const format = document.querySelector('input[name="format"]:checked');
    if (!format) {
      isValid = false;
      alert('Please select a session format');
    }
  }

  return isValid;
}

// Form submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();

  if (!validateStep(4)) {
    return;
  }

  // Gather form data
  const formData = new FormData(this);
  const bookingData = {
    id: generateId(),
    submittedAt: new Date().toISOString(),
    sessionType: formData.get('sessionType'),
    eventDate: formData.get('eventDate'),
    altDate: formData.get('altDate'),
    eventTime: formData.get('eventTime'),
    duration: formData.get('duration'),
    format: formData.get('format'),
    eventTitle: formData.get('eventTitle'),
    eventDescription: formData.get('eventDescription'),
    audienceSize: formData.get('audienceSize'),
    targetAudience: formData.get('targetAudience'),
    topics: formData.get('topics'),
    location: formData.get('location'),
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    organization: formData.get('organization'),
    role: formData.get('role'),
    notes: formData.get('notes'),
    budget: formData.get('budget'),
    status: 'pending',
    emailSent: false,
    statusUpdatedAt: null
  };

  // Save to localStorage
  saveBooking(bookingData);

  // Show success modal
  document.getElementById('bookingRef').textContent = bookingData.id;
  document.getElementById('successModal').classList.add('show');

  // Reset form
  this.reset();
  currentStep = 1;
  updateSteps();
});

function generateId() {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const timeStr = date.getTime().toString().slice(-4);
  return `BB-${dateStr}-${timeStr}`;
}

function saveBooking(booking) {
  let bookings = JSON.parse(localStorage.getItem('bisolaBookings') || '[]');
  bookings.unshift(booking);
  localStorage.setItem('bisolaBookings', JSON.stringify(bookings));
}

function closeModal() {
  document.getElementById('successModal').classList.remove('show');
}

// Add error class styling
const style = document.createElement('style');
style.textContent = `
  input.error, select.error, textarea.error {
    border-color: #e8541a !important;
    animation: shake 0.3s ease-in-out;
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
`;
document.head.appendChild(style);

// Duration display helper
document.querySelector('select[name="duration"]').addEventListener('change', function() {
  const value = this.value;
  const labels = {
    '30': '30 minutes',
    '60': '1 hour',
    '90': '1.5 hours',
    '120': '2 hours',
    '180': '3 hours',
    '240': '4 hours',
    '480': 'Full Day (8 hours)',
    'multi': 'Multi-Day Program'
  };
});
