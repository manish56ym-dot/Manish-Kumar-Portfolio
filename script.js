// Experience section switch. Keep false until your real experience details are ready.
// Change this one value to true to reveal the finished Experience section and nav item.
const SHOW_EXPERIENCE = false;

const CONFIG = window.PORTFOLIO_CONFIG || {};

const experienceElements = document.querySelectorAll('[data-experience-toggle]');
if (SHOW_EXPERIENCE) {
  experienceElements.forEach(element => element.removeAttribute('hidden'));

  const educationNumber = document.getElementById('educationNumber');
  const certificationNumber = document.getElementById('certificationNumber');
  const contactNumber = document.getElementById('contactNumber');
  const messageNumber = document.getElementById('messageNumber');
  if (educationNumber) educationNumber.textContent = '05';
  if (certificationNumber) certificationNumber.textContent = '06';
  if (contactNumber) contactNumber.textContent = '07';
  if (messageNumber) messageNumber.textContent = '08';
}

// Phone stays invisible until you add it in site-config.js.
const phoneContact = document.getElementById('phoneContact');
const phoneValue = document.getElementById('phoneValue');
if (CONFIG.phone && phoneContact && phoneValue) {
  phoneValue.textContent = CONFIG.phone;
  phoneContact.href = `tel:${CONFIG.phone.replace(/[^+\d]/g, '')}`;
  phoneContact.removeAttribute('hidden');
}

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = [...document.querySelectorAll('.nav a')];
const sections = [...document.querySelectorAll('main section[id]:not([hidden])')];
const revealItems = document.querySelectorAll('.reveal');
const cursorGlow = document.getElementById('cursorGlow');
const typeText = document.getElementById('typeText');
const tiltCards = document.querySelectorAll('.tilt-card');
const messageForm = document.getElementById('messageForm');
const messageStatus = document.getElementById('messageStatus');
const messageSubmit = document.getElementById('messageSubmit');

// Mobile navigation
menuToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal elements on scroll
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach(item => revealObserver.observe(item));

// Highlight active navigation item
const activateNav = () => {
  let current = '';
  const scrollPosition = window.scrollY + 180;

  sections.forEach(section => {
    if (scrollPosition >= section.offsetTop) current = section.id;
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
};

window.addEventListener('scroll', activateNav, { passive: true });
activateNav();

// Typewriter roles
const roles = [
  'Data Scientist',
  'Machine Learning Enthusiast',
  'Data Analyst',
  'Python + Statistics + ML'
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function runTypewriter() {
  const currentRole = roles[roleIndex];
  typeText.textContent = deleting
    ? currentRole.slice(0, charIndex--)
    : currentRole.slice(0, charIndex++);

  let speed = deleting ? 38 : 68;

  if (!deleting && charIndex > currentRole.length) {
    deleting = true;
    speed = 1250;
  } else if (deleting && charIndex < 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    charIndex = 0;
    speed = 280;
  }

  setTimeout(runTypewriter, speed);
}

runTypewriter();

// Subtle cursor glow
window.addEventListener('pointermove', event => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

// Gentle 3D tilt on desktop only
if (window.matchMedia('(pointer: fine)').matches) {
  tiltCards.forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-2px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

function setMessageStatus(text, type = '') {
  if (!messageStatus) return;
  messageStatus.textContent = text;
  messageStatus.className = `form-status ${type}`.trim();
}

function getApiBaseUrl() {
  const configured = String(CONFIG.apiBaseUrl || '').trim().replace(/\/$/, '');
  return configured;
}

// Backend-connected private message box
messageForm?.addEventListener('submit', async event => {
  event.preventDefault();

  const payload = {
    name: document.getElementById('messageName').value.trim(),
    email: document.getElementById('messageEmail').value.trim(),
    subject: document.getElementById('messageSubject').value.trim(),
    message: document.getElementById('messageText').value.trim(),
    website: document.getElementById('messageWebsite').value.trim()
  };

  if (payload.message.length < 3) {
    setMessageStatus('Please write a slightly longer message.', 'error');
    return;
  }

  if (payload.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    setMessageStatus('Please enter a valid email or leave it blank.', 'error');
    return;
  }

  const apiBaseUrl = getApiBaseUrl();
  if (!apiBaseUrl) {
    setMessageStatus('Backend URL is not configured yet.', 'error');
    return;
  }

  messageSubmit.disabled = true;
  messageSubmit.classList.add('is-loading');
  messageSubmit.firstChild.textContent = 'Sending... ';
  setMessageStatus('Connecting securely...', 'pending');

  try {
    const response = await fetch(`${apiBaseUrl}/api/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || 'Message could not be sent.');
    }

    messageForm.reset();
    setMessageStatus('Message sent successfully. Thank you!', 'success');
  } catch (error) {
    console.error(error);
    setMessageStatus('Could not reach the message server. You can email me instead.', 'error');
  } finally {
    messageSubmit.disabled = false;
    messageSubmit.classList.remove('is-loading');
    messageSubmit.firstChild.textContent = 'Send to My Inbox ';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
