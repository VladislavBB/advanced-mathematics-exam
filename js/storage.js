// Сохранение прогресса в localStorage и общие утилиты

const STORAGE_KEY = 'mathTrainerProgress';

const defaultState = {
  score: 0,
  streak: 0,
  bestStreak: 0,
  learnedIds: [],
  mistakeIds: [],
  orderMode: 'ordered',
  sectionFilter: 'all',
  queue: ALL_ITEMS.map((t) => t.id),
  queueIndex: 0
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const saved = JSON.parse(raw);
    return {
      ...defaultState,
      ...saved,
      learnedIds: Array.isArray(saved.learnedIds) ? saved.learnedIds : [],
      mistakeIds: Array.isArray(saved.mistakeIds) ? saved.mistakeIds : [],
      queue: Array.isArray(saved.queue) && saved.queue.length ? saved.queue : ALL_ITEMS.map((t) => t.id)
    };
  } catch (err) {
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    // localStorage может быть недоступен в приватном режиме
  }
}

function seededShuffle(list, seed) {
  const copy = [...list];
  let s = seed;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getQuizOptions(item) {
  if (Array.isArray(item.options) && item.options.length === 4) {
    const mapped = item.options.map((text, idx) => ({
      text,
      isCorrect: idx === item.correctIndex
    }));
    return seededShuffle(mapped, item.id * 41 + 19);
  }

  const sameSection = TICKETS.filter((t) => t.section === item.section && t.id !== item.id);
  const distractors = seededShuffle(sameSection, item.id * 17 + 13)
    .slice(0, 3)
    .map((t) => ({ text: t.shortAnswer, isCorrect: false }));

  return seededShuffle([{ text: item.shortAnswer, isCorrect: true }, ...distractors], item.id * 31 + 7);
}

function filterItemsByKey(filterKey) {
  if (filterKey === 'all') return ALL_ITEMS.map((t) => t.id);
  if (filterKey === 'theory') return TICKETS.map((t) => t.id);
  if (filterKey === 'practice') return PRACTICE_TICKETS.map((t) => t.id);
  if (filterKey === 'unique') {
    return PRACTICE_TICKETS.filter((t) => !['П7', 'П23'].includes(t.code)).map((t) => t.id);
  }
  if (filterKey === 'mistakes') {
    return state.mistakeIds.filter((id) => ALL_ITEMS.some((t) => t.id === id));
  }
  if (filterKey.startsWith('p')) {
    const sec = Number(filterKey.slice(1));
    return PRACTICE_TICKETS.filter((t) => t.section === sec).map((t) => t.id);
  }
  const sec = Number(filterKey);
  return TICKETS.filter((t) => t.section === sec).map((t) => t.id);
}

function getItemLabel(item) {
  return item.code;
}

function getItemBadgeTitle(item) {
  const kind = item.isPractice ? 'Задача' : 'Теория';
  return `${kind} ${item.code} · Билеты: ${item.examTickets}`;
}

function typesetMath(el) {
  if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
    window.MathJax.typesetPromise(el ? [el] : undefined).catch(() => {});
  }
}
