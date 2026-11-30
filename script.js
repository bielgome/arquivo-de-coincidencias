'use strict';

/* ==========================================================================
   ARQUIVO DE COINCIDENCIAS â script
   Estrutura:
   1. Dados do arquivo
   2. Utilitarios
   3. Render: observacoes, museu, documentos, faixas, estrelas
   4. MÃ¡quina de coincidÃªncias
   5. ConstelaÃ§Ã£o
   6. Entrada (folha de abertura), Ã­ndice, cabeÃ§alho/progresso
   7. Modal de documentos
   8. Selo + observaÃ§Ã£o secreta
   9. InicializaÃ§Ã£o
   ========================================================================== */

const $ = (sel, ctx) => (ctx || document).querySelector(sel);
const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Estruturas de dados ---------------------------------------------------- */

const DATA = {
  observations: [
    {
      id: '001',
      text: 'Algumas conversas nÃ£o precisam de um assunto interessante para serem boas.',
      note: 'O assunto era qualquer coisa. O tempo, no entanto, pareceu organizado de outro jeito.'
    },
    {
      id: '002',
      text: 'Ã curioso como certas presenÃ§as acabam se tornando parte da rotina sem nunca terem sido planejadas.',
      note: 'NÃ£o houve convite, nem horÃ¡rio. Em algum ponto, o dia passou a contar com aquilo.'
    },
    {
      id: '003',
      text: 'Talvez os dias comuns sejam apenas dias especiais que ainda nÃ£o perceberam que sÃ£o.',
      note: 'Nada aconteceu. Ã possÃ­vel que seja exatamente isso que se guarda.'
    },
    {
      id: '004',
      text: 'Algumas pessoas conseguem transformar uma reclamaÃ§Ã£o em uma lembranÃ§a.',
      note: 'Era sÃ³ um incÃ´modo pequeno. Depois de algum tempo, virou o motivo de uma risada.'
    },
    {
      id: '005',
      text: 'Nem sempre percebemos quando algo comeÃ§a a fazer falta.',
      note: 'A ausÃªncia nÃ£o faz barulho. Ela aparece na hora em que o hÃ¡bito jÃ¡ nÃ£o encontra o que procurava.'
    },
    {
      id: '006',
      text: 'Existem detalhes que sÃ³ parecem pequenos atÃ© serem lembrados.',
      note: 'Um detalhe isolado nÃ£o explica nada. Dois detalhes, lado a lado, comeÃ§am a sugerir alguma coisa.'
    }
  ],

  exhibits: [
    {
      id: '001',
      title: 'Uma conversa sem assunto',
      text: 'NÃ£o possuÃ­a nada de extraordinÃ¡rio. Talvez por isso tenha sido tÃ£o fÃ¡cil lembrar.',
      figure: 'one',
      details: [
        ['Material', 'Tempo nÃ£o medido'],
        ['ProcedÃªncia', 'Sem registro'],
        ['DimensÃ£o', 'VariÃ¡vel'],
        ['ObservaÃ§Ã£o', 'O objeto pareceu maior depois que deixou de acontecer.']
      ]
    },
    {
      id: '002',
      title: 'Uma reclamaÃ§Ã£o inesperada',
      text: 'Um acontecimento aparentemente insignificante que, por algum motivo, acabou se tornando parte de uma lembranÃ§a.',
      figure: 'two',
      details: [
        ['Material', 'RuÃ­do cotidiano'],
        ['ProcedÃªncia', 'Desvio de rotina'],
        ['DimensÃ£o', 'Pequena'],
        ['ObservaÃ§Ã£o', 'Nem toda interrupÃ§Ã£o Ã© um prejuÃ­zo.']
      ]
    },
    {
      id: '003',
      title: 'Um dia comum',
      text: 'NÃ£o havia nada de especial naquele dia. Pelo menos, nÃ£o parecia haver.',
      figure: 'three',
      details: [
        ['Material', 'Horas sem anotaÃ§Ã£o'],
        ['ProcedÃªncia', 'CalendÃ¡rio'],
        ['DimensÃ£o', '24 horas'],
        ['ObservaÃ§Ã£o', 'Permaneceu exposto por engano.']
      ]
    },
    {
      id: '004',
      title: 'Uma presenÃ§a familiar',
      text: 'Ãs vezes, a familiaridade aparece antes mesmo de percebermos que ela existe.',
      figure: 'four',
      details: [
        ['Material', 'RepetiÃ§Ã£o'],
        ['ProcedÃªncia', 'Familiaridade'],
        ['DimensÃ£o', 'NÃ£o determinada'],
        ['ObservaÃ§Ã£o', 'A familiaridade nÃ£o pede permissÃ£o para chegar.']
      ]
    }
  ],

  documents: [
    {
      id: '007',
      title: 'Sobre a rotina',
      category: 'Cotidiano',
      stamp: 'Arquivo',
      local: 'Caixa 03 Â· Pasta 12',
      body: [
        'Ã estranho como algumas coisas comeÃ§am a fazer parte dos nossos dias sem que exista um momento exato em que isso aconteceu.',
        'O registro nÃ£o indica data de inÃ­cio. Apenas descreve o intervalo em que algo passou a ser esperado.'
      ],
      foot: 'Documento preservado Â· sem revisÃ£o'
    },
    {
      id: '012',
      title: 'Sobre lembranÃ§as',
      category: 'MemÃ³ria',
      stamp: 'Arquivo',
      local: 'Caixa 04 Â· Pasta 02',
      body: [
        'Talvez a memÃ³ria nÃ£o escolha os momentos mais importantes, mas aqueles que conseguiram significar alguma coisa.',
        'A ordem dos fatos nÃ£o foi confirmada. O arquivo mantÃ©m a versÃ£o que permaneceu.'
      ],
      foot: 'Documento preservado Â· sem revisÃ£o'
    },
    {
      id: '019',
      title: 'Sobre o acaso',
      category: 'Acaso',
      stamp: 'Acaso',
      local: 'Caixa 01 Â· Pasta 07',
      body: [
        'Nem tudo precisa de uma explicaÃ§Ã£o imediata.',
        'Nenhuma explicaÃ§Ã£o foi anexada a este documento.'
      ],
      foot: 'Documento fechado Â· sem anexos'
    },
    {
      id: '023',
      title: 'Registro incompleto',
      category: 'Incompleto',
      stamp: 'Incompleto',
      local: 'Caixa 09 Â· Pasta 19',
      body: [
        'Algumas observaÃ§Ãµes permanecem sem conclusÃ£o.',
        'A pÃ¡gina seguinte encontra-se em branco. NÃ£o hÃ¡ registro de ter sido rasurada.'
      ],
      foot: 'Documento interrompido'
    },
    {
      blank: true,
      id: '000',
      title: 'Documento sem nÃºmero',
      category: 'Sem registro',
      stamp: 'Em branco',
      body: [],
      lines: [
        'Toda coincidÃªncia precisa de pelo menos duas coisas para acontecer.',
        'Este registro foi mantido em branco de propÃ³sito.',
        'O arquivo tambÃ©m guarda o que nÃ£o foi dito.'
      ]
    }
  ],

  machine: {
    logs: [
      'Lendo registros 001 a 006...',
      'Inicializando observaÃ§Ãµes...',
      'Comparando acontecimentos...',
      'Procurando padrÃµes...',
      'Analisando pequenas coincidÃªncias...',
      'Revisando dados inconclusivos...'
    ],
    quote: 'Algumas coincidÃªncias parecem importantes demais para serem ignoradas.',
    notes: [
      'PadrÃ£o detectado: o intervalo entre as anÃ¡lises se tornou menor que o entre os acontecimentos.',
      'A unidade passou a registrar a frequÃªncia das execuÃ§Ãµes. O mÃ©todo continua incompleto.'
    ]
  },

  tracks: [
    {
      id: '01',
      title: 'Conversas aleatÃ³rias',
      cover: 'one',
      text: 'NÃ£o havia pauta. Ainda assim, o tempo passou de um jeito que valeu a pena anotar.',
      note: 'Leitura conceitual Â· sem reproduÃ§Ã£o'
    },
    {
      id: '02',
      title: 'Dias comuns',
      cover: 'two',
      text: 'A maioria dos dias nÃ£o serÃ¡ lembrada. Alguns serÃ£o, e nÃ£o necessariamente os mais movimentados.',
      note: 'Leitura conceitual Â· sem reproduÃ§Ã£o'
    },
    {
      id: '03',
      title: 'Pequenos detalhes',
      cover: 'three',
      text: 'Uma frase repetida, um horÃ¡rio, uma pausa antes de responder. O arquivo nÃ£o sabe o que fazer com isso, entÃ£o guarda.',
      note: 'Leitura conceitual Â· sem reproduÃ§Ã£o'
    },
    {
      id: '04',
      title: 'LembranÃ§as inesperadas',
      cover: 'four',
      text: 'Certas lembranÃ§as chegam sem aviso, geralmente quando a atenÃ§Ã£o estÃ¡ em outro lugar.',
      note: 'Leitura conceitual Â· sem reproduÃ§Ã£o'
    },
    {
      id: '05',
      title: 'FrequÃªncia desconhecida',
      cover: 'five',
      text: 'HÃ¡ momentos que nÃ£o se encaixam em nenhuma categoria anterior. Esta faixa permanece em aberto.',
      note: 'Leitura conceitual Â· sem reproduÃ§Ã£o'
    }
  ],

  stars: [
    { id: '01', x: 16, y: 68, phrase: 'Algumas coisas sÃ³ fazem sentido depois.' },
    { id: '02', x: 30, y: 39.5, phrase: 'Nem toda ausÃªncia Ã© percebida imediatamente.' },
    { id: '03', x: 47.2, y: 27.7, phrase: 'Existem encontros que parecem simples demais para serem lembrados.' },
    { id: '04', x: 65, y: 41.6, phrase: 'Talvez o acaso seja apenas uma explicaÃ§Ã£o incompleta.' },
    { id: '05', x: 79, y: 70.6, phrase: 'Algumas coisas nÃ£o precisam ser nomeadas.' },
    { id: '00', hidden: true, x: 86.5, y: 18.8, phrase: 'O arquivo tambÃ©m guarda o que nÃ£o foi anotado.' }
  ]
};

const MACHINE_BUTTONS = ['Iniciar anÃ¡lise', 'Realizar nova anÃ¡lise'];

/* 2. UtilitÃ¡rios ------------------------------------------------------------ */

const wait = (ms) => new Promise((res) => window.setTimeout(res, prefersReduced ? 20 : ms));
const pad2 = (n) => String(n).padStart(2, '0');

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 76;
  window.scrollTo({ top: top, behavior: prefersReduced ? 'auto' : 'smooth' });
}

/* 3. Render â observaÃ§Ãµes ---------------------------------------------------- */

const obsGrid = $('#obsGrid');

DATA.observations.forEach((obs, i) => {
  const moreId = 'obsMore-' + obs.id;
  const card = document.createElement('article');
  card.className = 'obs-card reveal';
  card.style.setProperty('--d', (Math.min(i * 70, 350) / 1000) + 's');

  const trigger = document.createElement('button');
  trigger.className = 'obs-card__trigger';
  trigger.type = 'button';
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-controls', moreId);
  const no = document.createElement('span');
  no.className = 'obs-card__no';
  no.textContent = 'ObservaÃ§Ã£o ' + obs.id;
  const quote = document.createElement('span');
  quote.className = 'obs-card__quote';
  quote.textContent = obs.text;
  const action = document.createElement('span');
  action.className = 'obs-card__action';
  action.innerHTML = 'Abrir anotaÃ§Ã£o' + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16M6 12l6 6 6-6" stroke="currentColor" stroke-width="1.2"/></svg>';
  trigger.append(no, quote, action);
  card.append(trigger);

  const more = document.createElement('div');
  more.className = 'obs-card__more';
  more.id = moreId;
  more.setAttribute('aria-hidden', 'true');
  const inner = document.createElement('div');
  inner.className = 'obs-card__more-inner';
  const note = document.createElement('p');
  note.textContent = obs.note;
  inner.appendChild(note);
  more.appendChild(inner);
  card.append(more);

  obsGrid.appendChild(card);
});

/* 3b. Render â museu --------------------------------------------------------- */

const museumGrid = $('#museumGrid');

DATA.exhibits.forEach((ex) => {
  const article = document.createElement('article');
  article.className = 'exhibit reveal';
  article.style.setProperty('--d', '0.05s');

  const index = document.createElement('p');
  index.className = 'exhibit__index';
  index.textContent = 'Objeto ' + ex.id;

  const title = document.createElement('h3');
  title.className = 'exhibit__title';
  title.textContent = ex.title;

  const text = document.createElement('p');
  text.className = 'exhibit__text';
  text.textContent = ex.text;

  const toggle = document.createElement('button');
  toggle.className = 'link-btn exhibit__toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'exMore-' + ex.id);
  toggle.innerHTML = 'Ver etiqueta' + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16M6 12l6 6 6-6" stroke="currentColor" stroke-width="1.2"/></svg>';

  const more = document.createElement('div');
  more.className = 'exhibit__more';
  more.id = 'exMore-' + ex.id;
  more.setAttribute('aria-hidden', 'true');
  const moreInner = document.createElement('div');
  moreInner.className = 'exhibit__more-inner';
  const dl = document.createElement('dl');
  ex.details.forEach(([dt, dd]) => {
    const row = document.createElement('div');
    const d = document.createElement('dt');
    const v = document.createElement('dd');
    d.textContent = dt;
    v.textContent = dd;
    row.append(d, v);
    dl.appendChild(row);
  });
  moreInner.appendChild(dl);
  more.appendChild(moreInner);

  const figure = document.createElement('div');
  figure.className = 'exhibit__figure exhibit__figure--' + ex.figure;
  figure.setAttribute('aria-hidden', 'true');

  article.append(index, title, text, toggle, more, figure);
  museumGrid.appendChild(article);
});

/* 3c. Render â documentos --------------------------------------------------- */

const docsList = $('#docsList');

function docRowHTML(doc) {
  const blank = !!doc.blank;
  const no = blank ? 'â' : doc.id;
  const title = blank ? 'Documento sem nÃºmero' : doc.title;
  const cat = doc.category;
  const stamp = doc.stamp;
  const classes = 'doc-row' + (blank ? ' doc-row--blank' : '');
  const titleHTML = blank ? '<em>' + title + '</em>' : '<span>' + title + '<small>' + doc.local + '</small></span>';
  const catHTML = blank ? 'Sem registro' : cat;
  const stampHTML = blank ? 'Em branco' : stamp;
  const footText = blank ? 'Registro em aberto' : doc.foot;

  return '' +
    '<button class="' + classes + '" type="button" data-doc-id="' + doc.id + '"' + (blank ? ' aria-label="Documento em branco"' : '') + '>' +
      '<span class="doc-row__no">' + no + '</span>' +
      '<span class="doc-row__title">' + titleHTML + '</span>' +
      '<span class="doc-row__cat">' + catHTML + '</span>' +
      '<span class="doc-row__stamp">' + stampHTML + '</span>' +
      '<span class="doc-row__arrow" aria-hidden="true"></span>' +
    '</button>\n';
}

DATA.documents.forEach((doc) => { docsList.insertAdjacentHTML('beforeend', docRowHTML(doc)); });

/* 3d. Render â faixas -------------------------------------------------------- */

const tracksList = $('#tracksList');

DATA.tracks.forEach((tr) => {
  const n = tr.id;
  const article = document.createElement('article');
  article.className = 'track reveal';

  const head = document.createElement('button');
  head.className = 'track__head';
  head.type = 'button';
  head.id = 'trackHead-' + n;
  head.setAttribute('aria-expanded', 'false');
  head.setAttribute('aria-controls', 'trackBody-' + n);

  const no = document.createElement('span');
  no.className = 'track__no';
  no.textContent = n;

  const cover = document.createElement('span');
  cover.className = 'track__cover track__cover--' + tr.cover;
  cover.setAttribute('aria-hidden', 'true');

  const title = document.createElement('span');
  title.className = 'track__title';
  title.textContent = tr.title;

  const meta = document.createElement('span');
  meta.className = 'track__meta';
  meta.textContent = 'Faixa ' + n;

  const open = document.createElement('span');
  open.className = 'track__open';
  open.setAttribute('aria-hidden', 'true');

  head.append(no, cover, title, meta, open);

  const body = document.createElement('div');
  body.className = 'track__body';
  body.id = 'trackBody-' + n;
  body.setAttribute('aria-hidden', 'true');

  const bodyInner = document.createElement('div');
  bodyInner.className = 'track__body-inner';
  const bodyContent = document.createElement('div');
  bodyContent.className = 'track__body-content';
  const p = document.createElement('p');
  p.textContent = tr.text;
  const note = document.createElement('span');
  note.className = 'track__note';
  note.textContent = tr.note;
  bodyContent.append(p, note);
  bodyInner.appendChild(bodyContent);
  body.appendChild(bodyInner);

  article.append(head, body);
  tracksList.appendChild(article);
});

/* 3e. Render â constelaÃ§Ã£o (estrelas) --------------------------------------- */

const skyStars = $('#skyStars');
const skyLines = $('#skyLines');
const skyEcho = $('#skyEcho');
const starCountEl = $('#starCount');
const starLabelEl = $('#starLabel');
const starPhraseEl = $('#starPhrase');
const skyFinalEl = $('#skyFinal');

const stars = DATA.stars.map((s) => ({ ...s }));

function buildStars() {
  stars.forEach((star) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'star' + (star.hidden ? ' star--hidden' : '') + (star.read ? ' is-read' : '');
    btn.dataset.starId = star.id;
    btn.style.left = star.x + '%';
    btn.style.top = star.y + '%';
    btn.setAttribute('aria-label', star.hidden ? 'Estrela nÃ£o catalogada' : 'Estrela ' + star.id);
    const dot = document.createElement('span');
    dot.className = 'star__dot';
    btn.appendChild(dot);
    skyStars.appendChild(btn);
  });
}

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildStarDust() {
  const g = document.getElementById('skyDust');
  const rnd = mulberry32(20260929);
  for (let i = 0; i < 90; i++) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', (rnd() * 1000).toFixed(1));
    c.setAttribute('cy', (rnd() * 620).toFixed(1));
    c.setAttribute('r', (0.4 + rnd() * 1.1).toFixed(2));
    c.setAttribute('fill', '#F3EBDD');
    c.setAttribute('opacity', (0.12 + rnd() * 0.4).toFixed(2));
    g.appendChild(c);
  }
}

/* 4. MÃ¡quina de coincidÃªncias ------------------------------------------------ */

const machineEl = $('#terminal');
const machineLog = $('#machineLog');
const machineIdle = $('#machineIdle');
const machineProgress = $('#machineProgress');
const machineResult = $('#machineResult');
const machineVerdict = $('#machineVerdict');
const machineNote = $('#machineNote');
const machineStatusEl = $('#machineStatus');
const machineCounter = $('#machineCounter');
const machineStartBtn = $('#machineStart');
let machineRunning = false;
let machineRunCount = 0;

async function runAnalysis() {
  if (machineRunning) return;
  machineRunning = true;
  machineRunCount += 1;
  const run = machineRunCount;

  const lines = DATA.machine.logs.slice();
  if (run >= 3) lines.splice(4, 0, 'Comparando anÃ¡lises anteriores...');

  machineIdle.hidden = true;
  machineLog.innerHTML = '';
  machineStartBtn.disabled = true;
  machineStartBtn.querySelector('span').textContent = MACHINE_BUTTONS[Math.min(run - 1, 1)];
  machineStatusEl.textContent = 'Analisando o acaso';
  machineCounter.textContent = 'N.Âº ' + pad2(run);
  machineEl.classList.add('is-running');

  for (let i = 0; i < lines.length; i++) {
    await wait(420);
    const line = document.createElement('p');
    line.className = 'terminal__log-line';
    const no = document.createElement('span');
    no.className = 'terminal__log-no';
    no.textContent = pad2(i + 1);
    const tx = document.createElement('span');
    tx.className = 'terminal__log-text';
    tx.textContent = lines[i];
    line.append(no, tx);
    machineLog.appendChild(line);
    machineLog.scrollTop = machineLog.scrollHeight;
    const pct = Math.round(((i + 1) / lines.length) * 100);
    machineProgress.style.width = pct + '%';
    $('#dialValue').textContent = pad2(pct);
  }

  await wait(480);
  machineProgress.style.width = '100%';
  machineResult.hidden = false;
  machineStatusEl.textContent = 'AnÃ¡lise concluÃ­da';

  const unusual = run >= 3;
  machineVerdict.textContent = unusual ? 'em observaÃ§Ã£o.' : 'inconclusivo.';
  machineNote.hidden = !unusual;
  if (unusual) machineNote.textContent = DATA.machine.notes[Math.min(run - 3, DATA.machine.notes.length - 1)];

  machineEl.classList.remove('is-running');
  machineStartBtn.disabled = false;
  machineStartBtn.querySelector('span').textContent = MACHINE_BUTTONS[1];
}

/* 5. ConstelaÃ§Ã£o ------------------------------------------------------------ */

let readOrder = [];
let drawnLines = [];
const MAIN_STAR_COUNT = DATA.stars.filter((s) => !s.hidden).length;
let constellationDone = false;

function starCoords(star) { return { x: star.x * 10, y: star.y * 6.2 }; }

function drawLine(from, to) {
  const { x: x1, y: y1 } = starCoords(from);
  const { x: x2, y: y2 } = starCoords(to);
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', x1);
  line.setAttribute('y1', y1);
  line.setAttribute('x2', x2);
  line.setAttribute('y2', y2);
  const len = Math.hypot(x2 - x1, y2 - y1) || 0.01;
  line.setAttribute('stroke-dasharray', len);
  line.setAttribute('stroke-dashoffset', len);
  skyLines.appendChild(line);
  drawnLines.push(line);
  if (prefersReduced) { line.setAttribute('stroke-dashoffset', '0'); return; }
  const start = window.performance.now();
  const dur = 1400;
  function tick(t) {
    const p = Math.min(1, (t - start) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    line.setAttribute('stroke-dashoffset', String(len * (1 - e)));
    if (p < 1) window.requestAnimationFrame(tick);
    else line.setAttribute('stroke-dashoffset', '0');
  }
  window.requestAnimationFrame(tick);
}

function completeConstellation() {
  if (constellationDone) return;
  constellationDone = true;
  drawnLines.forEach((line) => {
    const echo = line.cloneNode(true);
    echo.setAttribute('y1', Number(echo.getAttribute('y1')) + 12);
    echo.setAttribute('y2', Number(echo.getAttribute('y2')) + 12);
    echo.setAttribute('opacity', '0.12');
    skyEcho.appendChild(echo);
  });
  skyFinalEl.hidden = false;
  skyFinalEl.classList.add('is-visible');
}

function readStar(star) {
  if (star.read) return;
  star.read = true;

  const btn = skyStars.querySelector('.star[data-star-id="' + star.id + '"]');
  if (btn) btn.classList.add('is-read');

  if (star.hidden) { showStarPhrase(star); return; }

  readOrder.push(star);
  if (readOrder.length > 1) drawLine(readOrder[readOrder.length - 2], star);

  const readMain = readOrder.filter((s) => !s.hidden);
  starCountEl.textContent = pad2(readMain.length);
  if (readMain.length === MAIN_STAR_COUNT) completeConstellation();
}

function showStarPhrase(star) {
  starLabelEl.textContent = star.hidden ? 'Leitura nÃ£o catalogada' : 'Leitura ' + star.id;
  starPhraseEl.textContent = star.phrase;
  starPhraseEl.classList.add('is-swapping');
  void starPhraseEl.offsetWidth;
  starPhraseEl.classList.remove('is-swapping');
}

/* 6. Entrada â folha de abertura ------------------------------------------ */

const entryCover = $('#entryCover');
const entryHeading = $('#observacoes .section-head');
let entering = false;

function enterArchive() {
  if (entering) return;
  entering = true;
  if (prefersReduced) { scrollToSection('observacoes'); entering = false; return; }
  entryCover.hidden = false;
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => { entryCover.classList.add('is-active'); });
  window.setTimeout(() => scrollToSection('observacoes'), 340);
  window.setTimeout(() => {
    entryCover.hidden = true;
    entryCover.classList.remove('is-active');
    document.body.classList.remove('is-locked');
    entering = false;
    if (entryHeading) { entryHeading.setAttribute('tabindex', '-1'); entryHeading.focus({ preventScroll: true }); }
  }, 1450);
}

$('#exploreBtn').addEventListener('click', enterArchive);

/* 7. Ãndice --------------------------------------------------------------- */

const indexOverlay = $('#indexOverlay');
const indexToggle = $('#indexToggle');
const indexClose = $('#indexClose');
let lastFocusedForIndex = null;

function indexFocusables() {
  return Array.from(indexOverlay.querySelectorAll('a[href], button:not([disabled])'));
}

function openIndex() {
  lastFocusedForIndex = document.activeElement;
  indexOverlay.classList.add('is-open');
  indexOverlay.setAttribute('aria-hidden', 'false');
  indexToggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('is-locked');
  window.setTimeout(() => { const first = indexFocusables()[0]; if (first) first.focus(); }, 60);
}

function closeIndex() {
  indexOverlay.classList.remove('is-open');
  indexOverlay.setAttribute('aria-hidden', 'true');
  indexToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('is-locked');
  window.setTimeout(() => { if (lastFocusedForIndex) lastFocusedForIndex.focus(); lastFocusedForIndex = null; }, 500);
}

indexToggle.addEventListener('click', () => {
  if (indexOverlay.classList.contains('is-open')) closeIndex(); else openIndex();
});
indexClose.addEventListener('click', closeIndex);

/* 8. CabeÃ§alho, progresso e marker de seÃ§Ã£o --------------------------------- */

const header = $('#siteHeader');
const progressBar = $('#progressBar');
const sectionMarker = $('#sectionMarker');
const toTop = $('#toTop');

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 30);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
  progressBar.style.width = pct + '%';
  if (toTop) toTop.classList.toggle('is-visible', y > 700);
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

const sections = Array.from(document.querySelectorAll('main section[id]'));
const markerIO = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    sectionMarker.innerHTML = '';
    const num = document.createElement('span');
    num.textContent = el.getAttribute('data-section') || '00';
    const line = document.createElement('i');
    const label = document.createElement('b');
    label.textContent = el.getAttribute('data-title') || '';
    sectionMarker.append(num, line, label);
    sectionMarker.classList.toggle('is-dark', el.getAttribute('data-theme') === 'dark');
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
sections.forEach((s) => markerIO.observe(s));

/* 9. Reveal via Intersection Observer -------------------------------------- */

const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

function armReveals() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  els.forEach((el, i) => {
    if (el.style.getPropertyValue('--d')) return;
    const delay = i < 8 ? i * 70 : Math.min(350, ((i % 8) * 70 + 300));
    el.style.setProperty('--d', (delay / 1000) + 's');
  });
  els.forEach((el) => revealIO.observe(el));
}

/* 10. Selo + observaÃ§Ã£o secreta -------------------------------------------- */

const seal = $('#archiveSeal');
const sealTicks = $('#sealTicks');
const secretSlip = $('#secretSlip');
const secretClose = $('#secretClose');
const SECRET_CLICKS = 5;
let sealClicks = 0;
let secretShown = false;

function showSecret() { secretShown = true; secretSlip.hidden = false; }
function hideSecret() { secretSlip.hidden = true; }

function onSealClick() {
  if (secretShown) { hideSecret(); return; }
  sealClicks += 1;
  seal.setAttribute('aria-label', 'Selo do arquivo. Marca ' + sealClicks + ' de ' + SECRET_CLICKS + '.');
  if (sealClicks <= SECRET_CLICKS) {
    const tick = sealTicks.querySelectorAll('i')[sealClicks - 1];
    if (tick) tick.classList.add('is-on');
  }
  if (sealClicks >= SECRET_CLICKS) showSecret();
}

seal.addEventListener('click', onSealClick);
secretClose.addEventListener('click', hideSecret);
secretSlip.addEventListener('click', (e) => { if (e.target.closest('.secret-slip__close')) hideSecret(); });

/* 11. InicializaÃ§Ã£o --------------------------------------------------------- */

function init() {
  buildStars();
  buildStarDust();
  armReveals();

  /* InteraÃ§Ãµes â observaÃ§Ãµes */
  obsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.obs-card');
    if (!card) return;
    const btn = card.querySelector('.obs-card__trigger');
    const more = card.querySelector('.obs-card__more');
    if (!btn || !more) return;
    const open = card.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
    more.setAttribute('aria-hidden', String(!open));
  });

  /* InteraÃ§Ãµes â museu */
  museumGrid.addEventListener('click', (e) => {
    const exhibit = e.target.closest('.exhibit');
    if (!exhibit) return;
    const btn = exhibit.querySelector('.exhibit__toggle');
    const more = exhibit.querySelector('.exhibit__more');
    if (!btn || !more) return;
    const open = exhibit.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
    more.setAttribute('aria-hidden', String(!open));
  });

  /* InteraÃ§Ãµes â faixas */
  tracksList.addEventListener('click', (e) => {
    const track = e.target.closest('.track');
    if (!track) return;
    const head = track.querySelector('.track__head');
    const body = track.querySelector('.track__body');
    if (!head || !body) return;
    const open = track.classList.toggle('is-open');
    head.setAttribute('aria-expanded', String(open));
    body.setAttribute('aria-hidden', String(!open));
  });

  /* InteraÃ§Ãµes â documentos */
  const docModal = $('#docModal');
  let lastDocFocus = null;

  function closeDoc() {
    const prev = lastDocFocus;
    docModal.classList.remove('is-open');
    docModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    window.setTimeout(() => { if (prev) prev.focus(); lastDocFocus = null; }, 450);
  }

  function openDoc(id) {
    const doc = DATA.documents.find((d) => d.id === id);
    if (!doc) return;
    $('#docTitle').textContent = doc.title;
    $('#docNo').textContent = 'N.Âº ' + doc.id;
    $('#docCat').textContent = 'Categoria Â· ' + doc.category;
    $('#docStamp').textContent = doc.stamp;
    $('#docFoot').textContent = doc.foot;

    const body = $('#docBody');
    body.innerHTML = '';
    body.classList.remove('paper__body--blank');

    if (doc.blank) {
      const sheet = document.createElement('button');
      sheet.type = 'button';
      sheet.className = 'blank-sheet';
      sheet.setAttribute('aria-label', 'Documento em branco. Toque para revelar o conteÃºdo.');
      const hint = document.createElement('span');
      hint.className = 'blank-sheet__hint';
      hint.textContent = 'Este registro nÃ£o estÃ¡ completo.';
      const lines = document.createElement('div');
      lines.className = 'blank-sheet__lines';
      doc.lines.forEach((text) => {
        const line = document.createElement('p');
        line.className = 'blank-sheet__line';
        line.textContent = text;
        lines.appendChild(line);
      });
      const caret = document.createElement('span');
      caret.className = 'blank-sheet__caret';
      caret.setAttribute('aria-hidden', 'true');
      sheet.append(hint, lines, caret);
      sheet.addEventListener('click', () => {
        const lns = Array.from(sheet.querySelectorAll('.blank-sheet__line'));
        const next = lns.find((l) => !l.classList.contains('is-shown'));
        if (next) next.classList.add('is-shown');
      });
      sheet.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sheet.click(); }
      });
      body.appendChild(sheet);
    } else {
      doc.body.forEach((p) => {
        const para = document.createElement('p');
        para.textContent = p;
        body.appendChild(para);
      });
    }

    lastDocFocus = document.activeElement;
    docModal.classList.add('is-open');
    docModal.removeAttribute('aria-hidden');
    document.body.classList.add('is-locked');
    window.setTimeout(() => { $('#docModal .paper__foot .link-btn').focus(); }, 60);
  }

  const docCloseBtn = $('#docModal .paper__foot .link-btn');
  const docBackdrop = $('#docModal .modal__backdrop');

  function closeDoc() {
    const prev = lastDocFocus;
    docModal.classList.remove('is-open');
    docModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    window.setTimeout(() => { if (prev) prev.focus(); lastDocFocus = null; }, 450);
  }

  docCloseBtn.addEventListener('click', closeDoc);
  docBackdrop.addEventListener('click', closeDoc);
  docModal.addEventListener('click', (e) => { if (e.target.closest('[data-doc-close]')) closeDoc(); });
  docModal.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDoc(); });
  docsList.addEventListener('click', (e) => {
    const row = e.target.closest('.doc-row');
    if (!row) return;
    openDoc(row.getAttribute('data-doc-id'));
  });

  /* ConstelaÃ§Ã£o */
  skyStars.addEventListener('click', (e) => {
    const starEl = e.target.closest('.star');
    if (!starEl) return;
    const star = stars.find((s) => s.id === starEl.dataset.starId);
    if (star) readStar(star);
  });

  /* MÃ¡quina */
  machineStartBtn.addEventListener('click', runAnalysis);

  /* BotÃ£o de retorno ao inÃ­cio */
  if (toTop) toTop.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }); });

  /* Teclas globais */
  document.addEventListener('keydown', (e) => {
    if (indexOverlay.classList.contains('is-open') && e.key === 'Escape') closeIndex();
    if (docModal.classList.contains('is-open') && e.key === 'Escape') closeDoc();
  });
}

init();
