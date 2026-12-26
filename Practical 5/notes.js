const board = document.querySelector('#notes-grid');
const colors = ['#fff0a8', '#d9f4e8', '#f8dce7', '#dce9ff', '#f2e0ff'];
let topLayer = 1;
function addNote(value = '') {
  const note = document.createElement('article');
  note.className = 'note';
  note.style.background = colors[Math.floor(Math.random() * colors.length)];
  note.style.setProperty('--tilt', (Math.random() * 6 - 3) + 'deg');
  const handle = document.createElement('div');
  handle.className = 'note-handle';
  handle.textContent = 'Drag note';
  const remove = document.createElement('button');
  remove.textContent = '×';
  remove.setAttribute('aria-label', 'Delete note');
  remove.addEventListener('click', () => note.remove());
  const area = document.createElement('textarea');
  area.value = value;
  area.placeholder = 'Double-click to edit';
  area.readOnly = true;
  area.setAttribute('aria-label', 'Note text');
  area.addEventListener('dblclick', () => { area.readOnly = false; area.focus(); });
  area.addEventListener('blur', () => { area.readOnly = true; });
  const edit = document.createElement('button');
  edit.textContent = 'Edit';
  edit.addEventListener('click', () => { area.readOnly = false; area.focus(); });
  const due = document.createElement('input');
  due.type = 'date';
  due.setAttribute('aria-label', 'Due date');
  const priority = document.createElement('select');
  priority.setAttribute('aria-label', 'Priority');
  ['Normal', 'High'].forEach(label => priority.add(new Option(label, label)));
  function update() {
    const today = new Date();
    const localDate = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');
    note.classList.toggle('overdue', Boolean(due.value && due.value < localDate));
    note.classList.toggle('high-priority', priority.value === 'High');
  }
  due.addEventListener('change', update);
  priority.addEventListener('change', update);
  note.addEventListener('pointerdown', () => { note.style.zIndex = ++topLayer; });
  handle.addEventListener('pointerdown', event => {
    if (event.target === remove) return;
    const initial = note.getBoundingClientRect();
    const bounds = board.getBoundingClientRect();
    const x = event.clientX - initial.left;
    const y = event.clientY - initial.top;
    note.style.position = 'absolute';
    note.style.left = (initial.left - bounds.left) + 'px';
    note.style.top = (initial.top - bounds.top) + 'px';
    handle.setPointerCapture(event.pointerId);
    handle.onpointermove = e => {
      note.style.left = Math.max(0, Math.min(bounds.width - note.offsetWidth, e.clientX - bounds.left - x)) + 'px';
      note.style.top = Math.max(0, e.clientY - bounds.top - y) + 'px';
      board.style.minHeight = Math.max(500, note.offsetTop + note.offsetHeight + 20) + 'px';
    };
    handle.onpointerup = handle.onpointercancel = () => { handle.onpointermove = null; };
  });
  handle.append(remove);
  note.append(handle, area, edit, due, priority);
  note.style.zIndex = ++topLayer;
  board.append(note);
}
document.querySelector('#add-note').addEventListener('click', () => addNote());
addNote('Ideas start here...');
