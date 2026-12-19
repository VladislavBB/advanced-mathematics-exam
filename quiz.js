// Логика режима «Квиз / Экзамен»

let currentOptions = [];
let currentSelectedIdx = null;
let currentHintVisible = false;
let currentSubmitted = false;
let currentWasCorrect = null;

function syncControlsToState() {
  const filterEl = document.getElementById('section-filter');
  if (filterEl) filterEl.value = state.sectionFilter;

  const orderedBtn = document.getElementById('mode-ordered');
  const shuffleBtn = document.getElementById('mode-shuffle');
  const isOrdered = state.orderMode === 'ordered';

  orderedBtn.classList.toggle('is-active-violet', isOrdered);
  shuffleBtn.classList.toggle('is-active-violet', !isOrdered);
}

function setOrderMode(mode) {
  state.orderMode = mode;
  syncControlsToState();
  buildQueue();
  saveState();
  renderTrainer();
}

function applyTrainerSettings() {
  state.sectionFilter = document.getElementById('section-filter').value;
  buildQueue();
  saveState();
  renderTrainer();
}

function resetCurrentQueue() {
  buildQueue();
  saveState();
  renderTrainer();
}

function buildQueue() {
  const pool = filterItemsByKey(state.sectionFilter);
  if (state.orderMode === 'shuffle') {
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
  }
  state.queue = pool;
  state.queueIndex = 0;
  resetQuestionState();
}

function resetQuestionState() {
  currentSelectedIdx = null;
  currentHintVisible = false;
  currentSubmitted = false;
  currentWasCorrect = null;
  const item = getCurrentItem();
  currentOptions = item ? getQuizOptions(item) : [];
}

function getCurrentItem() {
  if (!state.queue.length) return null;
  const safeIdx = Math.min(Math.max(state.queueIndex, 0), state.queue.length - 1);
  state.queueIndex = safeIdx;
  return ALL_ITEMS.find((t) => t.id === state.queue[safeIdx]) || null;
}

function jumpToQueueIndex(idx) {
  if (idx >= 0 && idx < state.queue.length) {
    state.queueIndex = idx;
    resetQuestionState();
    saveState();
    renderTrainer();
  }
}

function answerOption(idx) {
  if (currentSubmitted) return;
  const item = getCurrentItem();
  if (!item) return;

  currentSelectedIdx = idx;
  const chosen = currentOptions[idx];
  const isCorrect = Boolean(chosen && chosen.isCorrect);

  currentSubmitted = true;
  currentWasCorrect = isCorrect;

  if (isCorrect) {
    state.score += currentHintVisible ? 5 : (item.isPractice ? 15 : 10);
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    if (!state.learnedIds.includes(item.id)) state.learnedIds.push(item.id);
    state.mistakeIds = state.mistakeIds.filter((id) => id !== item.id);
  } else {
    state.streak = 0;
    if (!state.mistakeIds.includes(item.id)) state.mistakeIds.push(item.id);
  }

  saveState();
  updateStatsBar();
  renderTicketCard();
  renderTicketStrip();
}

function revealHint() {
  currentHintVisible = true;
  renderTicketCard();
}

function nextTicket() {
  if (!state.queue.length) return;
  state.queueIndex = (state.queueIndex + 1) % state.queue.length;
  resetQuestionState();
  saveState();
  renderTrainer();
}

function prevTicket() {
  if (!state.queue.length) return;
  state.queueIndex = (state.queueIndex - 1 + state.queue.length) % state.queue.length;
  resetQuestionState();
  saveState();
  renderTrainer();
}

function updateStatsBar() {
  document.getElementById('stat-score').textContent = state.score;
  document.getElementById('stat-streak').textContent = state.streak;
  document.getElementById('stat-best-streak').textContent = state.bestStreak;

  const learned = state.learnedIds.length;
  document.getElementById('stat-learned').textContent = `${learned} / ${ALL_ITEMS.length}`;
  document.getElementById('mastery-bar').style.width = `${Math.round((learned / ALL_ITEMS.length) * 100)}%`;
  document.getElementById('queue-position').textContent = state.queue.length ? state.queueIndex + 1 : 0;
  document.getElementById('queue-total').textContent = state.queue.length;
}

function renderTrainer() {
  updateStatsBar();
  renderTicketCard();
  renderTicketStrip();
}

function renderTicketCard() {
  const container = document.getElementById('ticket-card-container');
  const item = getCurrentItem();

  if (!item) {
    container.innerHTML = `
      <div class="empty-card">
        <h3>Список ошибок пуст! 🎉</h3>
        <p class="hint-caption">Выберите все вопросы, теорию или практику, чтобы продолжить.</p>
        <button id="btn-show-all" class="btn btn-violet mt-sm" type="button">Показать все 85 карточек</button>
      </div>
    `;
    document.getElementById('btn-show-all').addEventListener('click', () => {
      state.sectionFilter = 'all';
      buildQueue();
      saveState();
      syncControlsToState();
      renderTrainer();
    });
    return;
  }

  if (currentOptions.length !== 4) {
    currentOptions = getQuizOptions(item);
  }

  const letters = ['A', 'B', 'C', 'D'];
  const isLearned = state.learnedIds.includes(item.id);
  const isMistake = state.mistakeIds.includes(item.id);
  const isPrac = Boolean(item.isPractice);

  let statusHtml = '<span class="status-badge">Не пройден</span>';
  if (isLearned) statusHtml = '<span class="status-badge is-learned">✓ Заучено</span>';
  else if (isMistake) statusHtml = '<span class="status-badge is-mistake">! Ошибка</span>';

  const pointsEarned = currentHintVisible ? 5 : (isPrac ? 15 : 10);

  const optionsHtml = currentOptions.map((opt, idx) => {
    let cls = '';
    if (currentSubmitted) {
      if (opt.isCorrect) cls = 'is-correct';
      else if (idx === currentSelectedIdx) cls = 'is-wrong';
      else cls = 'is-dim';
    }
    return `
      <button type="button" class="option-btn ${cls}" data-option-idx="${idx}" ${currentSubmitted ? 'disabled' : ''}>
        <span class="option-letter">${letters[idx]}</span>
        <span>${opt.text}</span>
      </button>
    `;
  }).join('');

  container.innerHTML = `
    <article class="ticket-card ${isPrac ? 'is-practice' : ''} fade-in">
      <div class="ticket-head">
        <div class="ticket-meta">
          <span class="item-chip ${isPrac ? 'is-practice' : ''}">${getItemBadgeTitle(item)}</span>
          <span class="item-section ${isPrac ? 'is-practice' : ''}">${item.sectionName}</span>
        </div>
        ${statusHtml}
      </div>

      <h3 class="ticket-question">${item.question}</h3>

      <div class="options-list">${optionsHtml}</div>

      ${currentHintVisible ? `<div class="hint-box"><strong>Подсказка:</strong> ${item.hint}</div>` : ''}

      ${currentSubmitted ? `
        <div class="feedback-box ${currentWasCorrect ? 'is-correct' : 'is-wrong'} fade-in">
          <div class="feedback-title">
            ${currentWasCorrect ? `✓ Верно! +${pointsEarned} очков` : '✕ Неверно — посмотрите разбор:'}
          </div>
          <div><strong>${isPrac ? 'Пошаговое решение:' : 'Разбор:'}</strong> ${item.explanation}</div>
        </div>
      ` : ''}

      <div class="ticket-footer">
        <div>
          ${!currentSubmitted
            ? `<button id="btn-hint" class="btn btn-hint" type="button" ${currentHintVisible ? 'disabled' : ''}>Подсказка (${isPrac ? '+5 вместо +15' : '-5 очков'})</button>`
            : `<button id="btn-next-after" class="btn ${isPrac ? 'btn-teal' : 'btn-violet'}" type="button">Следующий вопрос →</button>`
          }
        </div>
        <div class="btn-group">
          <button id="btn-prev-ticket" class="btn btn-outline-white btn-sm" type="button">← Назад</button>
          <button id="btn-next-ticket" class="btn btn-outline-white btn-sm" type="button">Вперёд →</button>
        </div>
      </div>
    </article>
  `;

  container.querySelectorAll('[data-option-idx]').forEach((btn) => {
    btn.addEventListener('click', () => answerOption(Number(btn.dataset.optionIdx)));
  });

  const hintBtn = document.getElementById('btn-hint');
  if (hintBtn) hintBtn.addEventListener('click', revealHint);

  const nextAfterBtn = document.getElementById('btn-next-after');
  if (nextAfterBtn) nextAfterBtn.addEventListener('click', nextTicket);

  document.getElementById('btn-prev-ticket').addEventListener('click', prevTicket);
  document.getElementById('btn-next-ticket').addEventListener('click', nextTicket);

  typesetMath(container);
}

function renderTicketStrip() {
  const strip = document.getElementById('ticket-strip');
  if (!state.queue.length) {
    strip.innerHTML = '';
    return;
  }

  strip.innerHTML = state.queue.map((id, idx) => {
    const item = ALL_ITEMS.find((t) => t.id === id);
    if (!item) return '';

    const classes = ['strip-btn'];
    if (state.learnedIds.includes(id)) classes.push('is-learned');
    else if (state.mistakeIds.includes(id)) classes.push('is-mistake');
    else if (item.isPractice) classes.push('is-practice');

    if (idx === state.queueIndex) classes.push('is-current');

    return `<button type="button" class="${classes.join(' ')}" data-jump-idx="${idx}">${getItemLabel(item)}</button>`;
  }).join('');

  strip.querySelectorAll('[data-jump-idx]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToQueueIndex(Number(btn.dataset.jumpIdx)));
  });
}
