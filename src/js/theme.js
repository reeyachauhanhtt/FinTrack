const KEY = 'fintrack-theme';
const root = document.documentElement;

/* Apply saved theme on load */
const savedTheme = localStorage.getItem(KEY) || 'light';
root.setAttribute('data-theme', savedTheme);

/* Handle toggle (event delegation) */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('#themeToggle');
  if (!btn) return;

  const current = root.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';

  root.setAttribute('data-theme', next);
  localStorage.setItem(KEY, next);

  // Update button text
  btn.textContent = next === 'dark' ? 'Light Mode ☀️' : 'Dark Mode 🌙';

  console.log('Theme switched to:', next);
});
