const storageKey = 'p8-tasks:v1';
function loadTasks() {
  try { const data = JSON.parse(localStorage.getItem(storageKey) || '[]'); return Array.isArray(data) ? data : []; }
  catch { return []; }
}
let tasks = loadTasks();
let filter = 'all';
const $ = s => document.querySelector(s);
const list = $('#task-list');
function render() {
  try { localStorage.setItem(storageKey, JSON.stringify(tasks)); } catch {}
  list.replaceChildren();
  const now = new Date();
  const today = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
  tasks.filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done)).forEach(task => {
    const row = document.createElement('li');
    row.className = 'task ' + (task.done ? 'done ' : '') + (task.priority || 'Medium').toLowerCase();
    row.dataset.id = task.id;
    if (!task.done && task.due && task.due < today) row.classList.add('overdue');
    const check = document.createElement('input');
    check.type = 'checkbox'; check.checked = task.done; check.dataset.action = 'toggle';
    check.setAttribute('aria-label', 'Complete ' + task.text);
    const label = document.createElement('span');
    label.textContent = task.text + (task.due ? ' · ' + task.due : '');
    label.dataset.action = 'edit'; label.title = 'Double-click to edit';
    const del = document.createElement('button');
    del.textContent = '×'; del.dataset.action = 'delete'; del.setAttribute('aria-label','Delete task');
    row.append(check, label, del); list.append(row);
  });
  $('#counter').textContent = tasks.filter(t => !t.done).length + ' tasks left';
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
}
$('#task-form').addEventListener('submit', e => {
  e.preventDefault();
  const text = $('#task-input').value.trim();
  if (!text) return;
  tasks.push({ id: String(Date.now()) + Math.random(), text, done: false, due: $('#due').value, priority: $('#priority').value });
  $('#task-input').value = ''; render();
});
list.addEventListener('click', e => {
  const action = e.target.dataset.action;
  const task = tasks.find(t => t.id === e.target.closest('[data-id]')?.dataset.id);
  if (!task) return;
  if (action === 'toggle') task.done = e.target.checked;
  else if (action === 'delete') tasks = tasks.filter(t => t !== task);
  else return;
  render();
});
list.addEventListener('dblclick', e => {
  if (e.target.dataset.action !== 'edit') return;
  const task = tasks.find(t => t.id === e.target.closest('[data-id]').dataset.id);
  if (!task) return;
  const input = document.createElement('input');
  input.value = task.text; input.maxLength = 120;
  e.target.replaceWith(input); input.focus();
  let cancelled = false;
  input.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') { cancelled = true; input.blur(); }
    if (ev.key === 'Enter') input.blur();
  });
  input.addEventListener('blur', () => { if (!cancelled && input.value.trim()) task.text = input.value.trim(); render(); }, { once: true });
});
document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => { filter = b.dataset.filter; render(); }));
$('#clear-done').addEventListener('click', () => { tasks = tasks.filter(t => !t.done); render(); });
render();

window.addEventListener('storage', e => { if (e.key === storageKey) { tasks = loadTasks(); render(); } });
