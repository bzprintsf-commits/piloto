// Demo LA ESQUINA · rotisería inventada. Menú y pago online, comanda impresa, cocina en tablero y aviso de "listo".
(function () {
  const MENU = [
    ['m1', 'Platos', '🍖', 'Milanesa napolitana', 'con papas fritas', 9800], ['m2', 'Platos', '🍗', 'Pollo al horno', 'medio pollo con papas', 8900], ['m3', 'Platos', '🥘', 'Guiso de lentejas', 'porción abundante', 6900],
    ['m4', 'Platos', '🍝', 'Ñoquis con tuco', 'caseros', 7200], ['e1', 'Empanadas', '🥟', 'Empanadas de carne', 'docena', 14400], ['e2', 'Empanadas', '🥟', 'Empanadas de jamón y queso', 'docena', 13800],
    ['t1', 'Tartas', '🥧', 'Tarta de verdura', 'entera, 8 porciones', 11500], ['p1', 'Postres', '🍮', 'Flan con dulce de leche', 'porción', 3600], ['b1', 'Bebidas', '🥤', 'Gaseosa 1,5 L', '', 3200],
  ].map(([id, cat, ic, nombre, desc, precio]) => ({ id, cat, ic, nombre, desc, precio }));
  const item = (id) => MENU.find((m) => m.id === id);
  const COLS = [['nuevo', 'Nuevos'], ['cocina', 'En cocina'], ['listo', 'Listos'], ['entregado', 'Entregados']];
  const tot = (carr) => Object.entries(carr || {}).reduce((a, [id, q]) => a + item(id).precio * q, 0);
  const cant = (carr) => Object.values(carr || {}).reduce((a, q) => a + q, 0);
  const desc = (carr) => Object.entries(carr).map(([id, q]) => `${q} ${item(id).nombre.toLowerCase()}`).join(', ');
  const ticket = (p) => `  LA ESQUINA · COMANDA\n  ${p.id}   ${p.h}\n  --------------------------\n${Object.entries(p.carr).map(([id, q]) => `  ${q} x ${item(id).nombre}`).join('\n')}\n  --------------------------\n  Retira: ${p.ret}\n  ${p.nota ? 'NOTA: ' + p.nota : ''}\n  PAGADO ${'$' + p.total.toLocaleString('es-AR')}`;

  PILOTO.demo({
    id: 'rotiseria', version: 2, nombre: 'LA ESQUINA', rubro: 'Rotiserías', color: '#E5483B',
    hero: 'radial-gradient(120% 80% at 85% 0%, rgba(229,72,59,.5), transparent 60%), linear-gradient(165deg,#24150F,#120B08)',
    guia: 'Pedí desde el celular. La comanda sale impresa sola y el pedido aparece en <b>Cocina</b>. Pasalo a “Listo” y mirá cómo el celular del cliente se entera al instante.',
    seed: () => ({
      pedidos: [
        { id: 'LE-0051', cli: 'Gaby', carr: { m1: 2, b1: 1 }, total: 22800, ret: '20:30', est: 'entregado', h: '20:02' },
        { id: 'LE-0052', cli: 'Raúl', carr: { e1: 1 }, total: 14400, ret: '20:45', est: 'listo', h: '20:11' },
        { id: 'LE-0053', cli: 'Ana', carr: { m2: 1, t1: 1 }, total: 20400, ret: '21:00', est: 'cocina', h: '20:19', nota: 'sin sal' },
        { id: 'LE-0054', cli: 'Lucho', carr: { m4: 2, p1: 2 }, total: 21600, ret: '21:00', est: 'cocina', h: '20:24' }],
      porHora: [4, 9, 17, 22, 11, 3], vendido: 612000, seq: 55, mio: null,
      avisos: [{ ic: '🔔', titulo: 'Aviso al cliente', texto: 'Raúl · “Tu pedido LE-0052 está listo”', t: '20:38' }, { ic: '🖨️', titulo: 'Comanda impresa', texto: 'LE-0054 · cocina', t: '20:24' }],
      cont: { pedidos: 1893, comanda: 1893, listo: 1811, prod: 64 },
    }),
    cliente: (D) => {
      const S = D.S, c = D.ui.cli, cat = c.cat || 'Platos', carr = c.carr || {}, mio = S.mio && S.pedidos.find((p) => p.id === S.mio);
      const paso = mio ? COLS.findIndex(([k]) => k === mio.est) : -1;
      return `
      <div class="c-hero" style="padding-bottom:18px">
        <div class="c-marca"><b>LA ESQUINA</b><span style="font-size:12px;opacity:.7">rotisería</span></div>
        <div class="c-estado"><i></i>Tomando pedidos · retiro desde las 20:30</div>
        <div class="c-sub" style="margin-top:12px">Pedí y pagá acá. Te avisamos cuando está listo: llegás y te lo llevás.</div>
      </div>
      ${mio ? `<div class="c-sec" style="background:#FFF6F4;border-bottom:1px solid #F6DDD8"><b style="font-size:15px">Tu pedido ${mio.id}</b><div style="display:flex;gap:6px;margin-top:10px">${['Recibido', 'En cocina', 'Listo', 'Retirado'].map((t, i) => `<div style="flex:1;text-align:center;font-size:11.5px;font-weight:700;color:${i <= paso ? 'var(--a)' : '#B5B9BE'}"><div style="height:6px;border-radius:4px;margin-bottom:6px;background:${i <= paso ? 'var(--a)' : '#E6E8EA'}"></div>${t}</div>`).join('')}</div>${mio.est === 'listo' ? '<p style="margin-top:12px;font-weight:800;color:#1DB954">✓ ¡Está listo! Pasá a retirarlo.</p>' : ''}</div>` : ''}
      <div class="c-sec" style="padding-bottom:90px"><h3>Menú de hoy</h3><div class="c-mute">Cocina abierta hasta las 23 h.</div>
        <div class="c-chips">${['Platos', 'Empanadas', 'Tartas', 'Postres', 'Bebidas'].map((x) => `<button class="${x === cat ? 'on' : ''}" onclick="D.cli({cat:'${x}'})">${x}</button>`).join('')}</div>
        ${MENU.filter((m) => m.cat === cat).map((m) => { const n = carr[m.id] || 0; return `<div class="c-item"><div class="c-thumb">${m.ic}</div><div class="t"><b>${m.nombre}</b><span>${m.desc}</span><div class="p">${D.money(m.precio)}</div></div>${n ? `<div class="c-step"><button onclick="A.mas('${m.id}',-1)">−</button><span>${n}</span><button onclick="A.mas('${m.id}',1)">+</button></div>` : `<button class="c-add" onclick="A.mas('${m.id}',1)">Agregar</button>`}</div>`; }).join('')}
      </div>
      ${cant(carr) ? `<div class="c-carrito"><button class="c-btn" onclick="A.ver()"><i>${cant(carr)}</i><span>Ver pedido</span><b>${D.money(tot(carr))}</b></button></div>` : ''}`;
    },
    acciones: {
      mas(D, id, k) { const c = D.ui.cli.carr = D.ui.cli.carr || {}; c[id] = Math.max(0, (c[id] || 0) + k); if (!c[id]) delete c[id]; D.cli({}); },
      ver(D) { const c = D.ui.cli.carr, t = tot(c);
        D.hoja(`<div class="asa"></div><h3 style="font-size:22px;font-weight:900">Tu pedido</h3>
          <div class="c-res">${Object.entries(c).map(([id, q]) => `<div><span>${q} × ${item(id).nombre}</span><span>${D.money(item(id).precio * q)}</span></div>`).join('')}<div class="tot"><span>Total</span><span>${D.money(t)}</span></div></div>
          <div class="c-campo"><label>¿A qué hora retirás?</label><select id="f-h"><option>21:00</option><option>21:15</option><option>21:30</option><option>21:45</option></select></div>
          <div class="c-campo"><label>Tu nombre</label><input id="f-n" value="Caro"></div>
          <div class="c-campo"><label>Aclaración para la cocina</label><input id="f-x" placeholder="Ej: sin cebolla" value="sin cebolla"></div>
          <button class="c-btn" onclick="A.pagar()">Pagar ${D.money(t)}</button>`); },
      pagar(D) { const c = { ...D.ui.cli.carr }, t = tot(c), ret = document.getElementById('f-h').value, n = document.getElementById('f-n').value || 'Cliente', x = document.getElementById('f-x').value;
        D.pagar(t, () => { const S = D.S, p = { id: D.num('LE'), cli: n, carr: c, total: t, ret, est: 'nuevo', h: D.hora(), nota: x };
          S.pedidos.unshift(p); S.mio = p.id; S.vendido += t; S.porHora[3] += 1; D.ui.cli.carr = {};
          D.aviso('💳', 'Pago aprobado ' + p.id, `${n} · ${D.money(t)} · retira ${ret}`, 'pedidos');
          D.aviso('🖨️', 'Comanda impresa', `${p.id} · ${desc(c)}${x ? ' · ' + x : ''}`, 'comanda');
          D.marcaNuevo(p.id); D.ui.tab = 'cocina'; D.ui.ticket = p.id; D.guarda();
          D.toast('🖨️', 'Pedido ' + p.id + ' · comanda impresa', `${desc(c)} · retira ${ret}`);
          D.hoja(`<div class="c-ok"><div class="ico">✓</div><h3>¡Pedido ${p.id} pagado!</h3><p>Ya está en la cocina. Te avisamos por WhatsApp cuando esté listo.</p><div class="c-ticket"><b>Retirás a las ${ret}</b><br>${desc(c)}</div><button class="c-btn sec" onclick="D.cierraHoja()">Ver mi pedido</button></div>`); }); },
      mover(D, id) { const p = D.S.pedidos.find((x) => x.id === id), i = COLS.findIndex(([k]) => k === p.est); p.est = COLS[Math.min(3, i + 1)][0];
        if (p.est === 'listo') { D.aviso('🔔', 'Aviso al cliente', `${p.cli} · “Tu pedido ${p.id} está listo”`, 'listo'); D.toast('🔔', 'Avisado: ' + p.cli, 'Le llegó “tu pedido está listo”'); }
        D.ui.ticket = null; D.guarda(); },
    },
    panel: [
      { id: 'cocina', nombre: 'Cocina', badge: (D) => D.S.pedidos.filter((p) => p.est === 'nuevo').length, render: (D) => {
        const tk = D.ui.ticket && D.S.pedidos.find((p) => p.id === D.ui.ticket);
        return `${tk ? `<div style="display:flex;gap:18px;align-items:center;margin-bottom:16px;flex-wrap:wrap"><div class="ticket">${D.esc(ticket(tk))}</div><div style="font-size:14px;color:var(--mute);max-width:300px"><b style="color:var(--lima);font-size:16px">🖨️ Comanda impresa sola</b><br>Apenas entra el pago, la comanda sale por la impresora de la cocina. Nadie copia nada a mano.</div></div>` : ''}
        <div class="kanban">${COLS.map(([k, t]) => { const l = D.S.pedidos.filter((p) => p.est === k); return `<div class="kcol"><h5>${t}<span>${l.length}</span></h5>${l.map((p) => `<div class="kcard" style="${D.ui.nuevos.has(p.id) ? 'border-color:var(--lima)' : ''}"><b><span>${p.id}</span><span style="color:var(--mute);font-weight:600">${p.ret}</span></b><p>${D.esc(p.cli)} · ${D.esc(desc(p.carr))}${p.nota ? `<br><span style="color:var(--warn)">⚠ ${D.esc(p.nota)}</span>` : ''}</p>${k !== 'entregado' ? `<button class="b sm ${k === 'cocina' ? '' : 'sec'}" onclick="A.mover('${p.id}')">${k === 'nuevo' ? 'A cocina →' : k === 'cocina' ? 'Listo ✓' : 'Entregado'}</button>` : ''}</div>`).join('')}</div>`; }).join('')}</div>`; } },
      { id: 'inicio', nombre: 'Resumen', render: (D) => { const S = D.S, n = S.pedidos.length + 46;
        return `<div class="kpis"><div class="kpi dest"><span>Vendido hoy</span><b class="num">${D.money(S.vendido)}</b><small class="up">todo cobrado antes de cocinar</small></div><div class="kpi"><span>Pedidos</span><b class="num">${n}</b><small>sin atender el teléfono</small></div><div class="kpi"><span>Ticket promedio</span><b class="num">${D.money(S.vendido / n)}</b><small></small></div><div class="kpi"><span>Pedidos mal anotados</span><b class="num">0</b><small class="up">todo por escrito</small></div></div>
          <div class="grid2"><div class="caja"><h4>Pedidos por hora</h4>${PILOTO.barras(S.porHora, ['19', '20', '21', '22', '23', '00'])}</div><div class="caja"><h4>Lo último que hizo Piloto solo</h4>${PILOTO.avisos(D, 4)}</div></div>`; } },
      { id: 'prod', nombre: 'Producción', render: (D) => { const s = {}; D.S.pedidos.filter((p) => p.est !== 'entregado').forEach((p) => Object.entries(p.carr).forEach(([id, q]) => (s[id] = (s[id] || 0) + q)));
        return `<div class="fila-acc"><span class="txt">Lo que falta cocinar ahora, sumado solo. A las 18 h Piloto te manda la producción estimada del día según cómo vendiste las últimas semanas.</span></div><table><tr><th></th><th>Plato</th><th>Pendiente</th></tr>${Object.entries(s).map(([id, q]) => `<tr><td>${item(id).ic}</td><td>${item(id).nombre}</td><td class="num"><b>${q}</b></td></tr>`).join('') || '<tr><td colspan="3" style="color:var(--mute)">Nada pendiente.</td></tr>'}</table>`; } },
      { id: 'auto', nombre: 'Automatizaciones', render: (D) => PILOTO.autos(D, [
        { id: 'pedidos', titulo: 'Menú online con pago anticipado', texto: 'El cliente pide, elige horario y paga. Nada de anotar en cuaderno.', unidad: 'pedidos' },
        { id: 'comanda', titulo: 'Comanda impresa sola', texto: 'Cada pedido pagado sale por la impresora de la cocina, con las aclaraciones.', unidad: 'comandas' },
        { id: 'listo', titulo: 'Aviso de “tu pedido está listo”', texto: 'Cuando la cocina lo marca como listo, el cliente recibe el mensaje.', unidad: 'avisos' },
        { id: 'prod', titulo: 'Producción del día', texto: 'A las 18 h te llega cuánto preparar de cada plato.', unidad: 'reportes' }]) },
      { id: 'avisos', nombre: 'Mensajes enviados', render: (D) => PILOTO.avisos(D, 40) },
      { id: 'planilla', nombre: 'Planilla', render: (D) => `<p style="font-size:13px;color:var(--mute);margin-bottom:10px">Cada pedido queda en tu planilla de Google.</p>` + PILOTO.hoja(D, ['Pedido', 'Hora', 'Cliente', 'Detalle', 'Total', 'Retira', 'Estado'], D.S.pedidos.map((p) => Object.assign([p.id, p.h, p.cli, desc(p.carr), D.money(p.total), p.ret, COLS.find(([k]) => k === p.est)[1]], { _id: p.id }))) },
    ],
  });
})();
