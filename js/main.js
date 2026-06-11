/**
 * AgroFuturo — Agrinho 2026
 * main.js — Navegação, animações, contador, abas, quiz, barra de
 *            acessibilidade (tema escuro/claro + tamanho de fonte),
 *            barra de progresso de leitura e efeitos visuais de atenção.
 */

/* ── NAVEGAÇÃO RESPONSIVA ─────────────────────────────────── */
(function initNav() {
  var header   = document.getElementById('header');
  var toggle   = document.getElementById('navToggle');
  var menu     = document.getElementById('navMenu');
  var navLinks = document.querySelectorAll('.nav__link');

  if (!header || !toggle || !menu) return;

  window.addEventListener('scroll', function () {
    header.classList.toggle('header--scrolled', window.scrollY > 20);
  }, { passive: true });

  toggle.addEventListener('click', function () {
    var isOpen = menu.classList.toggle('nav__menu--open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu de navegação');
  });

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('nav__menu--open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu de navegação');
    });
  });

  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) {
      menu.classList.remove('nav__menu--open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  var sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', function () {
    var current = '';
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 140) {
        current = sec.id;
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle(
        'nav__link--active',
        link.getAttribute('href') === '#' + current
      );
    });
  }, { passive: true });
})();

/* ── ANIMAÇÕES DE ENTRADA (Intersection Observer) ─────────── */
(function initReveal() {
  var targets = document.querySelectorAll(
    '.card, .stat, .future-card, .timeline__item, .practice, .balance__side, .cta-box'
  );

  targets.forEach(function (el) { el.classList.add('reveal'); });

  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('reveal--visible'); });
    return;
  }

  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(function (el) { obs.observe(el); });
})();

/* ── CONTADORES ANIMADOS ──────────────────────────────────── */
(function initCounters() {
  var counters = document.querySelectorAll('.js-counter');
  if (!counters.length) return;

  var started = false;

  function animateCounter(el) {
    var target   = parseInt(el.getAttribute('data-target'), 10);
    var prefix   = el.getAttribute('data-prefix') || '';
    var suffix   = el.getAttribute('data-suffix') || '';
    var duration = 1800;
    var start    = performance.now();

    function step(now) {
      var elapsed  = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var ease     = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + Math.floor(ease * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = prefix + target + suffix;
    }
    requestAnimationFrame(step);
  }

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  var statsGrid = document.getElementById('statsGrid');
  if (!statsGrid) return;

  var statsObs = new IntersectionObserver(function (entries) {
    if (started) return;
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        started = true;
        counters.forEach(animateCounter);
        statsObs.disconnect();
      }
    });
  }, { threshold: 0.3 });

  statsObs.observe(statsGrid);
})();

/* ── ABAS (TABS) ──────────────────────────────────────────── */
(function initTabs() {
  var tabButtons = document.querySelectorAll('.tab-btn');
  var tabPanels  = document.querySelectorAll('.tab-panel');

  if (!tabButtons.length) return;

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = 'panel-' + btn.getAttribute('data-tab');

      tabButtons.forEach(function (b) {
        b.classList.remove('tab-btn--active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('tab-btn--active');
      btn.setAttribute('aria-selected', 'true');

      tabPanels.forEach(function (panel) {
        panel.classList.toggle('tab-panel--hidden', panel.id !== targetId);
      });
    });

    btn.addEventListener('keydown', function (e) {
      var btns = Array.from(tabButtons);
      var idx  = btns.indexOf(btn);
      if (e.key === 'ArrowRight') {
        btns[(idx + 1) % btns.length].focus();
        btns[(idx + 1) % btns.length].click();
      } else if (e.key === 'ArrowLeft') {
        btns[(idx - 1 + btns.length) % btns.length].focus();
        btns[(idx - 1 + btns.length) % btns.length].click();
      }
    });
  });
})();

/* ── QUIZ INTERATIVO ──────────────────────────────────────── */
(function initQuiz() {
  var perguntas = [
    {
      texto: 'Qual prática agrícola combina lavoura, pecuária e floresta na mesma área?',
      opcoes: ['Monocultura intensiva', 'ILPF — Integração Lavoura-Pecuária-Floresta', 'Agricultura hidropônica', 'Coivara tradicional'],
      correta: 1,
      feedback: 'O sistema ILPF integra lavoura, pecuária e floresta, aumentando a produtividade e sequestando carbono!'
    },
    {
      texto: 'Qual porcentagem aproximada do PIB brasileiro o agronegócio representa?',
      opcoes: ['5%', '12%', '24%', '45%'],
      correta: 2,
      feedback: 'O agronegócio representa cerca de 24% do PIB e é um dos pilares da economia nacional.'
    },
    {
      texto: 'O plantio direto é uma prática sustentável porque:',
      opcoes: [
        'Usa mais agrotóxicos que o convencional',
        'Revira o solo a cada safra para oxigenação',
        'Preserva a estrutura do solo e a matéria orgânica',
        'Elimina a necessidade de irrigação'
      ],
      correta: 2,
      feedback: 'Ao não revolver o solo, o plantio direto preserva a matéria orgânica, reduz a erosão e sequestra carbono.'
    },
    {
      texto: 'A irrigação inteligente com sensores pode economizar até quanto de água?',
      opcoes: ['10%', '25%', '50%', '80%'],
      correta: 2,
      feedback: 'Sistemas inteligentes com sensores de umidade podem economizar até 50% de água sem reduzir a produção!'
    },
    {
      texto: 'Qual bioma brasileiro sofre maior pressão pelo avanço da fronteira agrícola?',
      opcoes: ['Pampa e Pantanal', 'Caatinga e Mata Atlântica', 'Cerrado e Amazônia', 'Mata dos Cocais e Mangues'],
      correta: 2,
      feedback: 'O Cerrado e a Amazônia são os biomas com maior pressão do agronegócio, abrigando enorme biodiversidade ameaçada.'
    }
  ];

  var quizEl      = document.getElementById('quizApp');
  var introEl     = document.getElementById('quizIntro');
  var startBtn    = document.getElementById('quizStart');
  var progressEl  = document.getElementById('quizProgress');
  var questionEl  = document.getElementById('quizQuestion');
  var optionsEl   = document.getElementById('quizOptions');
  var nextBtn     = document.getElementById('quizNext');
  var barEl       = document.getElementById('quizBar');
  var labelEl     = document.getElementById('quizLabel');
  var screenEl    = document.getElementById('quizScreen');
  var resultEl    = document.getElementById('quizResult');
  var resultEmoji = document.getElementById('quizResultEmoji');
  var resultTitle = document.getElementById('quizResultTitle');
  var resultScore = document.getElementById('quizResultScore');
  var resultMsg   = document.getElementById('quizResultMsg');
  var restartBtn  = document.getElementById('quizRestart');

  if (!quizEl || !startBtn || !questionEl) return;

  var indiceAtual = 0;
  var acertos     = 0;
  var respondida  = false;

  function show(el) { if (el) el.style.display = 'block'; }
  function hide(el) { if (el) el.style.display = 'none';  }

  function iniciarQuiz() {
    indiceAtual = 0;
    acertos     = 0;
    hide(introEl);
    hide(resultEl);
    show(progressEl);
    show(screenEl);
    renderPergunta();
  }

  function renderPergunta() {
    var p = perguntas[indiceAtual];
    respondida = false;

    questionEl.textContent = (indiceAtual + 1) + '. ' + p.texto;
    optionsEl.innerHTML    = '';
    hide(nextBtn);

    var pct = Math.round((indiceAtual / perguntas.length) * 100);
    barEl.style.width    = pct + '%';
    labelEl.textContent  = 'Pergunta ' + (indiceAtual + 1) + ' de ' + perguntas.length;

    p.opcoes.forEach(function (opcao, idx) {
      var btn = document.createElement('button');
      btn.className   = 'quiz__option';
      btn.textContent = opcao;
      btn.setAttribute('type', 'button');
      btn.setAttribute('aria-label', 'Opção ' + (idx + 1) + ': ' + opcao);

      btn.addEventListener('click', function () {
        if (respondida) return;
        respondida = true;

        var todas = optionsEl.querySelectorAll('.quiz__option');
        todas.forEach(function (b) { b.disabled = true; });

        var acertou = (idx === p.correta);
        if (acertou) {
          acertos++;
          btn.classList.add('quiz__option--correct');
        } else {
          btn.classList.add('quiz__option--wrong');
          todas[p.correta].classList.add('quiz__option--correct');
        }

        var feedbackEl = document.createElement('p');
        feedbackEl.className   = 'quiz__feedback ' + (acertou ? 'quiz__feedback--correto' : 'quiz__feedback--errado');
        feedbackEl.textContent = (acertou ? '✓ ' : '✗ ') + p.feedback;
        feedbackEl.setAttribute('role', 'status');
        optionsEl.appendChild(feedbackEl);

        if (indiceAtual < perguntas.length - 1) {
          nextBtn.style.display = 'inline-flex';
          nextBtn.focus();
        } else {
          setTimeout(mostrarResultado, 1200);
        }
      });

      optionsEl.appendChild(btn);
    });

    questionEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function mostrarResultado() {
    hide(screenEl);
    show(resultEl);
    barEl.style.width   = '100%';
    labelEl.textContent = 'Concluído!';

    var pct = Math.round((acertos / perguntas.length) * 100);

    if (pct === 100) {
      resultEmoji.textContent = '🏆';
      resultTitle.textContent = 'Campeão do Agronegócio Sustentável!';
      resultMsg.textContent   = 'Excelente! Você conhece profundamente o equilíbrio entre produção agrícola e meio ambiente.';
    } else if (pct >= 60) {
      resultEmoji.textContent = '🌿';
      resultTitle.textContent = 'Você está no caminho certo!';
      resultMsg.textContent   = 'Bom resultado! Você já entende bastante sobre agricultura sustentável. Continue aprendendo!';
    } else {
      resultEmoji.textContent = '🌱';
      resultTitle.textContent = 'Semente plantada!';
      resultMsg.textContent   = 'Não desanime! Explore o conteúdo acima e tente novamente — você vai melhorar!';
    }

    resultScore.textContent = acertos + ' de ' + perguntas.length + ' acertos (' + pct + '%)';
    resultScore.style.color = pct >= 60 ? 'var(--verde-claro)' : 'var(--terra-claro)';
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  startBtn.addEventListener('click', iniciarQuiz);

  nextBtn.addEventListener('click', function () {
    indiceAtual++;
    renderPergunta();
  });

  restartBtn.addEventListener('click', function () {
    hide(resultEl);
    hide(progressEl);
    hide(screenEl);
    show(introEl);
    introEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();

/* ── SMOOTH SCROLL ACESSÍVEL ──────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href').slice(1);
      var target   = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: top, behavior: 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();

/* ── BARRA DE PROGRESSO DE LEITURA ───────────────────────── */
(function initBarraProgresso() {
  var barra = document.createElement('div');
  barra.className = 'barra-progresso';
  barra.id        = 'barraProgresso';
  barra.setAttribute('role', 'progressbar');
  barra.setAttribute('aria-label', 'Progresso de leitura da página');
  barra.setAttribute('aria-valuemin', '0');
  barra.setAttribute('aria-valuemax', '100');
  barra.setAttribute('aria-valuenow', '0');
  document.body.insertAdjacentElement('afterbegin', barra);

  function atualizar() {
    var scrollTop   = window.scrollY;
    var alturaUtil  = document.documentElement.scrollHeight - window.innerHeight;
    var progresso   = alturaUtil > 0 ? Math.min(Math.round((scrollTop / alturaUtil) * 100), 100) : 0;
    barra.style.width = progresso + '%';
    barra.setAttribute('aria-valuenow', String(progresso));
  }

  window.addEventListener('scroll', atualizar, { passive: true });
  atualizar();
})();

/* ── BARRA DE ACESSIBILIDADE (TEMA + FONTE) ───────────────── */
(function initBarraAcesso() {
  var NIVEIS = [14, 16, 18];
  var NOMES  = ['Pequena', 'Normal', 'Grande'];

  var nivelSalvo = parseInt(localStorage.getItem('af-fonte') || '1', 10);
  if (nivelSalvo < 0 || nivelSalvo > 2) nivelSalvo = 1;
  var nivelAtual = nivelSalvo;

  var temaSalvo  = localStorage.getItem('af-tema');
  var temaEscuro = temaSalvo === 'escuro' ||
    (temaSalvo === null && window.matchMedia('(prefers-color-scheme: dark)').matches);

  aplicarFonte(nivelAtual);
  aplicarTema(temaEscuro);

  var barra = document.createElement('div');
  barra.className = 'barra-acesso';
  barra.id        = 'barraAcesso';
  barra.setAttribute('role', 'toolbar');
  barra.setAttribute('aria-label', 'Controles de acessibilidade');

  barra.innerHTML =
    '<button class="barra-acesso__btn barra-acesso__btn--tema" id="btnTema" ' +
      'aria-label="' + (temaEscuro ? 'Ativar modo claro' : 'Ativar modo escuro') + '" ' +
      'title="' + (temaEscuro ? 'Modo claro' : 'Modo escuro') + '">' +
      (temaEscuro ? '☀️' : '🌙') +
    '</button>' +
    '<div class="barra-acesso__sep" aria-hidden="true"></div>' +
    '<button class="barra-acesso__btn" id="btnFonteMenos" ' +
      'aria-label="Diminuir tamanho da fonte" title="Fonte menor">A−</button>' +
    '<span class="barra-acesso__label" id="labelFonte" aria-live="polite" aria-atomic="true">' +
      NOMES[nivelAtual] +
    '</span>' +
    '<button class="barra-acesso__btn" id="btnFonteMais" ' +
      'aria-label="Aumentar tamanho da fonte" title="Fonte maior">A+</button>';

  document.body.appendChild(barra);

  var btnTema      = document.getElementById('btnTema');
  var btnMenos     = document.getElementById('btnFonteMenos');
  var btnMais      = document.getElementById('btnFonteMais');
  var labelFonte   = document.getElementById('labelFonte');

  atualizarBotoesFonte();

  btnTema.addEventListener('click', function () {
    temaEscuro = !temaEscuro;
    aplicarTema(temaEscuro);
    localStorage.setItem('af-tema', temaEscuro ? 'escuro' : 'claro');
    btnTema.textContent = temaEscuro ? '☀️' : '🌙';
    btnTema.setAttribute('aria-label', temaEscuro ? 'Ativar modo claro' : 'Ativar modo escuro');
    btnTema.setAttribute('title', temaEscuro ? 'Modo claro' : 'Modo escuro');
    mostrarToast(temaEscuro ? 'Modo escuro ativado 🌙' : 'Modo claro ativado ☀️');
  });

  btnMenos.addEventListener('click', function () {
    if (nivelAtual <= 0) return;
    nivelAtual--;
    aplicarFonte(nivelAtual);
    localStorage.setItem('af-fonte', String(nivelAtual));
    labelFonte.textContent = NOMES[nivelAtual];
    atualizarBotoesFonte();
    mostrarToast('Fonte ' + NOMES[nivelAtual].toLowerCase());
  });

  btnMais.addEventListener('click', function () {
    if (nivelAtual >= NIVEIS.length - 1) return;
    nivelAtual++;
    aplicarFonte(nivelAtual);
    localStorage.setItem('af-fonte', String(nivelAtual));
    labelFonte.textContent = NOMES[nivelAtual];
    atualizarBotoesFonte();
    mostrarToast('Fonte ' + NOMES[nivelAtual].toLowerCase());
  });

  function aplicarFonte(nivel) {
    document.documentElement.style.fontSize = NIVEIS[nivel] + 'px';
  }

  function aplicarTema(escuro) {
    document.documentElement.setAttribute('data-tema', escuro ? 'escuro' : 'claro');
  }

  function atualizarBotoesFonte() {
    if (nivelAtual <= 0) {
      btnMenos.classList.add('barra-acesso__btn--desabilitado');
      btnMenos.setAttribute('aria-disabled', 'true');
    } else {
      btnMenos.classList.remove('barra-acesso__btn--desabilitado');
      btnMenos.removeAttribute('aria-disabled');
    }
    if (nivelAtual >= NIVEIS.length - 1) {
      btnMais.classList.add('barra-acesso__btn--desabilitado');
      btnMais.setAttribute('aria-disabled', 'true');
    } else {
      btnMais.classList.remove('barra-acesso__btn--desabilitado');
      btnMais.removeAttribute('aria-disabled');
    }
  }

  function mostrarToast(mensagem) {
    var anterior = document.getElementById('af-toast');
    if (anterior) {
      anterior.remove();
    }

    var toast = document.createElement('div');
    toast.id        = 'af-toast';
    toast.className = 'af-toast';
    toast.textContent = mensagem;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        toast.classList.add('af-toast--visivel');
      });
    });

    setTimeout(function () {
      toast.classList.remove('af-toast--visivel');
      setTimeout(function () {
        if (toast.parentNode) toast.remove();
      }, 320);
    }, 2400);
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (localStorage.getItem('af-tema') === null) {
      temaEscuro = e.matches;
      aplicarTema(temaEscuro);
      btnTema.textContent = temaEscuro ? '☀️' : '🌙';
    }
  });
})();

/* ── EFEITOS VISUAIS DE ATENÇÃO ──────────────────────────── */
(function initEfeitosVisuais() {
  if (!('IntersectionObserver' in window)) return;

  var prefereReducao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefereReducao) return;

  var titulos = document.querySelectorAll('.section__title');
  var obsGlow = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.classList.remove('section__title--glow');
      void el.offsetWidth;
      el.classList.add('section__title--glow');
      obsGlow.unobserve(el);
    });
  }, { threshold: 0.6 });

  titulos.forEach(function (t) { obsGlow.observe(t); });

  var btnsPrimarios = document.querySelectorAll('.btn--primary');
  var obsPulso = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var btn = entry.target;
      btn.classList.add('btn--pulse');
      setTimeout(function () { btn.classList.remove('btn--pulse'); }, 9600);
      obsPulso.unobserve(btn);
    });
  }, { threshold: 0.9 });

  btnsPrimarios.forEach(function (b) { obsPulso.observe(b); });

  var quizCard = document.querySelector('.quiz');
  if (quizCard) {
    var obsQuiz = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        quizCard.classList.add('quiz--destaque');
        setTimeout(function () { quizCard.classList.remove('quiz--destaque'); }, 2000);
        obsQuiz.disconnect();
      });
    }, { threshold: 0.4 });
    obsQuiz.observe(quizCard);
  }
})();
