// ===========================================================
// Footer year
// ===========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// ===========================================================
// Mobile nav toggle
// ===========================================================
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

// ===========================================================
// Hero typewriter intro line
// ===========================================================
const introText = "Hi — I'm Maryam's AI assistant. Ask about my projects, skills, or education.";
const introEl = document.getElementById('introLine');
let i = 0;
function typeIntro() {
  if (i <= introText.length) {
    introEl.textContent = introText.slice(0, i);
    i++;
    setTimeout(typeIntro, 18);
  } else {
    introEl.classList.remove('typewriter');
  }
}
typeIntro();

// ===========================================================
// AI Chat Console
// ===========================================================
const consoleBody = document.getElementById('consoleBody');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const sendBtn = chatForm.querySelector('.console-send');
const suggestions = document.getElementById('consoleSuggestions');

// Keep a short rolling history for context (not persisted, resets on reload)
const history = [];

function addLine(role, text) {
  const line = document.createElement('div');
  line.className = `console-line console-${role}`;
  const prompt = document.createElement('span');
  prompt.className = 'prompt';
  prompt.textContent = role === 'user' ? '>' : '$';
  const bubble = document.createElement('span');
  bubble.className = 'bubble';
  bubble.textContent = text;
  line.appendChild(prompt);
  line.appendChild(bubble);
  consoleBody.appendChild(line);
  consoleBody.scrollTop = consoleBody.scrollHeight;
  return bubble;
}

function addTypingIndicator() {
  const line = document.createElement('div');
  line.className = 'console-line console-bot';
  line.id = 'typingIndicator';
  const prompt = document.createElement('span');
  prompt.className = 'prompt';
  prompt.textContent = '$';
  const dots = document.createElement('span');
  dots.className = 'typing-dots';
  dots.innerHTML = '<span></span><span></span><span></span>';
  line.appendChild(prompt);
  line.appendChild(dots);
  consoleBody.appendChild(line);
  consoleBody.scrollTop = consoleBody.scrollHeight;
}

function removeTypingIndicator() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

async function sendMessage(message) {
  if (!message.trim()) return;

  addLine('user', message);
  history.push({ role: 'user', content: message });
  chatInput.value = '';
  sendBtn.disabled = true;
  addTypingIndicator();

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-10) }),
    });

    removeTypingIndicator();

    if (!res.ok) {
      throw new Error('Request failed');
    }

    const data = await res.json();
    const reply = data.reply || "Sorry, I couldn't generate a response just now.";
    addLine('bot', reply);
    history.push({ role: 'assistant', content: reply });
  } catch (err) {
    removeTypingIndicator();
    addLine('error', "Something went wrong reaching the assistant. Try again in a moment, or email maryamjabbar2020@gmail.com directly.");
    console.error(err);
  } finally {
    sendBtn.disabled = false;
  }
}

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  sendMessage(chatInput.value);
});

suggestions.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => sendMessage(btn.dataset.q));
});

// ===========================================================
// Scroll reveal for sections
// ===========================================================
const revealTargets = document.querySelectorAll('.section, .project-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
