(() => {
  'use strict';

  /* ========================================================================
     1. DATA: 7 REAL 2027 MODELS (STUDIO PHOTOS FROM ALAN'S DRIVE)
     ======================================================================== */
  const MODELS_2027 = [
    {
      id: 'STRIKE',
      name: 'Total STRIKE',
      short: 'STRIKE',
      tag: 'BLACK & GOLD EDITION · CARBONO',
      desc: 'Acabamento preto fosco com filetes dourados metálicos e núcleo EVA Soft. Equilíbrio cirúrgico entre aceleração no smash e conforto de toque junto à rede.',
      specs: ['Carbono Premium', 'EVA Soft', '50 cm · 22 mm', 'Acabamento Black & Gold'],
      power: 94, control: 91, comfort: 90, sweet: 92,
      color: '#d4af64',
      aura: 'rgba(212, 175, 100, 0.28)',
      front: 'img/strike-1.jpg',
      angle: 'img/strike-2.jpg',
      bag: 'img/bolsa-strike.jpg'
    },
    {
      id: 'EVOLUTION X',
      name: 'Total EVOLUTION X',
      short: 'EVOLUTION X',
      tag: 'CARBONO 18K · MÁXIMA POTÊNCIA',
      desc: 'Trama Carbono 18K em azul metálico profundo com EVA Soft. Resposta explosiva no saque e nos golpes de definição para jogadores agressivos.',
      specs: ['Carbono 18K', 'EVA Soft', '50 cm · 22 mm', 'Alta Potência'],
      power: 97, control: 86, comfort: 88, sweet: 90,
      color: '#4ea8ff',
      aura: 'rgba(78, 168, 255, 0.28)',
      front: 'img/evolutionx-1.jpg',
      angle: 'img/evolutionx-2.jpg',
      bag: null
    },
    {
      id: 'SUNSET S',
      name: 'Total SUNSET S',
      short: 'SUNSET S',
      tag: 'CARBONO 12K · POTÊNCIA & PRECISÃO',
      desc: 'Carbono 12K preto fosco com assinatura magenta sunset. Combina saída de bola viva com excelente estabilidade nas trocas rápidas de fundo.',
      specs: ['Carbono 12K', 'EVA Soft', '50 cm · 22 mm', 'Equilíbrio Ofensivo'],
      power: 93, control: 90, comfort: 89, sweet: 91,
      color: '#f05a9a',
      aura: 'rgba(240, 90, 154, 0.26)',
      front: 'img/sunset-1.jpg',
      angle: 'img/sunset-2.jpg',
      bag: null
    },
    {
      id: 'MATCH',
      name: 'Total MATCH',
      short: 'MATCH',
      tag: 'CARBONO 3K · VIBRA SHIELD SYSTEM',
      desc: 'Nosso ícone renovado: Carbono 3K, Vibra Shield System para reduzir vibrações no braço, Balance Even e EVA Pro Soft com visual iridescente.',
      specs: ['Carbono 3K', 'Vibra Shield System', 'EVA Pro Soft', 'Top Control · Balance Even'],
      power: 88, control: 96, comfort: 96, sweet: 95,
      color: '#34c3c3',
      aura: 'rgba(52, 195, 195, 0.28)',
      front: 'img/match-1.jpg',
      angle: 'img/match-2.jpg',
      bag: null
    },
    {
      id: 'VOLT',
      name: 'Total VOLT',
      short: 'VOLT',
      tag: 'CARBONO 3K · VIBRA SHIELD SYSTEM',
      desc: 'Design branco e turquesa holográfico com Carbono 3K, Balance Even e EVA Pro Soft. Maneabilidade rápida na rede e absorção suave para longas sessões.',
      specs: ['Carbono 3K', 'Vibra Shield System', 'EVA Pro Soft', 'Balance Even'],
      power: 87, control: 95, comfort: 97, sweet: 94,
      color: '#63e6e2',
      aura: 'rgba(99, 230, 226, 0.26)',
      front: 'img/volt-1.jpg',
      angle: 'img/volt-2.jpg',
      bag: 'img/bolsa-volt.jpg'
    },
    {
      id: 'CLUB',
      name: 'Total CLUB',
      short: 'CLUB',
      tag: 'CARBONO 3K · TOTAL CONTROL',
      desc: 'Preto com detalhes coral e construção Total Control em Carbono 3K + EVA Pro Soft. Leitura limpa da bola e segurança em cada devolução.',
      specs: ['Carbono 3K', 'EVA Pro Soft', 'Balance Even', 'Total Control'],
      power: 85, control: 94, comfort: 95, sweet: 95,
      color: '#ff785a',
      aura: 'rgba(255, 120, 90, 0.26)',
      front: 'img/club-1.jpg',
      angle: 'img/club-2.jpg',
      bag: 'img/bolsa-club.jpg'
    },
    {
      id: 'FUN',
      name: 'Total FUN',
      short: 'FUN',
      tag: 'NOVA EDIÇÃO · EVOLUÇÃO EM QUADRA',
      desc: 'Leve, vibrante e intuitiva: feita para quem está entrando firme no Beach Tennis com conforto imediato, amplo ponto doce e identidade marcante.',
      specs: ['Carbono', 'Amplo Sweet Spot', 'Toque Macio', 'Nova Edição 2027'],
      power: 82, control: 92, comfort: 96, sweet: 96,
      color: '#f5b841',
      aura: 'rgba(245, 184, 65, 0.26)',
      front: 'img/fun-1.jpg',
      angle: 'img/fun-2.jpg',
      bag: 'img/bolsa-fun.jpg'
    }
  ];

  const READY_NOW = {
    match: {
      name: 'Total Match 3K + Capa',
      why: 'Pronta entrega imediata · R$ 939,55 no Pix ou 12x de R$ 82,42.',
      img: 'https://totalbeachtennis.com.br/cdn/shop/files/Raquete-Beach-Tennis-Carbono-3k-Total-Match-Capa-Total-Beach-Tennis-34053729681557.jpg?width=400'
    },
    titanium: {
      name: 'Total Titanium 3K + Capa',
      why: 'Pronta entrega imediata · R$ 930,05 no Pix ou 12x de R$ 81,58.',
      img: 'https://totalbeachtennis.com.br/cdn/shop/files/Raquete-Beach-Tennis-Total-Titanium-Carbono-3k-Capa-Total-Beach-Tennis-34049191772309.jpg?width=400'
    },
    evolution: {
      name: 'Evolution 18K Violeta + Capa',
      why: 'Pronta entrega imediata · R$ 977,55 no Pix ou 12x de R$ 85,75.',
      img: 'https://totalbeachtennis.com.br/cdn/shop/files/Raquete-Beach-Tennis-Carbono-18k-Total-Evolution-Violeta-Capa-Total-Beach-Tennis-34053694783637.jpg?width=400'
    },
    fun: {
      name: 'Total Fun Carbono + Capa',
      why: 'Pronta entrega imediata · R$ 654,55 no Pix ou 12x de R$ 57,42.',
      img: 'https://totalbeachtennis.com.br/cdn/shop/files/Raquete-de-Beach-Tennis-Carbono-Total-Fun-Capa-Total-Beach-Tennis-34053442863253.jpg?width=400'
    }
  };

  let state = {
    labIndex: 0,
    labView: 'front',
    selectedWeight: '323–327 g',
    bestRally: 0,
    vipUnlocked: false,
    concierge: { level: 'intermediario', style: 'controle', arm: 'normal' }
  };

  /* ========================================================================
     2. SCROLL PROGRESS, TOPBAR & REVEALS
     ======================================================================== */
  const topbar = document.getElementById('topbar');
  const scrollProgress = document.getElementById('scrollProgress');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    topbar.classList.toggle('scrolled', sy > 48);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (sy / maxScroll) * 100) : 0;
    scrollProgress.style.width = pct.toFixed(1) + '%';
  }, { passive: true });

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

  /* Live Countdown to 10/01/2027 10:00 BRT (-03:00) */
  const countdownEl = document.getElementById('countdownText');
  const launchTs = new Date('2027-01-10T10:00:00-03:00').getTime();
  function updateCountdown() {
    const diff = launchTs - Date.now();
    if (diff <= 0) {
      countdownEl.textContent = '1º Lote Aberto';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    countdownEl.textContent = `10/01/2027 · faltam ${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`;
  }
  updateCountdown();
  setInterval(updateCountdown, 30000);

  /* ========================================================================
     3. HERO SUNLIT SAND DUST PARTICLES (LIGHTWEIGHT 60FPS AMBIENCE)
     ======================================================================== */
  const sandCanvas = document.getElementById('heroSandCanvas');
  if (sandCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const sctx = sandCanvas.getContext('2d');
    let sw = 0, sh = 0;
    let heroVisible = true;
    const grains = [];

    function resizeSand() {
      const rect = sandCanvas.getBoundingClientRect();
      sw = rect.width;
      sh = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      sandCanvas.width = Math.max(1, Math.floor(sw * dpr));
      sandCanvas.height = Math.max(1, Math.floor(sh * dpr));
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeSand();
    window.addEventListener('resize', resizeSand, { passive: true });

    for (let i = 0; i < 42; i++) {
      grains.push({
        x: Math.random() * sw,
        y: Math.random() * sh,
        r: 0.9 + Math.random() * 1.9,
        vx: 0.18 + Math.random() * 0.45,
        vy: -0.25 - Math.random() * 0.35,
        a: 0.16 + Math.random() * 0.42
      });
    }

    const heroObs = new IntersectionObserver((entries) => {
      heroVisible = entries[0].isIntersecting;
    }, { threshold: 0.05 });
    heroObs.observe(document.getElementById('topo'));

    function tickSand() {
      if (heroVisible && sw > 0) {
        sctx.clearRect(0, 0, sw, sh);
        for (let i = 0; i < grains.length; i++) {
          const g = grains[i];
          g.x += g.vx;
          g.y += g.vy;
          if (g.x > sw + 8) g.x = -8;
          if (g.y < -8) {
            g.y = sh + 8;
            g.x = Math.random() * sw;
          }
          sctx.beginPath();
          sctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
          sctx.fillStyle = `rgba(244, 214, 152, ${g.a})`;
          sctx.fill();
        }
      }
      requestAnimationFrame(tickSand);
    }
    requestAnimationFrame(tickSand);
  }

  /* ========================================================================
     4. 2027 CARBON LAB — INTERACTIVE 3D STAGE & FILMSTRIP
     ======================================================================== */
  const labDock = document.getElementById('labDock');
  const labMainImg = document.getElementById('labMainImg');
  const labRacket3D = document.getElementById('labRacket3D');
  const labPedestal = document.getElementById('labPedestal');
  const labGlint = document.getElementById('labGlint');
  const labAmbient = document.getElementById('labAmbient');
  const labStage = document.getElementById('labStage');
  const btnViewFront = document.getElementById('btnViewFront');
  const btnViewAngle = document.getElementById('btnViewAngle');
  const btnViewBag = document.getElementById('btnViewBag');

  function buildDock() {
    labDock.innerHTML = MODELS_2027.map((m, idx) => `
      <button type="button" class="dock-item ${idx === 0 ? 'active' : ''}" data-idx="${idx}" role="tab" aria-selected="${idx === 0}">
        <img src="${m.front}" alt="${m.name}" loading="lazy">
        <div>
          <strong>${m.short}</strong>
          <span>${m.specs[0]}</span>
        </div>
      </button>
    `).join('');

    labDock.querySelectorAll('.dock-item').forEach((btn) => {
      btn.addEventListener('click', () => selectLabModel(Number(btn.dataset.idx)));
    });
  }

  function updateLabImage() {
    const m = MODELS_2027[state.labIndex];
    let src = m.front;
    if (state.labView === 'angle') src = m.angle;
    if (state.labView === 'bag' && m.bag) src = m.bag;

    labRacket3D.classList.add('switching');
    setTimeout(() => {
      labMainImg.src = src;
      labMainImg.alt = `${m.name} — ${state.labView}`;
      labRacket3D.classList.remove('switching');
    }, 140);

    [btnViewFront, btnViewAngle, btnViewBag].forEach((b) => {
      b.classList.toggle('active', b.dataset.view === state.labView);
    });
  }

  function selectLabModel(idx) {
    state.labIndex = idx;
    state.labView = 'front';
    const m = MODELS_2027[idx];

    document.getElementById('labIndex').textContent = String(idx + 1).padStart(2, '0');
    document.getElementById('labBgWord').textContent = m.short;
    document.getElementById('labModelTag').textContent = m.tag;
    document.getElementById('labModelName').textContent = m.name;
    document.getElementById('labModelDesc').textContent = m.desc;

    labStage.style.setProperty('--lab-color', m.color);
    labAmbient.style.setProperty('--lab-aura', m.aura);

    document.getElementById('labSpecs').innerHTML = m.specs
      .map((s) => `<span class="spec-chip">${s}</span>`).join('');

    const gauges = [
      ['gPower', 'vPower', m.power],
      ['gControl', 'vControl', m.control],
      ['gComfort', 'vComfort', m.comfort],
      ['gSweet', 'vSweet', m.sweet]
    ];
    gauges.forEach(([barId, valId, val]) => {
      document.getElementById(barId).style.width = val + '%';
      document.getElementById(valId).textContent = val;
    });

    btnViewBag.disabled = !m.bag;
    updateLabImage();

    labDock.querySelectorAll('.dock-item').forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  [btnViewFront, btnViewAngle, btnViewBag].forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      state.labView = btn.dataset.view;
      updateLabImage();
    });
  });

  /* 3D Perspective Tilt + Specular Light Glint */
  function handleTilt(clientX, clientY) {
    const rect = labPedestal.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    const rotY = (x - 0.5) * 26;
    const rotX = (0.5 - y) * 22;
    labRacket3D.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) scale(1.03)`;
    labGlint.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
    labGlint.style.setProperty('--my', (y * 100).toFixed(1) + '%');
  }

  labPedestal.addEventListener('mousemove', (e) => handleTilt(e.clientX, e.clientY));
  labPedestal.addEventListener('mouseleave', () => {
    labRacket3D.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
  labPedestal.addEventListener('touchmove', (e) => {
    if (e.touches[0]) handleTilt(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  labPedestal.addEventListener('touchend', () => {
    labRacket3D.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });

  /* Weight pills inside Lab */
  document.querySelectorAll('#labWeights .weight-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.selectedWeight = pill.dataset.weight;
      document.querySelectorAll('#labWeights .weight-pill').forEach((p) => p.classList.toggle('active', p === pill));
      syncVipPass();
    });
  });

  document.getElementById('btnLockModel').addEventListener('click', () => {
    const m = MODELS_2027[state.labIndex];
    document.getElementById('fModel').value = m.id;
    document.getElementById('fWeight').value = state.selectedWeight;
    syncVipPass();
    document.getElementById('vip').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('fName').focus(), 600);
  });

  buildDock();
  selectLabModel(0);

  /* ========================================================================
     5. PLAYABLE MINI-GAME: "DESAFIO TOTAL: RALLY NA AREIA" (60FPS CANVAS)
     ======================================================================== */
  const canvas = document.getElementById('rallyCanvas');
  const ctx = canvas.getContext('2d');
  const overlay = document.getElementById('arenaOverlay');
  const overlayTitle = document.getElementById('overlayTitle');
  const overlayDesc = document.getElementById('overlayDesc');
  const btnStartGame = document.getElementById('btnStartGame');
  const btnClaimPass = document.getElementById('btnClaimPass');
  const hudScore = document.getElementById('hudScore');
  const hudBest = document.getElementById('hudBest');
  const hudRacket = document.getElementById('hudRacket');
  const btnSound = document.getElementById('btnSound');

  const RACKET_THEMES = {
    'STRIKE': { primary: '#d4af64', glow: 'rgba(212,175,100,0.65)', face: '#141416' },
    'MATCH': { primary: '#34c3c3', glow: 'rgba(52,195,195,0.65)', face: '#0f2428' },
    'EVOLUTION X': { primary: '#4ea8ff', glow: 'rgba(78,168,255,0.65)', face: '#0e192b' },
    'VOLT': { primary: '#63e6e2', glow: 'rgba(99,230,226,0.65)', face: '#eef7f7' }
  };

  let game = {
    running: false,
    w: 400,
    h: 500,
    racketKey: 'STRIKE',
    soundOn: true,
    score: 0,
    playerX: 200,
    playerY: 420,
    prevPlayerY: 420,
    aiX: 200,
    ball: { x: 200, y: 120, vx: 2.2, vy: 4.2, z: 25, vz: 0, trail: [] },
    particles: [],
    flashText: '',
    flashAlpha: 0,
    audioCtx: null
  };

  function playPop(freq = 360, dur = 0.08) {
    if (!game.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!game.audioCtx) game.audioCtx = new AC();
      if (game.audioCtx.state === 'suspended') game.audioCtx.resume();
      const osc = game.audioCtx.createOscillator();
      const gain = game.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, game.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.45, game.audioCtx.currentTime + dur);
      gain.gain.setValueAtTime(0.18, game.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, game.audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(game.audioCtx.destination);
      osc.start();
      osc.stop(game.audioCtx.currentTime + dur);
    } catch (_) {}
  }

  function resizeGame() {
    const rect = canvas.parentElement.getBoundingClientRect();
    game.w = Math.max(280, Math.floor(rect.width));
    game.h = Math.max(320, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = game.w * dpr;
    canvas.height = game.h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!game.running) {
      game.playerX = game.w * 0.5;
      game.playerY = game.h * 0.84;
      game.aiX = game.w * 0.5;
      drawCourtFrame();
    }
  }

  function spawnSandBurst(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.4 + Math.random() * 4.2;
      game.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 1.8 + Math.random() * 2.8,
        life: 1,
        color
      });
    }
  }

  function resetBallServe() {
    game.score = 0;
    hudScore.textContent = '0';
    game.playerX = game.w * 0.5;
    game.playerY = game.h * 0.83;
    game.aiX = game.w * 0.5;
    game.ball = {
      x: game.w * 0.5,
      y: game.h * 0.16,
      vx: (Math.random() > 0.5 ? 1 : -1) * (1.8 + Math.random() * 1.1),
      vy: Math.max(3.8, game.h * 0.0085),
      z: 22,
      vz: 1.5,
      trail: []
    };
    game.particles = [];
    game.flashText = 'SAQUE!';
    game.flashAlpha = 1;
  }

  function startRally() {
    overlay.classList.add('hidden');
    btnClaimPass.style.display = 'none';
    resetBallServe();
    game.running = true;
    playPop(440, 0.09);
  }

  function endRally() {
    game.running = false;
    playPop(180, 0.16);
    if (game.score > state.bestRally) {
      state.bestRally = game.score;
      hudBest.textContent = String(state.bestRally);
      syncVipPass();
    }
    if (game.score >= 5 || state.vipUnlocked) {
      state.vipUnlocked = true;
      overlayTitle.textContent = `Passe VIP Desbloqueado! (${game.score} trocas)`;
      overlayDesc.textContent = 'Você garantiu prioridade no 1º lote da Coleção 2027 + escolha exata de peso em gramas + kit overgrip/fita.';
      btnStartGame.textContent = 'Jogar de novo ▶';
      btnClaimPass.style.display = 'inline-flex';
      document.getElementById('rewardTitle').textContent = 'PASSE VIP DESBLOQUEADO · 1º LOTE 2027';
      document.getElementById('rewardDesc').textContent = `Recorde registrado: ${state.bestRally} trocas com a ${game.racketKey}. Seu cartão VIP abaixo já foi atualizado.`;
      syncVipPass();
    } else {
      overlayTitle.textContent = `Fim de Rally · ${game.score} ${game.score === 1 ? 'troca' : 'trocas'}`;
      overlayDesc.textContent = `Faltaram só ${5 - game.score} trocas para desbloquear o Passe VIP Prioritário. Tente de novo!`;
      btnStartGame.textContent = 'Tentar novamente ▶';
    }
    overlay.classList.remove('hidden');
  }

  function drawCourtFrame() {
    const w = game.w, h = game.h;
    const theme = RACKET_THEMES[game.racketKey];

    // Warm sunlit coastal sand court gradient
    const sandGrad = ctx.createLinearGradient(0, 0, 0, h);
    sandGrad.addColorStop(0, '#c89e64');
    sandGrad.addColorStop(0.48, '#e3be86');
    sandGrad.addColorStop(1, '#d7ad71');
    ctx.fillStyle = sandGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle sunlight radial beam
    const sun = ctx.createRadialGradient(w * 0.78, h * 0.14, 10, w * 0.78, h * 0.14, w * 0.85);
    sun.addColorStop(0, 'rgba(255, 245, 214, 0.36)');
    sun.addColorStop(1, 'rgba(255, 245, 214, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    // Perspective court boundary lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(w * 0.14, h * 0.08);
    ctx.lineTo(w * 0.86, h * 0.08);
    ctx.lineTo(w * 0.94, h * 0.92);
    ctx.lineTo(w * 0.06, h * 0.92);
    ctx.closePath();
    ctx.stroke();

    // Net shadow on sand
    const netY = h * 0.48;
    ctx.fillStyle = 'rgba(20, 16, 10, 0.16)';
    ctx.fillRect(w * 0.06, netY + 6, w * 0.88, 12);

    // Beach tennis net
    ctx.strokeStyle = 'rgba(20, 20, 22, 0.42)';
    ctx.lineWidth = 1;
    for (let nx = w * 0.08; nx <= w * 0.92; nx += 14) {
      ctx.beginPath();
      ctx.moveTo(nx, netY - 7);
      ctx.lineTo(nx, netY + 5);
      ctx.stroke();
    }
    // White top net tape
    ctx.fillStyle = '#f8f6f2';
    ctx.fillRect(w * 0.06, netY - 8, w * 0.88, 5);

    // AI Opponent Paddle (top)
    drawRacket(game.aiX, h * 0.12, '#1c1d21', '#ffffff', 0.82);

    // Player Racket (bottom)
    drawRacket(game.playerX, game.playerY, theme.face, theme.primary, 1.0);

    // Ball trail
    const b = game.ball;
    for (let i = 0; i < b.trail.length; i++) {
      const pt = b.trail[i];
      const frac = (i + 1) / b.trail.length;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4 + frac * 5, 0, Math.PI * 2);
      ctx.fillStyle = theme.glow.replace('0.65', (frac * 0.38).toFixed(2));
      ctx.fill();
    }

    // Ball shadow on sand
    ctx.beginPath();
    ctx.ellipse(b.x, b.y + Math.max(8, b.z * 0.7), 8, 4, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(20, 15, 8, 0.28)';
    ctx.fill();

    // Beach Tennis Ball (classic yellow-orange dual tone)
    const ballR = 8.5 + Math.min(4.5, b.z * 0.08);
    ctx.beginPath();
    ctx.arc(b.x, b.y, ballR, 0, Math.PI * 2);
    ctx.fillStyle = '#e7ff3b';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(b.x, b.y, ballR, 0, Math.PI);
    ctx.fillStyle = '#ff6b2b';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Sand impact particles
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const p = game.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.04;
      if (p.life <= 0) {
        game.particles.splice(i, 1);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Floating impact callout (SMASH! / RALLY!)
    if (game.flashAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = game.flashAlpha;
      ctx.font = '800 22px Syne, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0a0a0b';
      ctx.fillText(game.flashText, w * 0.5 + 1.5, h * 0.41 + 1.5);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(game.flashText, w * 0.5, h * 0.41);
      ctx.restore();
      game.flashAlpha *= 0.94;
    }
  }

  function drawRacket(x, y, faceColor, rimColor, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Shadow
    ctx.beginPath();
    ctx.ellipse(0, 12, 34, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fill();

    // Racket head (oval beach tennis paddle)
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = faceColor;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = rimColor;
    ctx.stroke();

    // Signature center stripe / T-mark
    ctx.fillStyle = rimColor;
    ctx.fillRect(-8, -2, 16, 4);
    ctx.restore();
  }

  function updateGame() {
    if (!game.running) return;
    const w = game.w, h = game.h;
    const b = game.ball;
    const theme = RACKET_THEMES[game.racketKey];

    b.trail.push({ x: b.x, y: b.y });
    if (b.trail.length > 10) b.trail.shift();

    b.x += b.vx;
    b.y += b.vy;

    // Parabolic height arc over net
    const distFromNet = Math.abs(b.y - h * 0.48) / (h * 0.48);
    b.z = Math.max(4, (1 - distFromNet * distFromNet) * 34);

    // Side walls bounce cleanly inside court
    const margin = w * 0.08;
    if (b.x < margin) { b.x = margin; b.vx = Math.abs(b.vx); }
    if (b.x > w - margin) { b.x = w - margin; b.vx = -Math.abs(b.vx); }

    // AI opponent tracks ball smoothly
    const aiTarget = b.vy < 0 ? b.x : w * 0.5;
    game.aiX += (aiTarget - game.aiX) * 0.14;
    game.aiX = Math.max(w * 0.16, Math.min(w * 0.84, game.aiX));

    // AI Return at top
    if (b.vy < 0 && b.y <= h * 0.14) {
      b.y = h * 0.145;
      const speedBoost = Math.min(2.6, game.score * 0.22);
      b.vy = Math.abs(b.vy) * 0.96 + 0.25;
      b.vy = Math.min(h * 0.0155, Math.max(h * 0.0085, b.vy + speedBoost * 0.1));
      b.vx = ((Math.random() - 0.5) * 4.6) + (game.playerX > w * 0.5 ? -0.9 : 0.9);
      spawnSandBurst(b.x, b.y, '#ffffff', 8);
      playPop(290, 0.07);
    }

    // Player Hit Detection
    const dx = b.x - game.playerX;
    const dy = b.y - game.playerY;
    if (b.vy > 0 && Math.abs(dx) < 46 && dy > -22 && dy < 24) {
      const swingSpeed = game.prevPlayerY - game.playerY;
      const isSmash = swingSpeed > 4.5;
      game.score += 1;
      hudScore.textContent = String(game.score);

      b.y = game.playerY - 22;
      const baseReturn = Math.max(4.6, h * 0.0105) + Math.min(3.4, game.score * 0.28);
      b.vy = -(isSmash ? baseReturn * 1.24 : baseReturn);
      b.vx = (dx * 0.11) + (Math.random() - 0.5) * 1.1;

      spawnSandBurst(b.x, b.y, theme.primary, isSmash ? 22 : 12);
      playPop(isSmash ? 560 : 420, isSmash ? 0.11 : 0.08);

      if (game.score === 5 && !state.vipUnlocked) {
        state.vipUnlocked = true;
        game.flashText = 'VIP DESBLOQUEADO!';
        game.flashAlpha = 1;
        playPop(680, 0.14);
        document.getElementById('rewardTitle').textContent = 'PASSE VIP DESBLOQUEADO · 1º LOTE 2027';
        syncVipPass();
      } else if (isSmash) {
        game.flashText = 'SMASH!';
        game.flashAlpha = 1;
      } else if (game.score % 3 === 0) {
        game.flashText = `${game.score}× RALLY!`;
        game.flashAlpha = 1;
      }
    }

    game.prevPlayerY = game.playerY;

    // Missed ball past baseline
    if (b.y > h + 18) {
      endRally();
    }
  }

  function gameLoop() {
    if (game.running) {
      updateGame();
      drawCourtFrame();
    }
    requestAnimationFrame(gameLoop);
  }

  function movePlayerTo(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    game.playerX = Math.max(42, Math.min(game.w - 42, x));
    game.playerY = Math.max(game.h * 0.58, Math.min(game.h * 0.90, y));
  }

  canvas.addEventListener('mousemove', (e) => { if (game.running) movePlayerTo(e.clientX, e.clientY); });
  canvas.addEventListener('touchstart', (e) => {
    if (game.running && e.touches[0]) {
      e.preventDefault();
      movePlayerTo(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: false });
  canvas.addEventListener('touchmove', (e) => {
    if (game.running && e.touches[0]) {
      e.preventDefault();
      movePlayerTo(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: false });

  document.querySelectorAll('.game-racket-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      game.racketKey = btn.dataset.gr;
      hudRacket.textContent = game.racketKey;
      document.querySelectorAll('.game-racket-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('fModel').value = game.racketKey;
      syncVipPass();
      if (!game.running) drawCourtFrame();
    });
  });

  btnSound.addEventListener('click', () => {
    game.soundOn = !game.soundOn;
    btnSound.textContent = game.soundOn ? 'Som: ON' : 'Som: OFF';
  });

  btnStartGame.addEventListener('click', startRally);
  window.addEventListener('resize', resizeGame, { passive: true });
  resizeGame();
  requestAnimationFrame(gameLoop);

  /* ========================================================================
     6. REAL 1080P VIDEO LIGHTBOX (SHARK TANK + VANESSA + QUADRA)
     ======================================================================== */
  const lightbox = document.getElementById('videoLightbox');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');

  function openVideo(url, title) {
    lightboxTitle.textContent = title;
    lightboxVideo.src = url;
    lightbox.classList.add('open');
    lightboxVideo.play().catch(() => {});
  }

  function closeVideo() {
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
    lightbox.classList.remove('open');
  }

  document.querySelectorAll('.reel-card').forEach((card) => {
    card.addEventListener('click', () => openVideo(card.dataset.video, card.dataset.title));
  });

  document.getElementById('heroVideoTrigger').addEventListener('click', () => {
    openVideo(
      'https://totalbeachtennis.com.br/cdn/shop/videos/c/vp/b580ac5cb0604c3a9ac4d47cccb54f3a/b580ac5cb0604c3a9ac4d47cccb54f3a.HD-1080p-2.5Mbps-105767692.mp4?v=0',
      'Total Beach Tennis no Shark Tank Brasil'
    );
  });

  lightboxClose.addEventListener('click', closeVideo);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeVideo(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.classList.contains('open')) closeVideo(); });

  /* ========================================================================
     7. 3-TAP CONCIERGE MATCHER
     ======================================================================== */
  function computeConcierge() {
    const { level, style, arm } = state.concierge;
    let modelId = 'MATCH';
    let nowKey = 'match';

    if (level === 'iniciante') {
      modelId = style === 'controle' ? 'CLUB' : 'FUN';
      nowKey = style === 'controle' ? 'titanium' : 'fun';
    } else if (level === 'avancado') {
      if (style === 'potencia') {
        modelId = arm === 'conforto' ? 'STRIKE' : 'EVOLUTION X';
        nowKey = 'evolution';
      } else if (style === 'equilibrio') {
        modelId = 'SUNSET S';
        nowKey = 'evolution';
      } else {
        modelId = arm === 'conforto' ? 'VOLT' : 'STRIKE';
        nowKey = 'match';
      }
    } else {
      if (arm === 'conforto') {
        modelId = 'VOLT';
        nowKey = 'match';
      } else if (style === 'potencia') {
        modelId = 'STRIKE';
        nowKey = 'evolution';
      } else if (style === 'equilibrio') {
        modelId = 'SUNSET S';
        nowKey = 'titanium';
      } else {
        modelId = 'MATCH';
        nowKey = 'match';
      }
    }

    const m = MODELS_2027.find((x) => x.id === modelId) || MODELS_2027[3];
    const now = READY_NOW[nowKey];

    document.getElementById('rec2027Img').src = m.front;
    document.getElementById('rec2027Name').textContent = m.name;
    document.getElementById('rec2027Why').textContent = m.desc;
    document.getElementById('rec2027Cta').onclick = () => {
      document.getElementById('fModel').value = m.id;
      syncVipPass();
    };

    document.getElementById('recNowImg').src = now.img;
    document.getElementById('recNowName').textContent = now.name;
    document.getElementById('recNowWhy').textContent = now.why;
  }

  document.querySelectorAll('.c-options').forEach((group) => {
    const step = group.dataset.step;
    group.querySelectorAll('.c-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.concierge[step] = btn.dataset.val;
        group.querySelectorAll('.c-btn').forEach((b) => b.classList.toggle('active', b === btn));
        computeConcierge();
      });
    });
  });
  computeConcierge();

  /* ========================================================================
     8. LIVE METALLIC VIP BOARDING PASS & WHATSAPP SUBMIT
     ======================================================================== */
  const fName = document.getElementById('fName');
  const fWhats = document.getElementById('fWhats');
  const fModel = document.getElementById('fModel');
  const fWeight = document.getElementById('fWeight');
  const vipFeedback = document.getElementById('vipFeedback');

  function syncVipPass() {
    const holder = (fName.value || '').trim().toUpperCase();
    document.getElementById('passHolderName').textContent = holder || 'SEU NOME EM QUADRA';
    document.getElementById('passModel').textContent = fModel.value;
    document.getElementById('passWeight').textContent = fWeight.value;
    document.getElementById('passScore').textContent =
      state.bestRally > 0 ? `${state.bestRally} TROCAS` : 'AGUARDANDO';
    document.getElementById('passStatus').textContent =
      state.vipUnlocked ? 'VIP PRIORITÁRIO · DESBLOQUEADO' : 'LISTA VIP · 1º LOTE';
  }

  [fName, fModel, fWeight].forEach((el) => {
    el.addEventListener('input', syncVipPass);
    el.addEventListener('change', syncVipPass);
  });
  syncVipPass();

  document.getElementById('vipForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = fName.value.trim();
    const whats = fWhats.value.trim();
    const modelo = fModel.value;
    const peso = fWeight.value;
    const scoreTxt = state.bestRally > 0 ? ` | Desafio Rally: ${state.bestRally} trocas` : '';
    const msg = `Olá! Quero meu Passe VIP do 1º lote da Coleção 2027 Total Beach Tennis.%0A` +
      `Nome: ${encodeURIComponent(nome)}%0A` +
      `Modelo preferido: Total ${encodeURIComponent(modelo)}%0A` +
      `Peso na balança: ${encodeURIComponent(peso)}%0A` +
      `WhatsApp: ${encodeURIComponent(whats)}${encodeURIComponent(scoreTxt)}`;
    const waUrl = `https://wa.me/5511996428800?text=${msg}`;

    vipFeedback.innerHTML = `Passe VIP preparado para <strong>${nome}</strong> (Total ${modelo} · ${peso}). <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;color:#34c3c3;font-weight:700;">Abrir no WhatsApp oficial agora →</a>`;
    vipFeedback.classList.add('show');
    window.open(waUrl, '_blank', 'noopener');
  });
})();
