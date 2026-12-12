let saved = {};
const key = 'yearend-trip-2026-checklist';
try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch {}

document.querySelectorAll('[data-task]').forEach(task => {
  const name = task.dataset.task;
  if (Object.hasOwn(saved, name)) task.checked = Boolean(saved[name]);
  task.addEventListener('change', () => {
    saved[name] = task.checked;
    try { localStorage.setItem(key, JSON.stringify(saved)); } catch {}
  });
});
