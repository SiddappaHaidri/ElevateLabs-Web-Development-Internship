/* =========================================================
   Contact Form Validation — script.js
   Vanilla JavaScript (ES6). No dependencies, no backend.
========================================================= */

// ---------------------------------------------------------
// 1. ELEMENT REFERENCES
// ---------------------------------------------------------
const form          = document.getElementById('contactForm');
const nameInput     = document.getElementById('name');
const emailInput    = document.getElementById('email');
const phoneInput    = document.getElementById('phone');
const subjectInput  = document.getElementById('subject');
const messageInput  = document.getElementById('message');

const nameError     = document.getElementById('nameError');
const emailError    = document.getElementById('emailError');
const phoneError    = document.getElementById('phoneError');
const subjectError  = document.getElementById('subjectError');
const messageError  = document.getElementById('messageError');

const charCounter   = document.getElementById('charCounter');
const submitBtn      = document.getElementById('submitBtn');
const successBanner  = document.getElementById('successBanner');
const themeToggle    = document.getElementById('themeToggle');

const MESSAGE_LIMIT = 500;

// ---------------------------------------------------------
// 2. REGEX PATTERNS
// ---------------------------------------------------------
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_REGEX = /^[0-9]{10}$/;

// ---------------------------------------------------------
// 3. HELPER FUNCTIONS — showing / clearing field state
// ---------------------------------------------------------

/**
 * Marks a field invalid and displays its error message.
 * @param {HTMLElement} input - the input/textarea element
 * @param {HTMLElement} errorEl - the <span> that holds the error text
 * @param {string} message - the error text to display
 */
function setError(input, errorEl, message) {
  const field = input.closest('.field');
  field.classList.add('invalid');
  field.classList.remove('valid');
  errorEl.textContent = message;
  errorEl.classList.add('show');
}

/**
 * Marks a field valid and clears any previous error.
 */
function setSuccess(input, errorEl) {
  const field = input.closest('.field');
  field.classList.remove('invalid');
  field.classList.add('valid');
  errorEl.textContent = '';
  errorEl.classList.remove('show');
}

// ---------------------------------------------------------
// 4. FIELD-LEVEL VALIDATORS
//    Each function returns true (valid) or false (invalid)
//    and updates the UI as a side effect.
// ---------------------------------------------------------

function validateName() {
  const value = nameInput.value.trim();
  if (value === '') {
    setError(nameInput, nameError, 'Name is required.');
    return false;
  }
  if (value.length < 3) {
    setError(nameInput, nameError, 'Name must be at least 3 characters.');
    return false;
  }
  setSuccess(nameInput, nameError);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (value === '') {
    setError(emailInput, emailError, 'Email is required.');
    return false;
  }
  if (!EMAIL_REGEX.test(value)) {
    setError(emailInput, emailError, 'Enter a valid email address (e.g. name@example.com).');
    return false;
  }
  setSuccess(emailInput, emailError);
  return true;
}

function validatePhone() {
  const value = phoneInput.value.trim();
  // Phone is a bonus field, but once the user types something it must be valid.
  if (value === '') {
    setError(phoneInput, phoneError, 'Phone number is required.');
    return false;
  }
  if (!PHONE_REGEX.test(value)) {
    setError(phoneInput, phoneError, 'Phone number must be exactly 10 digits.');
    return false;
  }
  setSuccess(phoneInput, phoneError);
  return true;
}

function validateSubject() {
  const value = subjectInput.value.trim();
  if (value === '') {
    setError(subjectInput, subjectError, 'Subject is required.');
    return false;
  }
  setSuccess(subjectInput, subjectError);
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (value === '') {
    setError(messageInput, messageError, 'Message is required.');
    return false;
  }
  if (value.length < 10) {
    setError(messageInput, messageError, 'Message must be at least 10 characters.');
    return false;
  }
  setSuccess(messageInput, messageError);
  return true;
}

// ---------------------------------------------------------
// 5. REAL-TIME VALIDATION (validate as the user types)
// ---------------------------------------------------------
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
subjectInput.addEventListener('input', validateSubject);
messageInput.addEventListener('input', validateMessage);

// Phone: allow digits only, and cap at 10 characters as they type
phoneInput.addEventListener('input', () => {
  phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
  validatePhone();
});

// ---------------------------------------------------------
// 6. CHARACTER COUNTER FOR MESSAGE FIELD
// ---------------------------------------------------------
messageInput.addEventListener('input', () => {
  const length = messageInput.value.length;
  charCounter.textContent = `${length} / ${MESSAGE_LIMIT}`;
  charCounter.classList.toggle('limit-close', length > MESSAGE_LIMIT * 0.85);
});

// ---------------------------------------------------------
// 7. AUTO-FOCUS ON FIRST INVALID FIELD
// ---------------------------------------------------------
function focusFirstInvalid(results) {
  // results: array of { input, valid }
  const firstInvalid = results.find((r) => !r.valid);
  if (firstInvalid) {
    firstInvalid.input.focus();
  }
}

// ---------------------------------------------------------
// 8. FORM SUBMISSION
// ---------------------------------------------------------
form.addEventListener('submit', (event) => {
  // Prevent the browser's default full-page reload / GET-request submission,
  // since we only want client-side handling here.
  event.preventDefault();

  successBanner.classList.remove('show');

  const results = [
    { input: nameInput,    valid: validateName() },
    { input: emailInput,   valid: validateEmail() },
    { input: phoneInput,   valid: validatePhone() },
    { input: subjectInput, valid: validateSubject() },
    { input: messageInput, valid: validateMessage() },
  ];

  const isFormValid = results.every((r) => r.valid);

  if (!isFormValid) {
    focusFirstInvalid(results);
    return;
  }

  // Simulate a brief network delay with a loading state on the button.
  submitBtn.classList.add('is-loading');
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.classList.remove('is-loading');
    submitBtn.disabled = false;
    successBanner.classList.add('show');
    form.reset();
    charCounter.textContent = `0 / ${MESSAGE_LIMIT}`;

    // Clear all valid/invalid visual states after a successful reset.
    document.querySelectorAll('.field').forEach((field) => {
      field.classList.remove('valid', 'invalid');
    });
  }, 900);
});

// ---------------------------------------------------------
// 9. RESET BUTTON
// ---------------------------------------------------------
form.addEventListener('reset', () => {
  successBanner.classList.remove('show');
  document.querySelectorAll('.error-msg').forEach((el) => {
    el.textContent = '';
    el.classList.remove('show');
  });
  document.querySelectorAll('.field').forEach((field) => {
    field.classList.remove('valid', 'invalid');
  });
  setTimeout(() => {
    charCounter.textContent = `0 / ${MESSAGE_LIMIT}`;
  }, 0);
});

// ---------------------------------------------------------
// 10. DARK / LIGHT MODE TOGGLE (bonus feature)
// ---------------------------------------------------------
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorageSafeSet('theme', theme);
}

// Wrapped so the demo still works in environments where storage is blocked.
function localStorageSafeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    /* no-op: storage unavailable, theme just won't persist across reloads */
  }
}

function localStorageSafeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Initialize theme from saved preference or system preference.
(function initTheme() {
  const saved = localStorageSafeGet('theme');
  if (saved) {
    applyTheme(saved);
  } else {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(prefersLight ? 'light' : 'dark');
  }
})();
