import { questions } from './questions.js';
const $ = s => document.querySelector(s);
const screens = ['#start-screen', '#quiz-screen', '#result-screen'];
let index = 0, score = 0, streak = 0, locked = false, timer = null, seconds = 15, limit = 15;
function show(id) { screens.forEach(s => $(s).classList.toggle('hidden', s !== id)); }
function stopTimer() { clearInterval(timer); timer = null; }
function startTimer() {
  stopTimer();
  seconds = limit;
  $('#time').textContent = seconds;
  $('#time-bar').style.width = '100%';
  timer = setInterval(() => {
    seconds--;
    $('#time').textContent = seconds;
    $('#time-bar').style.width = (seconds / limit * 100) + '%';
    if (seconds <= 0) lockAnswer(-1);
  }, 1000);
}
function feedback(correct) {
  if (!$('#sound').checked) return;
  navigator.vibrate?.(correct ? 40 : [70, 50, 70]);
  try {
    const context = new AudioContext();
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.frequency.value = correct ? 660 : 330;
    gain.gain.value = 0.035;
    tone.connect(gain).connect(context.destination);
    tone.start();
    tone.stop(context.currentTime + 0.12);
    tone.onended = () => context.close();
  } catch {}
}
function drawQuestion() {
  locked = false;
  const { text: question, options } = questions[index];
  $('#progress').textContent = 'Q' + (index + 1) + '/' + questions.length + ' · Streak ' + streak;
  $('#question').textContent = question;
  $('#options').replaceChildren();
  options.forEach((option, i) => {
    const button = document.createElement('button');
    button.className = 'option';
    button.textContent = (i + 1) + '. ' + option;
    button.dataset.index = i;
    $('#options').append(button);
  });
  startTimer();
}
function lockAnswer(choice) {
  if (locked) return;
  locked = true;
  stopTimer();
  const correct = questions[index].correct;
  const buttons = [...document.querySelectorAll('.option')];
  buttons.forEach(b => { b.disabled = true; });
  buttons[correct].classList.add('correct');
  if (choice === correct) { streak++; score += (10 + seconds) * (streak >= 3 ? 2 : 1); }
  else { streak = 0; if (choice >= 0) buttons[choice].classList.add('wrong'); }
  feedback(choice === correct);
  setTimeout(() => {
    index++;
    if (index < questions.length) drawQuestion();
    else { $('#score').textContent = score; show('#result-screen'); renderBoard(); }
  }, 900);
}
const key = 'p8-leaderboard:v1';
function readScores() {
  try { const data = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(data) ? data : []; }
  catch { return []; }
}
let currentId = '';
function renderBoard() {
  const board = $('#leaderboard');
  board.replaceChildren();
  readScores().sort((a,b) => b.score - a.score).slice(0,5).forEach((item,i) => {
    const li = document.createElement('li');
    li.textContent = ([ '🥇', '🥈', '🥉' ][i] || '') + ' ' + item.name + ' — ' + item.score;
    if (item.id === currentId) li.classList.add('current-player');
    board.append(li);
  });
}
$('#start').addEventListener('click', () => {
  index = 0; score = 0; streak = 0; currentId = '';
  limit = Number($('#difficulty').value);
  show('#quiz-screen'); drawQuestion();
});
$('#options').addEventListener('click', e => {
  const b = e.target.closest('[data-index]');
  if (b) lockAnswer(Number(b.dataset.index));
});
document.addEventListener('keydown', e => {
  if (!$('#quiz-screen').classList.contains('hidden') && ['1','2','3','4'].includes(e.key)) lockAnswer(Number(e.key)-1);
  if (e.key === 'Escape') $('#emoji-panel').classList.add('hidden');
});
$('#save-score').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#player-name').value.trim();
  if (!name || currentId) return;
  currentId = Date.now() + '-' + Math.random();
  const scores = readScores();
  scores.push({ id: currentId, name, score });
  try { localStorage.setItem(key, JSON.stringify(scores.sort((a,b)=>b.score-a.score).slice(0,5))); } catch {}
  renderBoard();
});
$('#again').addEventListener('click', () => { stopTimer(); show('#start-screen'); });
const emojiData = {
  Faces: [['smile','😀'],['joy','😂'],['cool','😎'],['think','🤔'],['star eyes','🤩']],
  Animals: [['cat','🐱'],['dog','🐶'],['fox','🦊'],['panda','🐼']],
  Food: [['pizza','🍕'],['coffee','☕'],['apple','🍎'],['cake','🍰']]
};
let category = 'Faces';
function renderEmoji() {
  const q = $('#emoji-search').value.toLowerCase();
  $('#emoji-list').replaceChildren();
  emojiData[category].filter(([name]) => name.includes(q)).forEach(([name, char]) => {
    const button = document.createElement('button');
    button.textContent = char; button.title = name; button.type = 'button';
    button.addEventListener('click', () => {
      $('#player-name').value = ($('#player-name').value + char).slice(0,18);
      $('#emoji-panel').classList.add('hidden');
    });
    $('#emoji-list').append(button);
  });
}
$('#emoji-toggle').addEventListener('click', () => { $('#emoji-panel').classList.toggle('hidden'); renderEmoji(); });
$('#emoji-tabs').addEventListener('click', e => { if (e.target.dataset.cat) { category = e.target.dataset.cat; renderEmoji(); } });
$('#emoji-search').addEventListener('input', renderEmoji);
document.addEventListener('click', e => { if (!e.target.closest('.emoji-box')) $('#emoji-panel').classList.add('hidden'); });
renderBoard();

const playerKey = 'p8-player:v1';
try { $('#player-name').value = localStorage.getItem(playerKey) || ''; } catch {}
$('#player-name').addEventListener('input', e => {
  try { localStorage.setItem(playerKey, e.target.value); } catch {}
});
$('#emoji-list').addEventListener('click', () => {
  try { localStorage.setItem(playerKey, $('#player-name').value); } catch {}
});
window.addEventListener('storage', e => {
  if (e.key === key) renderBoard();
  if (e.key === playerKey) $('#player-name').value = e.newValue || '';
});
