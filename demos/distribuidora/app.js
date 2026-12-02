// Demo NORTE · distribuidora mayorista inventada. Catálogo con precios del día, pedido y pago online, lista por %, cuentas corrientes.
(function () {
  const PROD = [
    ['g1', 'Bebidas', '🥤', 'Gaseosa cola 2,25 L', 'bulto × 6', 14800], ['g2', 'Bebidas', '🍋', 'Gaseosa lima 2,25 L', 'bulto × 6', 13900], ['g3', 'Bebidas', '💧', 'Agua mineral 2 L', 'bulto × 6', 7200],
    ['g4', 'Bebidas', '🧃', 'Jugo en polvo surtido', 'caja × 20', 6400], ['g5', 'Bebidas', '🍺', 'Cerveza lata 473 ml', 'pack × 24', 31500],
    ['a1', 'Almacén', '🧉', 'Yerba mate 1 kg', 'bulto × 10', 38000], ['a2', 'Almacén', '🍪', 'Galletitas surtidas', 'caja × 24', 19900], ['a3', 'Almacén', '🍝', 'Fideos secos 500 g', 'bulto × 20', 16800],
    ['a4', 'Almacén', '🫒', 'Aceite girasol 1,5 L', 'bulto × 12', 34600], ['a5', 'Almacén', '🍚', 'Arroz largo fino 1 kg', 'bulto × 10', 12900],
    ['l1', 'Limpieza', '🧴', 'Lavandina 1 L', 'bulto × 12', 11500], ['l2', 'Limpieza', '🧼', 'Detergente 750 ml', 'bulto × 12', 15200], ['l3', 'Limpieza', '🧻', 'Papel higiénico × 4', 'bulto × 12', 21400],
  ].map(([id, cat, ic, nombre, uni, precio]) => ({ id, cat, ic, nombre, uni, precio }));
  const COMERCIOS = [['Almacén Don Luis', 0], ['Kiosco El Puente', 86500], ['Autoservicio Mitre', 214300], ['Despensa La Rubia', 0], ['Maxikiosco 24', 41200], ['Almacén Los Hermanos', 128900], ['Super Barrio Sur', 0]];
  const sumaCarr = (D) => Object.entries(D.ui.cli.carr || {}).reduce((a, [id, q]) => { const p = D.S.prod.find((x) => x.id === id); return a + (p ? p.precio * q : 0); }, 0);
  const bultos = (D) => Object.values(D.ui.cli.carr || {}).reduce((a, q) => a + q, 0);

  PILOTO.demo({
    id: 'distribuidora', version: 2, nombre: 'NORTE', rubro: 'Distribuidoras', color: '#2B6CFF',
    hero: 'radial-gradient(120% 80% at 85% 0%, rgba(43,108,255,.5), transparent 60%), linear-gradient(165deg,#12192B,#0B0F18)',
    guia: 'Hacé un pedido como “Almacén Don Luis” en el celular. Después andá a <b>Lista de precios</b>, subí un 8% y mirá cómo cambian los precios del catálogo al instante.',
    seed: () => ({
      prod: PROD.map((p) => ({ ...p })), listaFecha: 'lunes', aumento: 0,
      clientes: COMERCIOS.map(([n, s], i) => ({ id: 'c' + i, nombre: n, saldo: s })),
      pedidos: [
        { id: 'NT-0377', comercio: 'Kiosco El Puente', bultos: 14, total: 186400, pago: 'Cuenta corriente', est: 'Entregado', h: '08:40' },
        { id: 'NT-0378', comercio: 'Autoservicio Mitre', bultos: 31, total: 512700, pago: 'Pagado', est: 'En reparto', h: '09:15' },
        { id: 'NT-0379', comercio: 'Super Barrio Sur', bultos: 9, total: 121600, pago: 'Pagado', est: 'Preparando', h: '10:02' },
        { id: 'NT-0380', comercio: 'Maxikiosco 24', bultos: 6, total: 78300, pago: 'Cuenta corriente', est: 'Preparando', h: '10:31' }],
      ventas: [1840000, 2210000, 1960000, 2480000, 2730000, 0], seq: 381,
      avisos: [{ ic: '📄', titulo: 'Resumen de cuenta enviado', texto: 'Autoservicio Mitre · saldo $214.300', t: '09:00' }, { ic: '💳', titulo: 'Pago recibido', texto: 'Super Barrio Sur · NT-0379 · $121.600', t: '10:02' }],
      cont: { lista: 18, pedidos: 1247, saldos: 96, pagos: 803 },
    }),

    cliente: (D) => {
      const S = D.S, c = D.ui.cli, cat = c.cat || 'Todo', q = (c.q || '').toLowerCase();
      const lista = S.prod.filter((p) => (cat === 'Todo' || p.cat === cat) && p.nombre.toLowerCase().includes(q));
      const yo = S.clientes[0];
      return `
      <div class="c-hero" style="padding-bottom:18px">
        <div class="c-marca"><b>NORTE</b><span style="font-size:12px;opacity:.7">distribuidora mayorista</span></div>
        <div class="c-estado"><i></i>Hola, ${D.esc(yo.nombre)} · ${yo.saldo ? 'saldo ' + D.money(yo.saldo) : 'cuenta al día'}</div>
        <div class="c-sub" style="margin-top:12px">${S.aumento ? `<b style="color:#fff">Lista actualizada hoy (+${S.aumento}%).</b> ` : ''}Pedí antes de las 18 h y te llega mañana.</div>
      </div>
      <div class="c-sec" style="padding-bottom:90px">
        <input class="c-buscar" placeholder="Buscar producto…" value="${D.esc(c.q || '')}" oninput="A.buscar(this.value)">
        <div class="c-chips">${['Todo', 'Bebidas', 'Almacén', 'Limpieza'].map((x) => `<button class="${x === cat ? 'on' : ''}" onclick="A.cat('${x}')">${x}</button>`).join('')}</div>
        ${lista.map((p) => { const n = (c.carr || {})[p.id] || 0; return `<div class="c-item"><div class="c-thumb">${p.ic}</div><div class="t"><b>${p.nombre}</b><span>${p.uni}</span><div class="p">${p.viejo ? `<s>${D.money(p.viejo)}</s>` : ''}${D.money(p.precio)}</div></div>
          ${n ? `<div class="c-step"><button onclick="A.mas('${p.id}',-1)">−</button><span>${n}</span><button onclick="A.mas('${p.id}',1)">+</button></div>` : `<button class="c-add" onclick="A.mas('${p.id}',1)">Agregar</button>`}</div>`; }).join('')}
      </div>
      ${bultos(D) ? `<div class="c-carrito"><button class="c-btn" onclick="A.ver()"><i>${bultos(D)} bultos</i><span>Ver pedido</span><b>${D.money(sumaCarr(D))}</b></button></div>` : ''}`;
    },
    acciones: {
      buscar(D, v) { D.ui.cli.q = v; const el = document.activeElement; D.cli({}); const i = document.querySelector('.c-buscar'); if (i) { i.focus(); i.setSelectionRange(v.length, v.length); } },
      cat(D, x) { D.cli({ cat: x }); },
      mas(D, id, k) { const c = D.ui.cli.carr = D.ui.cli.carr || {}; c[id] = Math.max(0, (c[id] || 0) + k); if (!c[id]) delete c[id]; D.cli({}); },
      ver(D) {
        const S = D.S, c = D.ui.cli.carr || {}, tot = sumaCarr(D);
        D.hoja(`<div class="asa"></div><h3 style="font-size:22px;font-weight:900">Tu pedido</h3><p style="color:var(--cli-mute);font-size:14px;margin:2px 0 10px">Almacén Don Luis · entrega mañana</p>
          <div class="c-res">${Object.entries(c).map(([id, q]) => { const p = S.prod.find((x) => x.id === id); return `<div><span>${q} × ${p.nombre}</span><span>${D.money(p.precio * q)}</span></div>`; }).join('')}<div class="tot"><span>Total</span><span>${D.money(tot)}</span></div></div>
          <div class="c-campo"><label>Entrega</label><select id="f-ent"><option>Mañana a la mañana</option><option>Mañana a la tarde</option></select></div>
          <button class="c-btn" onclick="A.confirmar('mp')">Pagar ahora ${D.money(tot)}</button>
          <button class="c-btn sec" style="margin-top:8px" onclick="A.confirmar('cc')">Cargar a mi cuenta corriente</button>`);
      },
      confirmar(D, modo) {
        const S = D.S, tot = sumaCarr(D), b = bultos(D), fin = () => {
          const id = D.num('NT'), cl = S.clientes[0];
          S.pedidos.unshift({ id, comercio: cl.nombre, bultos: b, total: tot, pago: modo === 'mp' ? 'Pagado' : 'Cuenta corriente', est: 'Nuevo', h: D.hora() });
          if (modo === 'cc') cl.saldo += tot; S.ventas[5] += tot;
          D.aviso('🧾', 'Pedido nuevo ' + id, `${cl.nombre} · ${b} bultos · ${D.money(tot)}`, 'pedidos');
          D.aviso(modo === 'mp' ? '💳' : '📒', modo === 'mp' ? 'Pago recibido' : 'Cargado a cuenta corriente', `${cl.nombre} · ${D.money(tot)}${modo === 'cc' ? ' · saldo ' + D.money(cl.saldo) : ''}`, modo === 'mp' ? 'pagos' : 'saldos');
          D.marcaNuevo(id); D.ui.cli.carr = {}; D.guarda();
          D.toast('🧾', 'Pedido ' + id + ' · ' + cl.nombre, `${b} bultos · ${D.money(tot)} · ${modo === 'mp' ? 'pagado' : 'a cuenta corriente'}`);
          D.hoja(`<div class="c-ok"><div class="ico">✓</div><h3>Pedido ${id} recibido</h3><p>Te llega mañana. Te mandamos el comprobante por WhatsApp.</p><div class="c-ticket"><b>${b} bultos · ${D.money(tot)}</b><br>${modo === 'mp' ? 'Pagado online' : 'Cargado a tu cuenta corriente'}</div><button class="c-btn sec" onclick="D.cierraHoja()">Seguir comprando</button></div>`);
        };
        modo === 'mp' ? D.pagar(tot, fin) : fin();
      },
      aumentar(D) {
        const pct = parseFloat(document.getElementById('pct').value.replace(',', '.')) || 0, cat = document.getElementById('pcat').value; if (!pct) return;
        let n = 0; D.S.prod.forEach((p) => { if (cat === 'Todo' || p.cat === cat) { p.viejo = p.precio; p.precio = Math.round(p.precio * (1 + pct / 100) / 10) * 10; n++; } });
        D.S.aumento = pct; D.S.listaFecha = 'hoy';
        D.aviso('🏷️', `Lista actualizada +${pct}%`, `${n} productos${cat === 'Todo' ? '' : ' de ' + cat} · la web ya muestra los precios nuevos`, 'lista');
        D.aviso('📣', 'Lista nueva enviada', `WhatsApp y mail a ${D.S.clientes.length + 35} comercios con el PDF de precios`, 'lista');
        D.guarda(); D.toast('🏷️', `+${pct}% aplicado a ${n} productos`, 'Catálogo actualizado y lista enviada a tus clientes');
      },
      entregar(D, id) { const p = D.S.pedidos.find((x) => x.id === id); p.est = p.est === 'Nuevo' || p.est === 'Preparando' ? 'En reparto' : 'Entregado'; if (p.est === 'Entregado') D.aviso('🚚', 'Entregado ' + id, p.comercio + ' · remito firmado', 'pedidos'); D.guarda(); },
      resumen(D, id) { const c = D.S.clientes.find((x) => x.id === id); D.aviso('📄', 'Resumen de cuenta enviado', `${c.nombre} · saldo ${D.money(c.saldo)} · con link de pago`, 'saldos'); c.env = true; D.guarda(); D.toast('📄', 'Resumen enviado', c.nombre); },
    },
    panel: [
      { id: 'inicio', nombre: 'Resumen', render: (D) => { const S = D.S, deuda = S.clientes.reduce((a, c) => a + c.saldo, 0), hoy = S.pedidos.length;
        return `<div class="kpis"><div class="kpi dest"><span>Vendido hoy</span><b class="num">${D.money(S.ventas[5] + 899000)}</b><small class="up">▲ 9% vs. martes pasado</small></div>
          <div class="kpi"><span>Pedidos hoy</span><b class="num">${hoy}</b><small>sin un solo WhatsApp</small></div>
          <div class="kpi"><span>Deuda en la calle</span><b class="num">${D.money(deuda)}</b><small class="dn">${S.clientes.filter((c) => c.saldo).length} comercios</small></div>
          <div class="kpi"><span>Lista de precios</span><b>${S.listaFecha === 'hoy' ? 'Hoy' : 'Lunes'}</b><small>${S.aumento ? '+' + S.aumento + '% aplicado' : 'actualizada'}</small></div></div>
          <div class="grid2"><div class="caja"><h4>Ventas por día</h4>${PILOTO.barras(S.ventas.map((v, i) => i === 5 ? v + 899000 : v), ['JUE', 'VIE', 'SÁB', 'LUN', 'MAR', 'HOY'])}</div><div class="caja"><h4>Lo último que hizo Piloto solo</h4>${PILOTO.avisos(D, 4)}</div></div>`; } },
      { id: 'pedidos', nombre: 'Pedidos', badge: (D) => D.S.pedidos.filter((p) => p.est === 'Nuevo').length, render: (D) => `<table><tr><th>N°</th><th>Comercio</th><th>Bultos</th><th>Total</th><th>Pago</th><th>Estado</th><th></th></tr>${D.S.pedidos.map((p) => `<tr class="${D.ui.nuevos.has(p.id) ? 'nuevo' : ''}"><td class="num"><b>${p.id}</b></td><td>${D.esc(p.comercio)}</td><td class="num">${p.bultos}</td><td class="num">${D.money(p.total)}</td><td><span class="est ${p.pago === 'Pagado' ? 'ok' : 'warn'}">${p.pago}</span></td><td><span class="est ${p.est === 'Entregado' ? 'mute' : p.est === 'Nuevo' ? 'info' : 'ok'}">${p.est}</span></td><td style="text-align:right">${p.est === 'Entregado' ? '' : `<button class="b sm sec" onclick="A.entregar('${p.id}')">${p.est === 'En reparto' ? 'Entregado' : 'Salió'}</button>`}</td></tr>`).join('')}</table>` },
      { id: 'lista', nombre: 'Lista de precios', render: (D) => `<div class="fila-acc"><span class="txt">Cargás el aumento una vez: se actualiza el catálogo, la planilla y se manda la lista nueva a todos tus clientes.</span>
          <select id="pcat" class="inp" style="width:auto"><option>Todo</option><option>Bebidas</option><option>Almacén</option><option>Limpieza</option></select><input id="pct" class="inp" value="8" inputmode="decimal"> <span style="color:var(--mute)">%</span><button class="b" onclick="A.aumentar()">Aplicar y avisar</button></div>
          <table><tr><th></th><th>Producto</th><th>Presentación</th><th>Antes</th><th>Precio</th></tr>${D.S.prod.map((p) => `<tr><td>${p.ic}</td><td>${p.nombre}</td><td style="color:var(--mute)">${p.uni}</td><td class="num" style="color:var(--mute)">${p.viejo ? D.money(p.viejo) : '—'}</td><td class="num"><b style="${p.viejo ? 'color:var(--lima)' : ''}">${D.money(p.precio)}</b></td></tr>`).join('')}</table>` },
      { id: 'cuentas', nombre: 'Cuentas corrientes', render: (D) => `<div class="fila-acc"><span class="txt">El saldo de cada comercio se actualiza con cada pedido y cada pago. Los lunes Piloto manda el resumen solo.</span></div><table><tr><th>Comercio</th><th>Saldo</th><th></th></tr>${D.S.clientes.map((c) => `<tr><td>${D.esc(c.nombre)}</td><td class="num"><b style="color:${c.saldo ? 'var(--warn)' : 'var(--ok)'}">${c.saldo ? D.money(c.saldo) : 'Al día'}</b></td><td style="text-align:right">${c.saldo ? (c.env ? '<span style="font-size:12px;color:var(--mute)">enviado ✓</span>' : `<button class="b sm sec" onclick="A.resumen('${c.id}')">Mandar resumen</button>`) : ''}</td></tr>`).join('')}</table>` },
      { id: 'auto', nombre: 'Automatizaciones', render: (D) => PILOTO.autos(D, [
        { id: 'pedidos', titulo: 'Pedidos desde el link, con precios del día', texto: 'Cada comercio pide solo; el pedido entra numerado a la planilla y a esta pantalla.', unidad: 'pedidos' },
        { id: 'pagos', titulo: 'Cobro online', texto: 'Pago con Mercado Pago o transferencia; se concilia solo contra el pedido.', unidad: 'pagos' },
        { id: 'lista', titulo: 'Lista de precios por porcentaje', texto: 'Un aumento actualiza todo y manda la lista nueva (WhatsApp + mail + PDF).', unidad: 'envíos' },
        { id: 'saldos', titulo: 'Cuenta corriente y resumen semanal', texto: 'Cada lunes, cada comercio con saldo recibe su resumen con link de pago.', unidad: 'resúmenes' }]) },
      { id: 'avisos', nombre: 'Mensajes enviados', render: (D) => PILOTO.avisos(D, 40) },
      { id: 'planilla', nombre: 'Planilla', render: (D) => `<p style="font-size:13px;color:var(--mute);margin-bottom:10px">Cada pedido queda en tu planilla de Google, en tu cuenta.</p>` + PILOTO.hoja(D, ['Pedido', 'Hora', 'Comercio', 'Bultos', 'Total', 'Pago', 'Estado'], D.S.pedidos.map((p) => Object.assign([p.id, p.h, p.comercio, p.bultos, D.money(p.total), p.pago, p.est], { _id: p.id }))) },
    ],
  });
})();
