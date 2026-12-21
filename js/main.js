// Точка входа: вкладки, события и запуск тренажёра

function switchTab(tab) {
  const views = {
    theory: document.getElementById('view-theory'),
    cards: document.getElementById('view-cards'),
    quiz: document.getElementById('view-quiz')
  };
  const tabs = {
    theory: document.getElementById('tab-theory'),
    cards: document.getElementById('tab-cards'),
    quiz: document.getElementById('tab-quiz')
  };

  Object.keys(views).forEach((key) => {
    const isActive = key === tab;
    views[key].classList.toggle('is-hidden', !isActive);
    tabs[key].classList.toggle('is-active', isActive);
  });

  if (tab === 'theory') {
    typesetMath(views.theory);
  } else if (tab === 'cards') {
    const filterEl = document.getElementById('card-section-filter');
    if (!cardsInitialized || (filterEl && filterEl.value === 'mistakes')) initCardsDeck(false);
    else renderCardsStage();
  } else if (tab === 'quiz') {
    syncControlsToState();
    renderTrainer();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startSectionQuiz(filterKey) {
  state.sectionFilter = String(filterKey);
  buildQueue();
  saveState();
  switchTab('quiz');
}

function startSectionCards(filterKey) {
  document.getElementById('card-section-filter').value = String(filterKey);
  initCardsDeck(true);
  switchTab('cards');
}

function bindEvents() {
  // Главные вкладки
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Кнопки на баннере
  document.getElementById('btn-hero-practice').addEventListener('click', () => startSectionCards('practice'));
  document.getElementById('btn-hero-quiz').addEventListener('click', () => switchTab('quiz'));

  // Подвкладки Теория / Практика
  document.getElementById('subtab-theory').addEventListener('click', () => switchTheorySubtab('theory'));
  document.getElementById('subtab-practice').addEventListener('click', () => switchTheorySubtab('practice'));

  // Делегирование кнопок «Карточки» и «Квиз раздела» внутри разделов
  document.getElementById('view-theory').addEventListener('click', (e) => {
    const cardsBtn = e.target.closest('[data-cards-filter]');
    if (cardsBtn) {
      startSectionCards(cardsBtn.dataset.cardsFilter);
      return;
    }
    const quizBtn = e.target.closest('[data-quiz-filter]');
    if (quizBtn) {
      startSectionQuiz(quizBtn.dataset.quizFilter);
    }
  });

  // Панель карточек
  document.getElementById('card-section-filter').addEventListener('change', () => initCardsDeck(false));
  document.getElementById('card-shuffle-btn').addEventListener('click', toggleCardShuffle);
  document.getElementById('card-reset-btn').addEventListener('click', () => initCardsDeck(true));

  // Панель квиза
  document.getElementById('section-filter').addEventListener('change', applyTrainerSettings);
  document.getElementById('mode-ordered').addEventListener('click', () => setOrderMode('ordered'));
  document.getElementById('mode-shuffle').addEventListener('click', () => setOrderMode('shuffle'));
  document.getElementById('quiz-reset-btn').addEventListener('click', resetCurrentQueue);

  // Пробел переворачивает карточку
  document.addEventListener('keydown', (e) => {
    const cardsView = document.getElementById('view-cards');
    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    const isInteractive = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A';
    if (e.code === 'Space' && !isInteractive && cardsView && !cardsView.classList.contains('is-hidden')) {
      e.preventDefault();
      flipCurrentCard();
    }
  });

  // Клик по заголовку возвращает на главную (Теория)
  const brandHome = document.getElementById('brand-home');
  if (brandHome) {
    const goHome = () => {
      if (typeof switchTab === 'function') switchTab('theory');
      if (typeof switchTheorySubtab === 'function') switchTheorySubtab('theory');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    brandHome.addEventListener('click', goHome);
    brandHome.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goHome();
      }
    });
  }

  // Кнопка «В начало» для теории и практики
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    const updateScrollTopBtn = () => {
      const theoryView = document.getElementById('view-theory');
      const onTheoryTab = theoryView && !theoryView.classList.contains('is-hidden');
      scrollTopBtn.classList.toggle('is-visible', Boolean(onTheoryTab && window.scrollY > 360));
    };
    window.addEventListener('scroll', updateScrollTopBtn, { passive: true });
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => setTimeout(updateScrollTopBtn, 0));
    });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    updateScrollTopBtn();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderTheory();
  renderPracticeGuides();
  syncControlsToState();
  resetQuestionState();
  initCardsDeck(false);
  renderTrainer();
  bindEvents();
});
