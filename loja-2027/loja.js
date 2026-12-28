(() => {
  'use strict';
  const { novos, atuais } = window.TBT_DADOS;
  const loja = document.createElement('div'); loja.id = 'loja';
  document.querySelector('main').before(loja);
  const slug = (id) => id.toLowerCase().replace(/\s+/g, '-');
  const achar = (s) => novos.find((m) => slug(m.id) === s);
  let carrinho = [], peso = 'Equilibrada', pagamento = 'Pix', entrega = 'Entrega padrão';
  try { carrinho = JSON.parse(sessionStorage.getItem('tbt-carrinho')) || []; } catch (e) {}
  const salvar = () => {
    try { sessionStorage.setItem('tbt-carrinho', JSON.stringify(carrinho)); } catch (e) {}
    const n = carrinho.reduce((s, i) => s + i.qtd, 0);
    document.getElementById('cartCount').textContent = n;
  };
  window.TBTLoja = {
    abrir(id) {
      const m = novos.find((x) => x.id === id);
      if (m) location.hash = '#/raquete/' + slug(m.id);
      else window.open('https://totalbeachtennis.com.br/collections/raquetes', '_blank', 'noopener');
    },
  };
  // O carrinho do topo abre a página de carrinho (substitui a gaveta antiga).
  document.addEventListener('click', (e) => {
    if (e.target.closest('#cartTrigger')) { e.stopImmediatePropagation(); e.preventDefault(); location.hash = '#/carrinho'; }
  }, true);

  const passos = (n) => `<ol class="lj-passos">${['CARRINHO', 'ENTREGA', 'PAGAMENTO', 'REVISÃO'].map((t, i) => `<li class="${i <= n ? 'on' : ''}">${t}</li>`).join('')}</ol>`;
  const itens = (editar) => carrinho.map((i, k) => {
    const m = achar(i.s);
    return `<div class="lj-item"><img src="${m.cut}" alt=""><div><strong>${m.name}</strong>${m.carbon} · ${i.peso}<br>Preço a divulgar</div>
      ${editar ? `<span class="lj-qtd"><button data-q="${k}:-1" aria-label="Diminuir">−</button> ${i.qtd} <button data-q="${k}:1" aria-label="Aumentar">+</button></span>` : `<span>${i.qtd}x</span>`}</div>`;
  }).join('');

  function produto(m) {
    const fotos = [m.cut, m.angle, m.macro, m.bag].filter(Boolean);
    const outras = novos.filter((x) => x !== m).map((x) => `<a href="#/raquete/${slug(x.id)}"><img src="${x.cut}" alt="" loading="lazy">${x.short}</a>`).join('');
    return `<div class="lj"><a class="lj-volta" href="#raquetes">← Todas as raquetes</a>
    <div class="lj-pdp">
      <div><div class="lj-foto" id="ljFoto"><img src="${fotos[0]}" alt="${m.name}"></div>
        <div class="lj-minis">${fotos.map((f, i) => `<button data-f="${f}" aria-pressed="${!i}" aria-label="Foto ${i + 1}"><img src="${f}" alt=""></button>`).join('')}</div></div>
      <div><span class="lj-kicker">Coleção 2027 · ${m.carbon}</span><h1>${m.name}</h1>
        <span class="lj-selo">LANÇAMENTO 2027</span><div class="lj-preco">Preço a divulgar</div>
        <p>${m.desc}</p>
        <h2 style="margin-top:22px">Faixa de peso (a confirmar)</h2>
        <div class="lj-pesos">${['Leve', 'Equilibrada', 'Mais firme'].map((p) => `<button class="lj-op" data-p="${p}" aria-pressed="${p === peso}">${p}</button>`).join('')}</div>
        <button class="lj-btn" data-add="${slug(m.id)}">Adicionar ao carrinho</button>
        <ul class="lj-confianca"><li>Frete grátis para todo o Brasil</li><li>Até 12x sem juros</li><li>5% de desconto no Pix</li><li>12 meses de garantia</li></ul>
        <p class="lj-nota">Condições atuais da loja.</p>
        <form class="lj-cep"><input inputmode="numeric" maxlength="9" placeholder="Seu CEP" aria-label="CEP"><button class="lj-op" type="submit">Calcular</button></form>
        <p class="lj-nota" aria-live="polite" id="ljCep"></p>
        <a class="lj-zap" href="https://wa.me/5511996428800" target="_blank" rel="noopener">Tirar dúvida no WhatsApp</a>
      </div></div>
    <h2>Por dentro</h2><div class="lj-grade">${m.callouts.map((c) => `<div class="lj-caixa"><strong>${c.title}</strong><p>${c.desc}</p></div>`).join('')}</div>
    <h2>Ficha</h2><table>${m.specs.map((s) => `<tr><td>${s}</td></tr>`).join('')}</table>
    <h2>Compare</h2><table><tr><th></th><th>${m.short}</th><th>${m.compareWith}</th></tr>${m.compareRows.map((r) => `<tr><td>${r[0]}</td><th>${r[1]}</th><td>${r[2]}</td></tr>`).join('')}</table>
    <h2>Dúvidas</h2>
    <details><summary>Quando chega?</summary><p>A data do lançamento será divulgada.</p></details>
    <details><summary>Quanto vai custar?</summary><p>O preço será divulgado no lançamento.</p></details>
    <details><summary>Posso comprar agora?</summary><p>Ainda não. Esta é uma prévia da loja.</p></details>
    <h2>Outras raquetes</h2><div class="lj-outras">${outras}</div></div>
    <div class="lj-fixo"><button class="lj-btn" data-add="${slug(m.id)}">Adicionar ao carrinho</button></div>`;
  }
  const casca = (n, titulo, corpo, botao, destino) => `<div class="lj"><div class="lj-estreito">${n >= 0 ? passos(n) : ''}<h1 style="font-size:34px;margin-bottom:18px">${titulo}</h1>${corpo}${botao ? `<p style="margin-top:22px"><a class="lj-btn" href="${destino}">${botao}</a></p>` : ''}<p style="margin-top:14px"><a class="lj-volta" href="#raquetes">← Continuar vendo</a></p></div></div>`;
  const resumo = `<div class="lj-linha"><span>Produtos</span><b>A definir</b></div><div class="lj-linha"><span>Frete</span><b>A definir</b></div>`;
  const opcoes = (tipo, lista, atual) => lista.map(([v, d]) => `<button class="lj-op larga" data-${tipo}="${v}" aria-pressed="${v === atual}">${v}<br><small>${d}</small></button>`).join('');

  function tela(rota) {
    if (rota.startsWith('raquete/')) { const m = achar(rota.slice(8)); if (m) return produto(m); }
    if (rota === 'pedido') return casca(-1, 'Pedido simulado', '<div class="lj-ok">✓</div><p style="text-align:center">Assim o cliente verá a confirmação.<br><b>Nada foi comprado nem cobrado.</b></p>');
    if (!carrinho.length) return casca(0, 'Seu carrinho', '<p>Seu carrinho está vazio.</p>', 'Ver as raquetes', '#raquetes');
    if (rota === 'entrega') return casca(1, 'Entrega', `<div class="lj-caixa"><strong>Cliente de exemplo</strong><p>Endereço de exemplo. Na loja final, o cliente preenche aqui.</p></div><h2>Como receber</h2>${opcoes('e', [['Entrega padrão', 'Prazo a definir'], ['Entrega rápida', 'Prazo a definir']], entrega)}`, 'Ir para pagamento', '#/pagamento');
    if (rota === 'pagamento') return casca(2, 'Pagamento', `${opcoes('g', [['Pix', 'Condição a definir'], ['Cartão', 'Parcelas a definir']], pagamento)}<div class="lj-pag">${pagamento === 'Pix' ? '<div class="lj-qr" aria-hidden="true"></div>QR Code ilustrativo do Pix. Não paga nada.' : 'Na loja final, o cliente preenche o cartão aqui e escolhe as parcelas.'}</div>`, 'Revisar pedido', '#/revisao');
    if (rota === 'revisao') return casca(3, 'Revisão', `${itens(false)}<div class="lj-linha"><span>Entrega</span><b>${entrega}</b></div><div class="lj-linha"><span>Pagamento</span><b>${pagamento}</b></div>${resumo}`, 'Concluir simulação', '#/pedido');
    return casca(0, 'Seu carrinho', itens(true) + resumo, 'Continuar para entrega', '#/entrega');
  }
  function pintar(subir) {
    const h = location.hash, dentro = h.startsWith('#/');
    const estava = document.body.classList.contains('na-loja');
    document.body.classList.toggle('na-loja', dentro);
    loja.innerHTML = dentro ? tela(h.slice(2)) : '';
    const botao = loja.querySelector('.lj-pdp .lj-btn'), fixo = loja.querySelector('.lj-fixo');
    if (botao && fixo) new IntersectionObserver(([v]) => fixo.classList.toggle('some', v.isIntersecting || v.boundingClientRect.top > 0)).observe(botao);
    if (dentro && subir) window.scrollTo({ top: 0, behavior: 'instant' });
    if (!dentro && estava && h) requestAnimationFrame(() => document.querySelector(h)?.scrollIntoView());
  }
  loja.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = e.target.querySelector('input').value.replace(/\D/g, '').length === 8;
    document.getElementById('ljCep').textContent = ok ? 'Frete grátis. O prazo aparece na loja final.' : 'Digite os 8 números do CEP.';
  });
  loja.addEventListener('click', (e) => {
    const t = e.target.closest('button, #ljFoto, a'); if (!t) return;
    const d = t.dataset;
    if (t.id === 'ljFoto') { t.classList.toggle('zoom'); return; }
    if (d.f) { const f = document.getElementById('ljFoto'); f.classList.remove('zoom'); f.firstElementChild.src = d.f; loja.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', b === t)); return; }
    if (d.p) { peso = d.p; loja.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', b === t)); return; }
    if (d.add) { const i = carrinho.find((x) => x.s === d.add && x.peso === peso); if (i) i.qtd = Math.min(6, i.qtd + 1); else carrinho.push({ s: d.add, peso, qtd: 1 }); salvar(); location.hash = '#/carrinho'; return; }
    if (d.q) { const [k, v] = d.q.split(':').map(Number); carrinho[k].qtd = Math.min(6, carrinho[k].qtd + v); if (carrinho[k].qtd < 1) carrinho.splice(k, 1); salvar(); pintar(); return; }
    if (d.e) { entrega = d.e; pintar(); return; }
    if (d.g) { pagamento = d.g; pintar(); }
  });
  window.addEventListener('hashchange', () => { if (location.hash === '#/pedido') { pintar(true); carrinho = []; salvar(); return; } pintar(true); });
  const jogo = document.getElementById('jogar'), vip = document.getElementById('lista');
  if (jogo && vip) vip.after(jogo);
  salvar(); pintar(true);
})();
