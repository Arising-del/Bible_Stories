// ── State ─────────────────────────────────────────────
let currentUser     = null;
let progress        = {};
let currentStory    = null;
let selectedAnswers = {};
let isSpeaking      = false;
let activeFilter    = 'All';

// ── Storage ───────────────────────────────────────────
const store = {
  getProfiles:    ()     => JSON.parse(localStorage.getItem('bible_profiles')    || '[]'),
  saveProfiles:   (p)    => localStorage.setItem('bible_profiles', JSON.stringify(p)),
  getProgress:    (id)   => JSON.parse(localStorage.getItem(`bp_${id}`)          || '{"completed":[],"scores":{},"points":0}'),
  saveProgress:   (id,d) => localStorage.setItem(`bp_${id}`, JSON.stringify(d)),
};

// ── Views ─────────────────────────────────────────────
function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
  document.getElementById(`${name}-view`).style.display = 'block';
  if (name !== 'story') stopNarration();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Init ──────────────────────────────────────────────
function init() {
  const profiles = store.getProfiles();
  if (profiles.length === 0) {
    showView('create-profile');
  } else {
    renderProfileSelect(profiles);
    showView('profile-select');
  }
}

// ── Profile Select ────────────────────────────────────
function renderProfileSelect(profiles) {
  document.getElementById('profile-list').innerHTML = profiles.map(p => `
    <div class="profile-card" onclick="loginAs('${p.id}')">
      <span class="profile-avatar">${p.avatar}</span>
      <span class="profile-name">${p.name}</span>
      <span class="profile-arrow">▶</span>
    </div>
  `).join('');
}

function loginAs(id) {
  currentUser = store.getProfiles().find(p => p.id === id);
  progress    = store.getProgress(id);
  renderHome();
  showView('home');
}

function goBackToProfiles() {
  const profiles = store.getProfiles();
  if (profiles.length === 0) return;
  renderProfileSelect(profiles);
  showView('profile-select');
}

// ── Create Profile ────────────────────────────────────
const AVATARS = ['🦁','🐬','🦋','🐸','🐼','🦊','🐧','🦅','🐙','🌟','🌈','🎈','🦄','🐉','🌺'];

function initAvatarGrid() {
  document.getElementById('avatar-grid').innerHTML = AVATARS.map(a => `
    <button class="avatar-opt" onclick="selectAvatar(this,'${a}')">${a}</button>
  `).join('');
  // select first by default
  const first = document.querySelector('.avatar-opt');
  if (first) selectAvatar(first, AVATARS[0]);
}

function selectAvatar(btn, emoji) {
  document.querySelectorAll('.avatar-opt').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  document.getElementById('selected-avatar').textContent = emoji;
}

function createProfile() {
  const name   = document.getElementById('profile-name').value.trim();
  const avatar = document.querySelector('.avatar-opt.selected')?.textContent || '🌟';
  if (!name) { alert('Please enter your name!'); return; }
  const profiles = store.getProfiles();
  const id = Date.now().toString();
  profiles.push({ id, name, avatar });
  store.saveProfiles(profiles);
  loginAs(id);
}

// ── Home ──────────────────────────────────────────────
function renderHome() {
  const done  = progress.completed.length;
  const total = stories.length;
  document.getElementById('user-avatar-display').textContent = currentUser.avatar;
  document.getElementById('user-name-display').textContent   = currentUser.name;
  document.getElementById('progress-text').textContent       = `${done}/${total} stories`;
  document.getElementById('progress-fill').style.width       = `${(done / total) * 100}%`;
  document.getElementById('points-display').textContent      = `⭐ ${progress.points} pts`;
  filterStories(activeFilter);
}

// ── Filter & Search ───────────────────────────────────
function filterStories(cat) {
  activeFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  const q = (document.getElementById('search').value || '').toLowerCase();
  let list = cat === 'All' ? stories : stories.filter(s => s.category === cat);
  if (q) list = list.filter(s => s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q));
  renderCards(list);
}

document.getElementById('search').addEventListener('input', () => filterStories(activeFilter));

// ── Story Cards ───────────────────────────────────────
function renderCards(list) {
  const grid = document.getElementById('story-grid');
  grid.innerHTML = '';
  if (!list.length) {
    grid.innerHTML = '<p class="no-results">No stories found. Try a different search!</p>';
    return;
  }
  list.forEach(story => {
    const done  = progress.completed.includes(story.id);
    const score = progress.scores[story.id];
    const card  = document.createElement('div');
    card.className = 'card' + (done ? ' completed' : '');
    card.style.setProperty('--card-color', story.color);
    card.innerHTML = `
      ${done ? `<div class="completion-badge">✓ ${score}/${story.quiz.length} ⭐</div>` : ''}
      <span class="card-emoji">${story.emoji}</span>
      <div class="card-title">${story.title}</div>
      <div class="card-category">${story.category}</div>
      <p class="card-summary">${story.summary}</p>
    `;
    card.addEventListener('click', () => openStory(story));
    grid.appendChild(card);
  });
}

// ── Open Story ────────────────────────────────────────
function openStory(story) {
  currentStory    = story;
  selectedAnswers = {};
  isSpeaking      = false;

  const storyText = story.content.map(block => {
    let html = `<p>${block.text}</p>`;
    if (block.ref) html += `<span class="verse-ref">— ${block.ref}</span>`;
    return html;
  }).join('');

  const quizHTML = story.quiz.map((q, qi) => `
    <div class="quiz-question" id="q${qi}">
      <p>${qi + 1}. ${q.question}</p>
      <div class="quiz-options">
        ${q.options.map((opt, oi) => `
          <button class="option-btn" data-q="${qi}" data-o="${oi}"
            onclick="selectOption(${qi},${oi},${q.answer})">${opt}</button>
        `).join('')}
      </div>
    </div>
  `).join('');

  document.getElementById('story-content').innerHTML = `
    <div class="story-illustration" style="background:linear-gradient(135deg,${story.color}44,${story.color}cc)">
      <span class="illus-emoji">${story.emoji}</span>
      <div class="illus-sparkles">✦ ✧ ✦ ✧ ✦</div>
    </div>
    <div class="story-header">
      <h2>${story.title}</h2>
      <span class="meta">${story.category}</span>
    </div>
    <div class="audio-bar">
      <button class="audio-btn" id="audio-btn" onclick="toggleNarration()">
        🔊 &nbsp;Listen to Story
      </button>
    </div>
    <div class="story-content-text">${storyText}</div>
    <div class="quiz-section">
      <h3>📝 Quick Quiz</h3>
      ${quizHTML}
      <button class="quiz-submit" id="quiz-submit" onclick="submitQuiz()" disabled>
        Check My Answers ✓
      </button>
      <div class="score-banner" id="score-banner"></div>
    </div>
  `;

  showView('story');
}

// ── Audio Narration ───────────────────────────────────
function toggleNarration() {
  if (!('speechSynthesis' in window)) {
    alert('Your browser does not support audio. Please try Chrome or Edge.');
    return;
  }
  const btn = document.getElementById('audio-btn');
  if (isSpeaking) {
    stopNarration();
    btn.innerHTML = '🔊 &nbsp;Listen to Story';
    btn.classList.remove('playing');
  } else {
    const fullText = currentStory.content.map(b => b.text).join(' ');
    const utt = new SpeechSynthesisUtterance(fullText);
    utt.rate  = 0.85;
    utt.pitch = 1.1;
    utt.onend = () => {
      isSpeaking = false;
      const b = document.getElementById('audio-btn');
      if (b) { b.innerHTML = '🔊 &nbsp;Listen to Story'; b.classList.remove('playing'); }
    };
    speechSynthesis.speak(utt);
    isSpeaking = true;
    btn.innerHTML = '⏹ &nbsp;Stop Narration';
    btn.classList.add('playing');
  }
}

function stopNarration() {
  if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
  isSpeaking = false;
}

// ── Quiz ──────────────────────────────────────────────
function selectOption(qi, oi, correct) {
  document.querySelectorAll(`[data-q="${qi}"]`).forEach(b => {
    b.classList.remove('correct', 'wrong');
    b.disabled = true;
  });
  document.querySelector(`[data-q="${qi}"][data-o="${oi}"]`).classList.add(oi === correct ? 'correct' : 'wrong');
  if (oi !== correct)
    document.querySelector(`[data-q="${qi}"][data-o="${correct}"]`).classList.add('correct');
  selectedAnswers[qi] = oi === correct ? 1 : 0;
  if (Object.keys(selectedAnswers).length === currentStory.quiz.length)
    document.getElementById('quiz-submit').disabled = false;
}

function submitQuiz() {
  const total = currentStory.quiz.length;
  const score = Object.values(selectedAnswers).reduce((a, b) => a + b, 0);
  const pct   = score / total;

  if (!progress.completed.includes(currentStory.id)) progress.completed.push(currentStory.id);
  progress.scores[currentStory.id] = score;
  progress.points = Object.values(progress.scores).reduce((a, b) => a + b, 0);
  store.saveProgress(currentUser.id, progress);

  const stars = '⭐'.repeat(score) + '☆'.repeat(total - score);
  let msg, cls;
  if (pct === 1)       { msg = `🎉 Perfect! ${score}/${total} &nbsp;${stars}<br>Amazing job!`;           cls = 'good'; }
  else if (pct >= 0.6) { msg = `😊 Great! ${score}/${total} &nbsp;${stars}<br>Keep it up!`;              cls = 'ok';   }
  else                 { msg = `🤔 ${score}/${total} &nbsp;${stars}<br>Try reading the story again!`;     cls = 'low';  }

  const banner = document.getElementById('score-banner');
  banner.innerHTML     = `${msg}<br><br><button class="back-home-btn" onclick="goHome()">← Back to All Stories</button>`;
  banner.className     = `score-banner ${cls}`;
  banner.style.display = 'block';
  document.getElementById('quiz-submit').disabled = true;
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ── Progress View ─────────────────────────────────────
function showProgressView() {
  const done  = progress.completed.length;
  const total = stories.length;
  const pts   = progress.points;
  const pct   = Math.round((done / total) * 100);

  let badge = '🌱 Beginner';
  if (pct >= 80) badge = '🏆 Bible Champion';
  else if (pct >= 50) badge = '📖 Bible Explorer';
  else if (pct >= 20) badge = '⭐ Rising Star';

  const storyItems = stories.map(s => {
    const isDone = progress.completed.includes(s.id);
    const sc     = progress.scores[s.id] || 0;
    const stars  = isDone ? '⭐'.repeat(sc) + '☆'.repeat(s.quiz.length - sc) : '—';
    return `
      <div class="progress-item ${isDone ? 'done' : ''}">
        <span class="pi-emoji">${s.emoji}</span>
        <span class="pi-title">${s.title}</span>
        <span class="pi-stars">${stars}</span>
      </div>`;
  }).join('');

  document.getElementById('progress-content').innerHTML = `
    <div class="progress-hero">
      <div class="progress-big-avatar">${currentUser.avatar}</div>
      <h2>${currentUser.name}</h2>
      <div class="rank-badge">${badge}</div>
      <div class="stat-row">
        <div class="stat-box"><div class="stat-num">${done}</div><div class="stat-label">Stories Read</div></div>
        <div class="stat-box"><div class="stat-num">${total - done}</div><div class="stat-label">To Go</div></div>
        <div class="stat-box"><div class="stat-num">${pts}</div><div class="stat-label">⭐ Points</div></div>
      </div>
      <div class="prog-bar-wrap">
        <div class="prog-bar-fill" style="width:${pct}%"></div>
      </div>
      <p class="prog-pct">${pct}% complete</p>
    </div>
    <div class="progress-list">${storyItems}</div>
  `;
  showView('progress');
}

// ── Navigation ────────────────────────────────────────
function goHome() {
  stopNarration();
  renderHome();
  showView('home');
}

function switchUser() {
  stopNarration();
  currentUser = null;
  progress    = {};
  const profiles = store.getProfiles();
  if (profiles.length === 0) {
    showView('create-profile');
  } else {
    renderProfileSelect(profiles);
    showView('profile-select');
  }
}

// ── Start ─────────────────────────────────────────────
initAvatarGrid();
init();
