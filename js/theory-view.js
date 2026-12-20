// Отрисовка разделов теории и пошаговых разборов задач

function switchTheorySubtab(sub) {
  const theoryDiv = document.getElementById('theory-sections');
  const practiceDiv = document.getElementById('practice-guides-sections');
  const theoryBtn = document.getElementById('subtab-theory');
  const practiceBtn = document.getElementById('subtab-practice');
  const theoryPills = document.getElementById('theory-nav-pills');
  const practicePills = document.getElementById('practice-nav-pills');

  const showPractice = sub === 'practice';

  theoryDiv.classList.toggle('is-hidden', showPractice);
  theoryPills.classList.toggle('is-hidden', showPractice);
  practiceDiv.classList.toggle('is-hidden', !showPractice);
  practicePills.classList.toggle('is-hidden', !showPractice);

  theoryBtn.classList.toggle('is-active-violet', !showPractice);
  practiceBtn.classList.toggle('is-active-teal', showPractice);

  typesetMath(showPractice ? practiceDiv : theoryDiv);
}

function renderTheory() {
  const container = document.getElementById('theory-sections');
  container.innerHTML = THEORY_SECTIONS.map((sec) => `
    <article id="${sec.id}" class="section-card">
      <div class="section-head">
        <div>
          <span class="section-badge">Раздел ${sec.num} · ${sec.badge}</span>
          <h3 class="section-title">${sec.title}</h3>
          <p class="section-summary">${sec.summary}</p>
        </div>
        <div class="section-actions">
          <button class="btn btn-sm btn-soft-indigo" type="button" data-cards-filter="${sec.num}">Карточки</button>
          <button class="btn btn-sm btn-soft-violet" type="button" data-quiz-filter="${sec.num}">Квиз раздела →</button>
        </div>
      </div>

      <div class="cards-grid">
        ${sec.cards.map((card) => `
          <div class="topic-card">
            <div>
              <h4 class="topic-title">${card.heading}</h4>
              <div class="topic-text">${card.text}</div>
            </div>
            ${card.diagram ? `<div class="diagram-box">${card.diagram}</div>` : ''}
            <div class="formula-box">${card.formula}</div>
          </div>
        `).join('')}
      </div>
    </article>
  `).join('');

  typesetMath(container);
}

function renderPracticeGuides() {
  const container = document.getElementById('practice-guides-sections');
  container.innerHTML = PRACTICE_GUIDES.map((sec) => `
    <article id="${sec.id}" class="section-card section-card-practice">
      <div class="section-head">
        <div>
          <span class="section-badge section-badge-teal">Практикум ${sec.num} · ${sec.badge}</span>
          <h3 class="section-title">${sec.title}</h3>
          <p class="section-summary">${sec.summary}</p>
        </div>
        <div class="section-actions">
          <button class="btn btn-sm btn-soft-teal" type="button" data-cards-filter="p${sec.num}">Карточки практики</button>
          <button class="btn btn-sm btn-soft-green" type="button" data-quiz-filter="p${sec.num}">Решать квиз →</button>
        </div>
      </div>

      <div class="cards-grid">
        ${sec.cards.map((card) => `
          <div class="topic-card topic-card-practice">
            <div class="stack-md">
              <h4 class="topic-title">${card.heading}</h4>
              ${card.intro ? `<p class="intro-box"><strong class="accent-violet">Суть простыми словами:</strong> ${card.intro}</p>` : ''}
              ${card.goal ? `<p class="goal-box"><strong class="accent-teal">Цель (к чему идём):</strong> ${card.goal}</p>` : ''}
              <ol class="steps-list">
                ${card.steps.map((step) => `<li>${step}</li>`).join('')}
              </ol>
            </div>

            <div class="stack-md">
              ${card.diagram ? `<div class="diagram-box">${card.diagram}</div>` : ''}
              <div class="formula-box formula-box-teal">${card.formula}</div>
              ${card.legend ? `<p class="legend-box"><strong>Обозначения:</strong> ${card.legend}</p>` : ''}
              ${card.workedExample ? `<div class="worked-example"><div class="worked-title">Пример</div>${card.workedExample}</div>` : ''}
              <p class="tip-box"><strong>Совет:</strong> ${card.example}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </article>
  `).join('');

  typesetMath(container);
}
