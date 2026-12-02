// Piloto · motor de demos vivas. Cada rubro llama a PILOTO.demo({...}).
// Estado guardado en localStorage (por demo): lo que el cliente hace en el celular aparece al instante en el panel del dueño.
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const money = (n) => '$' + Math.round(n).toLocaleString('es-AR');
  const pad = (n, k = 4) => String(n).padStart(k, '0');
  const hora = (d = new Date()) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const hoyTxt = () => new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });

  window.PILOTO = { demo };

  function demo(cfg) {
    const KEY = 'piloto-demo-' + cfg.id + '-v1';
    let S;                       // estado persistente (lo comparten cliente y dueño)
    const ui = { tab: cfg.panel[0].id, cli: {}, nuevos: new Set() };   // estado de pantalla (no se guarda)
    const lee = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
    const guarda = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
    const reinicia = () => { S = cfg.seed(); S.avisos = S.avisos || []; S.seq = S.seq || 1; S.cont = S.cont || {}; guarda(); };
    S = lee(); if (!S || S.v !== cfg.version) { reinicia(); S.v = cfg.version; guarda(); }

    document.documentElement.style.setProperty('--a', cfg.color);
    if (cfg.hero) document.documentElement.style.setProperty('--hero', cfg.hero);
    document.title = `${cfg.nombre} · demo Piloto para ${cfg.rubro.toLowerCase()}`;

    // ---------- API que usan los rubros ----------
    const api = {
      S, ui, esc, money, pad, hora, hoyTxt, cfg,
      get st() { return S; },
      guarda() { guarda(); render(); },
      num(pref) { const n = S.seq++; return pref + '-' + pad(n); },
      // registra un aviso automático (lo que Piloto manda solo) y suma al contador de la automatización
      aviso(ic, titulo, texto, auto) { S.avisos.unshift({ ic, titulo, texto, t: hora() }); S.avisos = S.avisos.slice(0, 60); if (auto) S.cont[auto] = (S.cont[auto] || 0) + 1; },
      toast(ic, titulo, texto) {
        const box = $('#toasts'); const d = document.createElement('div'); d.className = 'toast';
        d.innerHTML = `<div class="ic">${ic}</div><div><b>${esc(titulo)}</b><span>${esc(texto)}</span></div>`;
        box.appendChild(d); setTimeout(() => { d.style.transition = 'all .4s'; d.style.opacity = '0'; d.style.transform = 'translateX(40px)'; }, 4200); setTimeout(() => d.remove(), 4700);
      },
      marcaNuevo(id) { ui.nuevos.add(id); setTimeout(() => ui.nuevos.delete(id), 2600); },
      cli(o) { Object.assign(ui.cli, o); renderCli(); },
      hoja(html) { ui.cli.hoja = html; renderCli(); },
      cierraHoja() { ui.cli.hoja = null; renderCli(); },
      // pago simulado: muestra "procesando" y llama ok() a los 1,6 s
      pagar(total, ok) {
        api.hoja(`<div class="asa"></div><div class="c-pago"><div class="mp">◉ Pago online · Mercado Pago</div><div class="spin"></div><p style="color:var(--cli-mute);font-size:14px">Procesando ${money(total)}…</p><p style="color:var(--cli-mute);font-size:11px;margin-top:14px">Demo: no se cobra nada</p></div>`);
        setTimeout(ok, 1600);
      },
      irTab(id) { ui.tab = id; renderPan(); },
      render() { render(); },
    };
    window.D = api;
    window.A = cfg.acciones ? Object.fromEntries(Object.entries(cfg.acciones).map(([k, f]) => [k, (...a) => f(api, ...a)])) : {};

    // ---------- armado de la página ----------
    document.body.innerHTML = `
      <header class="top">
        <a class="logo" href="../index.html"><i></i>PILOTO</a>
        <span class="rubro">Demo para ${esc(cfg.rubro.toLowerCase())} · ${esc(cfg.nombre)} es un negocio inventado</span>
        <span class="sp"></span>
        <div class="vistas"><button data-v="cli">Tu cliente</button><button data-v="pan">Tu panel</button></div>
        <button class="btn-x" id="reset" title="Vuelve la demo a cero">↺ Reiniciar</button>
        <a class="cta-top" href="../index.html#contacto">Lo quiero</a>
      </header>
      <main class="escenario">
        <section class="col-cli"><div class="etq"><b></b>Lo que ve tu cliente</div><div class="tel"><div class="notch"></div><div class="cli" id="cli"></div></div></section>
        <section class="col-pan"><div class="etq"><b></b>Lo que ves vos · se actualiza solo</div><div class="panel" id="pan"></div></section>
      </main>
      <div class="toasts" id="toasts"></div>`;
    document.body.dataset.vista = 'cli';
    document.querySelectorAll('.vistas button').forEach((b) => b.onclick = () => { document.body.dataset.vista = b.dataset.v; marcaVista(); window.scrollTo(0, 0); });
    const marcaVista = () => document.querySelectorAll('.vistas button').forEach((b) => b.classList.toggle('on', b.dataset.v === document.body.dataset.vista));
    marcaVista();
    $('#reset').onclick = () => { if (confirm('¿Volver la demo a cero? Se borran los pedidos de prueba que hiciste.')) { reinicia(); S.v = cfg.version; guarda(); api.S = S; ui.cli = {}; render(); } };

    function renderCli() {
      const cli = $('#cli'), y = cli.scrollTop;
      cli.innerHTML = cfg.cliente(api) + (ui.cli.hoja ? `<div class="c-hoja" onclick="if(event.target===this)D.cierraHoja()"><div>${ui.cli.hoja}</div></div>` : '');
      cli.scrollTop = y;
    }
    function renderPan() {
      const tabs = cfg.panel.map((t) => { const bd = t.badge ? t.badge(api) : 0; return `<button class="${t.id === ui.tab ? 'on' : ''}" onclick="D.irTab('${t.id}')">${esc(t.nombre)}${bd ? `<span class="bdg">${bd}</span>` : ''}</button>`; }).join('');
      const tab = cfg.panel.find((t) => t.id === ui.tab) || cfg.panel[0];
      $('#pan').innerHTML = `<div class="p-head"><h2>${esc(cfg.nombre)} · panel</h2><span class="vivo"><i></i>EN VIVO</span><span style="flex:1"></span><span style="font-size:13px;color:var(--mute)">${esc(hoyTxt())}</span></div>
        <div class="p-tabs">${tabs}</div><div class="p-body">${cfg.guia && ui.tab === cfg.panel[0].id ? `<div class="guia">👉 ${cfg.guia}</div>` : ''}${tab.render(api)}</div>`;
    }
    function render() { api.S = S; renderCli(); renderPan(); }
    // otra pestaña del navegador con la misma demo: se sincroniza sola
    window.addEventListener('storage', (e) => { if (e.key === KEY) { S = lee() || S; render(); } });
    render();
  }

  // ---------- piezas comunes de panel ----------
  PILOTO.barras = (vals, labels) => { const mx = Math.max(...vals, 1); return `<div class="barras">${vals.map((v, i) => `<div><i class="${v === mx ? 'max' : ''}" style="height:${Math.max(4, 100 * v / mx)}%"></i><span>${labels[i]}</span></div>`).join('')}</div>`; };
  PILOTO.avisos = (api, n = 8) => api.S.avisos.length ? api.S.avisos.slice(0, n).map((a) => `<div class="aviso"><div class="ic">${a.ic}</div><div><b>${esc(a.titulo)}</b><p>${esc(a.texto)}</p></div><time>${a.t}</time></div>`).join('') : '<p style="color:var(--mute);font-size:14px">Todavía no salió ningún aviso. Hacé un pedido desde el celular.</p>';
  PILOTO.autos = (api, lista) => lista.map((a) => `<div class="auto"><div class="sw"></div><div><b>${esc(a.titulo)}</b><p>${esc(a.texto)}</p></div><span class="cnt">${api.S.cont[a.id] || 0} ${a.unidad || 'veces'}</span></div>`).join('');
  PILOTO.hoja = (api, cols, filas) => `<div class="hoja-calc"><table><tr><th></th>${cols.map((c, i) => `<th>${String.fromCharCode(65 + i)}</th>`).join('')}</tr><tr><td style="background:#F8F9FA;color:#777">1</td>${cols.map((c) => `<td style="font-weight:700;background:#F8F9FA">${esc(c)}</td>`).join('')}</tr>${filas.map((f, i) => `<tr class="${api.ui.nuevos.has(f._id) ? 'nuevo' : ''}"><td style="background:#F8F9FA;color:#777">${i + 2}</td>${f.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;
})();
