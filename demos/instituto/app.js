// Demo LUMEN · instituto inventado. Inscripción y cuotas online, recordatorios, morosos y avisos a familias.
(function () {
  const CURSOS = [
    { id: 'ik', nombre: 'Inglés Kids', sub: '6 a 9 años · Mar y Jue 17 h', cuota: 34000, cupo: 12, ic: '🧒' },
    { id: 'i2', nombre: 'Inglés · Nivel 2', sub: 'Adolescentes · Lun y Mié 18 h', cuota: 42000, cupo: 14, ic: '📘' },
    { id: 'ia', nombre: 'Inglés adultos', sub: 'Conversación · Mar y Jue 19:30 h', cuota: 46000, cupo: 12, ic: '💬' },
    { id: 'pt', nombre: 'Portugués inicial', sub: 'Adultos · Vie 18 h', cuota: 38000, cupo: 10, ic: '🗣️' },
    { id: 'ma', nombre: 'Apoyo de Matemática', sub: 'Secundaria · Lun a Jue 16 h', cuota: 30000, cupo: 8, ic: '📐' },
  ];
  const curso = (id) => CURSOS.find((c) => c.id === id);
  const ALUM = [['Martina González', 'i2', 'pagada'], ['Bautista López', 'ik', 'pendiente'], ['Emma Fernández', 'ik', 'pagada'], ['Joaquín Díaz', 'i2', 'vencida'], ['Catalina Gómez', 'ia', 'pagada'],
    ['Benjamín Torres', 'ma', 'pendiente'], ['Olivia Álvarez', 'pt', 'pagada'], ['Thiago Ruiz', 'i2', 'vencida'], ['Isabella Morales', 'ia', 'pagada'], ['Felipe Castro', 'ma', 'pagada'],
    ['Mía Romero', 'ik', 'pendiente'], ['Lautaro Suárez', 'pt', 'pagada']];
  const EST = { pagada: ['Pagada', 'ok'], pendiente: ['Vence el 10', 'warn'], vencida: ['Vencida · con recargo', 'bad'] };
  const inscriptos = (D, id) => D.S.alumnos.filter((a) => a.curso === id).length + ({ ik: 7, i2: 10, ia: 8, pt: 6, ma: 5 }[id]);

  PILOTO.demo({
    id: 'instituto', version: 2, nombre: 'LUMEN', rubro: 'Institutos', color: '#7C5CFF',
    hero: 'radial-gradient(120% 80% at 85% 0%, rgba(124,92,255,.55), transparent 60%), linear-gradient(165deg,#1A1630,#0E0C18)',
    guia: 'Inscribí a un alumno desde el celular y pagá la primera cuota. Después probá <b>Cuotas → Mandar recordatorios</b> o escribile a todas las familias desde <b>Comunicados</b>.',
    seed: () => ({ alumnos: ALUM.map(([n, c, e], i) => ({ id: 'a' + i, nombre: n, curso: c, cuota: e })), cobrado: 3318000, meta: 4620000, mes: [61, 74, 82, 88, 79, 71], seq: 1,
      avisos: [{ ic: '⏰', titulo: 'Recordatorio de cuota', texto: '23 familias · la cuota vence el día 10', t: '09:00' }, { ic: '💳', titulo: 'Cuota pagada', texto: 'Catalina Gómez · Inglés adultos · $46.000', t: '08:47' }],
      cont: { insc: 41, cuotas: 388, rec: 112, com: 9 } }),

    cliente: (D) => `
      <div class="c-hero">
        <div class="c-marca"><b>LUMEN</b><span style="font-size:12px;opacity:.7">idiomas y apoyo escolar</span></div>
        <div class="c-estado"><i></i>Inscripciones 2027 abiertas</div>
        <div class="c-h1">Inscribite <em>online</em><br>en 2 minutos.</div>
        <div class="c-sub">Elegís el curso, ves los cupos reales y pagás la primera cuota desde acá.</div>
        <div style="display:flex;gap:8px;margin-top:16px;position:relative;z-index:1"><button class="c-add" onclick="document.getElementById('cursos').scrollIntoView({behavior:'smooth'})">Ver cursos →</button><button class="c-add" style="background:rgba(255,255,255,.12)" onclick="A.misCuotas()">Pagar una cuota</button></div>
      </div>
      <div class="c-sec" id="cursos"><h3>Cursos 2027</h3><div class="c-mute">Cupos en tiempo real.</div>
        ${CURSOS.map((c) => { const ins = inscriptos(D, c.id), lib = c.cupo - ins; return `<div class="c-item"><div class="c-thumb">${c.ic}</div><div class="t"><b>${c.nombre}</b><span>${c.sub}</span><div class="p">${D.money(c.cuota)} <span style="display:inline;font-weight:600;color:${lib <= 2 ? '#E5484D' : 'var(--cli-mute)'}">· ${lib > 0 ? (lib === 1 ? 'queda 1 lugar' : 'quedan ' + lib + ' lugares') : 'completo'}</span></div></div>${lib > 0 ? `<button class="c-add" onclick="A.inscribir('${c.id}')">Inscribir</button>` : ''}</div>`; }).join('')}
      </div>
      <div class="c-foot">LUMEN es un instituto inventado para esta demo.<br>Sistema hecho por <b>Piloto</b>.</div>`,
    acciones: {
      inscribir(D, id) { const c = curso(id);
        D.hoja(`<div class="asa"></div><h3 style="font-size:22px;font-weight:900">Inscripción</h3><p style="color:var(--a);font-weight:800;font-size:14px;margin:4px 0 16px">${c.nombre} · ${c.sub}</p>
          <div class="c-campo"><label>Nombre del alumno</label><input id="f-al" value="Valentín Pereyra"></div>
          <div class="c-campo"><label>Adulto responsable</label><input id="f-re" value="Carolina Pereyra"></div>
          <div class="c-campo"><label>WhatsApp de contacto</label><input id="f-wa" inputmode="tel" value="342 555-0144"></div>
          <div class="c-res"><div><span>Matrícula</span><span>$0 (promo online)</span></div><div><span>Cuota de marzo</span><span>${D.money(c.cuota)}</span></div><div class="tot"><span>Total hoy</span><span>${D.money(c.cuota)}</span></div></div>
          <button class="c-btn" onclick="A.pagarInsc('${id}')">Pagar e inscribir</button>`); },
      pagarInsc(D, id) { const c = curso(id), al = document.getElementById('f-al').value.trim() || 'Alumno nuevo', re = document.getElementById('f-re').value.trim();
        D.pagar(c.cuota, () => { const a = { id: 'n' + Date.now(), nombre: al, curso: id, cuota: 'pagada', nuevo: true };
          D.S.alumnos.unshift(a); D.S.cobrado += c.cuota;
          D.aviso('🎓', 'Nueva inscripción', `${al} · ${c.nombre} · pagó ${D.money(c.cuota)}`, 'insc');
          D.aviso('💬', 'Bienvenida enviada', `WhatsApp a ${re.split(' ')[0]}: horario, aula y materiales de ${c.nombre}`, 'insc');
          D.marcaNuevo(a.id); D.guarda(); D.toast('🎓', 'Nueva inscripción · ' + al, `${c.nombre} · ${D.money(c.cuota)} · cupo actualizado`);
          D.hoja(`<div class="c-ok"><div class="ico">✓</div><h3>¡${D.esc(al.split(' ')[0])} ya está inscripto!</h3><p>Te mandamos por WhatsApp el horario, el aula y lo que tiene que traer.</p><div class="c-ticket"><b>${c.nombre}</b><br>${c.sub}<br>Pagado: ${D.money(c.cuota)}</div><button class="c-btn sec" onclick="D.cierraHoja()">Listo</button></div>`); }); },
      misCuotas(D) { const l = D.S.alumnos.filter((a) => a.cuota !== 'pagada').slice(0, 4);
        D.hoja(`<div class="asa"></div><h3 style="font-size:22px;font-weight:900">Pagar una cuota</h3><p style="color:var(--cli-mute);font-size:14px;margin:4px 0 12px">En la web real entrás con el DNI del alumno.</p>${l.map((a) => `<div class="c-item"><div class="c-thumb">${curso(a.curso).ic}</div><div class="t"><b>${D.esc(a.nombre)}</b><span>${curso(a.curso).nombre} · ${EST[a.cuota][0].toLowerCase()}</span></div><button class="c-add" onclick="A.pagarCuota('${a.id}')">${D.money(curso(a.curso).cuota * (a.cuota === 'vencida' ? 1.1 : 1))}</button></div>`).join('') || '<p>Todo al día.</p>'}`); },
      pagarCuota(D, id) { const a = D.S.alumnos.find((x) => x.id === id), m = curso(a.curso).cuota * (a.cuota === 'vencida' ? 1.1 : 1);
        D.pagar(m, () => { a.cuota = 'pagada'; D.S.cobrado += m; D.aviso('💳', 'Cuota pagada', `${a.nombre} · ${curso(a.curso).nombre} · ${D.money(m)}`, 'cuotas'); D.marcaNuevo(a.id); D.guarda(); D.toast('💳', 'Cuota pagada · ' + a.nombre, D.money(m) + ' · se anotó sola');
          D.hoja(`<div class="c-ok"><div class="ico">✓</div><h3>Cuota pagada</h3><p>Te llegó el comprobante por WhatsApp.</p><button class="c-btn sec" onclick="D.cierraHoja()">Volver</button></div>`); }); },
      recordar(D) { let n = 0; D.S.alumnos.forEach((a) => { if (a.cuota !== 'pagada' && !a.rec) { a.rec = true; n++; } });
        D.aviso('⏰', 'Recordatorios de cuota', `${n + 19} familias · con link de pago${n ? '' : ' (ya estaban avisadas)'}`, 'rec'); D.guarda(); D.toast('⏰', `${n + 19} recordatorios enviados`, 'Cada familia con su link de pago'); },
      comunicar(D) { const t = (document.getElementById('com').value || '').trim(); if (!t) return;
        D.aviso('📣', 'Comunicado a familias', `“${t.slice(0, 70)}${t.length > 70 ? '…' : ''}” · ${D.S.alumnos.length + 112} familias`, 'com'); document.getElementById('com').value = ''; D.guarda(); D.toast('📣', 'Comunicado enviado', `${D.S.alumnos.length + 112} familias por WhatsApp y mail`); },
    },
    panel: [
      { id: 'inicio', nombre: 'Resumen', render: (D) => { const S = D.S, pct = Math.round(100 * S.cobrado / S.meta), mor = S.alumnos.filter((a) => a.cuota === 'vencida').length;
        return `<div class="kpis"><div class="kpi dest"><span>Cobrado de diciembre</span><b class="num">${pct}%</b><small>${D.money(S.cobrado)} de ${D.money(S.meta)}</small></div>
          <div class="kpi"><span>Alumnos activos</span><b class="num">${S.alumnos.length + 112}</b><small class="up">+${S.alumnos.filter((a) => a.nuevo).length + 5} inscriptos este mes</small></div>
          <div class="kpi"><span>Cuotas vencidas</span><b class="num">${mor + 4}</b><small class="dn">recargo automático 10%</small></div>
          <div class="kpi"><span>Cupos libres 2027</span><b class="num">${CURSOS.reduce((a, c) => a + c.cupo - inscriptos(D, c.id), 0)}</b><small>en 5 cursos</small></div></div>
          <div class="grid2"><div class="caja"><h4>% de cuotas cobradas el día 10</h4>${PILOTO.barras(S.mes.map((v, i) => i === 5 ? Math.min(99, v + S.alumnos.filter((a) => a.nuevo).length * 3) : v), ['JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'])}</div><div class="caja"><h4>Lo último que hizo Piloto solo</h4>${PILOTO.avisos(D, 4)}</div></div>`; } },
      { id: 'cuotas', nombre: 'Cuotas', badge: (D) => D.S.alumnos.filter((a) => a.cuota === 'vencida').length, render: (D) => `<div class="fila-acc"><span class="txt">El día 5 y el 10 Piloto recuerda solo. El 11 aplica el recargo y manda el link actualizado.</span><button class="b" onclick="A.recordar()">Mandar recordatorios</button></div>
          <table><tr><th>Alumno</th><th>Curso</th><th>Cuota</th><th>Estado</th></tr>${D.S.alumnos.map((a) => `<tr class="${D.ui.nuevos.has(a.id) ? 'nuevo' : ''}"><td><b>${D.esc(a.nombre)}</b>${a.nuevo ? ' <span class="est ok" style="padding:2px 6px">NUEVO</span>' : ''}</td><td>${curso(a.curso).nombre}</td><td class="num">${D.money(curso(a.curso).cuota)}</td><td><span class="est ${EST[a.cuota][1]}">${EST[a.cuota][0]}</span>${a.rec && a.cuota !== 'pagada' ? ' <span style="font-size:12px;color:var(--mute)">· recordado ✓</span>' : ''}</td></tr>`).join('')}</table>` },
      { id: 'cursos', nombre: 'Cursos y cupos', render: (D) => CURSOS.map((c) => { const i = inscriptos(D, c.id), p = Math.min(100, 100 * i / c.cupo); return `<div class="caja" style="margin-bottom:10px"><h4><span style="color:var(--tx);font-size:15px">${c.ic} ${c.nombre}</span><span>${i}/${c.cupo}</span></h4><div style="height:10px;border-radius:6px;background:rgba(255,255,255,.06)"><div style="height:100%;width:${p}%;border-radius:6px;background:${p >= 90 ? 'var(--warn)' : 'var(--lima)'}"></div></div><p style="font-size:12px;color:var(--mute);margin-top:8px">${c.sub}</p></div>`; }).join('') },
      { id: 'com', nombre: 'Comunicados', render: (D) => `<div class="caja" style="margin-bottom:14px"><h4>Escribile a todas las familias de una vez</h4><textarea id="com" rows="3" style="width:100%;padding:12px;border-radius:12px;background:var(--bg);color:var(--tx);border:1px solid var(--line)" placeholder="Ej: El jueves no hay clases por jornada docente. Se recupera el sábado a las 10."></textarea><div style="margin-top:10px;display:flex;gap:10px;align-items:center"><button class="b" onclick="A.comunicar()">Enviar a todas</button><span style="font-size:12px;color:var(--mute)">WhatsApp + mail · también se puede por curso</span></div></div>${PILOTO.avisos(D, 6)}` },
      { id: 'auto', nombre: 'Automatizaciones', render: (D) => PILOTO.autos(D, [
        { id: 'insc', titulo: 'Inscripción online con cupos reales', texto: 'El curso se cierra solo cuando se llena. La familia recibe horario y materiales.', unidad: 'inscripciones' },
        { id: 'cuotas', titulo: 'Cobro de cuotas online', texto: 'Link de pago por alumno; cada pago se anota y manda comprobante.', unidad: 'pagos' },
        { id: 'rec', titulo: 'Recordatorios y recargo', texto: 'Día 5 y 10 recuerda; el 11 aplica 10% y manda el link nuevo.', unidad: 'envíos' },
        { id: 'com', titulo: 'Comunicados a familias', texto: 'Un mensaje para todo el instituto o por curso, por WhatsApp y mail.', unidad: 'comunicados' }]) },
      { id: 'planilla', nombre: 'Planilla', render: (D) => `<p style="font-size:13px;color:var(--mute);margin-bottom:10px">Alumnos y cuotas en tu planilla de Google.</p>` + PILOTO.hoja(D, ['Alumno', 'Curso', 'Cuota', 'Estado'], D.S.alumnos.map((a) => Object.assign([a.nombre, curso(a.curso).nombre, D.money(curso(a.curso).cuota), EST[a.cuota][0]], { _id: a.id }))) },
    ],
  });
})();
