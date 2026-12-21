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
  `).join('') + `
    <article id="psec-trig" class="section-card section-card-practice">
      <div class="section-head">
        <div>
          <span class="section-badge section-badge-teal">Справочник · Тригонометрия</span>
          <h3 class="section-title">Таблица тригонометрических функций</h3>
          <p class="section-summary">Значения sin α, cos α, tg α и ctg α для основных углов в градусах и радианах.</p>
        </div>
      </div>
      <div class="trig-table-wrap">
        <table class="trig-table">
          <thead>
            <tr>
              <th rowspan="2" class="trig-corner">Угол</th>
              <th>0°</th>
              <th>30°</th>
              <th>45°</th>
              <th>60°</th>
              <th>90°</th>
              <th>180°</th>
              <th>270°</th>
              <th>360°</th>
            </tr>
            <tr>
              <th>0</th>
              <th><span class="trig-frac"><span>π</span><span>6</span></span></th>
              <th><span class="trig-frac"><span>π</span><span>4</span></span></th>
              <th><span class="trig-frac"><span>π</span><span>3</span></span></th>
              <th><span class="trig-frac"><span>π</span><span>2</span></span></th>
              <th>π</th>
              <th><span class="trig-frac"><span>3π</span><span>2</span></span></th>
              <th>2π</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>sin α</th>
              <td>0</td>
              <td><span class="trig-frac"><span>1</span><span>2</span></span></td>
              <td><span class="trig-frac"><span>√2</span><span>2</span></span></td>
              <td><span class="trig-frac"><span>√3</span><span>2</span></span></td>
              <td>1</td>
              <td>0</td>
              <td>−1</td>
              <td>0</td>
            </tr>
            <tr>
              <th>cos α</th>
              <td>1</td>
              <td><span class="trig-frac"><span>√3</span><span>2</span></span></td>
              <td><span class="trig-frac"><span>√2</span><span>2</span></span></td>
              <td><span class="trig-frac"><span>1</span><span>2</span></span></td>
              <td>0</td>
              <td>−1</td>
              <td>0</td>
              <td>1</td>
            </tr>
            <tr>
              <th>tg α</th>
              <td>0</td>
              <td><span class="trig-frac"><span>√3</span><span>3</span></span></td>
              <td>1</td>
              <td>√3</td>
              <td>—</td>
              <td>0</td>
              <td>—</td>
              <td>0</td>
            </tr>
            <tr>
              <th>ctg α</th>
              <td>—</td>
              <td>√3</td>
              <td>1</td>
              <td><span class="trig-frac"><span>√3</span><span>3</span></span></td>
              <td>0</td>
              <td>—</td>
              <td>0</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>`;

  typesetMath(container);
}
