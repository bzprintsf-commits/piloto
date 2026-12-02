// Demo FORJA · gimnasio inventado. Alta y pago online, cuotas, vencimientos y reactivación de socios.
(function () {
  const DIA = 864e5;
  const fecha = (off) => new Date(Date.now() + off * DIA).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' });
  const estado = (s) => s.vence < 0 ? ['Vencida', 'bad'] : s.vence <= 3 ? ['Vence en ' + s.vence + (s.vence === 1 ? ' día' : ' días'), 'warn'] : s.visita >= 15 ? ['Sin venir ' + s.visita + ' días', 'info'] : ['Al día', 'ok'];
  const abierto = () => { const d = new Date(), h = d.getHours() + d.getMinutes() / 60, dia = d.getDay();
    if (dia >= 1 && dia <= 5) return h >= 8 && h < 21 ? 'Abierto ahora · cierra a las 21:00' : 'Cerrado · abre a las 8:00';
    if (dia === 6) return h >= 10 && h < 13 ? 'Abierto ahora · cierra a las 13:00' : 'Cerrado · abre el lunes 8:00';
    return 'Cerrado · abre el lunes 8:00'; };
  const NOMBRES = [['Lucía Romero', 'libre', 18, 1], ['Martín Godoy', '3d', 2, 3], ['Sofía Ruiz', '2d', -3, 21], ['Tomás Bianchi', 'libre', 25, 0], ['Valentina Paz', '3d', 1, 2],
    ['Nicolás Ferro', '2d', 12, 17], ['Julieta Sosa', 'libre', -1, 4], ['Agustín Vera', '3d', 9, 0], ['Camila Duarte', '2d', 3, 19], ['Franco Medina', 'libre', 22, 1],
    ['Micaela Ortiz', '3d', 15, 26], ['Bruno Acosta', '2d', 6, 2], ['Rocío Benítez', 'libre', 28, 0], ['Ignacio Ríos', '3d', -6, 33]];
  const PLANES = [
    { id: '2d', nombre: '2 días', precio: 32000, inc: ['Musculación, días a elección', 'Rutina personalizada'] },
    { id: '3d', nombre: '3 días', precio: 36000, inc: ['Musculación, días a elección', 'Rutina personalizada', 'Seguimiento mensual'] },
    { id: 'libre', nombre: 'Pase libre', precio: 40000, dest: true, inc: ['Musculación + funcional', 'Rutina personalizada', 'Profe al lado en sala'] },
  ];
  const plan = (id) => PLANES.find((p) => p.id === id);

  PILOTO.demo({
    id: 'gimnasio', version: 2, nombre: 'FORJA', rubro: 'Gimnasios', color: '#FF6A2B',
    hero: 'radial-gradient(120% 80% at 80% 0%, rgba(255,106,43,.45), transparent 60%), linear-gradient(165deg,#1C1F24,#0D0F12)',
    guia: 'Anotate como socio desde el celular de la izquierda (tocá <b>“Lo quiero”</b> en un plan) y mirá cómo aparece acá, con el aviso de bienvenida ya enviado.',
    seed: () => ({
      socios: NOMBRES.map(([n, p, v, vi], i) => ({ id: 's' + i, nombre: n, plan: p, vence: v, visita: vi, alta: -60 - i * 9 })),
      cobrado: 2486000, altasMes: [9, 12, 8, 14, 11, 4], avisos: [
        { ic: '⏰', titulo: 'Aviso de vencimiento', texto: 'Martín Godoy · su cuota vence en 2 días', t: '09:00' },
        { ic: '👋', titulo: 'Te extrañamos', texto: 'Mensaje a Nicolás Ferro (17 días sin venir)', t: '10:00' },
        { ic: '💳', titulo: 'Cuota pagada', texto: 'Tomás Bianchi · Pase libre · $40.000', t: '08:12' }],
      cont: { venc: 37, extr: 22, bienv: 64, pagos: 212 },
    }),

    // ---------------- vista del cliente ----------------
    cliente: (D) => {
      const S = D.S, c = D.ui.cli;
      return `
      <div class="c-hero">
        <div class="c-marca"><b>FORJA</b><span style="font-size:12px;opacity:.7">centro de entrenamiento</span></div>
        <div class="c-estado"><i style="${abierto().startsWith('Cerrado') ? 'background:#FF5A4E' : ''}"></i>${abierto()}</div>
        <div class="c-h1">Entrená<br>con un <em>plan.</em></div>
        <div class="c-sub">Musculación y funcional con rutina personalizada y profes que te corrigen en sala.</div>
        <div style="display:flex;gap:8px;margin-top:16px;position:relative;z-index:1"><button class="c-add" onclick="document.getElementById('planes').scrollIntoView({behavior:'smooth'})">Quiero empezar →</button><button class="c-add" style="background:rgba(255,255,255,.12)" onclick="A.yaSoy()">Ya soy socio</button></div>
      </div>
      <div class="c-sec" style="background:#FAFAFA">
        ${['Elegís tu plan y pagás online', 'Un profe te arma la rutina', 'Te llega por WhatsApp y venís'].map((t, i) => `<div style="display:flex;gap:12px;align-items:center;padding:6px 0;font-size:14px"><b style="width:26px;height:26px;border-radius:50%;background:var(--a);color:#fff;display:grid;place-items:center;font-size:13px">${i + 1}</b>${t}</div>`).join('')}
      </div>
      <div class="c-sec" id="planes">
        <h3>Elegí tu plan</h3><div class="c-mute">Todos con rutina personalizada. Sin matrícula.</div>
        ${PLANES.map((p) => `<div class="c-plan ${p.dest ? 'dest' : ''}">${p.dest ? '<span class="tag">MÁS ELEGIDO</span>' : ''}<b>${p.nombre}</b><div class="pr">${D.money(p.precio)} <small>/ mes</small></div><ul>${p.inc.map((x) => `<li>${x}</li>`).join('')}</ul><button class="c-btn ${p.dest ? '' : 'sec'}" onclick="A.alta('${p.id}')">Lo quiero</button></div>`).join('')}
      </div>
      <div class="c-sec" style="background:#FAFAFA"><h3>Horarios</h3>
        <div class="c-res" style="background:#fff"><div><span>Lunes a viernes</span><b>8:00 a 21:00</b></div><div><span>Sábados</span><b>10:00 a 13:00</b></div><div><span>Funcional</span><b>9:00 y 19:00</b></div></div>
      </div>
      <div class="c-foot">FORJA es un gimnasio inventado para esta demo.<br>Web y sistema hechos por <b>Piloto</b>.</div>`;
    },

    acciones: {
      alta(D, id) {
        const p = plan(id);
        D.hoja(`<div class="asa"></div><h3 style="font-size:22px;font-weight:900">Alta en 2 minutos</h3><p style="color:var(--a);font-weight:800;font-size:14px;margin:4px 0 16px">${p.nombre} · ${D.money(p.precio)}/mes</p>
          <div class="c-campo"><label>Nombre y apellido</label><input id="f-nom" placeholder="Ej: Juan Martínez" value="Juan Martínez"></div>
          <div class="c-campo"><label>WhatsApp</label><input id="f-wa" inputmode="tel" value="342 555-0101"></div>
          <div class="c-campo"><label>Tu objetivo</label><select id="f-obj"><option>Ganar fuerza</option><option>Bajar de peso</option><option>Volver de una lesión</option><option>Rendir en mi deporte</option><option>Empezar de cero</option></select></div>
          <div class="c-campo"><label>¿Qué días venís?</label><select id="f-dias"><option>Lun · Mié · Vie</option><option>Mar · Jue</option><option>Todos los días</option></select></div>
          <div class="c-res"><div><span>${p.nombre}</span><span>${D.money(p.precio)}</span></div><div><span>Matrícula</span><span>$0</span></div><div class="tot"><span>Total hoy</span><span>${D.money(p.precio)}</span></div></div>
          <button class="c-btn" onclick="A.pagarAlta('${id}')">Pagar ${D.money(p.precio)}</button>`);
      },
      pagarAlta(D, id) {
        const p = plan(id), nom = (document.getElementById('f-nom').value || 'Socio nuevo').trim(), obj = document.getElementById('f-obj').value, dias = document.getElementById('f-dias').value;
        D.pagar(p.precio, () => {
          const S = D.S, s = { id: 'n' + Date.now(), nombre: nom, plan: id, vence: 30, visita: 0, alta: 0, nuevo: true, obj, dias };
          S.socios.unshift(s); S.cobrado += p.precio; S.altasMes[5]++;
          D.aviso('💳', 'Pago aprobado', `${nom} · ${p.nombre} · ${D.money(p.precio)}`, 'pagos');
          D.aviso('👋', 'Bienvenida enviada', `WhatsApp a ${nom.split(' ')[0]}: rutina para “${obj}”, ${dias}`, 'bienv');
          D.marcaNuevo(s.id); D.guarda();
          D.toast('🏋️', 'Nuevo socio · ' + nom, `${p.nombre} · pagó ${D.money(p.precio)} · ya está en la planilla`);
          D.hoja(`<div class="c-ok"><div class="ico">✓</div><h3>¡Listo, ${D.esc(nom.split(' ')[0])}!</h3><p>Ya sos socio de FORJA. En unos minutos te escribimos por WhatsApp con tu rutina.</p>
            <div class="c-ticket"><b>${p.nombre}</b><br>Pagado: ${D.money(p.precio)}<br>Próximo vencimiento: ${fecha(30)}<br>Objetivo: ${D.esc(obj)}</div><button class="c-btn sec" onclick="D.cierraHoja()">Volver</button></div>`);
        });
      },
      yaSoy(D) {
        const lista = D.S.socios.filter((s) => s.vence <= 3).slice(0, 4);
        D.hoja(`<div class="asa"></div><h3 style="font-size:22px;font-weight:900">Pagar mi cuota</h3><p style="color:var(--cli-mute);font-size:14px;margin:4px 0 14px">Elegí tu nombre (en la web real entrás con tu DNI).</p>
          ${lista.map((s) => `<div class="c-item"><div class="c-thumb">🏋️</div><div class="t"><b>${D.esc(s.nombre)}</b><span>${plan(s.plan).nombre} · ${s.vence < 0 ? 'venció el ' + fecha(s.vence) : 'vence el ' + fecha(s.vence)}</span></div><button class="c-add" onclick="A.renovar('${s.id}')">Pagar</button></div>`).join('') || '<p>No hay cuotas pendientes.</p>'}`);
      },
      renovar(D, id) {
        const s = D.S.socios.find((x) => x.id === id), p = plan(s.plan);
        D.pagar(p.precio, () => {
          s.vence = 30; s.visita = 0; D.S.cobrado += p.precio;
          D.aviso('💳', 'Cuota pagada', `${s.nombre} · ${p.nombre} · ${D.money(p.precio)}`, 'pagos');
          D.marcaNuevo(s.id); D.guarda(); D.toast('💳', 'Cuota pagada · ' + s.nombre, 'Se renovó sola hasta el ' + fecha(30));
          D.hoja(`<div class="c-ok"><div class="ico">✓</div><h3>Cuota al día</h3><p>Tu ${p.nombre} vence el ${fecha(30)}. Te avisamos 3 días antes.</p><button class="c-btn sec" onclick="D.cierraHoja()">Volver</button></div>`);
        });
      },
      avisar(D, id) { const s = D.S.socios.find((x) => x.id === id), e = estado(s);
        if (s.visita >= 15 && s.vence > 3) { D.aviso('👋', 'Te extrañamos', `Mensaje a ${s.nombre} (${s.visita} días sin venir)`, 'extr'); s.avisado = true; }
        else { D.aviso('⏰', 'Aviso de cuota', `${s.nombre} · ${e[0].toLowerCase()} · con link de pago`, 'venc'); s.avisado = true; }
        D.guarda(); D.toast('📲', 'Mensaje enviado', s.nombre); },
      correr(D, tipo) {
        const S = D.S; let n = 0;
        S.socios.forEach((s) => {
          if (tipo === 'venc' && s.vence <= 3 && !s.avisado) { D.aviso('⏰', 'Aviso de cuota', `${s.nombre} · ${estado(s)[0].toLowerCase()} · con link de pago`, 'venc'); s.avisado = true; n++; }
          if (tipo === 'extr' && s.visita >= 15 && s.vence > 3 && !s.avisado) { D.aviso('👋', 'Te extrañamos', `${s.nombre} · ${s.visita} días sin venir · invitación a volver`, 'extr'); s.avisado = true; n++; }
        });
        D.guarda(); D.toast(tipo === 'venc' ? '⏰' : '👋', n ? `${n} mensajes enviados` : 'No hay nadie pendiente', tipo === 'venc' ? 'Avisos de vencimiento con link de pago' : 'Mensajes a socios que dejaron de venir');
      },
    },

    // ---------------- panel del dueño ----------------
    panel: [
      { id: 'inicio', nombre: 'Resumen', render: (D) => {
        const S = D.S, act = S.socios.filter((s) => s.vence >= 0).length, pv = S.socios.filter((s) => s.vence >= 0 && s.vence <= 3).length, inac = S.socios.filter((s) => s.visita >= 15).length;
        return `<div class="kpis">
          <div class="kpi dest"><span>Cobrado este mes</span><b class="num">${D.money(S.cobrado)}</b><small class="up">▲ 12% vs. noviembre</small></div>
          <div class="kpi"><span>Socios activos</span><b class="num">${act + 172}</b><small class="up">+${S.altasMes[5] + 3} este mes</small></div>
          <div class="kpi"><span>Cuotas por vencer (3 días)</span><b class="num">${pv}</b><small>avisos automáticos activos</small></div>
          <div class="kpi"><span>Sin venir +15 días</span><b class="num">${inac}</b><small class="dn">riesgo de baja</small></div></div>
          <div class="grid2"><div class="caja"><h4>Altas por mes <span>${S.altasMes[5]} en diciembre</span></h4>${PILOTO.barras(S.altasMes, ['JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'])}</div>
          <div class="caja"><h4>Lo último que hizo Piloto solo</h4>${PILOTO.avisos(D, 4)}</div></div>`;
      } },
      { id: 'socios', nombre: 'Socios', badge: (D) => D.S.socios.filter((s) => s.vence <= 3).length, render: (D) => {
        const filas = D.S.socios.map((s) => { const e = estado(s), puede = e[1] !== 'ok';
          return `<tr class="${D.ui.nuevos.has(s.id) ? 'nuevo' : ''}"><td><b>${D.esc(s.nombre)}</b>${s.nuevo ? ' <span class="est ok" style="padding:2px 6px">NUEVO</span>' : ''}</td><td>${plan(s.plan).nombre}</td><td class="num">${fecha(s.vence)}</td><td class="num">${s.visita === 0 ? 'hoy' : 'hace ' + s.visita + ' d'}</td><td><span class="est ${e[1]}">${e[0]}</span></td>
          <td style="text-align:right">${puede ? (s.avisado ? '<span style="font-size:12px;color:var(--mute)">avisado ✓</span>' : `<button class="b sm sec" onclick="A.avisar('${s.id}')">Avisar</button>`) : ''}</td></tr>`; }).join('');
        return `<div class="fila-acc"><span class="txt">Cada socio con su estado. Piloto avisa solo a los que vencen y a los que dejan de venir; acá podés hacerlo a mano también.</span></div>
          <table><tr><th>Socio</th><th>Plan</th><th>Vence</th><th>Última visita</th><th>Estado</th><th></th></tr>${filas}</table>`;
      } },
      { id: 'auto', nombre: 'Automatizaciones', render: (D) => `
        ${PILOTO.autos(D, [
          { id: 'bienv', titulo: 'Bienvenida + rutina por WhatsApp', texto: 'Cuando alguien se anota y paga, le llega la bienvenida y el profe recibe su objetivo para armar la rutina.' },
          { id: 'pagos', titulo: 'Cobro online y planilla', texto: 'Cada pago aprobado renueva la cuota, se anota en la planilla y te avisa.', unidad: 'pagos' },
          { id: 'venc', titulo: 'Aviso de vencimiento con link de pago', texto: '3 días antes y el día que vence. Si no paga, otro recordatorio a los 3 días.', unidad: 'avisos' },
          { id: 'extr', titulo: '“Te extrañamos”', texto: 'A los 15 días sin venir le escribe para que vuelva, con una clase de regalo.', unidad: 'mensajes' }])}
        <div class="fila-acc" style="margin-top:6px"><span class="txt">Probá correrlas ahora (en la real corren solas todos los días a las 9:00):</span>
        <button class="b" onclick="A.correr('venc')">Avisar vencimientos</button><button class="b sec" onclick="A.correr('extr')">Mandar “te extrañamos”</button></div>` },
      { id: 'avisos', nombre: 'Mensajes enviados', render: (D) => PILOTO.avisos(D, 40) },
      { id: 'planilla', nombre: 'Planilla', render: (D) => `<p style="font-size:13px;color:var(--mute);margin-bottom:10px">Todo queda en una planilla de Google en tu cuenta. Es tuya: la podés abrir, filtrar o descargar cuando quieras.</p>` +
        PILOTO.hoja(D, ['Socio', 'Plan', 'Cuota', 'Vence', 'Últ. visita', 'Estado'], D.S.socios.map((s) => Object.assign([s.nombre, plan(s.plan).nombre, D.money(plan(s.plan).precio), fecha(s.vence), s.visita + ' d', estado(s)[0]], { _id: s.id }))) },
    ],
  });
})();
