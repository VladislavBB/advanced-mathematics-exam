// Логика 3D-карточек

let cardShuffle = false;
let cardsDeck = [];
let cardsTotalInDeck = 0;
let cardsKnownCount = 0;
let isCardFlipped = false;
let cardsInitialized = false;

function toggleCardShuffle() {
  cardShuffle = !cardShuffle;
  const btn = document.getElementById('card-shuffle-btn');
  const label = document.getElementById('card-shuffle-label');

  btn.classList.toggle('is-active', cardShuffle);
  label.textContent = cardShuffle ? 'Перемешано' : 'Вперемешку';
  initCardsDeck(false);
}

function initCardsDeck(forceReset) {
  const filter = document.getElementById('card-section-filter').value;
  const pool = filterItemsByKey(filter);
  const remaining = forceReset ? [...pool] : pool.filter((id) => !state.learnedIds.includes(id));

  if (cardShuffle) {
    for (let i = remaining.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
    }
  }

  cardsDeck = remaining;
  cardsTotalInDeck = pool.length;
  cardsKnownCount = forceReset ? 0 : pool.length - remaining.length;
  isCardFlipped = false;
  cardsInitialized = true;
  renderCardsStage();
}

function flipCurrentCard() {
  const card = document.getElementById('active-flip-card');
  if (!card) return;
  isCardFlipped = !isCardFlipped;
  card.classList.toggle('is-flipped', isCardFlipped);
}

function rateCard(known) {
  if (!cardsDeck.length) return;
  const currentId = cardsDeck.shift();

  if (known) {
    cardsKnownCount += 1;
    if (!state.learnedIds.includes(currentId)) {
      state.learnedIds.push(currentId);
    }
    state.mistakeIds = state.mistakeIds.filter((id) => id !== currentId);
    saveState();
  } else {
    // Возвращение карточки через 3–4 шага, чтобы её быстрее запомнить
    const insertAt = Math.min(3 + Math.floor(Math.random() * 2), cardsDeck.length);
    cardsDeck.splice(insertAt, 0, currentId);
  }

  isCardFlipped = false;
  renderCardsStage();
}

function renderCardsStage() {
  document.getElementById('cards-remaining').textContent = cardsDeck.length;
  document.getElementById('cards-known').textContent = cardsKnownCount;
  document.getElementById('cards-total').textContent = cardsTotalInDeck;

  const pct = cardsTotalInDeck ? Math.round((cardsKnownCount / cardsTotalInDeck) * 100) : 0;
  document.getElementById('cards-progress-bar').style.width = `${pct}%`;

  const stage = document.getElementById('cards-stage');

  if (cardsTotalInDeck === 0) {
    stage.innerHTML = `
      <div class="empty-card">
        <h3>В этой колоде пока нет карточек</h3>
        <p class="hint-caption">Выберите «Всё вместе», «Только теория» или «Только практика».</p>
      </div>
    `;
    return;
  }

  if (cardsDeck.length === 0) {
    stage.innerHTML = `
      <div class="done-card fade-in">
        <div class="done-emoji">🎉</div>
        <h3>Колода полностью изучена!</h3>
        <p>Вы разобрали все ${cardsTotalInDeck} карточек. Самое время закрепить результат в квизе.</p>
        <div class="done-actions">
          <button id="btn-cards-restart" class="btn btn-glass" type="button">Пройти ещё раз</button>
          <button id="btn-cards-to-quiz" class="btn btn-white" type="button">Перейти к квизу →</button>
        </div>
      </div>
    `;
    document.getElementById('btn-cards-restart').addEventListener('click', () => initCardsDeck(true));
    document.getElementById('btn-cards-to-quiz').addEventListener('click', () => switchTab('quiz'));
    return;
  }

  const item = ALL_ITEMS.find((t) => t.id === cardsDeck[0]);
  const isPrac = Boolean(item.isPractice);

  stage.innerHTML = `
    <div class="fade-in">
      <div class="flip-scene">
        <div id="active-flip-card" class="flip-card">
          <div class="flip-face flip-face-front ${isPrac ? 'is-practice' : ''}">
            <div class="flip-head">
              <span class="item-chip ${isPrac ? 'is-practice' : ''}">${getItemBadgeTitle(item)}</span>
              <span class="item-section ${isPrac ? 'is-practice' : ''}">${item.sectionName}</span>
            </div>
            <div class="flip-body flip-front-body">
              <h3 class="flip-question">${item.question}</h3>
              ${isPrac ? `<p class="flip-hint"><strong>Подсказка:</strong> ${item.hint}</p>` : ''}
            </div>
            <div class="flip-foot ${isPrac ? 'is-practice' : ''}">
              ${isPrac ? 'Решите на черновике, затем нажмите для разбора ↻' : 'Нажмите, чтобы увидеть ответ ↻'}
            </div>
          </div>

          <div class="flip-face flip-face-back ${isPrac ? 'is-practice' : ''}">
            <div class="flip-head">
              <span class="item-chip is-green">Ответ · ${getItemLabel(item)}</span>
              <span class="item-section" style="color:#cbd5e1">${item.sectionName}</span>
            </div>
            <div class="flip-body">
              <div class="flip-answer-box">${item.shortAnswer}</div>
              <div class="flip-explain">${item.explanation}</div>
            </div>
            <div class="flip-foot flip-foot-back">Оцените, насколько уверенно вы справились ↓</div>
          </div>
        </div>
      </div>

      <div class="rate-row">
        <button id="btn-rate-no" class="btn-rate btn-rate-no" type="button">✕ Повторить позже</button>
        <button id="btn-rate-yes" class="btn-rate btn-rate-yes" type="button">✓ Знаю / решил(а)!</button>
      </div>
    </div>
  `;

  document.getElementById('active-flip-card').addEventListener('click', flipCurrentCard);
  document.getElementById('btn-rate-no').addEventListener('click', () => rateCard(false));
  document.getElementById('btn-rate-yes').addEventListener('click', () => rateCard(true));

  typesetMath(stage);
}
