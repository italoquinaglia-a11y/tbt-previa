(() => {
  'use strict';

  /* ========================================================================
     1. CATALOG DATA — 7 REAL 2027 MODELS + 4 READY-TO-SHIP CURRENT MODELS
     ======================================================================== */
  const MODELS_2027 = [
    {
      id: 'STRIKE',
      kind: '2027',
      group: 'pro',
      verb: 'IMPULSIONAR.',
      name: 'Total STRIKE',
      short: 'STRIKE',
      carbon: 'Carbono Premium',
      carbonShort: 'CARBONO · EVA SOFT',
      desc: 'Acabamento preto fosco com filetes dourados metálicos e núcleo EVA Soft. Equilíbrio cirúrgico entre explosão no smash e controle fino junto à rede.',
      priceLabel: '1º Lote · Janeiro 2027',
      priceSub: 'Acesso VIP 48h antes + escolha de peso na balança',
      priceNum: 0,
      color: '#e2b95a',
      glow: 'rgba(226, 185, 90, 0.24)',
      cut: 'img/strike-cut.png',
      angle: 'img/strike-2.jpg',
      macro: 'img/strike-1.jpg',
      bag: 'img/bolsa-strike.jpg',
      specs: ['Carbono Premium', 'EVA Soft', '50 cm · 22 mm', 'Black & Gold'],
      callouts: [
        { title: 'Face em Carbono Black & Gold', desc: 'Resposta rápida no saque e nos golpes de definição.' },
        { title: 'Furação Balanceada', desc: 'Fluxo de ar limpo e amplo ponto doce no centro.' },
        { title: 'Coração Reforçado + EVA Soft', desc: 'Absorve impacto sem perder firmeza nas trocas velozes.' }
      ],
      compareWith: 'EVOLUTION X',
      compareRows: [
        ['Carbono', 'Carbono Premium', 'Carbono 18K'],
        ['Núcleo', 'EVA Soft', 'EVA Soft'],
        ['Perfil de jogo', 'Equilíbrio ofensivo', 'Máxima potência'],
        ['Lançamento', '1º Lote Jan/27', '1º Lote Jan/27']
      ]
    },
    {
      id: 'EVOLUTION X',
      kind: '2027',
      group: 'pro',
      verb: 'EXPLODIR.',
      name: 'Total EVOLUTION X',
      short: 'EVOLUTION X',
      carbon: 'Carbono 18K',
      carbonShort: 'CARBONO 18K · EVA SOFT',
      desc: 'Trama Carbono 18K em azul metálico profundo com EVA Soft. A raquete mais agressiva da Coleção 2027 — feita para acelerar cada ponto.',
      priceLabel: '1º Lote · Janeiro 2027',
      priceSub: 'Acesso VIP 48h antes + escolha de peso na balança',
      priceNum: 0,
      color: '#22b8ff',
      glow: 'rgba(34, 184, 255, 0.24)',
      cut: 'img/evolutionx-cut.png',
      angle: 'img/evolutionx-2.jpg',
      macro: 'img/macro-evolutionx.jpg',
      bag: null,
      specs: ['Carbono 18K', 'EVA Soft', '50 cm · 22 mm', 'Alta Potência'],
      callouts: [
        { title: 'Trama Carbono 18K', desc: 'Feixes largos de alta rigidez para máxima velocidade de bola.' },
        { title: 'Furação Dupla Lateral', desc: 'Estabilidade torsional superior nos smashes cruzados.' },
        { title: 'Núcleo EVA Soft', desc: 'Equilibra a potência do 18K com conforto no contato.' }
      ],
      compareWith: 'SUNSET S',
      compareRows: [
        ['Carbono', 'Carbono 18K', 'Carbono 12K'],
        ['Núcleo', 'EVA Soft', 'EVA Soft'],
        ['Perfil de jogo', 'Potência máxima', 'Potência + controle'],
        ['Lançamento', '1º Lote Jan/27', '1º Lote Jan/27']
      ]
    },
    {
      id: 'SUNSET S',
      kind: '2027',
      group: 'pro',
      verb: 'ACELERAR.',
      name: 'Total SUNSET S',
      short: 'SUNSET S',
      carbon: 'Carbono 12K',
      carbonShort: 'CARBONO 12K · EVA SOFT',
      desc: 'Carbono 12K preto fosco com assinatura magenta metálica. Saída de bola viva com estabilidade nas devoluções rápidas de fundo e rede.',
      priceLabel: '1º Lote · Janeiro 2027',
      priceSub: 'Acesso VIP 48h antes + escolha de peso na balança',
      priceNum: 0,
      color: '#ff3d8b',
      glow: 'rgba(255, 61, 139, 0.24)',
      cut: 'img/sunset-cut.png',
      angle: 'img/sunset-2.jpg',
      macro: 'img/macro-sunset.jpg',
      bag: null,
      specs: ['Carbono 12K', 'EVA Soft', '50 cm · 22 mm', 'Versátil Ofensiva'],
      callouts: [
        { title: 'Trama Carbono 12K', desc: 'Ponto exato entre saída de bola rápida e controle.' },
        { title: 'Geometria Sunset', desc: 'Equilíbrio centrado para transições ágeis da defesa ao ataque.' },
        { title: 'Coração Esculpido', desc: 'Reduz arrasto do ar na hora de acelerar o braço.' }
      ],
      compareWith: 'MATCH',
      compareRows: [
        ['Carbono', 'Carbono 12K', 'Carbono 3K'],
        ['Núcleo', 'EVA Soft', 'EVA Pro Soft'],
        ['Destaque', 'Aceleração limpa', 'Vibra Shield System'],
        ['Perfil de jogo', 'Ofensivo versátil', 'Top Control']
      ]
    },
    {
      id: 'MATCH',
      kind: '2027',
      group: '3k',
      verb: 'CONTROLAR.',
      name: 'Total MATCH',
      short: 'MATCH',
      carbon: 'Carbono 3K',
      carbonShort: '3K · VIBRA SHIELD SYSTEM',
      desc: 'Nosso ícone totalmente renovado: Carbono 3K, Vibra Shield System para reduzir vibrações no braço, Balance Even e EVA Pro Soft com pintura iridescente.',
      priceLabel: '1º Lote · Janeiro 2027',
      priceSub: 'Acesso VIP 48h antes + escolha de peso na balança',
      priceNum: 0,
      color: '#00d4c8',
      glow: 'rgba(0, 212, 200, 0.24)',
      cut: 'img/match-cut.png',
      angle: 'img/match-2.jpg',
      macro: 'img/macro-match.jpg',
      bag: null,
      specs: ['Carbono 3K', 'Vibra Shield System', 'EVA Pro Soft', 'Top Control'],
      callouts: [
        { title: 'Carbono 3K Top Control', desc: 'Trama fechada para colocar a bola exatamente onde você mira.' },
        { title: 'Vibra Shield System', desc: 'Absorve microvibrações para proteger ombro e cotovelo.' },
        { title: 'Balance Even + EVA Pro Soft', desc: 'Maneabilidade imediata nas bolas curtas e voleios.' }
      ],
      compareWith: 'VOLT',
      compareRows: [
        ['Carbono', 'Carbono 3K', 'Carbono 3K'],
        ['Tecnologia', 'Vibra Shield', 'Vibra Shield'],
        ['Núcleo', 'EVA Pro Soft', 'EVA Pro Soft'],
        ['Visual', 'Iridescente Wave', 'White & Turquoise']
      ]
    },
    {
      id: 'VOLT',
      kind: '2027',
      group: '3k',
      verb: 'DOMINAR.',
      name: 'Total VOLT',
      short: 'VOLT',
      carbon: 'Carbono 3K',
      carbonShort: '3K · VIBRA SHIELD SYSTEM',
      desc: 'Branco e turquesa holográfico com Carbono 3K, Balance Even e EVA Pro Soft. Rápida na rede, macia no braço e acompanhada de raqueteira exclusiva.',
      priceLabel: '1º Lote · Janeiro 2027',
      priceSub: 'Acesso VIP 48h antes + escolha de peso na balança',
      priceNum: 0,
      color: '#38e8e1',
      glow: 'rgba(56, 232, 225, 0.24)',
      cut: 'img/volt-cut.png',
      angle: 'img/volt-2.jpg',
      macro: 'img/macro-volt.jpg',
      bag: 'img/bolsa-volt.jpg',
      specs: ['Carbono 3K', 'Vibra Shield System', 'EVA Pro Soft', 'Balance Even'],
      callouts: [
        { title: 'Face 3K Holográfica', desc: 'Toque suave com excelente leitura em bolas rápidas.' },
        { title: 'Vibra Shield + Balance Even', desc: 'Conforto prolongado em treinos e torneios de fim de semana.' },
        { title: 'Conjunto com Raqueteira', desc: 'Bolsa off-white & turquesa desenhada sob medida.' }
      ],
      compareWith: 'CLUB',
      compareRows: [
        ['Carbono', 'Carbono 3K', 'Carbono 3K'],
        ['Tecnologia', 'Vibra Shield', 'Total Control'],
        ['Núcleo', 'EVA Pro Soft', 'EVA Pro Soft'],
        ['Raqueteira', 'Off-White Volt', 'Preta & Coral']
      ]
    },
    {
      id: 'CLUB',
      kind: '2027',
      group: 'entry',
      verb: 'SENTIR.',
      name: 'Total CLUB',
      short: 'CLUB',
      carbon: 'Carbono 3K',
      carbonShort: '3K · TOTAL CONTROL',
      desc: 'Preto com detalhes coral e engenharia Total Control em Carbono 3K + EVA Pro Soft. Segurança total para evoluir do recreativo ao intermediário firme.',
      priceLabel: '1º Lote · Janeiro 2027',
      priceSub: 'Acesso VIP 48h antes + escolha de peso na balança',
      priceNum: 0,
      color: '#ff5a4e',
      glow: 'rgba(255, 90, 78, 0.24)',
      cut: 'img/club-cut.png',
      angle: 'img/club-2.jpg',
      macro: 'img/macro-club.jpg',
      bag: 'img/bolsa-club.jpg',
      specs: ['Carbono 3K', 'Total Control', 'EVA Pro Soft', 'Balance Even'],
      callouts: [
        { title: 'Construção Total Control', desc: 'Amplo ponto doce para reduzir erros não forçados.' },
        { title: 'Carbono 3K + EVA Pro Soft', desc: 'Resposta previsível e confortável desde a primeira partida.' },
        { title: 'Raqueteira Club Combinando', desc: 'Identidade visual única da quadra ao pós-jogo.' }
      ],
      compareWith: 'FUN',
      compareRows: [
        ['Carbono', 'Carbono 3K', 'Carbono'],
        ['Núcleo', 'EVA Pro Soft', 'EVA Soft'],
        ['Indicação', 'Intermediário / Evolução', 'Iniciante / Recreativo'],
        ['Raqueteira', 'Sim (Club)', 'Sim (Fun)']
      ]
    },
    {
      id: 'FUN',
      kind: '2027',
      group: 'entry',
      verb: 'COMEÇAR.',
      name: 'Total FUN',
      short: 'FUN',
      carbon: 'Carbono',
      carbonShort: 'CARBONO · AMPLO SWEET SPOT',
      desc: 'Leve, vibrante e intuitiva: feita para quem está entrando de vez no Beach Tennis com conforto imediato, amplo ponto doce e identidade marcante.',
      priceLabel: '1º Lote · Janeiro 2027',
      priceSub: 'Acesso VIP 48h antes + escolha de peso na balança',
      priceNum: 0,
      color: '#ff9e2c',
      glow: 'rgba(255, 158, 44, 0.24)',
      cut: 'img/fun-cut.png',
      angle: 'img/fun-2.jpg',
      macro: 'img/macro-fun.jpg',
      bag: 'img/bolsa-fun.jpg',
      specs: ['Carbono', 'Amplo Sweet Spot', 'Toque Macio', 'Nova Edição 2027'],
      callouts: [
        { title: 'Amplo Sweet Spot', desc: 'Facilita devoluções limpas mesmo fora do centro exato.' },
        { title: 'Leveza no Manuseio', desc: 'Ajuda a pegar ritmo rápido no saque e nos voleios.' },
        { title: 'Visual Geométrico 2027', desc: 'Destaque imediato na areia com bolsa exclusiva.' }
      ],
      compareWith: 'CLUB',
      compareRows: [
        ['Carbono', 'Carbono', 'Carbono 3K'],
        ['Toque', 'Macio & intuitivo', 'Total Control'],
        ['Indicação', 'Iniciante', 'Evolução firme'],
        ['Raqueteira', 'Sim (Fun)', 'Sim (Club)']
      ]
    }
  ];

  const READY_MODELS = [
    {
      id: 'NOW_MATCH',
      kind: 'now',
      name: 'Total Match 3K + Capa',
      short: 'Match 3K',
      carbon: 'Carbono 3K',
      carbonShort: 'PRONTA ENTREGA · CARBONO 3K',
      desc: 'Conforto no braço, do iniciante ao avançado. Estoque imediato com envio rápido, 12 meses de garantia e 30 dias para testar.',
      priceLabel: 'R$ 939,55 no Pix',
      priceSub: 'ou R$ 989,00 em 12x de R$ 82,42 sem juros',
      priceNum: 939.55,
      cut: 'https://totalbeachtennis.com.br/cdn/shop/files/Raquete-Beach-Tennis-Carbono-3k-Total-Match-Capa-Total-Beach-Tennis-34053729681557.jpg?width=700',
      angle: 'https://totalbeachtennis.com.br/cdn/shop/files/Nova_Match_2500x2500_01_b2d805e0-3387-4b39-bb11-d732d785b9d7.jpg?width=700',
      macro: null,
      bag: null,
      callouts: [
        { title: 'Carbono 3K · 320 g', desc: 'Conforto no braço com excelente controle na rede.' },
        { title: 'Pronta Entrega Hoje', desc: 'Despacho imediato com capa protetora inclusa.' },
        { title: '12 Meses de Garantia', desc: 'Troca rápida por foto + 30 dias para testar.' }
      ],
      compareWith: 'Titanium 3K',
      compareRows: [
        ['Carbono', '3K', '3K'],
        ['Sensação', 'Mais controle', 'Equilibrada'],
        ['Preço Pix', 'R$ 939,55', 'R$ 930,05'],
        ['Envio', 'Imediato', 'Imediato']
      ]
    },
    {
      id: 'NOW_TITANIUM',
      kind: 'now',
      name: 'Total Titanium 3K + Capa',
      short: 'Titanium 3K',
      carbon: 'Carbono 3K',
      carbonShort: 'PRONTA ENTREGA · CARBONO 3K',
      desc: 'Versatilidade e estabilidade em quadra com Carbono 3K e acabamento premium. Pronta entrega com capa inclusa.',
      priceLabel: 'R$ 930,05 no Pix',
      priceSub: 'ou R$ 979,00 em 12x de R$ 81,58 sem juros',
      priceNum: 930.05,
      cut: 'https://totalbeachtennis.com.br/cdn/shop/files/Raquete-Beach-Tennis-Total-Titanium-Carbono-3k-Capa-Total-Beach-Tennis-34049191772309.jpg?width=700',
      angle: null,
      macro: null,
      bag: null,
      callouts: [
        { title: 'Carbono 3K Equilibrado', desc: 'Resposta consistente do fundo de quadra à rede.' },
        { title: 'Pronta Entrega Hoje', desc: 'Acompanha capa protetora oficial.' },
        { title: '12 Meses de Garantia', desc: 'Garantia real + 30 dias para testar.' }
      ],
      compareWith: 'Match 3K',
      compareRows: [
        ['Carbono', '3K', '3K'],
        ['Foco', 'Equilíbrio geral', 'Conforto & controle'],
        ['Preço Pix', 'R$ 930,05', 'R$ 939,55'],
        ['Envio', 'Imediato', 'Imediato']
      ]
    },
    {
      id: 'NOW_EVOLUTION',
      kind: 'now',
      name: 'Evolution 18K Violeta + Capa',
      short: 'Evolution 18K',
      carbon: 'Carbono 18K',
      carbonShort: 'PRONTA ENTREGA · 18K · 48 FUROS',
      desc: 'Para quem gosta de atacar sem perder o controle: Carbono 18K, 48 furos e três corações para máxima estabilidade no golpe.',
      priceLabel: 'R$ 977,55 no Pix',
      priceSub: 'ou R$ 1.029,00 em 12x de R$ 85,75 sem juros',
      priceNum: 977.55,
      cut: 'https://totalbeachtennis.com.br/cdn/shop/files/Raquete-Beach-Tennis-Carbono-18k-Total-Evolution-Violeta-Capa-Total-Beach-Tennis-34053694783637.jpg?width=700',
      angle: 'https://totalbeachtennis.com.br/cdn/shop/files/Evolution_Roxa_2500x2500_01_editada_jpg.jpg?width=700',
      macro: null,
      bag: null,
      callouts: [
        { title: 'Carbono 18K', desc: 'Mais firmeza e potência na hora de atacar.' },
        { title: '48 Furos', desc: 'Menor resistência ao ar e controle nas bolas rápidas.' },
        { title: 'Três Corações', desc: 'Estabilidade superior no impacto do smash.' }
      ],
      compareWith: 'Match 3K',
      compareRows: [
        ['Carbono', '18K (48 furos)', '3K'],
        ['Foco', 'Potência & ataque', 'Controle & conforto'],
        ['Preço Pix', 'R$ 977,55', 'R$ 939,55'],
        ['Envio', 'Imediato', 'Imediato']
      ]
    },
    {
      id: 'NOW_FUN',
      kind: 'now',
      name: 'Total Fun Carbono + Capa',
      short: 'Fun Carbono',
      carbon: 'Carbono',
      carbonShort: 'PRONTA ENTREGA · INICIANTE',
      desc: 'Leve e confortável para começar no Beach Tennis já com estrutura de carbono e capa protetora inclusa.',
      priceLabel: 'R$ 654,55 no Pix',
      priceSub: 'ou R$ 689,00 em 12x de R$ 57,42 sem juros',
      priceNum: 654.55,
      cut: 'https://totalbeachtennis.com.br/cdn/shop/files/Raquete-de-Beach-Tennis-Carbono-Total-Fun-Capa-Total-Beach-Tennis-34053442863253.jpg?width=700',
      angle: null,
      macro: null,
      bag: null,
      callouts: [
        { title: 'Estrutura em Carbono', desc: 'Evolução muito mais rápida do que fibra de vidro.' },
        { title: 'Amplo Ponto Doce', desc: 'Conforto e facilidade nas primeiras partidas.' },
        { title: '12 Meses de Garantia', desc: 'Acompanha capa + 30 dias para testar.' }
      ],
      compareWith: 'Match 3K',
      compareRows: [
        ['Carbono', 'Carbono', 'Carbono 3K'],
        ['Indicação', 'Iniciante', 'Iniciante a Avançado'],
        ['Preço Pix', 'R$ 654,55', 'R$ 939,55'],
        ['Envio', 'Imediato', 'Imediato']
      ]
    }
  ];

  const ALL_ITEMS = [...MODELS_2027, ...READY_MODELS];
  window.TBT_DADOS = { novos: MODELS_2027, atuais: READY_MODELS };

  const state = {
    filter: 'all',
    activeItem: MODELS_2027[0],
    sheetView: 'anatomy',
    sheetWeight: '323–327 g',
    sheetQty: 1,
    cart: [],
    bestRally: 0,
    vipUnlocked: false,
    concierge: { level: 'intermediario', style: 'controle', arm: 'normal' },
    weaveKey: '3k',
    weaveManualLock: false
  };

  /* ========================================================================
     2. HEADER, MOBILE DRAWER, SCROLL PROGRESS & COUNTDOWN
     ======================================================================== */
  const scrollLine = document.getElementById('scrollLine');
  const menuBtn = document.getElementById('menuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  menuBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Fechar' : 'Menu';
  });

  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = 'Menu';
    });
  });

  const countdownEl = document.getElementById('countdownText');
  const launchTs = new Date('2027-01-10T10:00:00-03:00').getTime();
  function updateCountdown() {
    const diff = launchTs - Date.now();
    if (diff <= 0) { countdownEl.textContent = '1º Lote Aberto'; return; }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    countdownEl.textContent = `10/01/2027 (${d}d ${String(h).padStart(2, '0')}h)`;
  }
  updateCountdown();
  setInterval(updateCountdown, 60000);

  /* ========================================================================
     3. ACT I — GLIDING STUDIO RACKETS RUNWAY
     ======================================================================== */
  const runwayTrack = document.getElementById('runwayTrack');
  const runwayPause = document.getElementById('runwayPause');

  function buildRunway() {
    const cardHtml = (m) => `
      <button type="button" class="runway-card" data-open-id="${m.id}">
        <div class="runway-img-box">
          <img src="${m.cut}" alt="${m.name} Coleção 2027">
        </div>
        <div class="runway-label">
          <span class="runway-name">
            <span class="runway-slash" style="background:${m.color};"></span>
            ${m.short}
          </span>
          <span class="runway-sub">${m.carbon} · 2027</span>
          <span class="runway-tap-hint">Ver por dentro →</span>
        </div>
      </button>
    `;
    // Duplicate list for seamless infinite loop
    const html = MODELS_2027.map(cardHtml).join('');
    runwayTrack.innerHTML = html + html;

    runwayTrack.querySelectorAll('.runway-card').forEach((btn) => {
      btn.addEventListener('click', () => openAnatomy(btn.dataset.openId));
    });
  }

  runwayPause.addEventListener('click', () => {
    const paused = runwayTrack.classList.toggle('paused');
    runwayPause.textContent = paused ? '▶' : '||';
  });

  /* ========================================================================
     4. ACT II — FULL-WIDTH STUDIO SHOWCASE PANELS
     ======================================================================== */
  const studioPanels = document.getElementById('studioPanels');

  function renderStudioPanels() {
    const list = state.filter === 'all'
      ? MODELS_2027
      : MODELS_2027.filter((m) => m.group === state.filter);

    studioPanels.innerHTML = list.map((m) => `
      <article class="studio-panel" style="--model-color:${m.color}; --model-glow:${m.glow};">
        <div class="container studio-panel-grid">
          <div>
            <span class="panel-verb">${m.verb}</span>
            <h3 class="panel-wordmark">${m.short}</h3>
            <p class="panel-desc">${m.desc}</p>
            <div class="panel-spec-row">
              ${m.specs.map((s) => `<span class="panel-spec">${s}</span>`).join('')}
            </div>
            <div class="panel-lot-note">
              ${m.priceLabel}
              <small>${m.priceSub}</small>
            </div>
            <div class="panel-actions">
              <button type="button" class="btn-skew btn-white" data-open-id="${m.id}"><span>Ver por dentro</span></button>
              <button type="button" class="text-link-u" style="background:none;border:none;cursor:pointer;" data-vip-id="${m.id}">Reservar no 1º lote VIP</button>
            </div>
          </div>

          <div class="panel-visual" data-open-id="${m.id}">
            <span class="panel-watermark">${m.short}</span>
            <div class="panel-racket-wrap">
              <img src="${m.cut}" alt="${m.name}" loading="lazy">
            </div>
            <span class="panel-anatomy-pill">Raio-X + Comparar sem sair da página →</span>
          </div>
        </div>
      </article>
    `).join('');

    studioPanels.querySelectorAll('[data-open-id]').forEach((el) => {
      el.addEventListener('click', () => openAnatomy(el.dataset.openId));
    });
    studioPanels.querySelectorAll('[data-vip-id]').forEach((el) => {
      el.addEventListener('click', () => lockVipModel(el.dataset.vipId));
    });

    // Subtle 3D tilt on each panel visual
    studioPanels.querySelectorAll('.panel-visual').forEach((pv) => {
      const wrap = pv.querySelector('.panel-racket-wrap');
      pv.addEventListener('mousemove', (e) => {
        const r = pv.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        wrap.style.transform = `rotateY(${(x * 24).toFixed(1)}deg) rotateX(${(-y * 18).toFixed(1)}deg) scale(1.04)`;
      });
      pv.addEventListener('mouseleave', () => {
        wrap.style.transform = 'rotateY(0) rotateX(0) scale(1)';
      });
    });
  }

  document.querySelectorAll('#lineupFilters .filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.filter = chip.dataset.filter;
      document.querySelectorAll('#lineupFilters .filter-chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderStudioPanels();
    });
  });

  /* ========================================================================
     5. ACT III — SCROLL-SCRUBBED CARBON WEAVE LOUPE (3K · 12K · 18K)
     ======================================================================== */
  const weaveCanvas = document.getElementById('weaveCanvas');
  const wctx = weaveCanvas.getContext('2d');
  const loupeRing = document.getElementById('loupeRing');
  const loupeBadge = document.getElementById('loupeBadge');
  const weaveDetailCard = document.getElementById('weaveDetailCard');
  const weaveTitle = document.getElementById('weaveTitle');
  const weaveCopy = document.getElementById('weaveCopy');
  const weaveModels = document.getElementById('weaveModels');

  const WEAVES = {
    '3k': {
      badge: 'CARBONO 3K',
      pitch: 12,
      color: '#00d4c8',
      title: 'Carbono 3K · Máximo Controle & Conforto',
      copy: 'Trama fechada com 3.000 filamentos por feixe. Absorve melhor a vibração junto ao Vibra Shield System e entrega leitura limpa da bola na rede — ideal para precisão e conforto no braço.',
      models: 'Modelos 2027: Total MATCH · Total VOLT · Total CLUB'
    },
    '12k': {
      badge: 'CARBONO 12K',
      pitch: 22,
      color: '#ff3d8b',
      title: 'Carbono 12K · Equilíbrio Ofensivo',
      copy: 'Feixes intermediários de 12.000 filamentos que combinam aceleração viva com ótimo controle em trocas rápidas de fundo e rede.',
      models: 'Modelo 2027: Total SUNSET S (e Total STRIKE)'
    },
    '18k': {
      badge: 'CARBONO 18K',
      pitch: 34,
      color: '#22b8ff',
      title: 'Carbono 18K · Explosão & Alta Potência',
      copy: 'Trama larga de 18.000 filamentos por feixe de alto módulo. Entrega saída de bola seca e potente no saque e no smash para jogadores ofensivos.',
      models: 'Modelo 2027: Total EVOLUTION X'
    }
  };

  function drawCarbonWeave(pitch, accent) {
    const w = weaveCanvas.width;
    const h = weaveCanvas.height;
    wctx.fillStyle = '#090a0d';
    wctx.fillRect(0, 0, w, h);

    // Draw realistic twill carbon-fiber weave pattern
    const cols = Math.ceil(w / pitch) + 2;
    const rows = Math.ceil(h / pitch) + 2;
    for (let r = -1; r < rows; r++) {
      for (let c = -1; c < cols; c++) {
        const isWarp = (r + c) % 2 === 0;
        const x = c * pitch;
        const y = r * pitch;
        const grad = isWarp
          ? wctx.createLinearGradient(x, y, x + pitch, y)
          : wctx.createLinearGradient(x, y, x, y + pitch);
        if (isWarp) {
          grad.addColorStop(0, '#13151a');
          grad.addColorStop(0.5, '#3a3f4a');
          grad.addColorStop(1, '#101216');
        } else {
          grad.addColorStop(0, '#0c0d11');
          grad.addColorStop(0.5, '#252932');
          grad.addColorStop(1, '#090a0d');
        }
        wctx.fillStyle = grad;
        wctx.fillRect(x + 1, y + 1, pitch - 2, pitch - 2);
      }
    }

    // Specular optical lens highlight + subtle colored rim glow
    const spec = wctx.createRadialGradient(w * 0.34, h * 0.28, 8, w * 0.5, h * 0.5, w * 0.52);
    spec.addColorStop(0, 'rgba(255,255,255,0.22)');
    spec.addColorStop(0.55, 'rgba(255,255,255,0.03)');
    spec.addColorStop(1, 'rgba(0,0,0,0.58)');
    wctx.fillStyle = spec;
    wctx.fillRect(0, 0, w, h);

    // Fine reticle crosshair
    wctx.strokeStyle = accent;
    wctx.globalAlpha = 0.35;
    wctx.lineWidth = 1;
    wctx.beginPath();
    wctx.moveTo(w / 2 - 22, h / 2); wctx.lineTo(w / 2 + 22, h / 2);
    wctx.moveTo(w / 2, h / 2 - 22); wctx.lineTo(w / 2, h / 2 + 22);
    wctx.stroke();
    wctx.globalAlpha = 1;
  }

  function setWeave(key) {
    state.weaveKey = key;
    const cfg = WEAVES[key];
    drawCarbonWeave(cfg.pitch, cfg.color);
    loupeBadge.textContent = cfg.badge;
    loupeRing.style.setProperty('--loupe-color', cfg.color);
    weaveDetailCard.style.setProperty('--loupe-color', cfg.color);
    weaveTitle.textContent = cfg.title;
    weaveCopy.textContent = cfg.copy;
    weaveModels.textContent = cfg.models;
    document.querySelectorAll('.weave-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.weave === key);
    });
  }

  document.querySelectorAll('.weave-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.weaveManualLock = true;
      setWeave(tab.dataset.weave);
    });
  });

  document.querySelectorAll('.macro-card').forEach((card) => {
    card.addEventListener('click', () => openAnatomy(card.dataset.openModel));
  });

  /* ========================================================================
     6. ACT IV — SCROLL-DRIVEN KINETIC MANIFESTO + WEAVE AUTO-SCRUB
     ======================================================================== */
  const manifestoScroll = document.getElementById('manifestoScroll');
  const manifestoHeadline = document.getElementById('manifestoHeadline');
  const manifestoCopy = document.getElementById('manifestoCopy');
  const weaveBand = document.getElementById('weaveBand');

  const MANIFESTO_STAGES = [
    {
      verb: 'QUADRA.',
      color: '#c8f135',
      copy: 'Duplas fechadas, ponto decidido no detalhe e a sensação limpa do carbono na mão. Cinco anos jogando junto com quem treina toda semana.'
    },
    {
      verb: 'RESENHA.',
      color: '#00d4c8',
      copy: 'O jogo não termina no match point. Continua no pós-jogo, nas avaliações 4.9 estrelas no Brasil inteiro e na revanche já marcada para amanhã.'
    },
    {
      verb: 'BEACH.',
      color: '#ff3d8b',
      copy: 'Do Shark Tank Brasil para a Coleção 2027: engenharia séria de carbono, visual de marca grande e atendimento direto com quem entende do esporte.'
    }
  ];

  let lastStage = -1;
  function onScrollEffects() {
    const sy = window.scrollY;
    const maxS = document.documentElement.scrollHeight - window.innerHeight;
    scrollLine.style.width = (maxS > 0 ? Math.min(100, (sy / maxS) * 100) : 0).toFixed(1) + '%';

    // Scroll-scrub carbon weave if user hasn't manually clicked a tab
    if (!state.weaveManualLock && weaveBand) {
      const r = weaveBand.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.top < vh * 0.7 && r.bottom > vh * 0.2) {
        const prog = Math.max(0, Math.min(1, (vh * 0.65 - r.top) / (r.height * 0.65)));
        const target = prog < 0.36 ? '3k' : prog < 0.7 ? '12k' : '18k';
        if (target !== state.weaveKey) setWeave(target);
      }
    }

    // Scroll-driven sticky manifesto
    if (manifestoScroll) {
      const r = manifestoScroll.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const prog = Math.max(0, Math.min(0.999, -r.top / span));
      const idx = Math.min(2, Math.floor(prog * 3));
      if (idx !== lastStage) {
        lastStage = idx;
        const st = MANIFESTO_STAGES[idx];
        manifestoHeadline.innerHTML = `TOTAL <span class="verb" style="color:${st.color};">${st.verb}</span>`;
        manifestoCopy.textContent = st.copy;
        document.querySelectorAll('.stage-dot').forEach((d, i) => {
          d.classList.toggle('active', i === idx);
          d.style.setProperty('--stage-color', st.color);
        });
      }
    }
  }
  window.addEventListener('scroll', onScrollEffects, { passive: true });
  setWeave('3k');
  onScrollEffects();

  /* ========================================================================
     7. ACT VII — PRONTA ENTREGA GRID (ZERO-RELOAD BUY!)
     ======================================================================== */
  const readyGrid = document.getElementById('readyGrid');
  function buildReadyGrid() {
    readyGrid.innerHTML = READY_MODELS.map((m) => `
      <article class="ready-item">
        <img src="${m.cut}" alt="${m.name}" loading="lazy" data-open-id="${m.id}">
        <div class="ready-body">
          <small>${m.carbon} · Pronta Entrega</small>
          <h4>${m.name}</h4>
          <span class="ready-price">${m.priceLabel}</span>
          <span class="ready-sub">${m.priceSub}</span>
          <button type="button" class="btn-skew btn-black" style="width:100%; padding:10px 12px; margin-top:auto;" data-open-id="${m.id}"><span>Ver por dentro →</span></button>
        </div>
      </article>
    `).join('');

    readyGrid.querySelectorAll('[data-open-id]').forEach((el) => {
      el.addEventListener('click', () => openAnatomy(el.dataset.openId));
    });
  }

  /* ========================================================================
     8. ZERO-RELOAD "POR DENTRO DA RAQUETE" MODAL + SLIDE-OUT CART DRAWER
     ======================================================================== */
  const anatomyModal = document.getElementById('anatomyModal');
  const anatomyStage = document.getElementById('anatomyStage');
  const sheetImg = document.getElementById('sheetImg');
  const sheetCallouts = document.getElementById('sheetCallouts');
  const avAnatomy = document.getElementById('avAnatomy');
  const avAngle = document.getElementById('avAngle');
  const avMacro = document.getElementById('avMacro');
  const avBag = document.getElementById('avBag');

  function updateSheetView() {
    const m = state.activeItem;
    let src = m.cut;
    if (state.sheetView === 'angle' && m.angle) src = m.angle;
    if (state.sheetView === 'macro' && m.macro) src = m.macro;
    if (state.sheetView === 'bag' && m.bag) src = m.bag;
    sheetImg.src = src;
    sheetImg.alt = `${m.name} — ${state.sheetView}`;
    anatomyStage.classList.toggle('photo-mode', state.sheetView !== 'anatomy');
    [avAnatomy, avAngle, avMacro, avBag].forEach((b) => {
      b.classList.toggle('active', b.dataset.av === state.sheetView);
    });
  }

  function openAnatomy(itemId) {
    if (window.TBTLoja) { window.TBTLoja.abrir(itemId); return; }
    const item = ALL_ITEMS.find((x) => x.id === itemId) || MODELS_2027[0];
    state.activeItem = item;
    state.sheetView = 'anatomy';
    state.sheetQty = 1;

    document.getElementById('sheetKicker').textContent = item.carbonShort;
    document.getElementById('sheetTitle').textContent = item.name;
    document.getElementById('sheetDesc').textContent = item.desc;
    document.getElementById('sheetPrice').textContent = item.priceLabel;
    document.getElementById('qtyVal').textContent = '1';

    sheetCallouts.innerHTML = item.callouts.map((c) => `
      <div class="callout-item">
        <strong>${c.title}</strong>
        <span>${c.desc}</span>
      </div>
    `).join('');

    const tbl = document.getElementById('sheetCompareTable');
    tbl.innerHTML = `
      <thead><tr><th></th><th>${item.short}</th><th>${item.compareWith}</th></tr></thead>
      <tbody>
        ${item.compareRows.map((row) => `<tr><td>${row[0]}</td><td><strong>${row[1]}</strong></td><td>${row[2]}</td></tr>`).join('')}
      </tbody>
    `;

    avAngle.disabled = !item.angle;
    avMacro.disabled = !item.macro;
    avBag.disabled = !item.bag;

    document.getElementById('sheetPrimaryLabel').textContent =
      item.kind === '2027' ? 'Reservar no 1º Lote VIP →' : 'Adicionar ao carrinho →';

    updateSheetView();
    anatomyModal.classList.add('open');
  }

  function closeAnatomy() {
    anatomyModal.classList.remove('open');
  }

  [avAnatomy, avAngle, avMacro, avBag].forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      state.sheetView = btn.dataset.av;
      updateSheetView();
    });
  });

  document.querySelectorAll('#sheetWeights .sw-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sheetWeight = btn.dataset.w;
      document.querySelectorAll('#sheetWeights .sw-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('qtyMinus').addEventListener('click', () => {
    state.sheetQty = Math.max(1, state.sheetQty - 1);
    document.getElementById('qtyVal').textContent = String(state.sheetQty);
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    state.sheetQty = Math.min(6, state.sheetQty + 1);
    document.getElementById('qtyVal').textContent = String(state.sheetQty);
  });

  document.getElementById('anatomyClose').addEventListener('click', closeAnatomy);
  document.getElementById('anatomyCloseX').addEventListener('click', closeAnatomy);
  anatomyModal.addEventListener('click', (e) => { if (e.target === anatomyModal) closeAnatomy(); });

  /* Cart & Reservations Drawer */
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartTrigger = document.getElementById('cartTrigger');
  const cartCount = document.getElementById('cartCount');
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');

  function renderCart() {
    const totalQty = state.cart.reduce((s, x) => s + x.qty, 0);
    cartCount.textContent = String(totalQty);
    cartTrigger.classList.toggle('has-items', totalQty > 0);

    if (state.cart.length === 0) {
      cartItemsEl.innerHTML = `<p style="color:#595d66; font-size:13px;">Seu carrinho está vazio. Toque em qualquer raquete para ver por dentro e adicionar sem trocar de página.</p>`;
      cartTotalEl.textContent = 'R$ 0,00';
      return;
    }

    let sum = 0;
    cartItemsEl.innerHTML = state.cart.map((entry, idx) => {
      sum += entry.priceNum * entry.qty;
      return `
        <div class="cart-item">
          <img src="${entry.img}" alt="${entry.name}">
          <div class="cart-item-info">
            <strong>${entry.name}</strong>
            <small>${entry.kind === '2027' ? 'Reserva 1º Lote VIP' : 'Pronta Entrega'} · Peso: ${entry.weight}</small>
            <small>${entry.priceNum > 0 ? `R$ ${(entry.priceNum * entry.qty).toFixed(2).replace('.', ',')} (Pix)` : 'Prioridade 48h antes · Jan/2027'}</small>
            <div class="cart-item-controls">
              <span style="font-family:var(--font-mono); font-size:11px;">Qtd: ${entry.qty}</span>
              <button type="button" class="cart-rm" data-rm="${idx}">Remover</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    cartTotalEl.textContent = `R$ ${sum.toFixed(2).replace('.', ',')}`;
    cartItemsEl.querySelectorAll('[data-rm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart.splice(Number(btn.dataset.rm), 1);
        renderCart();
      });
    });
  }

  document.getElementById('sheetPrimaryBtn').addEventListener('click', () => {
    const m = state.activeItem;
    const existing = state.cart.find((c) => c.id === m.id && c.weight === state.sheetWeight);
    if (existing) {
      existing.qty += state.sheetQty;
    } else {
      state.cart.push({
        id: m.id,
        kind: m.kind,
        name: m.name,
        img: m.cut,
        weight: state.sheetWeight,
        qty: state.sheetQty,
        priceNum: m.priceNum
      });
    }
    if (m.kind === '2027') {
      document.getElementById('fModel').value = m.id;
      document.getElementById('fWeight').value = state.sheetWeight;
      syncVipPass();
    }
    renderCart();
    closeAnatomy();
    cartBackdrop.classList.add('open');
  });

  cartTrigger.addEventListener('click', () => { renderCart(); cartBackdrop.classList.add('open'); });
  document.getElementById('cartClose').addEventListener('click', () => cartBackdrop.classList.remove('open'));
  document.getElementById('cartContinue').addEventListener('click', () => cartBackdrop.classList.remove('open'));
  cartBackdrop.addEventListener('click', (e) => { if (e.target === cartBackdrop) cartBackdrop.classList.remove('open'); });

  document.getElementById('cartCheckoutBtn').addEventListener('click', () => {
    if (state.cart.length === 0) return;
    const lines = state.cart.map((c) => `- ${c.qty}x ${c.name} (${c.weight}${c.kind === '2027' ? ' · 1º Lote VIP 2027' : ' · Pronta Entrega'})`);
    const text = encodeURIComponent(`Olá! Montei minha seleção na experiência Total Beach Tennis:\n${lines.join('\n')}`);
    window.open(`https://wa.me/5511996428800?text=${text}`, '_blank', 'noopener');
  });

  /* ========================================================================
     9. PLAYABLE 60FPS BEACH TENNIS GAME ("AGORA É A SUA VEZ DE SACAR")
     ======================================================================== */
  const canvas = document.getElementById('rallyCanvas');
  const ctx = canvas.getContext('2d');
  const overlay = document.getElementById('gameOverlay');
  const overlayTitle = document.getElementById('overlayTitle');
  const overlayDesc = document.getElementById('overlayDesc');
  const btnStartGame = document.getElementById('btnStartGame');
  const btnClaimVip = document.getElementById('btnClaimVip');
  const hudScore = document.getElementById('hudScore');
  const hudBest = document.getElementById('hudBest');
  const hudRacket = document.getElementById('hudRacket');
  const btnSound = document.getElementById('btnSound');

  const RACKET_COLORS = {
    'STRIKE': { rim: '#e2b95a', face: '#111114' },
    'EVOLUTION X': { rim: '#22b8ff', face: '#0d192a' },
    'MATCH': { rim: '#00d4c8', face: '#0f2326' },
    'VOLT': { rim: '#38e8e1', face: '#edf7f7' }
  };

  const game = {
    running: false, w: 400, h: 460, racketKey: 'STRIKE', soundOn: true,
    score: 0, playerX: 200, playerY: 380, prevPlayerY: 380, aiX: 200,
    ball: { x: 200, y: 100, vx: 2.2, vy: 4.1, z: 22, trail: [] },
    particles: [], flashText: '', flashAlpha: 0, audioCtx: null
  };

  function playPop(freq = 380, dur = 0.08) {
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
      osc.connect(gain); gain.connect(game.audioCtx.destination);
      osc.start(); osc.stop(game.audioCtx.currentTime + dur);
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
      drawCourt();
    }
  }

  function spawnBurst(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 1.4 + Math.random() * 4.2;
      game.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 2 + Math.random() * 2.5, life: 1, color });
    }
  }

  function startRally() {
    overlay.classList.add('hidden');
    btnClaimVip.style.display = 'none';
    game.score = 0;
    hudScore.textContent = '0';
    game.playerX = game.w * 0.5;
    game.playerY = game.h * 0.84;
    game.aiX = game.w * 0.5;
    game.ball = {
      x: game.w * 0.5, y: game.h * 0.16,
      vx: (Math.random() > 0.5 ? 1 : -1) * (1.8 + Math.random()),
      vy: Math.max(3.8, game.h * 0.0085), z: 22, trail: []
    };
    game.particles = [];
    game.flashText = 'SAQUE!';
    game.flashAlpha = 1;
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
      overlayDesc.textContent = 'Prioridade 48h antes + escolha de peso na balança garantidas no seu Passe VIP.';
      btnStartGame.querySelector('span').textContent = 'Jogar de novo ▶';
      btnClaimVip.style.display = 'inline-flex';
      document.getElementById('gameRewardNote').innerHTML = `<strong>PASSE VIP DESBLOQUEADO!</strong> Recorde: ${state.bestRally} trocas com a ${game.racketKey}.`;
      syncVipPass();
    } else {
      overlayTitle.textContent = `Fim de Rally · ${game.score} ${game.score === 1 ? 'troca' : 'trocas'}`;
      overlayDesc.textContent = `Faltaram só ${5 - game.score} trocas para desbloquear o Passe VIP Prioritário.`;
      btnStartGame.querySelector('span').textContent = 'Tentar novamente ▶';
    }
    overlay.classList.remove('hidden');
  }

  function drawRacket(x, y, face, rim, sc) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc, sc);
    ctx.beginPath(); ctx.ellipse(0, 12, 34, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, 34, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = face; ctx.fill();
    ctx.lineWidth = 3.5; ctx.strokeStyle = rim; ctx.stroke();
    ctx.fillStyle = rim; ctx.fillRect(-8, -2, 16, 4);
    ctx.restore();
  }

  function drawCourt() {
    const w = game.w, h = game.h;
    const th = RACKET_COLORS[game.racketKey];
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#be965c'); g.addColorStop(0.5, '#dfba82'); g.addColorStop(1, '#cfa467');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.82)'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(w * 0.14, h * 0.08); ctx.lineTo(w * 0.86, h * 0.08);
    ctx.lineTo(w * 0.94, h * 0.92); ctx.lineTo(w * 0.06, h * 0.92);
    ctx.closePath(); ctx.stroke();

    const netY = h * 0.48;
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(w * 0.06, netY + 6, w * 0.88, 11);
    ctx.fillStyle = '#c8f135'; ctx.fillRect(w * 0.06, netY - 7, w * 0.88, 5);

    drawRacket(game.aiX, h * 0.12, '#111', '#fff', 0.82);
    drawRacket(game.playerX, game.playerY, th.face, th.rim, 1);

    const b = game.ball;
    for (let i = 0; i < b.trail.length; i++) {
      const pt = b.trail[i];
      const frac = (i + 1) / b.trail.length;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 3 + frac * 5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,241,53,${(frac * 0.4).toFixed(2)})`; ctx.fill();
    }

    ctx.beginPath(); ctx.ellipse(b.x, b.y + Math.max(8, b.z * 0.7), 8, 4, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fill();

    const r = 8.5 + Math.min(4.5, b.z * 0.08);
    ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, Math.PI * 2); ctx.fillStyle = '#e7ff3b'; ctx.fill();
    ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, Math.PI); ctx.fillStyle = '#ff6b2b'; ctx.fill();

    for (let i = game.particles.length - 1; i >= 0; i--) {
      const p = game.particles[i];
      p.x += p.vx; p.y += p.vy; p.life -= 0.04;
      if (p.life <= 0) game.particles.splice(i, 1);
      else {
        ctx.globalAlpha = p.life; ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    if (game.flashAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = game.flashAlpha;
      ctx.font = 'italic 900 22px Archivo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000'; ctx.fillText(game.flashText, w * 0.5 + 1.5, h * 0.41 + 1.5);
      ctx.fillStyle = '#c8f135'; ctx.fillText(game.flashText, w * 0.5, h * 0.41);
      ctx.restore();
      game.flashAlpha *= 0.94;
    }
  }

  function tickGame() {
    if (game.running) {
      const w = game.w, h = game.h, b = game.ball;
      const th = RACKET_COLORS[game.racketKey];
      b.trail.push({ x: b.x, y: b.y });
      if (b.trail.length > 9) b.trail.shift();
      b.x += b.vx; b.y += b.vy;
      const dNet = Math.abs(b.y - h * 0.48) / (h * 0.48);
      b.z = Math.max(4, (1 - dNet * dNet) * 32);

      const m = w * 0.08;
      if (b.x < m) { b.x = m; b.vx = Math.abs(b.vx); }
      if (b.x > w - m) { b.x = w - m; b.vx = -Math.abs(b.vx); }

      game.aiX += ((b.vy < 0 ? b.x : w * 0.5) - game.aiX) * 0.14;
      game.aiX = Math.max(w * 0.16, Math.min(w * 0.84, game.aiX));

      if (b.vy < 0 && b.y <= h * 0.14) {
        b.y = h * 0.145;
        b.vy = Math.min(h * 0.0155, Math.max(h * 0.0085, Math.abs(b.vy) * 0.98 + 0.2));
        b.vx = ((Math.random() - 0.5) * 4.5) + (game.playerX > w * 0.5 ? -0.8 : 0.8);
        spawnBurst(b.x, b.y, '#fff', 8);
        playPop(290, 0.07);
      }

      const dx = b.x - game.playerX, dy = b.y - game.playerY;
      if (b.vy > 0 && Math.abs(dx) < 46 && dy > -22 && dy < 24) {
        const isSmash = (game.prevPlayerY - game.playerY) > 4.5;
        game.score += 1;
        hudScore.textContent = String(game.score);
        b.y = game.playerY - 22;
        const base = Math.max(4.6, h * 0.0105) + Math.min(3.2, game.score * 0.25);
        b.vy = -(isSmash ? base * 1.24 : base);
        b.vx = dx * 0.11 + (Math.random() - 0.5);
        spawnBurst(b.x, b.y, th.rim, isSmash ? 20 : 12);
        playPop(isSmash ? 560 : 420, 0.09);
        if (game.score === 5 && !state.vipUnlocked) {
          state.vipUnlocked = true;
          game.flashText = 'VIP DESBLOQUEADO!';
          game.flashAlpha = 1;
          syncVipPass();
        } else if (isSmash) {
          game.flashText = 'SMASH!';
          game.flashAlpha = 1;
        }
      }
      game.prevPlayerY = game.playerY;
      if (b.y > h + 18) endRally();
      drawCourt();
    }
    requestAnimationFrame(tickGame);
  }

  function movePlayer(cx, cy) {
    const r = canvas.getBoundingClientRect();
    game.playerX = Math.max(42, Math.min(game.w - 42, cx - r.left));
    game.playerY = Math.max(game.h * 0.58, Math.min(game.h * 0.90, cy - r.top));
  }
  canvas.addEventListener('mousemove', (e) => { if (game.running) movePlayer(e.clientX, e.clientY); });
  canvas.addEventListener('touchstart', (e) => { if (game.running && e.touches[0]) { e.preventDefault(); movePlayer(e.touches[0].clientX, e.touches[0].clientY); } }, { passive: false });
  canvas.addEventListener('touchmove', (e) => { if (game.running && e.touches[0]) { e.preventDefault(); movePlayer(e.touches[0].clientX, e.touches[0].clientY); } }, { passive: false });

  document.querySelectorAll('.gr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      game.racketKey = btn.dataset.gr;
      hudRacket.textContent = game.racketKey;
      document.querySelectorAll('.gr-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('fModel').value = game.racketKey;
      syncVipPass();
      if (!game.running) drawCourt();
    });
  });

  btnSound.addEventListener('click', () => {
    game.soundOn = !game.soundOn;
    btnSound.textContent = game.soundOn ? 'Som: ON' : 'Som: OFF';
  });
  btnStartGame.addEventListener('click', startRally);
  window.addEventListener('resize', resizeGame, { passive: true });
  resizeGame();
  requestAnimationFrame(tickGame);

  /* ========================================================================
     10. CONCIERGE MODAL + VIDEO LIGHTBOX + LIVE VIP PASS
     ======================================================================== */
  const conciergeModal = document.getElementById('conciergeModal');
  let recModelId = 'MATCH';

  function updateConcierge() {
    const { level, style, arm } = state.concierge;
    if (level === 'iniciante') recModelId = style === 'controle' ? 'CLUB' : 'FUN';
    else if (level === 'avancado') recModelId = style === 'potencia' ? (arm === 'conforto' ? 'STRIKE' : 'EVOLUTION X') : (style === 'equilibrio' ? 'SUNSET S' : 'STRIKE');
    else recModelId = arm === 'conforto' ? 'VOLT' : (style === 'potencia' ? 'STRIKE' : (style === 'equilibrio' ? 'SUNSET S' : 'MATCH'));

    const m = MODELS_2027.find((x) => x.id === recModelId) || MODELS_2027[3];
    document.getElementById('cRecImg').src = m.cut;
    document.getElementById('cRecName').textContent = m.name;
    document.getElementById('cRecDesc').textContent = m.desc;
  }

  document.querySelectorAll('.c-opts').forEach((g) => {
    g.querySelectorAll('.c-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.concierge[g.dataset.step] = btn.dataset.val;
        g.querySelectorAll('.c-opt').forEach((b) => b.classList.toggle('active', b === btn));
        updateConcierge();
      });
    });
  });

  document.getElementById('openConciergeHero').addEventListener('click', () => { updateConcierge(); conciergeModal.classList.add('open'); });
  document.getElementById('openConciergeLineup').addEventListener('click', () => { updateConcierge(); conciergeModal.classList.add('open'); });
  document.getElementById('conciergeClose').addEventListener('click', () => conciergeModal.classList.remove('open'));
  conciergeModal.addEventListener('click', (e) => { if (e.target === conciergeModal) conciergeModal.classList.remove('open'); });
  document.getElementById('cRecOpen').addEventListener('click', () => {
    conciergeModal.classList.remove('open');
    openAnatomy(recModelId);
  });

  /* Video Lightbox */
  const videoLightbox = document.getElementById('videoLightbox');
  const lbVideo = document.getElementById('lbVideo');
  const lbTitle = document.getElementById('lbTitle');

  function openVideo(url, title) {
    lbTitle.textContent = title;
    lbVideo.src = url;
    videoLightbox.classList.add('open');
    lbVideo.play().catch(() => {});
  }
  function closeVideo() {
    lbVideo.pause(); lbVideo.removeAttribute('src'); lbVideo.load();
    videoLightbox.classList.remove('open');
  }
  document.querySelectorAll('.video-tile').forEach((t) => {
    t.addEventListener('click', () => openVideo(t.dataset.video, t.dataset.title));
  });
  document.getElementById('lbClose').addEventListener('click', closeVideo);
  videoLightbox.addEventListener('click', (e) => { if (e.target === videoLightbox) closeVideo(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeVideo(); closeAnatomy(); conciergeModal.classList.remove('open'); cartBackdrop.classList.remove('open'); }
  });

  /* Live VIP Pass */
  const fName = document.getElementById('fName');
  const fWhats = document.getElementById('fWhats');
  const fModel = document.getElementById('fModel');
  const fWeight = document.getElementById('fWeight');
  const vipMsg = document.getElementById('vipMsg');

  function lockVipModel(modelId) {
    fModel.value = modelId;
    syncVipPass();
    document.getElementById('lista').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => fName.focus(), 550);
  }

  function syncVipPass() {
    const nm = (fName.value || '').trim().toUpperCase();
    document.getElementById('passHolderName').textContent = nm || 'SEU NOME EM QUADRA';
    document.getElementById('passModel').textContent = fModel.value;
    document.getElementById('passWeight').textContent = fWeight.value;
    document.getElementById('passScore').textContent = state.bestRally > 0 ? `${state.bestRally} TROCAS` : 'AGUARDANDO';
    document.getElementById('passStatus').textContent = state.vipUnlocked ? 'VIP PRIORITÁRIO · DESBLOQUEADO' : 'LISTA VIP · 1º LOTE';
  }
  [fName, fModel, fWeight].forEach((el) => { el.addEventListener('input', syncVipPass); el.addEventListener('change', syncVipPass); });

  document.getElementById('vipForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = fName.value.trim();
    const whats = fWhats.value.trim();
    const modelo = fModel.value;
    const peso = fWeight.value;
    const score = state.bestRally > 0 ? ` | Desafio Rally: ${state.bestRally} trocas` : '';
    const waUrl = `https://wa.me/5511996428800?text=${encodeURIComponent(
      `Olá! Quero meu Passe VIP do 1º lote da Coleção 2027 Total Beach Tennis.\nNome: ${nome}\nModelo: Total ${modelo}\nPeso na balança: ${peso}\nWhatsApp: ${whats}${score}`
    )}`;
    vipMsg.innerHTML = `Passe VIP confirmado para <strong>${nome}</strong> (Total ${modelo} · ${peso}). <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;color:#c8f135;font-weight:700;">Abrir WhatsApp oficial →</a>`;
    vipMsg.classList.add('show');
    window.open(waUrl, '_blank', 'noopener');
  });

  // Boot all modules
  buildRunway();
  renderStudioPanels();
  buildReadyGrid();
  renderCart();
  syncVipPass();
})();
