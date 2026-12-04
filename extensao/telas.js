/* SIGAA+ — telas. Funções puras: recebem o estado e devolvem HTML. */
var SMT = (() => {
  const N = SMN;
  const { esc, titulo, norm, busca, fmt, parseData, hoje, isoDia, deIso, DIA_MS, f1, f2, quando, diasAte } = N;

  /* ---------------- ícones ---------------- */
  const P = {
    inicio: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    turmas: 'M4 19V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h14M8 7h8',
    semanas: 'M3 5h18M3 12h18M3 19h11',
    faltas: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 9l6 6M15 9l-6 6',
    notas: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z',
    simulador: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01',
    desempenho: 'M4 20V11M10 20V5M16 20v-6M3 20h18',
    curso: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
    horario: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    agenda: 'M4 5h16v16H4zM4 9h16M9 3v4M15 3v4M8 13h3M8 17h6',
    funcoes: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    ajustes: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',
    refresh: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5', x: 'M6 6l12 12M18 6L6 18',
    lua: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z', ext: 'M14 4h6v6M20 4l-9 9M19 14v6H4V5h6', down: 'M12 4v12M6 10l6 6 6-6M4 20h16',
    alerta: 'M12 3l10 18H2zM12 10v5M12 18h.01', sobre: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 8h.01',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1', info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 8h.01', mais: 'M12 5v14M5 12h14',
  };
  const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n] || P.info}"/></svg>`;

  const VIEWS = [
    ['inicio', 'Início'], ['turmas', 'Turmas'], ['agenda', 'Agenda'], ['horario', 'Horário'], ['faltas', 'Faltas'],
    ['notas', 'Notas'], ['desempenho', 'Desempenho'], ['curso', 'Curso'], ['semanas', 'Semanas'], ['funcoes', 'Funções do SIGAA'], ['ajustes', 'Ajustes'], ['sobre', 'Sobre'],
  ];
  const nomeView = v => v === 'tv' ? 'Turma virtual' : (VIEWS.find(x => x[0] === v) || [, ''])[1];

  /* ---------------- auxiliares ---------------- */
  const corDe = (S, x) => (S.dados.turmas.find(t => norm(t.nome) === norm(x) || (t.codigo && t.codigo === x)) || {}).cor || 'var(--fade)';
  const nomeDeCodigo = (S, sem, cod) => { const s = S.dados.notas.find(x => x.titulo === sem); const r = s && s.linhas.find(c => c[0] === cod); return r ? titulo(r[1]) : cod; };
  const chaveT = t => t.idTurma || t.nome;
  const curto = h => h.replace(/Unidade\.?\s*/i, 'U').replace(/Unid\.?\s*/i, 'U');

  function sitClass(s) {
    if (/reprov|tranc|cancel|desist|indef/i.test(s)) return 's-bad';
    if (/aprov|dispens|cumpr|aproveit/i.test(s)) return 's-ok';
    if (/matric|curs|andamento/i.test(s)) return 's-inf';
    if (/exame|recup|pend/i.test(s)) return 's-warn';
    return '';
  }

  function chipFaltas(r) {
    if (!r || r.faltas == null) return '';
    if (r.limite == null) return `<span class="chip gray">${pl(r.faltas, 'falta')}</span>`;
    return `<span class="chip ${r.nivel}">${r.faltas}/${r.limite} faltas</span>`;
  }

  function novidades(S, dias) {
    const lim = isoDia(new Date(hoje() - dias * DIA_MS)), h = S.modelo.hist, out = [];
    for (const [k, x] of Object.entries(h.notas || {})) {
      if (!x.visto || x.visto < lim) continue;
      const [sem, cod, campo] = k.split('|');
      out.push({ visto: x.visto, tipo: 'nota', html: `<b>${esc(nomeDeCodigo(S, sem, cod))}</b> — ${esc(curto(campo))}: <b>${esc(x.v)}</b>${x.antes ? ` <span class="muted">(antes ${esc(x.antes)})</span>` : ''}`, cor: corDe(S, cod) });
    }
    for (const [k, x] of Object.entries(h.faltas || {})) {
      if (!x.visto || x.visto < lim || !x.f) continue;
      const [id, data] = k.split('|');
      const t = S.dados.turmas.find(y => chaveT(y) === id);
      out.push({ visto: x.visto, tipo: 'falta', html: `<b>${esc(t ? titulo(t.nome) : id)}</b> — ${pl(x.f, 'falta')} na aula de ${esc(data.slice(0, 5))}`, cor: t ? t.cor : 'var(--fade)' });
    }
    return out.sort((a, b) => b.visto.localeCompare(a.visto));
  }

  function alertas(S) {
    const out = [];
    for (const t of S.dados.turmas) {
      const r = t.resumo || {};
      if (r.nivel === 'bad') out.push(['bad', `<b>${esc(titulo(t.nome))}</b>: passou ${pl(-r.restam, 'falta')} do limite de ${r.limite}.`]);
      else if (r.nivel === 'warn') out.push(['warn', `<b>${esc(titulo(t.nome))}</b>: só pode faltar mais <b>${r.restam}</b> ${r.restam === 1 ? 'aula' : 'aulas'}${r.diasRestam != null ? ` (≈ ${pl(r.diasRestam, 'dia')} de aula)` : ''}.`]);
      const n = statusNota(S, t), falta = fechamento(S, t).filter(u => u.v == null).map(u => u.rot).join(' e ');
      if (n.estado === 'impossivel') out.push(['bad', `<b>${esc(titulo(t.nome))}</b>: nem com 10${falta ? ` na ${falta}` : ''} chega a ${f1(S.cfg.mediaAprov)} — confira a reposição.`]);
      else if (n.estado === 'possivel' && n.precisa >= 8) out.push(['warn', `<b>${esc(titulo(t.nome))}</b>: precisa de <b>${f1(n.precisa)}</b>${falta ? ` na ${falta}` : ' no que falta'}.`]);
    }
    return out;
  }

  /** Itens do SIGAA: prova (avaliação, exame, P1…) ou atividade (tarefa, questionário, trabalho…). */
  const tipoSigaa = a => /prova|avalia|exame|teste|\bp\s?\d\b|recupera|simulado/i.test(`${a.tipo || ''} ${a.titulo || ''}`) ? 'prova' : 'atividade';
  const ehSigaa = x => x.tipo === 'prova' || x.tipo === 'atividade';
  const ROT = { prova: 'Prova', atividade: 'Atividade', lab: 'Aula prática', aula: 'Aula prática', tarefa: 'Minha tarefa' };
  const ICO = { prova: '📝', atividade: '📌', lab: '🧪', aula: '🧪', tarefa: '✓' };
  const CHIP = { prova: 'bad', atividade: '', lab: 'warn', aula: 'warn', tarefa: 'gray' };
  const chipTipo = x => `<span class="chip ${CHIP[x.tipo] || ''}">${ICO[x.tipo] || ''} ${ROT[x.tipo] || esc(x.cat || '')}</span>`;

  /** Itens de agenda: atividades do SIGAA + tarefas pessoais. */
  function itensAgenda(S) {
    const it = S.dados.atividades.map(a => ({ tipo: tipoSigaa(a), d: parseData(a.data), hora: a.hora, titulo: a.titulo, cat: ROT[tipoSigaa(a)], sub: a.tipo, turma: a.disciplina, cor: corDe(S, a.disciplina) }))
      .concat(N.aulasEmDatas(S.dados.turmas, S.cfg).filter(a => a.d >= hoje()).map(a => ({ tipo: 'aula', d: a.d, hora: a.ini, fim: a.fim, local: a.t.local, titulo: `Aula prática — ${titulo(a.t.nome)}`, cat: 'Aula prática', turma: a.t.nome, cor: a.t.cor })))
      .concat((S.pessoal.tarefas || []).map(t => ({ tipo: 'tarefa', id: t.id, d: deIso(t.data), titulo: t.txt, cat: 'Tarefa', turma: t.turma, feito: t.feito, cor: t.turma ? corDe(S, t.turma) : 'var(--fade)' })));
    return it.sort((a, b) => (a.d ? +a.d : 9e15) - (b.d ? +b.d : 9e15) || String(a.hora || '').localeCompare(String(b.hora || '')));
  }

  /** "1 falta" / "3 faltas" */
  const pl = (n, p) => `${n} ${Math.abs(+n) === 1 ? p : p + 's'}`;
  const vazio = msg => `<p class="empty">${msg}</p>`;
  /** Botão que abre o Google Agenda com o evento preenchido. */
  const gbtn = (e, rotulo) => `<a class="btn sm gcal" href="${esc(N.linkGoogle(e))}" target="_blank" rel="noopener" title="Adicionar ao Google Agenda: ${esc(e.titulo)}">${ic('mais')} ${esc(rotulo || 'Google Agenda')}</a>`;
  const umaHoraDepois = h => { const m = N.minutos(h); return m == null ? '' : `${String(Math.min(23, Math.floor(m / 60) + 1)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

  /* ---------------- INÍCIO ---------------- */
  /** Saudação conforme Ajustes: automática (bom dia/boa tarde/boa noite), "Olá", "E aí" ou frase própria com {nome}. */
  function saudacao(S, nomeSigaa) {
    const c = S.cfg, nome = (c.apelido || '').trim() || nomeSigaa || '', emoji = c.saudacaoEmoji ?? '👋';
    const h = new Date().getHours(), periodo = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
    if (c.saudacao === 'custom' && (c.saudacaoTexto || '').trim()) return c.saudacaoTexto.replace(/\{nome\}/gi, nome).trim();
    const base = { ola: 'Olá', eai: 'E aí' }[c.saudacao] || periodo;
    return `${base}${nome ? ', ' + nome : ''}${c.saudacao === 'eai' ? '?' : '!'}${emoji ? ' ' + emoji : ''}`.replace('!?', '?');
  }
  const BLOCOS_INICIO = [['saudacao', 'Saudação e data'], ['alertas', 'Alertas de faltas e notas'], ['hoje', 'Aulas de hoje'], ['prox', 'Próximas provas e atividades'],
    ['nov', 'Novidades da semana'], ['turmas', 'Resumo das turmas'], ['atual', 'Atualizações das turmas'], ['favs', 'Atalhos favoritos'], ['indices', 'Seus índices (IRA, MC…)']];
  /** Botão "Personalizar" e, quando aberto, os interruptores de cada bloco do Início. */
  function barraPersonalizar(S, ocultos) {
    const n = BLOCOS_INICIO.filter(([k]) => !ocultos.has(k)).length;
    if (!S.personalizando) return `<div class="ini-top ${ocultos.has('saudacao') ? '' : 'sobre-hero'}"><button class="btn sm" data-a="ini-personalizar" title="Escolher o que aparece no Início">${ic('ajustes')} Personalizar</button></div>`;
    return `<div class="card personalizar"><h3>${ic('ajustes')} Personalizar o Início <span class="r small muted">${n} de ${BLOCOS_INICIO.length} visíveis</span></h3>
      <p class="small muted" style="margin:0 0 10px">Escolha o que aparece. Para mudar a ordem, arraste os cartões pela alça <b>⠿</b>.</p>
      <div class="blocos">${BLOCOS_INICIO.map(([k, l]) => `<label class="bloco"><input type="checkbox" data-in="ini-bloco" data-k="${k}" ${ocultos.has(k) ? '' : 'checked'}> ${esc(l)}</label>`).join('')}</div>
      <div class="sec-t">Cores das matérias <button class="btn sm" data-a="cores-padrao" style="margin-left:8px;text-transform:none;letter-spacing:0">Cores padrão</button></div>${coresMaterias(S)}
      <div class="acts" style="margin-top:12px"><button class="btn sm pri" data-a="ini-personalizar">Pronto</button><button class="btn sm" data-a="ini-tudo">Mostrar tudo</button><button class="btn sm" data-a="ordem-reset">Ordem original</button></div></div>`;
  }
  function vInicio(S) {
    const { dados, modelo } = S, p = dados.perfil;
    const nome = p.nome ? titulo(p.nome).split(' ')[0] : '';
    const hj = hoje(), sem = modelo.semanaDe(hj);
    const ocultos = new Set(S.pessoal.inicioOcultos || []), vis = k => !ocultos.has(k);
    let h = `<div class="hero"><h2>${esc(saudacao(S, nome))}</h2><p>${esc(N.dataLonga(hj))} · ${esc(dados.periodo || '')}${sem > 0 && sem < 30 ? ` · semana ${sem} do semestre` : ''}</p>
      <div class="pills">${p.matricula ? `<span class="pill">Matrícula ${esc(p.matricula)}</span>` : ''}${(p.campos.find(c => /curso/i.test(c[0])) || [])[1] ? `<span class="pill">${esc(titulo(p.campos.find(c => /curso/i.test(c[0]))[1]))}</span>` : ''}</div></div>`;

    h = barraPersonalizar(S, ocultos) + (vis('saudacao') ? h : '');
    if (dados.erros.length) h += `<div class="alert warn">${ic('alerta')}<div><b>Algumas partes não carregaram</b><br><span class="small">${dados.erros.map(esc).join('<br>')}</span></div></div>`;
    if (dados.parcial) h += `<div class="alert inf">${ic('info')}<div>Carregando notas e frequência das turmas… a tela se completa sozinha.</div></div>`;
    const al = alertas(S);
    if (al.length && vis('alertas')) {
      const pior = al.some(a => a[0] === 'bad') ? 'bad' : 'warn';
      h += `<div class="alert ${pior}">${ic('alerta')}<div style="flex:1"><b>${al.length === 1 ? 'Atenção' : `${al.length} pontos de atenção`}</b>${al.map(([, txt]) => `<div style="margin-top:3px">${txt}</div>`).join('')}</div></div>`;
    }

    const stats = p.indices.filter(i => /^(IRA|MC|IEA|IECH|IEPL|CR)$/i.test(i.k)).map(i => `<div class="stat" title="${esc(i.t)}"><div class="v">${esc(isNaN(+i.v.replace(',', '.')) ? i.v : (+i.v.replace(',', '.')).toFixed(2).replace('.', ','))}</div><div class="k">${esc(i.t || i.k)}</div></div>`);
    if (p.pctInteg != null) stats.push(`<div class="stat"><div class="v">${p.pctInteg}%</div><div class="k">do curso integralizado</div><div class="bar"><i style="width:${p.pctInteg}%;background:var(--ac)"></i></div></div>`);
    const totF = dados.turmas.reduce((a, t) => a + (t.resumo?.faltas || 0), 0);
    stats.push(`<div class="stat"><div class="v">${totF}</div><div class="k">faltas em ${esc(dados.periodo)}</div></div>`);
    const medias = dados.turmas.map(t => statusNota(S, t).media).filter(x => x != null);
    if (medias.length) stats.push(`<div class="stat"><div class="v">${f1(medias.reduce((a, b) => a + b, 0) / medias.length)}</div><div class="k">média parcial do semestre</div></div>`);
    const B = {};

    // hoje
    const aulas = N.aulasDoDia(dados.turmas, hj, S.cfg), agoraMin = new Date().getHours() * 60 + new Date().getMinutes();
    let amanha = null;
    if (!aulas.length || aulas.every(a => N.minutos(a.fim) < agoraMin)) { for (let i = 1; i < 7 && !amanha; i++) { const d = new Date(+hj + i * DIA_MS); const x = N.aulasDoDia(dados.turmas, d, S.cfg); if (x.length) amanha = { d, x }; } }
    if (vis('hoje')) B.hoje = `<div class="card" data-id="hoje"><h3>${ic('horario')} Aulas de hoje <a class="r small" href="#" data-v="horario">grade completa →</a></h3>${aulas.length ? aulas.map(a => {
      const st = N.minutos(a.fim) < agoraMin ? 'passou' : N.minutos(a.ini) <= agoraMin ? 'agora' : '';
      return `<div class="tl ${st}"><div class="hr"><b>${esc(a.ini)}</b>${esc(a.fim)}</div><div class="bx" style="border-color:${a.t.cor}"><b>${esc(titulo(a.t.nome))}</b>${a.lab ? ' <span class="chip warn">🧪 aula prática</span>' : ''}${st === 'agora' ? ' <span class="chip">agora</span>' : ''}<div class="small muted">${esc(a.t.local)} · ${pl(a.qtd, 'aula')}</div></div></div>`;
    }).join('') : vazio('Sem aulas hoje. 🎉')}
      ${amanha ? `<div class="prox-dia"><div class="small muted">Próximo dia de aula: <b>${esc(N.dataLonga(amanha.d))}</b> (${quando(amanha.d)})</div>${amanha.x.map(a => `<div class="pd"><span class="pd-h">${esc(a.ini)}</span><span class="dot" style="background:${a.t.cor};margin:0"></span><span>${esc(titulo(a.t.nome))}${a.lab ? ' <span class="chip warn">🧪 aula prática</span>' : ''}</span></div>`).join('')}</div>` : ''}</div>`;

    // próximas atividades
    const prox = itensAgenda(S).filter(i => i.d && diasAte(i.d) >= 0 && !i.feito).slice(0, 6);
    if (vis('prox')) B.prox = `<div class="card" data-id="prox"><h3>${ic('agenda')} Próximas provas e atividades <a class="r small" href="#" data-v="agenda">agenda →</a></h3>${prox.length ? prox.map(a => {
      const n = diasAte(a.d);
      return `<div class="row"><span class="dot" style="background:${a.cor}"></span><div class="grow"><b>${esc(a.titulo)}</b><div class="small muted">${esc(a.cat)}${a.turma ? ' · ' + esc(titulo(a.turma)) : ''}</div></div><div style="text-align:right"><span class="chip ${n <= 1 ? 'bad' : n <= 3 ? 'warn' : 'gray'}">${quando(a.d)}</span><div class="small fade">${fmt(a.d)} ${esc(a.hora || '')}</div></div></div>`;
    }).join('') : vazio('Nada marcado. Adicione suas próprias tarefas na Agenda.')}</div>`;

    // novidades
    const nov = novidades(S, 7);
    const primeiraVez = modelo.hist.inicio === isoDia(hj) && !nov.length;
    if (vis('nov')) B.nov = `<div class="card" data-id="nov"><h3>${ic('notas')} Novidades dos últimos 7 dias</h3>${nov.length ? nov.slice(0, 12).map(n => `<div class="row"><span class="dot" style="background:${n.cor}"></span><div class="grow"><span class="chip ${n.tipo === 'falta' ? 'bad' : 'ok'}">${n.tipo}</span> <span class="small fade">${fmt(deIso(n.visto))}</span><br>${n.html}</div></div>`).join('')
      : vazio(primeiraVez ? 'Primeira vez aqui: a partir de agora o SIGAA+ anota quando cada nota e falta aparece e mostra aqui o que for novo.' : 'Nenhuma nota ou falta nova desde ' + fmt(new Date(hj - 7 * DIA_MS)) + '.')}</div>`;
    if (S.convite) B.convite = conviteLinkedin(S);

    if (vis('turmas')) B.turmas = `<div class="card" data-id="turmas"><h3>${ic('turmas')} Turmas ${esc(dados.periodo)} <a class="r small" href="#" data-v="turmas">detalhes →</a></h3>${dados.turmas.map(t => {
      const fsU = fechamento(S, t), n = statusNota(S, t);
      const notas = (fsU.length ? fsU.map(u => `<span class="chip ${u.v == null ? 'gray' : u.v < S.cfg.mediaAprov ? 'bad' : ''}" title="${esc(dicaUnid(u))}">${u.rot}: ${u.v != null ? f1(u.v) : u.parcial != null ? `${f1(u.parcial)} parcial` : 'falta lançar'}</span>`).join('') + (n.estado === 'possivel' ? `<span class="chip ${n.cls}">${esc(n.txt)}</span>` : '') : '') + situacaoTurma(S, t).chip;
      return `<div class="row"><span class="dot" style="background:${t.cor}"></span><div class="grow"><div class="b">${esc(titulo(t.nome))} <span class="fade small" style="font-weight:400">${esc(t.codigo)}</span></div><div class="muted small">${[t.local, horarioCurto(S, t)].filter(Boolean).map(esc).join(' · ')}</div>${chipFaltas(t.resumo)}${notas}</div></div>`;
    }).join('') || vazio('Nenhuma turma encontrada.')}</div>`;
    if (vis('atual') && dados.atualizacoes.length) B.atual = `<div class="card" data-id="atual"><h3>${ic('info')} Atualizações nas turmas</h3>${dados.atualizacoes.slice(0, 8).map(a => { const ti = dados.turmas.findIndex(t => norm(t.nome) === norm(a.turma)); return `<div class="row${ti >= 0 ? ' clk' : ''}"${ti >= 0 ? ` data-a="tv-abrir" data-i="${ti}" title="Abrir a turma virtual"` : ''}><span class="dot" style="background:${corDe(S, a.turma)}"></span><div class="small grow"><b>${esc(a.data.slice(0, 5))}</b> · ${esc(titulo(a.turma))}<br>${esc(a.texto)}</div></div>`; }).join('')}</div>`;
    const favs = (S.pessoal.favs || []).map(act => dados.menu.find(m => m.act === act)).filter(Boolean);
    if (vis('favs') && favs.length) B.favs = `<div class="card" data-id="favs"><h3>★ Atalhos favoritos</h3><div class="acts">${favs.map(m => `<button class="btn sm" data-a="menu" data-act="${esc(m.act)}">${esc(m.label)} ${ic('ext')}</button>`).join('')}</div></div>`;
    // ordem padrão (o arrastar ⠿ continua podendo mudar): o que se usa todo dia primeiro
    const col = ks => ks.map(k => B[k] || '').join('');
    h += `<div class="cols ini"><div data-ordem="inicio:a">${col(['hoje', 'turmas', 'atual'])}</div><div data-ordem="inicio:b">${col(['nov', 'prox', 'favs'])}</div></div>`;
    return (B.convite || '') + h + (vis('indices') ? `<h3 style="margin:8px 0 10px;font-size:16px">Seus índices</h3><div class="grid">${stats.join('')}</div>` : '');
  }

  /* ---------------- TURMAS ---------------- */
  /**
   * FONTE ÚNICA das notas de uma turma — todas as telas usam isto.
   * Prioridade: plano da turma virtual ("Ver Notas": P1T, P1E, Nota da unidade…); só sem ele usa o relatório "Minhas Notas".
   * Devolve { media, estado, precisa, txt, cls, fonte }.
   */
  function statusNota(S, t) {
    const meta = S.cfg.mediaAprov, plano = N.planoAvaliacao(t);
    const resultado = plano ? N.num(((t.aval.colunas || []).find(c => /^resultado$/i.test(c.h)) || {}).v) : null;
    const final = resultado != null ? resultado : t.resultado;
    if (final != null) return { media: final, final: true, estado: final >= meta ? 'aprovado' : 'abaixo', precisa: null, txt: final >= meta ? 'aprovado' : 'abaixo da média', cls: final >= meta ? 'ok' : 'bad', fonte: plano ? 'turma' : 'relatorio' };
    const r = plano ? N.simularPlano(plano.map(x => ({ ...x, v: x.nota })), meta) : N.simular((t.unidades || []).map(u => u.v), meta);
    const media = r.media != null ? r.media : plano ? null : t.mediaParcial;
    const txt = { possivel: `precisa ${f1(r.precisa)}`, garantido: 'média garantida', aprovado: 'acima da média', abaixo: 'abaixo da média', impossivel: 'só com recuperação' }[r.estado] || (media == null ? 'sem notas ainda' : '');
    const cls = { possivel: r.precisa >= 8 ? 'warn' : '', garantido: 'ok', aprovado: 'ok', abaixo: 'bad', impossivel: 'bad' }[r.estado] || '';
    return { media, estado: r.estado, precisa: r.precisa, txt, cls, fonte: plano ? 'turma' : 'relatorio' };
  }
  /**
   * A matéria já fechou?
   *  'fechada'  = o SIGAA já deu o resultado ou a situação final (aprovado, reprovado…)
   *  'completa' = todas as notas lançadas, mas o SIGAA ainda não consolidou
   *  'aberta'   = ainda falta nota
   * Devolve { est, media, rot ('média final' / 'média parcial'), txt, cls, chip }.
   */
  function situacaoTurma(S, t) {
    const n = statusNota(S, t), fs = fechamento(S, t), meta = S.cfg.mediaAprov;
    const sitFinal = /aprov|reprov|dispens|tranc|cancel|cumpr/i.test(t.situacao || '');
    const completa = fs.length ? fs.every(u => u.v != null) : ['aprovado', 'abaixo'].includes(n.estado);
    const est = n.final || sitFinal ? 'fechada' : completa && n.media != null ? 'completa' : 'aberta';
    const cls = est === 'aberta' ? (n.cls || '') : n.media != null && n.media < meta ? 'bad' : 'ok';
    const rot = est === 'aberta' ? 'média parcial' : 'média final';
    const txt = est === 'fechada' ? `✓ fechada${n.media != null ? ' · final ' + f1(n.media) : ''}`
      : est === 'completa' ? `final ${f1(n.media)} · falta o SIGAA fechar`
      : n.media != null ? `média parcial ${f1(n.media)}` : 'sem notas ainda';
    const chip = est === 'fechada' ? `<span class="chip ${cls}" title="O SIGAA já fechou esta matéria${t.situacao ? ': ' + esc(t.situacao) : ''}">✓ fechada${n.media != null ? ` · ${f1(n.media)}` : ''}</span>`
      : est === 'completa' ? `<span class="chip ${cls}" title="Todas as notas lançadas; o SIGAA ainda não consolidou o resultado">média final ${f1(n.media)}</span>` : '';
    return { est, media: n.media, rot, txt, cls, chip };
  }
  /** Horários em texto corrido: "Seg, Qua 07:00–08:40 · Sex 13:30–15:20". */
  function horarioCurto(S, t) {
    const sem = N.eventosSemanais(t, S.modelo, S.cfg).map(e => e.rotulo);
    const faltamP = N.aulasEmDatas([t], S.cfg).filter(a => a.d >= hoje()).length;
    if (t.datas.length) sem.push(faltamP ? `${faltamP === 1 ? 'falta 1 aula prática' : `faltam ${faltamP} aulas práticas`}` : 'aulas práticas concluídas');
    return sem.join(' · ') || (t.horarios || []).join(' ');
  }
  /** Caixinha "Notas" de Turmas: N1 e N2 lado a lado; avisa o que ainda falta lançar. */
  function kpiNotas(S, t, n) {
    const fs = fechamento(S, t), meta = S.cfg.mediaAprov;
    if (!fs.length) { const sit = situacaoTurma(S, t); return `<div class="kpi"><span class="k">${sit.est === 'aberta' ? 'Média' : 'Média final'}</span><b class="v">${n.media != null ? f1(n.media) : '—'}</b><span class="s ${sit.est === 'aberta' ? n.cls : sit.cls}">${esc(sit.est === 'aberta' ? n.txt : sit.txt)}</span></div>`; }
    const pend = fs.filter(u => u.v == null), sit = situacaoTurma(S, t), mostraMedia = fs.length > 1 && !pend.length && n.media != null;
    const txt = mostraMedia ? (sit.est === 'fechada' ? '✓ matéria fechada' : sit.est === 'completa' ? 'notas lançadas · falta o SIGAA fechar' : sit.txt) : sit.est !== 'aberta' ? sit.txt : pend.length ? `falta lançar ${pend.map(u => u.parcial != null && u.pend.length ? `${u.pend.join(', ')} (${u.rot})` : u.rot).join(' e ')}${n.media != null ? ` · parcial ${f1(n.media)}` : ''}` : sit.txt;
    const cls = sit.est !== 'aberta' ? sit.cls : pend.length ? 'warn' : n.media != null && n.media < meta ? 'bad' : 'ok';
    const dica = [...pend.filter(u => u.pend.length).map(u => `${u.rot}: falta ${u.pend.join(', ')}`), n.txt && /precisa/.test(n.txt) ? n.txt + ' no que falta' : ''].filter(Boolean).join(' · ');
    return `<div class="kpi" title="${esc(dica)}"><span class="k">Notas</span>
      <div class="nn">${fs.map(u => `<span class="nn-u ${u.v == null ? (u.parcial != null ? 'parc' : 'pend') : u.v < meta ? 'baixa' : ''}" title="${esc(dicaUnid(u))}"><small>${u.rot}${u.parcial != null ? ' parcial' : ''}</small><b>${u.v != null ? f1(u.v) : u.parcial != null ? f1(u.parcial) : '—'}</b></span>`).join('')}${mostraMedia ? `<span class="nn-u nn-m ${n.media < meta ? 'baixa' : ''}" title="${esc(sit.rot)} (${fs.map(u => u.rot).join(' + ')})"><small>Média</small><b>${f1(n.media)}</b></span>` : ''}</div>
      <span class="s ${cls}">${esc(txt)}</span></div>`;
  }
  function vTurmas(S) {
    const { dados } = S;
    const nc = S.cfg.turmasCols == null ? 2 : +S.cfg.turmasCols || 0;
    return `<h2>Turmas ${esc(dados.periodo)}</h2><p class="sub">O resumo de cada disciplina. Toque em "Mais detalhes" para ver avaliações, anotações e agenda.</p>
    <div class="seg" role="group" aria-label="Turmas por linha"><span class="small muted">Por linha</span>${[[0, 'Auto'], [1, '1'], [2, '2'], [3, '3']].map(([k, l]) => `<button class="${nc === k ? 'on' : ''}" data-a="turmas-cols" data-n="${k}" aria-pressed="${nc === k}" title="${k ? `${k} ${k === 1 ? 'turma' : 'turmas'} por linha` : 'Ajustar à largura da tela'}">${l}</button>`).join('')}</div>
    <div class="cols3 ${nc ? 'c' + nc : ''}" data-ordem="turmas">${dados.turmas.map((t, i) => {
      const r = t.resumo || {}, n = statusNota(S, t), anot = (S.pessoal.anot || {})[chaveT(t)] || '';
      const fTxt = r.restam == null ? '' : r.restam >= 0 ? `pode faltar +${r.restam}` : `passou ${-r.restam} do limite`;
      const sem = N.eventosSemanais(t, S.modelo, S.cfg), labs = N.labsParaGoogle(t, S.cfg);
      return `<div class="card tc" id="t${i}" data-id="${esc(chaveT(t))}" style="border-top:4px solid ${t.cor}">
        <h3 style="margin-bottom:2px"><label class="cor-mini" title="Mudar a cor desta matéria"><input type="color" data-cor="${esc(chaveT(t))}" value="${esc(corValida(t.cor))}" aria-label="Cor de ${esc(titulo(t.nome))}"></label>${esc(titulo(t.nome))}</h3>
        <div class="small muted">${[t.codigo, t.local].filter(Boolean).map(esc).join(' · ')}</div>
        ${horarioCurto(S, t) ? `<div class="small" style="margin-top:6px">${ic('horario')} ${esc(horarioCurto(S, t))}</div>` : ''}
        <div class="kpis">
          ${kpiNotas(S, t, n)}
          <div class="kpi"><span class="k">Faltas</span><b class="v">${r.faltas != null ? r.faltas : '—'}${r.limite != null ? `<small>/${r.limite}</small>` : ''}</b><span class="s ${r.nivel === 'na' ? '' : r.nivel}">${esc(fTxt)}</span></div>
        </div>
        <div class="acts"><button class="btn sm pri" data-a="tv-abrir" data-i="${i}">${ic('turmas')} Abrir turma virtual</button><button class="btn sm" data-a="turma" data-i="${i}" title="Abrir a turma no SIGAA, numa nova aba">${ic('ext')} No SIGAA</button></div>
        <details class="mais"><summary class="small b"><span class="arr">▶</span> Mais detalhes${anot ? ' · 📝' : ''}<span class="fade" style="font-weight:500">avaliações, agenda, anotações</span></summary>
          <div class="sec-t">Plano de avaliações</div>${corpoNotas(S, t)}
          ${sem.length || labs.length ? `<div class="sec-t">Google Agenda</div><div class="acts">${sem.map(e => gbtn(e, 'Toda ' + e.rotulo)).join('')}${labs.map(e => gbtn(e, e.qtd > 1 ? `As ${e.qtd} aulas práticas que faltam` : `Aula prática ${fmt(e.dia)} ${e.ini}`)).join('')}${labs.length > 1 ? `<button class="btn sm" data-a="gcal-todos" data-i="${i}">${ic('down')} Salvar todas (importar)</button>` : ''}</div>` : ''}
          <div class="sec-t">Minhas anotações</div><textarea data-in="anot" data-k="${esc(chaveT(t))}" aria-label="Anotações de ${esc(titulo(t.nome))}" placeholder="Ex.: P2 cai cap. 4–6; lista vale ponto extra">${esc(anot)}</textarea>
          <div class="acts" style="margin-top:10px"><button class="btn sm" data-a="tarefa-turma" data-i="${i}">${ic('mais')} Nova tarefa</button></div>
        </details>
      </div>`;
    }).join('')}</div>`;
  }

  /** Avaliações, pesos e método lidos da página "Ver Notas" da turma virtual. */
  function blocoAvaliacoes(S, t, op = {}) {
    const a = t.aval;
    if (!a || a.vazio) {
      const msg = t.avalErro || (S.dados.parcial ? 'carregando…' : 'atualize os dados para buscar');
      return `<div class="small fade" style="margin-top:10px"><b class="muted">Avaliações da turma:</b> ${esc(msg)}</div>`;
    }
    const plano = N.planoAvaliacao(t);
    let h = op.semDetails ? `<div class="aval">` : `<details class="aval" open><summary class="small b" style="margin-top:12px">Avaliações da turma <span class="arr">▶</span></summary>`;
    if (a.infos.length) h += `<div class="small" style="margin:6px 0">${a.infos.map(x => `<div class="res inf" style="padding:6px 10px;margin-bottom:4px">${esc(x)}</div>`).join('')}</div>`;
    if (plano) {
      const grupos = [...new Set(plano.map(x => x.unid || ''))];
      const r = N.simularPlano(plano.map(x => ({ ...x, v: x.nota })), S.cfg.mediaAprov);
      h += grupos.map(g => {
        const xs = plano.filter(x => (x.unid || '') === g), sp = xs.reduce((s, x) => s + x.peso, 0);
        return `${g ? `<div class="small muted b" style="margin-top:8px">${esc(g)}</div>` : ''}<table class="mini"><tbody>${xs.map(x => `<tr><td><b>${esc(x.abrev)}</b>${x.nome && x.nome !== x.abrev ? ` <span class="muted">${esc(x.nome)}</span>` : ''}</td>
          <td class="n fade" title="peso">${xs.length > 1 || x.peso !== 1 ? `peso ${esc(String(x.peso).replace('.', ','))}${sp ? ` <span class="small">(${Math.round(100 * x.peso / sp)}%)</span>` : ''}` : ''}</td>
          <td class="n b" ${x.nota != null && x.nota < S.cfg.mediaAprov ? 'style="color:var(--bad)"' : ''}>${x.nota != null ? f1(x.nota) : '<span class="fade">—</span>'}</td></tr>`).join('')}
          ${xs[0].fixaUnid != null && !xs[0].notaUnid ? `<tr><td colspan="2" class="muted">Nota da unidade</td><td class="n b">${f1(xs[0].fixaUnid)}</td></tr>` : ''}</tbody></table>`;
      }).join('');
      if (r.media != null) h += `<div class="small" style="margin-top:6px">Média com as notas já lançadas: <b>${f1(r.media)}</b>${r.estado === 'possivel' ? ` · precisa de <b>${f1(r.precisa)}</b> nas restantes` : ''}</div>`;
    } else if (a.colunas.length) {
      h += `<div class="tw"><table class="mini"><thead><tr>${a.colunas.map(c => `<th title="${esc(c.title)}">${c.grupo ? `<span class="fade">${esc(c.grupo)}</span><br>` : ''}${esc(c.h)}</th>`).join('')}</tr></thead>
        <tbody><tr>${a.colunas.map(c => `<td class="n" title="${esc(c.vt)}">${esc(c.v) || '<span class="fade">—</span>'}</td>`).join('')}</tr></tbody></table></div>`;
    }
    return h + (op.semDetails ? `</div>` : `</details>`);
  }

  /* ---------------- FALTAS ---------------- */
  /** Barra de "vidas": um segmento por falta permitida (agrupa quando o limite é grande). */
  function vidas(r) {
    if (!r.limite) return '';
    const por = Math.max(1, Math.ceil(r.limite / 32)), n = Math.ceil(r.limite / por), usados = Math.min(n, Math.ceil((r.faltas || 0) / por));
    const cls = r.nivel === 'bad' ? 'bad' : r.nivel === 'warn' ? 'warn' : 'ok';
    return `<span class="vidas ${cls}" title="${r.faltas} de ${r.limite} faltas usadas${por > 1 ? ` (cada bloco = ${por} aulas)` : ''}">${Array.from({ length: n }, (_, k) => `<i class="${k < usados ? 'u' : ''}"></i>`).join('')}</span>`;
  }
  /** Anel de porcentagem (presença). */
  function anelPct(pct, cls) {
    const r = 26, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, (pct || 0) / 100));
    const cor = { ok: 'var(--ok)', warn: 'var(--warn)', bad: 'var(--bad)' }[cls] || 'var(--ac)';
    return `<svg class="anel" viewBox="0 0 64 64" role="img" aria-label="Presença ${pct}%"><circle cx="32" cy="32" r="${r}" class="anel-f"/>
      <circle cx="32" cy="32" r="${r}" class="anel-v" style="stroke:${cor}" stroke-dasharray="${(p * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/>
      <text x="32" y="36" text-anchor="middle" class="anel-t" style="font-size:14px">${pct}%</text></svg>`;
  }
  function vFaltas(S) {
    const { dados, modelo } = S;
    const ts = [...dados.turmas].sort((a, b) => ((a.resumo?.restam ?? 99) - (b.resumo?.restam ?? 99)));
    const total = ts.reduce((a, t) => a + (t.resumo?.faltas || 0), 0);
    const totalDias = ts.reduce((a, t) => a + (t.freq ? t.freq.registros.filter(x => x.faltas > 0).length : 0), 0);
    const pres = ts.reduce((a, t) => a + (t.freq?.presencas || 0), 0), regs = ts.reduce((a, t) => a + (t.freq?.aulasRegistradas || 0), 0);
    const risco = ts.filter(t => ['bad', 'warn'].includes(t.resumo?.nivel)).length;
    const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

    const linha = t => {
      const r = t.resumo || {}, f = t.freq, cls = r.nivel === 'bad' ? 'bad' : r.nivel === 'warn' ? 'warn' : r.nivel === 'ok' ? 'ok' : '';
      const diasF = f ? f.registros.filter(x => x.faltas > 0).length : 0;
      const pct = f && f.aulasRegistradas ? Math.round(100 * f.presencas / f.aulasRegistradas) : null;
      const big = r.restam == null ? (r.faltas == null ? `<b>—</b><span>sem dados<br>de frequência</span>` : `<b>${r.faltas}</b><span>${r.faltas === 1 ? 'falta' : 'faltas'}</span>`)
        : r.restam < 0 ? `<b>−${-r.restam}</b><span>passou do<br>limite de faltas</span>`
        : r.restam === 0 ? `<b>0</b><span>não pode mais<br>faltar nesta</span>`
        : `<b>+${r.restam}</b><span>pode faltar ${r.restam === 1 ? '1 aula' : `${r.restam} aulas`}${r.diasRestam != null ? `<br>≈ ${pl(r.diasRestam, 'dia')} de aula` : ''}</span>`;
      const porMes = []; (f ? f.registros : []).forEach(x => { const d = parseData(x.data); if (!d) return; let g = porMes[porMes.length - 1]; if (!g || g.m !== d.getMonth()) porMes.push(g = { m: d.getMonth(), xs: [] }); g.xs.push({ ...x, d }); });
      const grade = porMes.length ? `<div class="fmeses">${porMes.map(g => `<div class="fmes"><span class="fm">${MES[g.m]}</span><div class="fdias">${g.xs.map(x => {
        const vis = modelo.hist.faltas[`${chaveT(t)}|${x.data}`];
        const tip = `${x.data}: ${x.sit}${vis && vis.visto ? ' (lançada em ' + fmt(deIso(vis.visto)) + ')' : ''}`;
        return `<span class="fd ${x.faltas == null ? 'nr' : x.faltas ? 'f' : 'p'}" title="${esc(tip)}">${x.d.getDate()}${x.faltas ? `<sup>${x.faltas}</sup>` : ''}</span>`;
      }).join('')}</div></div>`).join('')}</div>` : '';
      const frases = [
        r.restam != null && r.restam >= 0 ? `Ainda pode faltar <b>${pl(r.restam, 'aula')}</b>${r.diasRestam != null ? ` — cerca de <b>${pl(r.diasRestam, 'dia')} de aula</b>` : ''}.` : r.restam < 0 ? `<b class="err">Passou ${pl(-r.restam, 'aula')} do limite de ${r.limite}.</b>` : '',
        r.faltas === 0 ? 'Nenhuma falta até agora. 👏' : r.faltas != null ? `Faltou <b>${pl(r.faltas, 'aula')}</b>${diasF ? ` em ${pl(diasF, 'dia')}` : ''}${r.limite != null ? ` de ${r.limite} permitidas` : ''}.` : '',
        f && f.aulasRegistradas ? `${f.presencas} de ${f.aulasRegistradas} aulas registradas${f.aulasCH ? ` · ${f.aulasCH} no semestre` : ''}.` : '',
      ].filter(Boolean);
      const sub = r.faltas == null ? esc(t.freqErro || (dados.parcial ? 'Carregando…' : 'Sem registros ainda')) : [`${r.faltas} de ${r.limite ?? '?'} faltas usadas`, pct != null ? `${pct}% de presença` : ''].filter(Boolean).join(' · ');
      return `<details class="fx2 ${cls}" style="--c:${t.cor}"><summary>
          <div class="fx2-h"><span class="fx2-nome">${esc(titulo(t.nome))}</span><small>${esc([t.codigo, horarioCurto(S, t)].filter(Boolean).join(' · '))}</small></div>
          <div class="fx2-v">${vidas(r)}<div class="fx2-f">${sub}</div></div>
          <div class="fx2-m ${cls}">${big}</div>
          <span class="seta" aria-hidden="true">›</span>
        </summary>
        <div class="fx2-det">${pct != null ? anelPct(pct, cls) : ''}<div class="fx-txt small">${frases.map(x => `<div>${x}</div>`).join('') || `<div class="muted">${esc(t.freqErro || 'Sem registros de frequência ainda.')}</div>`}${grade}</div></div></details>`;
    };
    return `<h2>Faltas ${esc(dados.periodo)}</h2><p class="sub">Da disciplina com menos folga para a com mais. Bloquinho <b>preenchido</b> = falta já usada · <b>vazio</b> = falta que você ainda pode usar. Toque numa disciplina para ver dia a dia.</p>
      <div class="fx-top">
        <div><b>${total}</b><span>${total === 1 ? 'aula perdida' : 'aulas perdidas'}${totalDias ? `<br>em ${pl(totalDias, 'dia')}` : ''}</span></div>
        ${regs ? `<div><b>${Math.round(100 * pres / regs)}%</b><span>de presença<br>no semestre</span></div>` : ''}
        <div class="${risco ? 'warn' : 'ok'}"><b>${risco}</b><span>${risco === 1 ? 'disciplina perto' : 'disciplinas perto'}<br>do limite</span></div>
      </div>
      <div class="fx2-lista">${ts.map(linha).join('') || vazio('Nenhuma turma.')}</div>
      <p class="small fade leg-f"><span class="fd p">5</span> presente <span class="fd f">5<sup>2</sup></span> faltou (nº de aulas perdidas) <span class="fd nr">5</span> ainda sem registro</p>`;
  }

  /* ---------------- SEMANAS ---------------- */
  function vSemanas(S) {
    const { dados } = S, { ini, semanaDe, hist } = S.modelo;
    const sem = new Map();
    const pega = n => { if (!sem.has(n)) sem.set(n, { faltas: [], notas: [], ativ: [], nr: 0, aulas: 0 }); return sem.get(n); };
    for (const t of dados.turmas) for (const r of (t.freq?.registros || [])) {
      const d = parseData(r.data), w = pega(semanaDe(d));
      w.aulas++;
      if (r.faltas == null) w.nr++;
      else if (r.faltas > 0 && passaFiltro(S, { tipo: 'falta', turma: t.nome }, 'semanas')) { const v = hist.faltas[`${chaveT(t)}|${r.data}`]; w.faltas.push({ t, r, visto: v && v.visto }); }
    }
    for (const [k, h] of Object.entries(hist.notas || {})) {
      if (!h.visto) continue;
      const [s, cod, campo] = k.split('|');
      if (s !== dados.periodo) continue;
      const tn = (dados.turmas.find(t => t.codigo === cod) || {}).nome || nomeDeCodigo(S, s, cod);
      if (!passaFiltro(S, { tipo: 'nota', turma: tn }, 'semanas')) continue;
      pega(semanaDe(deIso(h.visto))).notas.push({ cod, campo, ...h });
    }
    for (const a of itensAgenda(S)) if (a.d && passaFiltro(S, a, 'semanas')) pega(semanaDe(a.d)).ativ.push(a);
    const agora = semanaDe(hoje());
    for (let n = 1; n <= agora; n++) pega(n);
    const nums = [...sem.keys()].filter(n => n > 0).sort((a, b) => b - a);
    const iniDe = n => new Date(+ini + (n - 1) * 7 * DIA_MS);
    const semData = n => { const a = iniDe(n); return `${fmt(a)} – ${fmt(new Date(+a + 6 * DIA_MS))}`; };
    const baseline = Object.values(hist.notas || {}).some(h => !h.visto);
    const info = n => { const w = sem.get(n); const totF = w.faltas.reduce((a, x) => a + x.r.faltas, 0); return { w, totF, provas: w.ativ.filter(a => a.tipo === 'prova').length, vazia: !totF && !w.notas.length && !w.ativ.length }; };

    // faixa do semestre: um quadradinho por semana
    const maxN = Math.max(agora, ...nums);
    const faixa = Array.from({ length: maxN }, (_, k) => k + 1).map(n => {
      const x = sem.has(n) ? info(n) : null, f = x ? x.totF : 0;
      const cls = ['sw', n === agora ? 'cur' : '', n > agora ? 'fut' : '', f >= 4 ? 'f2' : f ? 'f1' : x && !x.vazia ? 'ev' : ''].join(' ');
      const tip = `Semana ${n} (${semData(n)})${x ? `: ${f ? pl(f, 'falta') : 'sem faltas'}${x.w.notas.length ? ` · ${pl(x.w.notas.length, 'nota')}` : ''}${x.provas ? ` · ${pl(x.provas, 'prova')}` : ''}` : ''}`;
      return `<button class="${cls}" data-a="ir-semana" data-n="${n}" title="${esc(tip)}"><span>${n}</span>${x && x.w.notas.length ? '<i class="sw-n">★</i>' : ''}${x && x.provas ? '<i class="sw-p"></i>' : ''}</button>`;
    }).join('');

    // cartões; semanas vazias seguidas viram uma linha só
    const blocos = []; let vazias = [];
    const fechaVazias = () => { if (vazias.length) { const a = vazias[vazias.length - 1], b = vazias[0]; blocos.push(`<div class="wk2-vaz" id="sem-${b}">${a === b ? `Semana ${a}` : `Semanas ${a}–${b}`} · ${a === b ? semData(a) : `${semData(a).split(' – ')[0]} – ${semData(b).split(' – ')[1]}`} · <span class="ok-t">sem faltas</span>, nada lançado${vazias.filter(n => n !== b).map(n => `<span id="sem-${n}"></span>`).join('')}</div>`); vazias = []; } };
    nums.forEach(n => {
      const { w, totF, vazia } = info(n);
      if (vazia && n < agora) { vazias.push(n); return; }
      fechaVazias();
      const itens = [];
      w.notas.forEach(x => itens.push(`<div class="wi"><span class="wi-i nota">★</span><span class="dot" style="background:${corDe(S, x.cod)};margin:0"></span><div class="grow"><b>${esc(nomeDeCodigo(S, dados.periodo, x.cod))}</b> — ${esc(curto(x.campo))}: <b>${esc(x.v)}</b>${x.antes ? ` <span class="muted">(antes ${esc(x.antes)})</span>` : ''}</div><span class="small fade">lançada ${fmt(deIso(x.visto))}</span></div>`));
      w.faltas.sort((a, b) => parseData(a.r.data) - parseData(b.r.data)).forEach(x => itens.push(`<div class="wi"><span class="wi-i falta">${x.r.faltas}</span><span class="dot" style="background:${x.t.cor};margin:0"></span><div class="grow"><b>${esc(titulo(x.t.nome))}</b> <span class="muted">— ${pl(x.r.faltas, 'falta')}</span></div><span class="small fade">${esc(N.DIAS[parseData(x.r.data).getDay() + 1] || '')} ${esc(x.r.data.slice(0, 5))}</span></div>`));
      w.ativ.sort((a, b) => a.d - b.d).forEach(a => itens.push(`<div class="wi ${a.feito ? 'feito' : ''}"><span class="wi-i">${ICO[a.tipo] || '•'}</span><span class="dot" style="background:${a.cor};margin:0"></span><div class="grow"><b>${esc(a.tipo === 'aula' ? titulo(a.turma) : a.titulo)}</b> <span class="muted">— ${esc(ROT[a.tipo] || a.cat)}${a.tipo !== 'aula' && a.turma ? ' · ' + esc(titulo(a.turma)) : ''}</span></div><span class="small fade">${esc(N.DIAS[a.d.getDay() + 1] || '')} ${fmt(a.d)} ${esc(a.hora || '')}</span></div>`));
      const chips = [totF ? `<span class="chip bad">${pl(totF, 'falta')}</span>` : (w.aulas - w.nr > 0 ? '<span class="chip ok">sem faltas</span>' : ''), w.notas.length ? `<span class="chip ok">★ ${pl(w.notas.length, 'nota')}</span>` : '', w.nr && n >= agora ? `<span class="chip gray">${pl(w.nr, 'aula')} por vir</span>` : ''].join('');
      blocos.push(`<div class="wk2 ${n === agora ? 'cur' : n > agora ? 'fut' : ''}" id="sem-${n}">
        <div class="wk2-n"><span>semana</span><b>${n}</b><small>${semData(n)}</small>${n === agora ? '<em>esta semana</em>' : ''}</div>
        <div class="wk2-c"><div class="wk2-chips">${chips}</div>${itens.join('') || '<div class="small fade">Nada marcado nesta semana.</div>'}</div></div>`);
    });
    fechaVazias();
    return `<h2>Semana a semana</h2><p class="sub">Faltas aparecem na semana da aula; notas, na semana em que foram lançadas${baseline ? ` (o SIGAA não informa essa data — o SIGAA+ anota quando vê cada nota pela primeira vez, desde ${fmt(deIso(hist.inicio))})` : ''}.</p>${barraFiltros(S, 'semanas')}
      <div class="card"><h3>Seu semestre<span class="r small muted">toque numa semana para ir até ela</span></h3><div class="swf">${faixa}</div>
        <div class="leg"><span><i style="background:var(--badb);border:1px solid var(--bad)"></i>teve falta</span><span><i style="background:var(--okb);border:1px solid var(--ok)"></i>teve nota/prova</span><span>★ nota lançada</span><span><i style="background:var(--ac);border-radius:50%"></i>prova</span></div></div>
      <div class="wk2-lista">${blocos.join('')}</div>`;
  }

  /* ---------------- NOTAS ---------------- */
  function vNotas(S) {
    const { dados } = S;
    const ts = dados.turmas;
    const anteriores = dados.notas.filter(x => x.titulo !== dados.periodo || !ts.length).length;
    return `<h2>Notas ${esc(dados.periodo)}</h2><p class="sub">Como está cada disciplina e quanto falta para fechar a média ${f1(S.cfg.mediaAprov)}.</p>
      ${ts.length > 1 ? resumoNotas(S, ts) : ''}
      <div class="stack" data-ordem="notas">${ts.map(t => cartaoNotaTurma(S, t)).join('') || vazio('Nenhuma turma neste semestre.')}</div>
      ${anteriores ? `<h3 style="margin:26px 0 10px;font-size:16px">Semestres anteriores</h3>
      <div class="acts" style="margin-bottom:12px"><input type="search" data-in="q-notas" placeholder="Filtrar disciplina, código ou situação…" value="${esc(S.filtroNotas || '')}" style="flex:1;min-width:220px"><button class="btn" data-a="csv">${ic('down')} Exportar histórico (CSV)</button></div>
      <div id="lista-notas">${listaNotas(S)}</div>` : ''}`;
  }
  /** "a", "a e b", "a, b e c" */
  const listaE = xs => xs.length <= 1 ? (xs[0] || '') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`;
  /** O que ainda falta lançar na turma (abreviações das avaliações; unidade sem avaliações vira "N2"). */
  function pendentes(S, t) {
    const plano = N.planoAvaliacao(t);
    if (plano) return plano.filter(x => x.nota == null && x.fixaUnid == null).map(x => x.notaUnid ? 'N' + ((/(\d+)/.exec(x.unid) || [])[1] || '') : x.abrev);
    return fechamento(S, t).filter(u => u.v == null).map(u => u.rot);
  }
  /** Anel com a média (0–10) e um tracinho na média mínima. */
  function anel(media, meta, cls) {
    const r = 26, c = 2 * Math.PI * r, p = media == null ? 0 : Math.max(0, Math.min(1, media / 10));
    const cor = { ok: 'var(--ok)', warn: 'var(--warn)', bad: 'var(--bad)' }[cls] || 'var(--ac)';
    const ang = meta / 10 * 2 * Math.PI - Math.PI / 2, ponto = k => [32 + k * Math.cos(ang), 32 + k * Math.sin(ang)].map(v => v.toFixed(1));
    const [x1, y1] = ponto(r - 6), [x2, y2] = ponto(r + 6);
    return `<svg class="anel" viewBox="0 0 64 64" role="img" aria-label="Média ${media != null ? f1(media) : 'sem notas'} de 10">
      <circle cx="32" cy="32" r="${r}" class="anel-f"/>
      <circle cx="32" cy="32" r="${r}" class="anel-v" style="stroke:${cor}" stroke-dasharray="${(p * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/>
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="anel-m"><title>média mínima ${f1(meta)}</title></line>
      <text x="32" y="37" text-anchor="middle" class="anel-t">${media != null ? f1(media) : '—'}</text></svg>`;
  }
  /** Frase direta do que fazer, a partir da fonte única de notas. */
  function mensagemNota(S, t, n) {
    const meta = f1(S.cfg.mediaAprov), pend = listaE(pendentes(S, t));
    switch (n.estado) {
      case 'possivel': return [n.precisa >= 8 ? 'warn' : 'inf', `Para fechar média ${meta}, tire pelo menos <b>${f1(n.precisa)}</b>${pend ? ` em ${esc(pend)}` : ' no que falta'}.`];
      case 'garantido': return ['ok', `Média garantida: mesmo com 0${pend ? ` em ${esc(pend)}` : ''}, você fica acima de ${meta}. 🎉`];
      case 'aprovado': return ['ok', n.final ? `Matéria fechada com média final <b>${f1(n.media)}</b>, acima de ${meta}. 🎉` : `Todas as notas lançadas: média final <b>${f1(n.media)}</b>, acima de ${meta}. Falta só o SIGAA fechar a matéria.`];
      case 'abaixo': return ['bad', n.final ? `Matéria fechada com média final <b>${f1(n.media)}</b>, abaixo de ${meta}.` : `Todas as notas lançadas: média final <b>${f1(n.media)}</b>, abaixo de ${meta}. Fique de olho na reposição.`];
      case 'impossivel': return ['bad', `Nem com 10${pend ? ` em ${esc(pend)}` : ''} chega a ${meta}. A reposição é o caminho.`];
      default: return ['inf', S.dados.parcial ? 'Carregando as notas da turma…' : 'Nenhuma nota lançada ainda.'];
    }
  }
  /** Resumo em blocos: um por turma, ordenado do mais arriscado ao mais tranquilo. Clicar leva ao cartão. */
  function resumoNotas(S, ts) {
    const ordem = { bad: 0, warn: 1, '': 2, gray: 3, ok: 4 };
    const xs = ts.map(t => { const n = statusNota(S, t), sit = situacaoTurma(S, t); return { t, n, sit, cls: (sit.est === 'aberta' ? n.cls : sit.cls) || (n.media == null ? 'gray' : '') }; }).sort((a, b) => ordem[a.cls] - ordem[b.cls]);
    return `<div class="rts">${xs.map(({ t, n, sit, cls }) => `<button class="rt" data-a="ir-nota" data-id="${esc(chaveT(t))}" style="--c:${t.cor}">
        <span class="rt-n">${esc(titulo(t.nome))}</span>
        <span class="rt-m"><b title="${esc(sit.rot)}">${n.media != null ? f1(n.media) : '—'}</b><span class="chip ${cls}">${esc(sit.est === 'fechada' ? '✓ fechada' : sit.est === 'completa' ? 'notas completas' : n.txt || '—')}</span></span>
        <span class="rt-u">${(fs => fs.map(u => `<span class="${u.v == null ? (u.parcial != null ? 'parc' : 'fade') : u.v < S.cfg.mediaAprov ? 'err' : ''}" title="${esc(dicaUnid(u))}">${u.rot} <b>${u.v != null ? f1(u.v) : u.parcial != null ? f1(u.parcial) + '*' : '—'}</b></span>`).join('') + (fs.length > 1 && fs.every(u => u.v != null) && n.media != null ? `<span class="rt-med ${n.media < S.cfg.mediaAprov ? 'err' : ''}">Média <b>${f1(n.media)}</b></span>` : ''))(fechamento(S, t))}</span></button>`).join('')}</div>`;
  }
  /** Tabela no formato da turma virtual: Unid. 1 (P1T, P1E, Nota) | Unid. 2 (…) | Reposição | Resultado… */
  function tabelaSigaa(S, t) {
    const a = t.aval, meta = S.cfg.mediaAprov;
    const plano = N.planoAvaliacao(t) || [];
    const sim = plano.length ? N.simularPlano(plano.map(x => ({ ...x, v: x.nota })), meta) : null;
    const alvo = sim && sim.estado === 'possivel' ? sim.precisa : null;
    const itemDe = c => plano.find(x => x.unid === c.grupo && (x.abrev === c.h || (x.notaUnid && /^nota$/i.test(c.h))));
    const cols = (a.colunas || []).filter(c => !/^(faltas?|sit\.?|situa[çc][ãa]o)$/i.test(c.h));
    if (!cols.length) return '';
    const nomeAval = c => { const av = (a.avals || []).find(x => x.abrev === c.h); return (av && av.nome && av.nome !== c.h ? av.nome : '') || c.title || ''; };
    const grupos = []; cols.forEach(c => { const g = grupos[grupos.length - 1]; if (g && c.grupo && g.grupo === c.grupo) g.cols.push(c); else grupos.push({ grupo: c.grupo, cols: [c] }); });
    let ku = 0; grupos.forEach(g => { g.u = g.grupo ? 'u' + (ku++ % 2) : ''; g.cols.forEach(c => { c._u = g.u; }); });
    const ehNota = c => /^(nota|m[ée]dia|resultado)$/i.test(c.h);
    const cel = c => {
      const v = N.num(c.v), baixa = v != null && v < meta;
      const it = itemDe(c), pend = !c.v && alvo != null && it && it.nota == null && it.fixaUnid == null && (!ehNota(c) || it.notaUnid);
      return `<td class="n ${c._u} ${ehNota(c) ? 'nu' : ''} ${baixa ? 'baixa' : ''}" title="${esc([nomeAval(c), baixa ? 'abaixo da média' : '', pend ? `precisa de pelo menos ${f1(alvo)} para fechar média ${f1(meta)}` : ''].filter(Boolean).join(' · '))}">${c.v ? esc(c.v) + (baixa ? '<span class="sr"> (abaixo da média)</span>' : '') : pend ? `<span class="meta">≥ ${f1(alvo)}</span>` : '<span class="fade">—</span>'}</td>`;
    };
    return `<div class="tw"><table class="tsig">
      <thead><tr>${grupos.map(g => g.grupo ? `<th colspan="${g.cols.length}" class="g ${g.u}">${esc(g.grupo)}</th>` : `<th rowspan="2" class="g">${esc(g.cols[0].h)}</th>`).join('')}</tr>
        <tr>${grupos.filter(g => g.grupo).flatMap(g => g.cols).map(c => { const it = itemDe(c), p = it && !it.notaUnid && plano.some(x => x.unid === c.grupo && x !== it && x.peso !== it.peso) ? it.peso : null; return `<th class="${c._u} ${ehNota(c) ? 'nu' : ''}" title="${esc([nomeAval(c), p && it.pesoEstimado ? `peso deduzido das notas da ${it.pesoEstimado}` : ''].filter(Boolean).join(' · '))}">${esc(c.h)}${p ? `<small class="peso">${it.pesoEstimado ? '≈' : ''}peso ${esc(String(p).replace('.', ','))}</small>` : ''}</th>`; }).join('')}</tr></thead>
      <tbody><tr>${grupos.flatMap(g => g.cols).map(cel).join('')}</tr></tbody></table></div>`;
  }
  /** Plano de avaliações da turma (tabela no formato da turma virtual + dicas), ou as unidades do relatório. */
  function corpoNotas(S, t, op = {}) {
    const temAval = t.aval && !t.aval.vazio && (t.aval.colunas || []).length;
    let corpo;
    if (temAval) {
      const infos = t.aval.infos || [];
      const pl0 = N.planoAvaliacao(t) || [], est = pl0.find(x => x.pesoEstimado), sm = pl0.length ? N.simularPlano(pl0.map(x => ({ ...x, v: x.nota })), S.cfg.mediaAprov) : null;
      const dica = [sm && sm.estado === 'possivel' ? `<b>≥ ${f1(sm.precisa)}</b> = nota mínima em cada avaliação que falta para fechar média ${f1(S.cfg.mediaAprov)}.` : sm && sm.estado === 'garantido' && !op.curto ? 'Média garantida mesmo tirando 0 no que falta. 🎉' : '', est ? `Pesos com ≈ foram deduzidos das notas da ${esc(est.pesoEstimado)} (o SIGAA não informa).` : ''].filter(Boolean);
      corpo = tabelaSigaa(S, t) + (dica.length ? `<div class="small muted" style="margin-top:8px">${dica.join(' ')}</div>` : '') + (infos.length ? `<details class="small" style="margin-top:8px"><summary class="muted">Como a média é calculada <span class="arr">▶</span></summary>${infos.map(x => `<div class="res inf" style="padding:6px 10px;margin-top:4px">${esc(x)}</div>`).join('')}</details>` : '');
    } else {
      const un = t.unidades || [];
      corpo = (un.length ? `<div class="tw"><table class="tsig"><thead><tr>${un.map(u => `<th class="g">${esc(u.h)}</th>`).join('')}</tr></thead><tbody><tr>${un.map(u => `<td class="n nu ${u.v != null && u.v < S.cfg.mediaAprov ? 'baixa' : ''}">${u.v != null ? f1(u.v) : '<span class="fade">—</span>'}</td>`).join('')}</tr></tbody></table></div>` : '')
        + `<div class="small fade" style="margin-top:8px">${S.dados.parcial ? 'Carregando as notas da turma…' : (t.avalErro && /sem tabela de notas/.test(t.avalErro) ? 'A página "Ver Notas" desta turma virtual ainda está vazia: o professor não publicou notas por avaliação lá.' : `Notas por avaliação indisponíveis${t.avalErro ? ': ' + esc(t.avalErro) : ' — clique em atualizar (R).'}`)}</div>`;
    }
    return corpo;
  }
  /** Texto de ajuda de uma unidade ainda aberta. */
  const dicaUnid = u => u.v != null ? '' : u.parcial != null ? `${u.rot} parcial: ${u.lancadas.join(', ')} — falta ${u.pend.join(', ') || 'fechar'}` : `${u.rot}: falta lançar${u.pend.length ? ' ' + u.pend.join(', ') : ''}`;
  /** Fechamento por unidade: [{rot:'N1', v:8.3, pend:['P2T','P2E']}] */
  function fechamento(S, t) {
    const plano = N.planoAvaliacao(t);
    const rot = (s, i) => 'N' + ((/(\d+)/.exec(s || '') || [])[1] || i + 1);
    if (plano) return [...new Set(plano.map(x => x.unid))].map((g, i) => {
      const xs = plano.filter(x => x.unid === g), nu = xs.find(x => x.notaUnid);
      const v = xs[0].fixaUnid != null ? xs[0].fixaUnid : nu ? nu.nota : null;
      const lan = xs.filter(x => x.nota != null && !x.notaUnid), pesoL = lan.reduce((a, x) => a + x.peso, 0);
      const parcial = v == null && lan.length && pesoL ? lan.reduce((a, x) => a + x.nota * x.peso, 0) / pesoL : null;
      return { rot: rot(g, i), v, parcial, lancadas: lan.map(x => `${x.abrev} ${f1(x.nota)}`), pend: v == null ? xs.filter(x => x.nota == null && !x.notaUnid).map(x => x.abrev) : [] };
    });
    return (t.unidades || []).map((u, i) => ({ rot: rot(u.h, i), v: u.v, pend: [] }));
  }
  function cartaoNotaTurma(S, t) {
    const temAval = t.aval && !t.aval.vazio && (t.aval.colunas || []).length;
    const n = statusNota(S, t), [mcls, msg] = mensagemNota(S, t, n), st = situacaoTurma(S, t);
    const pl0 = N.planoAvaliacao(t) || [], lan = pl0.filter(x => x.nota != null || x.fixaUnid != null).length;
    const sit = t.situacao && !/matric/i.test(t.situacao) ? `<span class="sit ${sitClass(t.situacao)}">${esc(t.situacao)}</span>` : '';
    const est = pl0.find(x => x.pesoEstimado), infos = temAval ? (t.aval.infos || []) : [];
    const meta = [t.codigo, pl0.length ? `${lan} de ${pl0.length} lançadas` : '', t.resumo && t.resumo.faltas != null ? pl(t.resumo.faltas, 'falta') : ''].filter(Boolean).map(esc).join(' · ');
    const corpo = temAval ? tabelaSigaa(S, t) : corpoNotas(S, t);
    const notas = [est ? `Pesos com ≈ foram deduzidos das notas da ${esc(est.pesoEstimado)} — o SIGAA não informa.` : ''].filter(Boolean);
    return `<div class="card nt2" data-id="${esc(chaveT(t))}" style="--c:${t.cor}">
      <div class="nt2-h">
        <div class="nt2-t"><h3>${esc(titulo(t.nome))}</h3><div class="small muted">${meta} ${sit} ${st.est === 'fechada' ? '<span class="chip ' + st.cls + '">✓ matéria fechada</span>' : st.est === 'completa' ? '<span class="chip">notas completas · aguardando o SIGAA</span>' : '<span class="chip gray">em andamento</span>'}</div>
          <a href="#" class="small nt2-link" data-a="tv-abrir" data-i="${S.dados.turmas.indexOf(t)}">Abrir turma virtual →</a></div>
        <div style="text-align:center;flex:none">${anel(n.media, S.cfg.mediaAprov, st.est === 'aberta' ? n.cls : st.cls)}<div class="small muted" style="margin-top:-2px">${st.rot}</div></div>
      </div>
      <div class="nt2-msg ${mcls}">${ic(mcls === 'ok' ? 'notas' : mcls === 'bad' ? 'alerta' : 'info')}<span>${msg}</span></div>
      ${corpo}
      ${notas.length ? `<div class="small fade" style="margin-top:8px">${notas.join(' ')}</div>` : ''}
      ${infos.length ? `<details class="small" style="margin-top:8px"><summary class="muted"><span class="arr">▶</span> Como o professor calcula a média</summary>${infos.map(x => `<div class="res inf" style="padding:6px 10px;margin-top:4px">${esc(x)}</div>`).join('')}</details>` : ''}
    </div>`;
  }
  function listaNotas(S) {
    const { dados, modelo } = S, q = busca(S.filtroNotas || '');
    const lim = isoDia(new Date(hoje() - 7 * DIA_MS));
    const out = dados.notas.map((s, i) => {
      if (s.titulo === dados.periodo && dados.turmas.length) return '';
      const linhas = q ? s.linhas.filter(c => busca(c.join(' ')).includes(q)) : s.linhas;
      if (!linhas.length) return '';
      const iSit = s.headers.findIndex(h => /situa/i.test(h));
      const sits = iSit >= 0 ? s.linhas.map(c => sitClass(c[iSit])) : [];
      const ok = sits.filter(x => x === 's-ok').length, bad = sits.filter(x => x === 's-bad').length;
      const resumo = [ok && `${pl(ok, 'aprovada')}`, bad && `${pl(bad, 'reprovada')}`, s.titulo === dados.periodo && 'em andamento'].filter(Boolean).join(' · ');
      const body = linhas.map(c => `<tr>${c.map((v, j) => {
        const hd = s.headers[j] || '';
        if (j === iSit) return `<td>${sitClass(v) ? `<span class="sit ${sitClass(v)}">${esc(v)}</span>` : esc(v)}</td>`;
        if (/disciplina|componente/i.test(hd)) return `<td><b style="color:${s.titulo === dados.periodo ? corDe(S, v) : 'var(--fade)'}">●</b> ${esc(titulo(v))}</td>`;
        const hv = modelo.hist.notas[`${s.titulo}|${c[0]}|${hd}`];
        const novo = hv && hv.visto && hv.visto >= lim ? ` <span class="chip new" title="lançada em ${fmt(deIso(hv.visto))}">novo</span>` : '';
        const n = N.num(v), baixa = n != null && N.ehCampoNota(hd) && n < S.cfg.mediaAprov;
        return `<td class="${j > 1 ? 'n' : ''}"${baixa ? ' style="color:var(--bad)"' : ''}>${esc(v)}${novo}</td>`;
      }).join('')}</tr>`).join('');
      return `<details class="card" ${q ? 'open' : ''}><summary class="sem"><h3>${esc(s.titulo)}</h3><span class="muted small">${resumo} <span class="arr">▶</span></span></summary>
        <div class="tw" style="margin-top:10px"><table><thead><tr>${s.headers.map(x => `<th>${esc(curto(x))}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div></details>`;
    }).join('');
    return out || `<div class="card">${vazio('Nada encontrado.')}</div>`;
  }

  /* ---------------- DESEMPENHO ---------------- */
  /** Semestre em andamento: média parcial, situação das disciplinas, presença. */
  function semestreAtual(S) {
    const ts = S.dados.turmas; if (!ts.length) return '';
    const ns = ts.map(t => statusNota(S, t)), medias = ns.map(n => n.media).filter(x => x != null);
    const conta = f => ns.filter(f).length;
    const ok = conta(n => ['garantido', 'aprovado'].includes(n.estado)), precisa = conta(n => n.estado === 'possivel'), risco = conta(n => ['abaixo', 'impossivel'].includes(n.estado));
    const pres = ts.reduce((a, t) => a + (t.freq?.presencas || 0), 0), regs = ts.reduce((a, t) => a + (t.freq?.aulasRegistradas || 0), 0), falt = ts.reduce((a, t) => a + (t.resumo?.faltas || 0), 0);
    const cel = (v, k, cor) => `<div class="sa-c"><b${cor ? ` style="color:${cor}"` : ''}>${v}</b><span>${k}</span></div>`;
    return `<div class="card"><h3>${ic('agenda')} Semestre atual · ${esc(S.dados.periodo)}</h3><div class="sa">
      ${cel(medias.length ? f1(medias.reduce((a, b) => a + b, 0) / medias.length) : '—', 'média parcial')}
      ${cel(ok, ok === 1 ? 'com média garantida' : 'com média garantida', 'var(--ok)')}
      ${cel(precisa, 'ainda precisam de nota', precisa ? 'var(--warn)' : '')}
      ${cel(risco, risco === 1 ? 'abaixo da média' : 'abaixo da média', risco ? 'var(--bad)' : '')}
      ${regs ? cel(Math.round(100 * pres / regs) + '%', 'de presença') : ''}
      ${cel(falt, falt === 1 ? 'aula perdida' : 'aulas perdidas')}</div></div>`;
  }
  /** Quantas disciplinas você fechou em cada faixa de nota. */
  function distribuicao(d, S) {
    const faixas = [['< 5', 0, 5], ['5–6', 5, 6], ['6–7', 6, 7], ['7–8', 7, 8], ['8–9', 8, 9], ['9–10', 9, 10.01]];
    const qs = faixas.map(([, a, b]) => d.todas.filter(l => l.nota >= a && l.nota < b).length), max = Math.max(1, ...qs);
    if (!d.todas.length) return '';
    return `<div class="card"><h3>Distribuição das notas finais</h3><div class="hist">${faixas.map(([r, a], k) => `<div class="hist-c" title="${pl(qs[k], 'disciplina')} com nota ${r}"><span class="hist-n">${qs[k] || ''}</span><i style="height:${Math.round(100 * qs[k] / max)}%;background:${a < 5 ? 'var(--bad)' : a < S.cfg.mediaAprov ? 'var(--warn)' : 'var(--ok)'}"></i><span class="hist-r">${r}</span></div>`).join('')}</div>
      <p class="small fade" style="margin:8px 0 0">${pl(d.todas.length, 'disciplina')} com nota final. A maior parte das suas notas está na faixa <b>${faixas[qs.indexOf(Math.max(...qs))][0]}</b>.</p></div>`;
  }
  /** Média por área (prefixo do código da disciplina: EME, EMA, IEM…). */
  function porArea(d) {
    const g = new Map();
    d.todas.forEach(l => { const k = (/^[A-Za-z]+/.exec(l.cod || '') || [''])[0].toUpperCase(); if (!k) return; const x = g.get(k) || { s: 0, n: 0 }; x.s += l.nota; x.n++; g.set(k, x); });
    const xs = [...g.entries()].map(([k, x]) => ({ k, m: x.s / x.n, n: x.n })).filter(x => x.n >= 1).sort((a, b) => b.m - a.m).slice(0, 10);
    if (xs.length < 2) return '';
    return `<div class="card"><h3>Desempenho por área</h3>${xs.map(x => `<div class="hb" title="${esc(x.k)}: média ${f2(x.m)} em ${pl(x.n, 'disciplina')}"><span class="nm">${esc(x.k)}</span><span class="tr"><i style="width:${x.m * 10}%;background:${x.m >= 7 ? 'var(--ok)' : x.m >= 6 ? 'var(--warn)' : 'var(--bad)'}"></i></span><span class="small" style="width:70px;text-align:right"><b>${f1(x.m)}</b> <span class="fade">(${x.n})</span></span></div>`).join('')}
      <p class="small fade" style="margin:8px 0 0">Área = letras do código da disciplina (ex.: EME, EMA). Entre parênteses, quantas disciplinas.</p></div>`;
  }
  /** Total de faltas por semestre (relatório de notas). */
  function faltasPorSemestre(d) {
    const xs = d.sems.filter(s => s.faltas != null); if (xs.length < 2) return '';
    const max = Math.max(1, ...xs.map(s => s.faltas));
    return `<div class="card"><h3>Faltas por semestre</h3>${xs.map(s => `<div class="hb"><span class="nm">${esc(s.titulo)}</span><span class="tr"><i style="width:${100 * s.faltas / max}%;background:var(--ac)"></i></span><span class="small" style="width:70px;text-align:right"><b>${s.faltas}</b> <span class="fade">aulas</span></span></div>`).join('')}</div>`;
  }
  /* ---------- cabeçalho e seções do Desempenho ---------- */
  function previsaoFormatura(S, d) {
    const pct = S.dados.perfil.pctInteg, fechados = d.sems.filter(s => s.titulo !== S.dados.periodo && s.aprov > 0).length;
    if (pct == null || pct <= 0 || pct >= 100 || !fechados) return null;
    const ritmo = pct / fechados, faltam = Math.ceil((100 - pct) / ritmo);
    const [a, s] = (S.dados.periodo || '').split('.').map(Number);
    if (!a || !s) return { faltam, ritmo, fim: '' };
    const n = a * 2 + (s - 1) + faltam - (d.sems.some(x => x.titulo === S.dados.periodo) ? 1 : 0);
    return { faltam, ritmo, fim: `${Math.floor(n / 2)}.${(n % 2) + 1}` };
  }
  /** Gráfico de linha pequeno com o valor em cima de cada ponto e o semestre embaixo. */
  function linhaSemestres(pts, cor) {
    const W = 440, H = 120, T = 22, B = 24, L = 18, R = 18, xs = pts.map(s => s.media);
    const lo = Math.min(...xs) - 0.5, hi = Math.max(...xs) + 0.5;
    const X = i => L + (pts.length === 1 ? (W - L - R) / 2 : i * (W - L - R) / (pts.length - 1)), Y = v => T + (hi - v) / (hi - lo || 1) * (H - T - B);
    const curto = s => s.replace(/^20(\d\d)/, '$1');
    return `<svg class="kc-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Média por semestre: ${pts.map(s => `${esc(s.titulo)} ${f1(s.media)}`).join(', ')}">
      <polyline points="${xs.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}" style="stroke:${cor}"/>
      ${xs.map((v, i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="${i === xs.length - 1 ? 5 : 3.5}" style="stroke:${cor}${i === xs.length - 1 ? `;fill:${cor}` : ''}"/>
        <text x="${X(i).toFixed(1)}" y="${(Y(v) - 10).toFixed(1)}" class="v">${f1(v)}</text><text x="${X(i).toFixed(1)}" y="${H - 6}" class="s">${esc(curto(pts[i].titulo))}</text>`).join('')}</svg>`;
  }
  function heroDesempenho(S, d, m) {
    const p = S.dados.perfil, val = k => { const i = p.indices.find(x => x.k.toUpperCase() === k); return i ? N.num(i.v) : null; };
    const princ = ['IRA', 'MC', 'CR'].map(k => [k, val(k)]).filter(x => x[1] != null).slice(0, 2);
    if (!princ.length) princ.push(['Média', d.mediaGeral]);
    const av = avaliaIndice(princ[0][0], princ[0][1], 'nota');
    const n2 = v => v != null ? v.toFixed(2).replace('.', ',') : '—';
    const evo = m.pts.length >= 2 ? `<div class="kc kc-2"><span class="kc-k">Média das notas finais por semestre${m.tend != null ? ` <span class="kc-d ${m.tend >= 0 ? 'ok' : 'bad'}">${m.tend >= 0 ? '▲' : '▼'} ${f1(Math.abs(m.tend))} no último</span>` : ''}</span>${linhaSemestres(m.pts, 'var(--ac)')}</div>` : '';
    const pct = p.pctInteg;
    const extra = [m.melhorSem ? `melhor semestre: ${esc(m.melhorSem.titulo)} (${f1(m.melhorSem.media)})` : '', m.desvio != null ? `variação das notas ±${f1(m.desvio)}` : '', pl(d.sems.length, 'semestre')].filter(Boolean);
    return `<div class="kstrip">
      <div class="kc kc-pri"><span class="kc-k">Seus índices</span>
        <div class="kc-idx">${princ.map(([k, v]) => `<div><b>${n2(v)}</b><span>${esc(k)}</span></div>`).join('')}</div>
        ${av ? `<span class="chip ${av[1]}">${av[0]}</span>` : ''}</div>
      ${evo}
      <div class="kc"><span class="kc-k">Aprovação</span><div class="kc-v">${m.taxa != null ? m.taxa + '%' : '—'}</div><span class="kc-s">${m.tot.ap} de ${m.tot.ap + m.tot.rp} disciplinas fechadas</span>
        ${pct != null ? `<button class="kc-lk" data-v="curso">Curso ${pct}% concluído →</button>` : ''}</div>
    </div><p class="kmeta">${extra.join(' · ')}</p>`;
  }
  /** Faixa da tela Curso. */
  function heroCurso(S, d) {
    const p = S.dados.perfil, pct = p.pctInteg, prev = previsaoFormatura(S, d);
    const pend = (p.integ || []).filter(([k]) => /pend/i.test(k)), tot = (p.integ || []).find(([k]) => /total/i.test(k));
    const obr = pend.find(([k]) => /obrigat/i.test(k)), outras = pend.filter(x => x !== obr && x[1] > 0);
    return `<div class="kstrip">
      ${pct != null ? `<div class="kc kc-pri"><span class="kc-k">Curso concluído</span><div class="kc-v">${pct}%</div><div class="ig-bar kc-bw"><i style="width:${pct}%"></i></div><span class="kc-s">${tot ? `de ${tot[1]} h no currículo` : '&nbsp;'}</span></div>` : ''}
      ${prev && prev.fim ? `<div class="kc"><span class="kc-k">Formatura prevista</span><div class="kc-v">${esc(prev.fim)}</div><span class="kc-s">≈ ${pl(prev.faltam, 'semestre')} no seu ritmo (${f1(prev.ritmo)}% do curso por semestre)</span></div>` : ''}
      ${obr ? `<div class="kc"><span class="kc-k">Obrigatórias que faltam</span><div class="kc-v">${obr[1]} h</div><span class="kc-s">${outras.length ? outras.map(([k, v]) => `${esc(k.replace(/^CH\.?\s*/i, '').replace(/\s*pendente/i, '').toLowerCase())}: ${v} h`).join(' · ') : 'optativas e complementares em dia'}</span></div>` : ''}
    </div>`;
  }
  const navDesempenho = () => `<nav class="dnav" aria-label="Seções">${[['d-agora', 'Este semestre'], ['d-curso', 'Índices'], ['d-hist', 'Histórico']].map(([id, l]) => `<button class="dnav-b" data-a="ir-sec" data-id="${id}">${l}</button>`).join('')}</nav>`;
  const secDesempenho = (id, t, sub) => `<div class="dsec" id="${id}"><h3>${esc(t)}</h3>${sub ? `<span>${esc(sub)}</span>` : ''}</div>`;

  /* ---------- índices explicados ---------- */
  const INDICES = {
    IRA: ['Índice de Rendimento Acadêmico', 'Média das notas finais de tudo que você cursou, inclusive reprovações, com peso pela carga horária.', 'nota'],
    CR: ['Coeficiente de Rendimento', 'Média das notas finais das disciplinas cursadas, com peso pela carga horária.', 'nota'],
    MC: ['Média de Conclusão', 'Média das notas finais só das disciplinas em que você foi aprovado, com peso pela carga horária.', 'nota'],
    MCN: ['Média de Conclusão Normalizada', 'Sua MC comparada com a dos outros alunos do seu curso.', 'comp'],
    IECH: ['Eficiência em Carga Horária', 'Quanto da carga horária que você cursou virou aprovação. 1 = aprovou tudo o que cursou.', 'razao'],
    IEPL: ['Eficiência em Períodos Letivos', 'Seu ritmo: carga horária já integralizada ÷ a esperada para os períodos que passaram. 1 = no ritmo; acima de 1 = adiantado.', 'razao'],
    IEA: ['Eficiência Acadêmica', 'Junta nota, aproveitamento e ritmo (MC × IECH × IEPL) num número só.', 'nota'],
    IEAN: ['Eficiência Acadêmica Normalizada', 'Seu IEA comparado com o dos outros alunos do seu curso.', 'comp'],
  };
  function avaliaIndice(k, v, tipo) {
    if (v == null || tipo === 'comp') return null;
    const [a, b, c] = tipo === 'razao' ? [0.95, 0.85, 0.7] : [8, 7, 6];
    return v >= a ? ['ótimo', 'ok'] : v >= b ? ['bom', 'ok'] : v >= c ? ['regular', 'warn'] : ['atenção', 'bad'];
  }
  function indicesExplicados(S) {
    const xs = S.dados.perfil.indices; if (!xs.length) return '';
    return `<div class="card"><h3>${ic('info')} Seus índices, explicados</h3>${xs.map(i => {
      const k = i.k.toUpperCase().replace(/[^A-Z]/g, ''), def = INDICES[k] || [i.t || i.k, '', 'nota'], v = N.num(i.v);
      const tipo = def[2] === 'nota' && v != null && v <= 1.5 ? 'razao' : def[2], av = avaliaIndice(k, v, tipo);
      return `<div class="ix"><div class="ix-v"><b>${esc(v == null ? i.v : v.toFixed(2).replace('.', ','))}</b><span>${esc(i.k)}</span></div>
        <div class="grow"><div class="b">${esc(def[0])}${av ? ` <span class="chip ${av[1]}">${av[0]}</span>` : ''}</div>${def[1] ? `<div class="small muted">${esc(def[1])}</div>` : ''}</div></div>`;
    }).join('')}<p class="small fade" style="margin:8px 0 0">"Ótimo/bom/regular" é só uma referência do SIGAA+, não uma regra da UNIFEI.</p></div>`;
  }

  /* ---------- integralização ---------- */
  function integralizacao(S, d) {
    const p = S.dados.perfil, pct = p.pctInteg, integ = p.integ || [];
    if (pct == null && !integ.length) return '';
    const tipoDe = k => /obrigat/i.test(k) ? 'obrigatória' : /optativ|eletiv/i.test(k) ? 'optativa' : /complement/i.test(k) ? 'complementar' : /extens/i.test(k) ? 'extensão' : /total/i.test(k) ? 'total' : '';
    const pend = integ.filter(([k]) => /pend|falt|restant/i.test(k)), outras = integ.filter(x => !pend.includes(x));
    const fechados = d.sems.filter(s => s.titulo !== S.dados.periodo && s.aprov > 0).length;
    let prev = '';
    if (pct != null && pct > 0 && pct < 100 && fechados) {
      const ritmo = pct / fechados, faltam = Math.ceil((100 - pct) / ritmo);
      const [a, s] = (S.dados.periodo || '').split('.').map(Number);
      let fim = '';
      if (a && s) { const n = a * 2 + (s - 1) + faltam - (d.sems.some(x => x.titulo === S.dados.periodo) ? 1 : 0); fim = `${Math.floor(n / 2)}.${(n % 2) + 1}`; }
      prev = `<div class="ig-prev">${ic('agenda')}<div><b>Formatura prevista ≈ ${esc(fim || `${faltam} semestres`)}</b><div class="small muted">No seu ritmo de ${f1(ritmo)}% do curso por semestre, faltam cerca de ${pl(faltam, 'semestre')}${fim ? ' (contando este)' : ''}.</div></div></div>`;
    }
    const maxP = Math.max(1, ...pend.map(x => x[1]));
    return `<div class="card"><h3>${ic('desempenho')} Carga horária do curso</h3>
      ${pend.length ? `<div class="sec-t">Carga horária que falta</div>${pend.map(([k, v]) => `<div class="hb" title="${esc(k)}"><span class="nm" style="width:110px">${esc(tipoDe(k) || k)}</span><span class="tr"><i style="width:${100 * v / maxP}%;background:${v ? 'var(--warn)' : 'var(--ok)'}"></i></span><span class="small" style="width:64px;text-align:right"><b>${v}</b> h</span></div>`).join('')}` : ''}
      ${outras.length ? `<div class="sec-t">Outros dados</div>${outras.map(([k, v]) => `<div class="row small"><span class="grow">${esc(k)}</span><b>${v} h</b></div>`).join('')}` : ''}</div>`;
  }

  /* ---------- documentos ---------- */
  function atalhosDocumentos(S) {
    const tipos = [['Histórico', /hist[óo]rico/i], ['Atestado de matrícula', /atestado de matr/i], ['Declaração de vínculo', /declara[çc][ãa]o.*v[íi]nculo/i], ['Comprovante de matrícula', /comprovante.*matr/i], ['Índices acadêmicos', /[íi]ndices acad/i], ['Estrutura curricular', /estrutura curricular/i]];
    const bts = tipos.map(([nome, re]) => { const m = S.dados.menu.find(x => re.test(x.label)); return m ? `<button class="doc" data-a="menu" data-act="${esc(m.act)}" title="${esc(m.label)} (abre no SIGAA)">${esc(nome)} ↗</button>` : ''; }).join('');
    return bts ? `<div class="docs"><span>${ic('down')} Documentos do SIGAA</span>${bts}</div>` : '';
  }

  /* ---------- matérias do currículo ---------- */
  function curriculo(S, d) {
    const c = S.curriculo;
    const topo = `<h3>${ic('turmas')} Matérias do currículo`;
    if (!c || !c.comps) return `<div class="card" id="curr">${topo}</h3><p class="small muted" style="margin:0 0 10px">O SIGAA+ lê a estrutura curricular do seu curso e marca o que você já fez, o que está cursando e o que falta.</p>
      ${S.currErro ? `<p class="small err">Não deu certo: ${esc(S.currErro)}</p>` : ''}<button class="btn pri" data-a="curr-carregar" ${S.currCarregando ? 'disabled' : ''}>${S.currCarregando ? 'Carregando…' : `${ic('refresh')} Carregar do SIGAA`}</button></div>`;
    const st = new Map();
    d.sems.forEach(s => s.linhas.forEach(l => {
      const k = (l.cod || '').toUpperCase().trim(), cl = sitClass(l.sit), ant = st.get(k);
      const v = cl === 's-ok' ? 'ok' : cl === 's-inf' || s.titulo === S.dados.periodo ? 'and' : cl === 's-bad' ? 'rep' : '';
      if (v && ant !== 'ok' && !(ant === 'and' && v === 'rep')) st.set(k, v);
    }));
    S.dados.turmas.forEach(t => { const k = (t.codigo || '').toUpperCase(); if (k && st.get(k) !== 'ok') st.set(k, 'and'); });
    // equivalências: mesma disciplina com outro código (automático, pelo nome) ou escolhida por você
    const nomeN = s => norm(s || '').replace(/[^A-Z0-9]+/g, ' ').trim();
    const codsCurr = new Set(c.comps.map(x => x.cod)), cursadas = new Map();
    d.sems.forEach(s => s.linhas.forEach(l => { const k = (l.cod || '').toUpperCase().trim(), v = st.get(k); if (k && v && !codsCurr.has(k)) cursadas.set(k, { cod: k, nome: l.nome, s: v, sem: s.titulo }); }));
    const eqMan = S.pessoal.equiv || {}, eqDe = new Map(), usados = new Set();
    Object.entries(eqMan).forEach(([de, para]) => { if (para && cursadas.has(de)) { eqDe.set(para, de); usados.add(de); } });
    const auto = new Map();
    c.comps.forEach(x => {
      if (st.get(x.cod) === 'ok' || eqDe.has(x.cod)) return;
      const k = [...cursadas.values()].find(y => !usados.has(y.cod) && !(y.cod in eqMan) && nomeN(y.nome) === nomeN(x.nome) && (y.s === 'ok' || y.s === 'and'));
      if (k) { eqDe.set(x.cod, k.cod); usados.add(k.cod); auto.set(k.cod, x.cod); }
    });
    const com = c.comps.map(x => { const e = eqDe.get(x.cod); return { ...x, s: e ? cursadas.get(e).s : st.get(x.cod) || 'falta', eq: e || '' }; });
    const faltando = com.filter(x => x.s === 'falta' || x.s === 'rep');
    const fora = [...cursadas.values()].filter(y => y.s === 'ok' || y.s === 'and');
    const blocoFora = fora.length ? `<div class="sec-t">Cursadas fora do currículo <span class="fade" style="text-transform:none;letter-spacing:0;font-weight:500">— diga a que cada uma equivale</span></div>
      ${fora.map(y => { const atual = y.cod in eqMan ? eqMan[y.cod] : auto.get(y.cod) || ''; const alvo = atual && com.find(x => x.cod === atual);
        return `<div class="eq-l"><span class="cu cu-${y.s}"><b>${esc(y.cod)}</b> ${esc(titulo(y.nome))}</span><span class="fade small">→</span>
        <select data-equiv="${esc(y.cod)}" aria-label="Equivalência de ${esc(titulo(y.nome))}"><option value="">não conta para nenhuma (optativa livre)</option>
        ${(alvo ? [alvo, ...faltando.filter(x => x !== alvo)] : faltando).map(x => `<option value="${esc(x.cod)}" ${x.cod === atual ? 'selected' : ''}>${esc(x.cod)} · ${esc(titulo(x.nome))}${x.per ? ' (' + x.per + 'º)' : ''}</option>`).join('')}</select>
        ${auto.get(y.cod) && !(y.cod in eqMan) ? '<span class="chip ok">mesmo nome</span>' : ''}</div>`; }).join('')}` : '';
    const obr = com.filter(x => x.tipo === 'obrigatória'), opt = com.filter(x => x.tipo !== 'obrigatória');
    const conta = (xs, s) => xs.filter(x => x.s === s).length;
    const soFalta = !!S.currSoFalta, ROTS = { ok: 'feita', and: 'cursando', rep: 'reprovada — refazer', falta: 'falta' };
    const chip = x => `<span class="cu cu-${x.s}" title="${esc(x.cod)} · ${esc(titulo(x.nome))}${x.ch ? ` · ${x.ch} h` : ''} — ${ROTS[x.s]}${x.eq ? ` (cursada como ${esc(x.eq)})` : ''}"><b>${esc(x.cod)}</b> ${esc(titulo(x.nome))}${x.eq ? ` <i class="cu-eq">≈ ${esc(x.eq)}</i>` : ''}</span>`;
    const pers = [...new Set(obr.map(x => x.per))].sort((a, b) => (+a || 99) - (+b || 99));
    const linhas = pers.map(p => { const xs = obr.filter(x => x.per === p && (!soFalta || x.s !== 'ok')); return xs.length ? `<div class="cu-per"><span class="cu-p">${p ? p + 'º' : '—'}</span><div class="cu-l">${xs.map(chip).join('')}</div></div>` : ''; }).join('');
    const feitas = conta(obr, 'ok'), pct = obr.length ? Math.round(100 * feitas / obr.length) : 0;
    const optF = opt.filter(x => x.s === 'ok' || x.s === 'and');
    return `<div class="card" id="curr">${topo}<span class="r small muted">lido em ${fmt(deIso(c.em.slice(0, 10)))}</span></h3>
      <div class="cu-res"><div><b>${feitas}</b><span>de ${obr.length} obrigatórias feitas</span></div><div><b style="color:var(--ac)">${conta(obr, 'and')}</b><span>cursando agora</span></div><div><b style="color:var(--warn)">${conta(obr, 'falta') + conta(obr, 'rep')}</b><span>faltam</span></div>${opt.length ? `<div><b>${optF.length}</b><span>optativas feitas/cursando</span></div>` : ''}</div>
      <div class="ig-bar" style="margin:10px 0 12px"><i style="width:${pct}%"></i></div>
      <div class="acts" style="margin-bottom:10px"><label class="small"><input type="checkbox" data-a="curr-falta" ${soFalta ? 'checked' : ''}> Mostrar só o que falta</label><span class="r"></span><button class="btn sm" data-a="curr-carregar">${ic('refresh')} Ler de novo</button></div>
      ${linhas || vazio(soFalta ? 'Nenhuma obrigatória faltando. 🎉' : 'Nenhuma disciplina obrigatória encontrada.')}
      ${blocoFora}
      ${optF.length ? `<div class="sec-t">Optativas feitas ou cursando</div><div class="cu-l">${optF.map(chip).join('')}</div>` : ''}
      <div class="leg" style="margin-top:10px"><span><i class="cu-ok"></i>feita</span><span><i class="cu-and"></i>cursando</span><span><i class="cu-rep"></i>reprovada</span><span><i class="cu-falta"></i>falta</span></div>
      <p class="small fade" style="margin:8px 0 0">Compara os códigos do currículo com o seu relatório de notas. Disciplina com mesmo nome e outro código conta sozinha (≈); as outras você liga em "Cursadas fora do currículo".</p></div>`;
  }

  /* ---------- simulador de índices ---------- */
  /**
   * Modelo do simulador. Ancora no valor oficial do índice (SIGAA) e descobre, pelas suas notas antigas,
   * se ele conta reprovações (média de todas) ou só aprovações (média de conclusão).
   * Peso de cada disciplina do semestre = aulas da CH dela / média das aulas (sem CH = 1).
   */
  function modeloSimIdx(S) {
    const d = N.desempenho(S.dados, sitClass), per = S.dados.periodo, aprov = S.cfg.mediaAprov || 6;
    const media = xs => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
    const passadas = d.todas.filter(l => l.sem !== per && ['s-ok', 's-bad'].includes(sitClass(l.sit)));
    const todas = passadas.map(l => l.nota), soAprov = passadas.filter(l => sitClass(l.sit) === 's-ok').map(l => l.nota);
    const mT = media(todas), mA = media(soAprov);
    let idxs = S.dados.perfil.indices.map(i => ({ k: i.k, t: i.t, v: N.num(i.v) }))
      .filter(i => i.v != null && i.v > 0 && i.v <= 10 && !/^(IE|MCN)/i.test(i.k));
    const estimado = !idxs.length;
    if (estimado && mT != null) idxs = [{ k: 'Média geral', t: 'Média das notas finais (estimada pelo SIGAA+)', v: mT }];
    idxs = idxs.map(i => {
      const conta = mT == null || mA == null ? true : Math.abs(i.v - mT) <= Math.abs(i.v - mA);
      return { ...i, contaReprov: conta, n: conta ? todas.length : soAprov.length };
    });
    const ts = S.dados.turmas, chs = ts.map(t => t.freq && t.freq.aulasCH).filter(x => x > 0), chM = media(chs) || 1;
    const sim = S.pessoal.simIdx || {};
    const itens = ts.map(t => {
      const n = statusNota(S, t), k = chaveT(t);
      const padrao = n.media != null ? Math.round(n.media * 10) / 10 : aprov;
      const v = sim[k] != null ? sim[k] : padrao;
      return { t, k, v, padrao, w: t.freq && t.freq.aulasCH > 0 ? t.freq.aulasCH / chM : 1, ok: v >= aprov };
    });
    const res = idxs.map(i => {
      const conta = itens.filter(x => i.contaReprov || x.ok);
      const W = i.n || 0, novo = (i.v * W + conta.reduce((a, x) => a + x.v * x.w, 0)) / (W + conta.reduce((a, x) => a + x.w, 0) || 1);
      return { ...i, novo: conta.length || W ? novo : i.v };
    });
    const pesoTot = itens.reduce((a, x) => a + x.w, 0);
    return { itens, res, estimado, aprov, mediaSem: pesoTot ? itens.reduce((a, x) => a + x.v * x.w, 0) / pesoTot : null, reprov: itens.filter(x => !x.ok).length };
  }
  function resultadoSimIdx(S) {
    const m = modeloSimIdx(S);
    const cel = r => { const dl = r.novo - r.v, cor = Math.abs(dl) < 0.005 ? 'var(--mut)' : dl > 0 ? 'var(--ok)' : 'var(--bad)';
      return `<div class="si-r" title="${esc(r.t || r.k)}${r.contaReprov ? ' — conta reprovações' : ' — só disciplinas aprovadas'}"><span class="si-k">${esc(r.k)}</span><b>${f2(r.novo)}</b><span class="si-d" style="color:${cor}">${Math.abs(dl) < 0.005 ? 'igual' : (dl > 0 ? '▲ ' : '▼ ') + f2(Math.abs(dl))}</span><span class="small fade">hoje ${f2(r.v)}</span></div>`; };
    return `${m.res.map(cel).join('')}
      <div class="si-r"><span class="si-k">Média do semestre</span><b style="color:${m.mediaSem >= m.aprov ? 'var(--ok)' : 'var(--bad)'}">${f1(m.mediaSem)}</b><span class="si-d" style="color:${m.reprov ? 'var(--bad)' : 'var(--ok)'}">${m.reprov ? `${m.reprov} ${m.reprov === 1 ? 'reprovação' : 'reprovações'}` : 'tudo aprovado'}</span><span class="small fade">com essas notas</span></div>`;
  }
  function simIndices(S) {
    const m = modeloSimIdx(S);
    if (!m.itens.length || !m.res.length) return '';
    const linhas = m.itens.map(x => `<div class="si-l"><span class="dot" style="background:${x.t.cor};margin:0"></span><span class="si-n" title="${esc(titulo(x.t.nome))}">${esc(titulo(x.t.nome))}</span>
      <input type="range" min="0" max="10" step="0.1" value="${x.v}" data-in="sim-idx" data-k="${esc(x.k)}" aria-label="Nota final de ${esc(titulo(x.t.nome))}">
      <input type="text" inputmode="decimal" maxlength="4" class="si-v ${x.ok ? 'ok-t' : 'err'}" value="${f1(x.v)}" data-in="sim-idx-n" data-k="${esc(x.k)}" aria-label="Digite a nota final de ${esc(titulo(x.t.nome))}" title="Digite a nota (ex.: 7,5)"></div>`).join('');
    return `<div class="card" id="sim-idx"><h3>${ic('desempenho')} Simular meus índices<span class="r small muted">arraste ou digite as notas finais deste semestre</span></h3>
      <div class="si"><div class="si-ls">${linhas}
        <div class="acts" style="margin-top:10px"><button class="btn sm" data-a="simidx-reset">Usar minhas notas atuais</button>${[6, 8, 10].map(n => `<button class="btn sm" data-a="simidx-todas" data-n="${n}">Tudo ${n}</button>`).join('')}</div></div>
        <div class="si-res" id="simidx-res">${resultadoSimIdx(S)}</div></div>
      <p class="small fade" style="margin:10px 0 0">Estimativa: parte do valor oficial que o SIGAA mostra hoje e soma as notas deste semestre${m.itens.some(x => x.w !== 1) ? ', com peso pela carga horária de cada disciplina' : ''}. Abaixo de ${f1(m.aprov)} conta como reprovação. O valor oficial só sai quando o SIGAA fechar o semestre.</p></div>`;
  }

  /** Tela Curso: integralização, formatura, currículo com equivalências e documentos. */
  function vCurso(S) {
    const d = N.desempenho(S.dados, sitClass), p = S.dados.perfil;
    const curso = ((p.campos || []).find(c => /^curso/i.test(c[0])) || [])[1] || '';
    const [cNome, ...cResto] = curso.split('/'), cFmt = curso ? [titulo(cNome), ...(cResto.join('/').split(/\s+-\s+/))].filter(Boolean).join(' · ') : 'Seu curso';
    let h = `<h2>Curso</h2><p class="sub">${esc(cFmt)}${((p.campos || []).find(c => /^entrada/i.test(c[0])) || [])[1] ? ' · entrada em ' + esc(p.campos.find(c => /^entrada/i.test(c[0]))[1]) : ''}</p>`;
    h += heroCurso(S, d);
    const ch = integralizacao(S, d);
    h += `<div class="cols curso-cols">${ch}${atalhosDocumentos(S) ? `<div class="card">${atalhosDocumentos(S)}</div>` : ''}</div>`;
    h += curriculo(S, d);
    return h;
  }
  function vDesempenho(S) {
    const d = N.desempenho(S.dados, sitClass), p = S.dados.perfil;
    if (!d.sems.length) return `<h2>Desempenho</h2><div class="card muted">${S.dados.parcial ? 'Carregando notas…' : 'Sem notas para analisar.'}</div>`;
    const pts = d.sems.filter(s => s.media != null);
    const tot = d.sems.reduce((a, s) => ({ ap: a.ap + s.aprov, rp: a.rp + s.reprov, an: a.an + s.andamento }), { ap: 0, rp: 0, an: 0 });
    const fechadas = d.todas.filter(l => ['s-ok', 's-bad'].includes(sitClass(l.sit)));
    const taxa = tot.ap + tot.rp ? Math.round(100 * tot.ap / (tot.ap + tot.rp)) : null;
    const fech = pts.filter(s => s.titulo !== S.dados.periodo);
    const tend = fech.length >= 2 ? fech[fech.length - 1].media - fech[fech.length - 2].media : null;
    const melhorSem = pts.length ? pts.reduce((a, s) => s.media > a.media ? s : a, pts[0]) : null;
    const desvio = d.todas.length > 1 ? Math.sqrt(d.todas.reduce((a, l) => a + (l.nota - d.mediaGeral) ** 2, 0) / d.todas.length) : null;
    let h0;
    h0 = heroDesempenho(S, d, { pts, taxa, tot, tend, fech, melhorSem, desvio });
    let h = `<h2>Desempenho</h2><p class="sub">Como você está indo no curso, semestre a semestre.</p>` + h0 + navDesempenho(S);
    h += secDesempenho('d-agora', 'Este semestre', S.dados.periodo) + semestreAtual(S) + simIndices(S);
    { const a = indicesExplicados(S); if (a) h += secDesempenho('d-curso', 'Índices', 'o que cada número quer dizer') + a; }
    h += secDesempenho('d-hist', 'Histórico', pl(d.sems.length, 'semestre'));
    // gráfico de linha (série única: sem legenda; título nomeia)
    if (pts.length >= 1) {
      const W = 640, H = 220, L = 30, R = 16, T = 18, B = 26, x = i => L + (pts.length === 1 ? (W - L - R) / 2 : i * (W - L - R) / (pts.length - 1)), y = v => T + (10 - v) * (H - T - B) / 10;
      const meta = S.cfg.mediaAprov;
      const linha = pts.map((s, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(s.media).toFixed(1)}`).join('');
      const area = `${linha}L${x(pts.length - 1).toFixed(1)},${y(0)}L${x(0).toFixed(1)},${y(0)}Z`;
      const melhor = pts.reduce((a, s) => s.media > a.media ? s : a, pts[0]), ult = pts[pts.length - 1];
      h += `<div class="card chart"><h3>Média das notas finais por semestre</h3><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Média por semestre">
        ${[0, 2, 4, 6, 8, 10].map(v => `<line class="gl" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
        <line class="ref" x1="${L}" x2="${W - R}" y1="${y(meta)}" y2="${y(meta)}"/><text class="ax" x="${W - R}" y="${y(meta) - 5}" text-anchor="end">média ${f1(meta)}</text>
        ${pts.length > 1 ? `<path class="ar" d="${area}"/><path class="ln" d="${linha}"/>` : ''}
        ${pts.map((s, i) => `<g><circle class="hit" cx="${x(i)}" cy="${y(s.media)}" r="16"><title>${esc(s.titulo)}: média ${f2(s.media)} · ${pl(s.aprov, 'aprovada')}, ${pl(s.reprov, 'reprovada')}</title></circle><circle class="pt" cx="${x(i)}" cy="${y(s.media)}" r="4.5" pointer-events="none"/>
          <text class="ax" x="${x(i)}" y="${H - 6}" text-anchor="middle">${esc(s.titulo)}</text></g>`).join('')}
        ${[...new Set([melhor, ult])].map(s => { const i = pts.indexOf(s); return `<text class="lb" x="${x(i)}" y="${y(s.media) - 11}" text-anchor="middle">${f1(s.media)}</text>`; }).join('')}
      </svg><p class="small fade" style="margin:6px 0 0">Passe o mouse nos pontos para ver detalhes. Rótulos: melhor semestre e o mais recente.</p></div>`;
    }
    h += `<div class="cols">${distribuicao(d, S)}${porArea(d)}</div>`;
    h += faltasPorSemestre(d);
    // barras empilhadas de situação por semestre
    const maxN = Math.max(1, ...d.sems.map(s => s.aprov + s.reprov + s.andamento));
    h += `<div class="cols"><div class="card"><h3>Situação das disciplinas por semestre</h3>${d.sems.map(s => `<div class="hb" title="${esc(s.titulo)}: ${pl(s.aprov, 'aprovada')}, ${pl(s.reprov, 'reprovada')}, ${s.andamento} em andamento"><span class="nm">${esc(s.titulo)}</span><span class="tr">
        ${s.aprov ? `<i style="width:${100 * s.aprov / maxN}%;background:var(--ok)"></i>` : ''}${s.reprov ? `<i style="width:${100 * s.reprov / maxN}%;background:var(--bad)"></i>` : ''}${s.andamento ? `<i style="width:${100 * s.andamento / maxN}%;background:var(--ac)"></i>` : ''}</span><span class="small muted" style="width:26px;text-align:right">${s.aprov + s.reprov + s.andamento}</span></div>`).join('')}
      <div class="leg"><span><i style="background:var(--ok)"></i>aprovadas</span><span><i style="background:var(--bad)"></i>reprovadas/trancadas</span><span><i style="background:var(--ac)"></i>em andamento</span></div></div>`;
    const top = [...d.todas].sort((a, b) => b.nota - a.nota).slice(0, 6);
    const rep = d.sems.flatMap(s => s.linhas.filter(l => sitClass(l.sit) === 's-bad').map(l => ({ ...l, sem: s.titulo })));
    h += `<div class="card"><h3>Melhores notas</h3>${top.map(l => `<div class="row"><div class="grow">${esc(titulo(l.nome))} <span class="fade small">${esc(l.sem)}</span></div><b>${f1(l.nota)}</b></div>`).join('') || vazio('—')}
      ${rep.length ? `<h3 style="margin-top:14px">Reprovações / trancamentos</h3>${rep.map(l => `<div class="row"><div class="grow">${esc(titulo(l.nome))} <span class="fade small">${esc(l.sem)}</span></div><span class="sit s-bad">${esc(l.sit)}</span></div>`).join('')}` : ''}</div></div>`;
    return h;
  }

  /* ---------------- HORÁRIO ---------------- */
  const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  /** Botão-ícone "adicionar ao Google Agenda". */
  const gIc = e => `<a class="ib gic" href="${esc(N.linkGoogle(e))}" target="_blank" rel="noopener" title="Adicionar ao Google Agenda" aria-label="Adicionar ao Google Agenda">${ic('agenda')}<span class="gic-mais">+</span></a>`;
  /** Selo de data: "25 / nov". */
  const seloData = (d, cor) => d ? `<div class="ag-d" style="--c:${cor || 'var(--ac)'}"><b>${d.getDate()}</b><span>${MES3[d.getMonth()]}</span></div>` : `<div class="ag-d sem"><b>—</b><span>sem data</span></div>`;

  function vHorario(S) {
    const { dados, cfg } = S;
    const cells = {}, slots = new Set();
    for (const t of dados.turmas) for (const code of new Set(t.horarios)) {
      const m = /^([2-7]+)([MTN])([1-9]+)$/.exec(code); if (!m) continue;
      const lab = t.fixos ? !t.fixos.includes(code) : t.datas.length > 0;
      for (const d of m[1]) for (const s of m[3]) {
        slots.add(m[2] + s);
        const k = m[2] + s + d, xs = cells[k] = cells[k] || [];
        if (!xs.some(x => x.t === t)) xs.push({ t, lab });
      }
    }
    if (!slots.size) return `<h2>Horário</h2><div class="card muted">Não encontrei horários.</div>`;
    const ord = { M: 0, T: 1, N: 2 }, TURNO = { M: 'Manhã', T: 'Tarde', N: 'Noite' };
    const sl = [...slots].sort((a, b) => ord[a[0]] - ord[b[0]] || a.slice(1) - b.slice(1));
    const dias = Object.keys(N.DIAS).filter(d => d !== '7' || sl.some(s => cells[s + 7]));
    const agora = new Date(), diaHj = String(agora.getDay() + 1), minA = agora.getHours() * 60 + agora.getMinutes();
    const seg = N.segunda(hoje()), dataDia = d => new Date(+seg + (+d - 2) * DIA_MS);

    // linhas da grade: cabeçalho, depois os horários, com uma faixa entre os turnos
    let row = 2; const linhaDe = {}, separadores = [];
    sl.forEach((s, i) => { if (i && s[0] !== sl[i - 1][0]) separadores.push({ row: row++, txt: `${TURNO[s[0]]}` }); else if (!i) separadores.push({ row: row++, txt: TURNO[s[0]] }); linhaDe[s] = row++; });
    let g = `<div class="hgrid" style="grid-template-columns:64px repeat(${dias.length},minmax(110px,1fr));grid-template-rows:auto repeat(${row - 2},auto)">`;
    g += `<div style="grid-row:1;grid-column:1"></div>` + dias.map((d, j) => `<div class="hh ${d === diaHj ? 'hj' : ''}" style="grid-row:1;grid-column:${j + 2}"><b>${N.DIAS[d]}</b><span>${dataDia(d).getDate()}</span></div>`).join('');
    separadores.forEach(x => { g += `<div class="hsep" style="grid-row:${x.row};grid-column:1/-1"><span>${x.txt}</span></div>`; });
    sl.forEach(s => { const hr = N.horaDo(cfg, s); g += `<div class="hslot" style="grid-row:${linhaDe[s]};grid-column:1"><b>${esc(hr.ini)}</b><span>${s}</span></div>`; });
    // blocos: aulas seguidas da mesma turma viram um bloco só
    dias.forEach((d, j) => {
      let i = 0;
      while (i < sl.length) {
        const s = sl[i], xs = cells[s + d] || [], chave = xs.map(x => x.t.idTurma || x.t.nome).join('|');
        let n = 1;
        while (i + n < sl.length && chave && sl[i + n][0] === s[0] && (cells[sl[i + n] + d] || []).map(x => x.t.idTurma || x.t.nome).join('|') === chave) n++;
        const ini = N.horaDo(cfg, s).ini, fim = N.horaDo(cfg, sl[i + n - 1]).fim;
        const now = d === diaHj && N.minutos(ini) <= minA && minA < N.minutos(fim);
        const pos = `grid-row:${linhaDe[s]} / span ${linhaDe[sl[i + n - 1]] - linhaDe[s] + 1};grid-column:${j + 2}`;
        if (!xs.length) g += `<div class="hvaz ${d === diaHj ? 'hj' : ''}" style="${pos}"></div>`;
        else {
          const x = xs[0], prox = x.lab ? (x.t.datas || []).map(parseData).filter(dt => dt && dt >= hoje()).sort((a, b) => a - b)[0] : null;
          g += `<div class="hblk ${now ? 'agora' : ''} ${xs.length > 1 ? 'conf' : ''}" style="${pos};--c:${x.t.cor}" title="${esc(xs.map(y => `${titulo(y.t.nome)} — ${y.t.local || ''} (${ini}–${fim})${y.lab ? ' · aula prática' : ''}`).join('\n'))}">
            <b>${esc(xs.map(y => titulo(y.t.nome)).join(' / '))}</b>
            <span class="hb-h">${esc(ini)}–${esc(fim)}${x.t.local ? ` · ${esc(x.t.local)}` : ''}</span>
            ${x.lab ? `<span class="hb-lab">🧪 aula prática${prox ? ` · próx. ${fmt(prox)}` : ' · concluídas'}</span>` : ''}
            ${now ? '<span class="hb-agora">agora</span>' : ''}${xs.length > 1 ? '<span class="hb-lab">⚠ horários em conflito</span>' : ''}</div>`;
        }
        i += n;
      }
    });
    g += '</div>';
    const labs = dados.turmas.filter(t => t.datas.length);
    return `<h2>Horário ${esc(dados.periodo)}</h2><p class="sub">Sua semana de aulas. Horários da UNIFEI — se algum mudar, ajuste em <a href="#" data-v="ajustes">Ajustes</a>.</p>
      <div class="acts" style="margin-bottom:14px"><button class="btn pri" data-a="ics-aulas" title="Baixa o arquivo com todas as aulas e abre o Google Agenda em Importar">${ic('agenda')} Salvar aulas no Google Agenda</button></div>
      <div class="card tw hcard">${g}</div>
      ${labs.length ? blocoDatas(S, labs, true) : ''}`;
  }

  /** Aulas práticas (datas específicas): as que faltam em destaque; as que já passaram ficam recolhidas. */
  function blocoDatas(S, turmas, comTitulo) {
    const aulas = N.aulasEmDatas(turmas, S.cfg), prox = aulas.filter(a => a.d >= hoje()), pass = aulas.filter(a => a.d < hoje()).reverse();
    const linha = a => `<div class="ag-it">${seloData(a.d, a.t.cor)}
      <div class="grow"><div class="b">${esc(titulo(a.t.nome))}</div><div class="small muted">${N.DIAS[a.d.getDay() + 1] || ''}${a.ini ? ` · ${esc(a.ini)}–${esc(a.fim)}` : ''}${a.t.local ? ` · ${esc(a.t.local)}` : ''}</div></div>
      <span class="chip ${a.d < hoje() ? 'gray' : diasAte(a.d) <= 7 ? 'warn' : 'gray'}">${quando(a.d)}</span>
      ${a.d >= hoje() ? gIc({ dia: a.d, ini: a.ini, fim: a.fim, titulo: titulo(a.t.nome) + ' (aula prática)', local: a.t.local, desc: `${a.t.codigo || ''} ${a.code}`.trim() }) : '<span class="gic-vaz"></span>'}</div>`;
    const idx = turmas.length === 1 ? S.dados.turmas.indexOf(turmas[0]) : -1;
    const atalhos = turmas.flatMap(t => N.labsParaGoogle(t, S.cfg).filter(e => e.qtd > 1).map(e => gbtn(e, `${comTitulo ? titulo(t.nome) + ': ' : ''}as ${e.qtd} que faltam`)));
    return `<div class="card"><h3>🧪 Aulas práticas<span class="r small muted">${prox.length ? `${prox.length === 1 ? 'falta 1' : `faltam ${prox.length}`} de ${aulas.length}` : 'todas concluídas'}</span></h3>
      ${prox.length ? `<div class="acts" style="margin-bottom:6px"><button class="btn sm pri" data-a="gcal-todos" ${idx >= 0 ? `data-i="${idx}"` : ''} title="Baixa o arquivo e abre o Google Agenda em Importar">${ic('agenda')} Salvar todas no Google Agenda</button>${atalhos.join('')}</div>` : ''}
      <div class="ag-lista">${prox.map(linha).join('') || (aulas.length ? '' : vazio('Nenhuma aula prática encontrada.'))}</div>
      ${pass.length ? `<details class="passadas"><summary class="small b muted"><span class="arr">▶</span> Já passaram (${pass.length})</summary><div class="ag-lista">${pass.map(linha).join('')}</div></details>` : ''}</div>`;
  }

  /* ---------------- FILTROS DA AGENDA ---------------- */
  // Cada tela (agenda, semanas) guarda seus filtros em S.pessoal.filtros[tela].
  const TIPOS_FILTRO = {
    agenda: [['prova', '📝 Provas'], ['atividade', '📌 Atividades'], ['lab', '🧪 Aulas práticas'], ['tarefa', '✓ Minhas tarefas']],
    semanas: [['falta', '✕ Faltas'], ['nota', '★ Notas'], ['prova', '📝 Provas'], ['atividade', '📌 Atividades'], ['lab', '🧪 Aulas práticas'], ['tarefa', '✓ Minhas tarefas']],
  };
  const filtroDe = (S, tela) => ({ ocultos: [], turma: '', semFeitas: false, ...(((S.pessoal || {}).filtros || {})[tela] || {}) });
  /** x.tipo: 'lab' | 'aula' (= lab) | 'prova' | 'atividade' | 'tarefa' | 'falta' | 'nota' ; x.turma = nome da turma */
  function passaFiltro(S, x, tela = 'agenda') {
    const f = filtroDe(S, tela), tipo = x.tipo === 'aula' ? 'lab' : x.tipo;
    if (f.ocultos.includes(tipo)) return false;
    if (f.turma && norm(x.turma || '') !== norm(f.turma)) return false;
    if (f.semFeitas && x.feito) return false;
    return true;
  }
  function barraFiltros(S, tela = 'agenda') {
    const f = filtroDe(S, tela), ativos = f.ocultos.length + (f.turma ? 1 : 0) + (f.semFeitas ? 1 : 0);
    return `<div class="card filtros"><span class="small b muted">Filtrar</span>
      ${TIPOS_FILTRO[tela].map(([k, l]) => `<button class="fchip ${f.ocultos.includes(k) ? '' : 'on'}" data-a="f-tipo" data-tela="${tela}" data-t="${k}" aria-pressed="${!f.ocultos.includes(k)}">${l}</button>`).join('')}
      <select data-in="f-turma" data-tela="${tela}" aria-label="Filtrar por turma"><option value="">Todas as turmas</option>${S.dados.turmas.map(t => `<option value="${esc(t.nome)}" ${norm(f.turma) === norm(t.nome) ? 'selected' : ''}>${esc(titulo(t.nome))}</option>`).join('')}</select>
      <label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-in="f-feitas" data-tela="${tela}" ${f.semFeitas ? 'checked' : ''}> Esconder tarefas concluídas</label>
      ${ativos ? `<button class="btn sm" data-a="f-limpar" data-tela="${tela}">Limpar filtros (${ativos})</button>` : ''}</div>`;
  }

  /* ---------------- CALENDÁRIO MENSAL ---------------- */
  const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  /** Todos os compromissos com data (inclui labs passados), indexados por dia ISO. */
  function compromissosPorDia(S) {
    const m = new Map(), add = (d, x) => { if (!d) return; const k = isoDia(d); (m.get(k) || m.set(k, []).get(k)).push(x); };
    S.dados.atividades.forEach(a => add(parseData(a.data), { tipo: tipoSigaa(a), hora: a.hora, titulo: a.titulo, cat: ROT[tipoSigaa(a)], turma: a.disciplina, cor: corDe(S, a.disciplina) }));
    N.aulasEmDatas(S.dados.turmas, S.cfg).forEach(a => add(a.d, { tipo: 'lab', hora: a.ini, fim: a.fim, titulo: titulo(a.t.nome), cat: 'Aula prática', turma: a.t.nome, local: a.t.local, cor: a.t.cor, code: a.code }));
    (S.pessoal.tarefas || []).forEach(t => add(deIso(t.data), { tipo: 'tarefa', titulo: t.txt, cat: 'Tarefa', turma: t.turma, feito: t.feito, cor: t.turma ? corDe(S, t.turma) : 'var(--fade)' }));
    m.forEach((xs, k) => { const f = xs.filter(x => passaFiltro(S, x, 'agenda')); if (f.length) m.set(k, f.sort((a, b) => String(a.hora || '99').localeCompare(String(b.hora || '99')))); else m.delete(k); });
    return m;
  }
  function calendarioMes(S) {
    const hj = hoje();
    const [ano, mes] = (S.mesCal || isoDia(hj).slice(0, 7)).split('-').map(Number);
    const prim = new Date(ano, mes - 1, 1), ini = new Date(prim); ini.setDate(1 - prim.getDay());
    const semanas = Math.ceil((prim.getDay() + new Date(ano, mes, 0).getDate()) / 7);
    const porDia = compromissosPorDia(S), sel = S.diaCal || isoDia(hj);
    let cel = '';
    for (let i = 0; i < semanas * 7; i++) {
      const d = new Date(ini.getFullYear(), ini.getMonth(), ini.getDate() + i), k = isoDia(d), xs = porDia.get(k) || [];
      const cls = ['cd', d.getMonth() !== mes - 1 ? 'fora' : '', k === isoDia(hj) ? 'hj' : '', k === sel ? 'sel' : '', d < hj ? 'pass' : ''].join(' ');
      cel += `<button class="${cls}" data-a="cal-dia" data-d="${k}" title="${esc(xs.map(x => `${x.hora ? x.hora + ' ' : ''}${x.cat}: ${x.titulo}`).join('\n'))}"><span class="nd">${d.getDate()}</span>
        ${xs.slice(0, 3).map(x => `<span class="ev ${x.tipo} ${x.feito ? 'ok' : ''}" style="--c:${x.cor}"><i></i><span>${ICO[x.tipo]} ${esc(x.hora ? x.hora + ' ' : '')}${esc(x.titulo)}</span></span>`).join('')}
        ${xs.length > 3 ? `<span class="mais">+${xs.length - 3}</span>` : ''}</button>`;
    }
    const doDia = porDia.get(sel) || [], dSel = deIso(sel);
    const total = [...porDia.entries()].filter(([k]) => k.startsWith(`${ano}-${String(mes).padStart(2, '0')}`)).reduce((a, [, xs]) => a + xs.length, 0);
    return `<div class="card cal"><div class="calh"><h3 style="margin:0">${MESES[mes - 1]} ${ano}</h3><span class="small muted">${pl(total, 'compromisso')}</span>
        <div class="acts" style="margin-left:auto"><button class="btn sm" data-a="cal-mes" data-n="-1" title="Mês anterior">‹</button><button class="btn sm" data-a="cal-hoje">Hoje</button><button class="btn sm" data-a="cal-mes" data-n="1" title="Próximo mês">›</button></div></div>
      <div class="calg">${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(x => `<div class="dsem">${x}</div>`).join('')}${cel}</div>
      <div class="leg"><span>📝 prova</span><span>📌 atividade</span><span>🧪 aula prática</span><span>✓ minha tarefa</span></div>
      <div class="caldia"><div class="b" style="margin-bottom:4px">${esc(N.dataLonga(dSel))} <span class="fade small" style="font-weight:400">· ${quando(dSel)}</span></div>
        ${doDia.length ? doDia.map(x => `<div class="row"><span class="dot" style="background:${x.cor}"></span><div class="grow"><b>${esc(x.titulo)}</b><div class="small muted">${chipTipo(x)}${x.hora ? ` · ${esc(x.hora)}${x.fim ? '–' + esc(x.fim) : ''}` : ''}${x.local ? ' · ' + esc(x.local) : ''}${x.turma && x.tipo !== 'lab' ? ' · ' + esc(titulo(x.turma)) : ''}</div></div>
          ${dSel >= hj && !x.feito ? gIc({ dia: dSel, ini: x.hora || '', fim: x.hora ? (x.fim || umaHoraDepois(x.hora)) : '', titulo: x.tipo === 'lab' ? x.titulo + ' (aula prática)' : ehSigaa(x) ? `${x.cat}: ${x.titulo}` : x.titulo, local: x.local || '', desc: x.turma ? titulo(x.turma) : '' }) : ''}</div>`).join('')
          : `<p class="empty">Nada marcado. <a href="#" data-a="cal-nova" data-d="${sel}">Adicionar tarefa neste dia</a></p>`}</div></div>`;
  }

  /* ---------------- AGENDA ---------------- */
  function vAgenda(S) {
    const it = itensAgenda(S).filter(x => passaFiltro(S, x, 'agenda')), hj = hoje();
    const grupos = [['Atrasadas', i => i.tipo === 'tarefa' && !i.feito && i.d && diasAte(i.d) < 0], ['Hoje', i => i.d && diasAte(i.d) === 0], ['Amanhã', i => i.d && diasAte(i.d) === 1],
      ['Próximos 7 dias', i => i.d && diasAte(i.d) > 1 && diasAte(i.d) <= 7], ['Mais adiante', i => i.d && diasAte(i.d) > 7], ['Sem data', i => !i.d], ['Já passaram', i => i.d && diasAte(i.d) < 0 && !(i.tipo === 'tarefa' && !i.feito)]];
    const usado = new Set();
    const linha = i => {
      const nome = i.tipo === 'aula' ? titulo(i.turma) : i.titulo;
      const sub = [chipTipo(i), i.tipo !== 'aula' && i.turma ? esc(titulo(i.turma)) : '', i.hora ? `${esc(i.hora)}${i.fim ? '–' + esc(i.fim) : ''}` : '', i.local ? esc(i.local) : ''].filter(Boolean).join(' · ');
      const ev = { dia: i.d, ini: i.hora || '', fim: i.hora ? (i.tipo === 'aula' ? i.fim : umaHoraDepois(i.hora)) : '', titulo: ehSigaa(i) ? `${i.cat}: ${i.titulo}` : i.tipo === 'aula' ? `${nome} (aula prática)` : i.titulo, local: i.local || '', desc: i.turma ? titulo(i.turma) : '' };
      const n = i.d ? diasAte(i.d) : null;
      return `<div class="ag-it ${i.feito ? 'feito' : ''}">${i.tipo === 'tarefa' ? `<input type="checkbox" data-in="feito" data-id="${esc(i.id)}" ${i.feito ? 'checked' : ''} aria-label="Concluída">` : ''}
        ${seloData(i.d, i.cor)}
        <div class="grow"><div class="tx b">${esc(nome)}</div><div class="small muted">${sub}</div></div>
        ${n != null ? `<span class="chip ${n < 0 ? 'gray' : n <= 1 ? 'bad' : n <= 3 ? 'warn' : 'gray'}">${quando(i.d)}</span>` : ''}
        ${i.d && n >= 0 && !i.feito ? gIc(ev) : '<span class="gic-vaz"></span>'}
        ${i.tipo === 'tarefa' ? `<button class="del" data-a="del-tarefa" data-id="${esc(i.id)}" title="Excluir tarefa">${ic('x')}</button>` : ''}</div>`;
    };
    const corpo = grupos.map(([nome, f]) => { const xs = it.filter(i => !usado.has(i) && f(i)); xs.forEach(i => usado.add(i)); if (!xs.length) return ''; return nome === 'Já passaram' ? `<details class="passadas"><summary class="grp" style="cursor:pointer"><span class="arr">▶</span> Já passaram (${xs.length})</summary><div class="ag-lista">${xs.map(linha).join('')}</div></details>` : `<div class="grp">${nome}</div><div class="ag-lista">${xs.map(linha).join('')}</div>`; }).join('');
    return `<h2>Agenda</h2><p class="sub">Provas, atividades, aulas práticas e as suas tarefas. O que já passou fica recolhido no fim.</p>
      ${barraFiltros(S, 'agenda')}
      ${calendarioMes(S)}
      <div class="card"><h3>${ic('mais')} Nova tarefa</h3><div class="addf"><input id="nt-txt" placeholder="Ex.: estudar para P2 de Cálculo" maxlength="200"><input id="nt-data" type="date" value="${esc(S.novaData || isoDia(new Date(+hj + DIA_MS)))}"><select id="nt-turma"><option value="">(sem disciplina)</option>${S.dados.turmas.map(t => `<option value="${esc(t.nome)}" ${S.turmaTarefa === t.nome ? 'selected' : ''}>${esc(titulo(t.nome))}</option>`).join('')}</select><button class="btn pri" data-a="add-tarefa">Adicionar</button></div></div>
      <div class="card"><h3>${ic('agenda')} Próximos compromissos<button class="btn sm pri r" data-a="ics-agenda" title="Baixa o arquivo com provas, atividades e tarefas e abre o Google Agenda em Importar">${ic('agenda')} Salvar no Google Agenda</button></h3>${corpo || vazio('Nenhuma atividade. Use o campo acima para criar a primeira tarefa.')}</div>`;
  }

  /* ---------------- FUNÇÕES ---------------- */
  function vFuncoes(S) {
    return `<h2>Funções do SIGAA</h2><p class="sub">Todos os itens do menu do SIGAA, pesquisáveis. Marque ★ para fixar no Início. Abre em nova aba.</p>
      <input type="search" data-in="q-func" id="qf" placeholder="Buscar (ex.: histórico, declaração, matrícula, trancamento…)" value="${esc(S.buscaFuncoes || '')}" style="margin-bottom:14px">
      <div class="card" id="lista-func" style="padding:4px 12px">${listaFuncoes(S)}</div>`;
  }
  function listaFuncoes(S) {
    const q = busca(S.buscaFuncoes || ''), favs = new Set(S.pessoal.favs || []);
    const it = S.dados.menu.filter(m => !q || busca(m.label + ' ' + m.hint).includes(q)).sort((a, b) => (favs.has(b.act) - favs.has(a.act)));
    return it.length ? it.map(m => `<div class="mi"><button class="star ${favs.has(m.act) ? 'on' : ''}" data-a="fav" data-act="${esc(m.act)}" title="Favoritar">${favs.has(m.act) ? '★' : '☆'}</button><button class="mi" style="border:0;padding:0" data-a="menu" data-act="${esc(m.act)}"><span class="lb">${esc(m.label)}</span><small>${esc(m.hint)}</small>${ic('ext')}</button></div>`).join('') : vazio('Nada encontrado.');
  }

  /* ---------------- AJUSTES ---------------- */
  /** Seletores de cor de cada matéria (Ajustes e Personalizar do Início). */
  const corValida = c => /^#[0-9a-f]{6}$/i.test(c || '') ? c : '#4f7cff';
  const coresMaterias = S => `<div class="cores">${S.dados.turmas.map(t => `<label class="cor-t"><input type="color" data-cor="${esc(chaveT(t))}" value="${esc(corValida(t.cor))}" aria-label="Cor de ${esc(titulo(t.nome))}"><span>${esc(titulo(t.nome))}</span></label>`).join('') || vazio('Nenhuma turma.')}</div>`;
  const ACENTOS = [['azul', '#2457d6'], ['roxo', '#7c5cff'], ['verde', '#16a34a'], ['laranja', '#ea7a1a'], ['rosa', '#db2777'], ['ciano', '#0891b2']];
  function cartaoPersonalizacao(S) {
    const c = S.cfg, sel = (v, x) => v === x ? 'selected' : '';
    const ex = saudacao(S, S.dados.perfil.nome ? titulo(S.dados.perfil.nome).split(' ')[0] : '');
    return `<div class="card pers"><h3>${ic('ajustes')} Personalização</h3>
      <div class="pers-g">
        <div><div class="sec-t" style="margin-top:0">Saudação</div>
          <div class="pers-ex">${esc(ex)}</div>
          <div class="acts" style="margin-top:8px">
            <label class="f">Como quer ser chamado<input data-cfg="apelido" maxlength="30" placeholder="(nome do SIGAA)" value="${esc(c.apelido || '')}" style="width:170px"></label>
            <label class="f">Estilo<select data-cfg="saudacao"><option value="auto" ${sel(c.saudacao || 'auto', 'auto')}>Bom dia / Boa tarde / Boa noite</option><option value="ola" ${sel(c.saudacao, 'ola')}>Olá</option><option value="eai" ${sel(c.saudacao, 'eai')}>E aí</option><option value="custom" ${sel(c.saudacao, 'custom')}>Minha frase…</option></select></label>
            <label class="f">Emoji<select data-cfg="saudacaoEmoji">${['👋', '😄', '🚀', '📚', '☕', '🔥', '✨', ''].map(e => `<option value="${e}" ${(c.saudacaoEmoji ?? '👋') === e ? 'selected' : ''}>${e || 'nenhum'}</option>`).join('')}</select></label>
          </div>
          ${c.saudacao === 'custom' ? `<label class="f" style="margin-top:8px">Sua frase (use {nome})<input data-cfg="saudacaoTexto" maxlength="80" placeholder="Bora estudar, {nome}! 💪" value="${esc(c.saudacaoTexto || '')}"></label>` : ''}
          <div class="sec-t">Cor de destaque</div>
          <div class="acentos">${ACENTOS.map(([k, cor]) => `<button class="acento ${(c.acento || 'azul') === k ? 'on' : ''}" data-a="acento" data-k="${k}" style="--x:${cor}" title="${k}" aria-label="Cor ${k}" aria-pressed="${(c.acento || 'azul') === k}"></button>`).join('')}</div>
          <div class="acts" style="margin-top:12px">
            <label class="f">Tamanho do texto<select data-cfg="fonte"><option value="compacta" ${sel(c.fonte, 'compacta')}>Compacto</option><option value="" ${sel(c.fonte || '', '')}>Normal</option><option value="grande" ${sel(c.fonte, 'grande')}>Grande</option></select></label>
            <label class="f">Ao abrir o painel<select data-cfg="telaInicial"><option value="" ${sel(c.telaInicial || '', '')}>Continuar de onde parei</option>${[['inicio', 'Início'], ['notas', 'Notas'], ['faltas', 'Faltas'], ['agenda', 'Agenda'], ['horario', 'Horário'], ['turmas', 'Turmas']].map(([k, l]) => `<option value="${k}" ${sel(c.telaInicial, k)}>${l}</option>`).join('')}</select></label>
          </div></div>
        <div><div class="sec-t" style="margin-top:0">Cor de cada matéria <button class="btn sm" data-a="cores-padrao" style="margin-left:8px;text-transform:none;letter-spacing:0">Cores padrão</button></div>
          ${coresMaterias(S)}</div>
      </div></div>`;
  }
  function vAjustes(S) {
    const c = S.cfg, slots = Object.keys(N.HORAS_PADRAO);
    return `<h2>Ajustes</h2><p class="sub">Tudo fica salvo só neste navegador.</p>
    ${cartaoPersonalizacao(S)}
    <div class="cols"><div>
      <div class="card"><h3>Aparência</h3><label class="f">Tema<select data-cfg="tema"><option value="auto" ${c.tema === 'auto' ? 'selected' : ''}>Automático (do sistema)</option><option value="claro" ${c.tema === 'claro' ? 'selected' : ''}>Claro</option><option value="escuro" ${c.tema === 'escuro' ? 'selected' : ''}>Escuro</option></select></label>
        <label class="small" style="display:flex;gap:8px;align-items:center;margin-top:12px"><input type="checkbox" data-cfg="autoAbrir" ${c.autoAbrir ? 'checked' : ''}> Abrir o painel automaticamente ao entrar no Portal do Discente</label>
        <label class="small" style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" data-cfg="checarAtualizacao" ${c.checarAtualizacao !== false ? 'checked' : ''}> Avisar quando houver versão nova no GitHub</label>
        <p class="small muted" style="margin:12px 0 6px">Arraste os cartões pela alça <b>⠿</b> (Início, Turmas e Notas) para organizar do seu jeito.</p><button class="btn sm" data-a="ordem-reset">Restaurar organização original</button></div>
      <div class="card"><h3>Notas</h3><div class="acts"><label class="f">Média para aprovação<input type="number" step="0.1" min="0" max="10" data-cfg="mediaAprov" value="${esc(c.mediaAprov)}" style="width:110px"></label>
        <label class="f">Unidades por disciplina (quando o SIGAA não mostra)<input type="number" min="1" max="6" data-cfg="unidadesPadrao" value="${esc(c.unidadesPadrao)}" style="width:110px"></label></div></div>
      <div class="card"><h3>Semestre</h3><p class="small muted" style="margin-top:0">Usado na exportação para o Google Agenda e na contagem de semanas. Em branco = detectar pelo SIGAA${S.modelo.lim.ini ? ` (detectado: ${fmt(S.modelo.lim.ini)} a ${fmt(S.modelo.lim.fim)})` : ''}.</p>
        <div class="acts"><label class="f">Início<input type="date" data-cfg="inicio" value="${esc(c.inicio)}"></label><label class="f">Fim<input type="date" data-cfg="fim" value="${esc(c.fim)}"></label></div></div>
      <div class="card"><h3>Dados</h3><p class="small muted" style="margin-top:0">Faça backup das suas tarefas, anotações, favoritos e do histórico de notas/faltas.</p>
        <div class="acts"><button class="btn" data-a="backup">${ic('down')} Baixar backup</button><label class="btn">Restaurar backup<input type="file" accept=".json,application/json" data-in="importar" style="display:none"></label><button class="btn dng" data-a="limpar">Apagar dados locais</button></div></div>
      <div class="card"><h3>${ic('info')} Notas saindo erradas?</h3><p class="small muted" style="margin-top:0">Copia como o SIGAA+ leu as notas de cada turma (colunas, valores e erros) para você mandar ao desenvolvedor. Não inclui senha nem matrícula.</p>
        <button class="btn" data-a="diag-notas">Copiar diagnóstico das notas</button></div>
    </div><div>
      <div class="card"><h3>Horário das aulas <button class="btn sm r" data-a="horas-padrao">Restaurar padrão</button></h3><p class="small muted" style="margin-top:0">Formato HH:MM-HH:MM.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">${slots.map(s => `<label class="f">${s}<input data-hora="${s}" value="${esc((c.horas || {})[s] || N.HORAS_PADRAO[s])}" pattern="\\d{1,2}:\\d{2}-\\d{1,2}:\\d{2}"></label>`).join('')}</div></div>
      <div class="card"><h3>Atalhos de teclado</h3><div class="small">
        <div class="row"><span class="grow">Abrir/fechar o painel</span><kbd>Alt</kbd> <kbd>S</kbd></div>
        <div class="row"><span class="grow">Busca rápida</span><kbd>Ctrl</kbd> <kbd>K</kbd> ou <kbd>/</kbd></div>
        <div class="row"><span class="grow">Trocar de tela</span><kbd>1</kbd>…<kbd>9</kbd></div>
        <div class="row"><span class="grow">Atualizar dados</span><kbd>R</kbd></div>
        <div class="row"><span class="grow">Fechar</span><kbd>Esc</kbd></div></div></div>
    </div></div>`;
  }

  const passosAtualizar = `<ol class="small" style="margin:8px 0 0;padding-left:18px">
      <li>Clique em <b>Baixar versão nova</b> e extraia o .zip <b>por cima da pasta da extensão</b> (substituir arquivos).</li>
      <li>Abra <b>chrome://extensions</b> e clique no <b>↻</b> do SIGAA+.</li>
      <li>Recarregue o SIGAA (F5). Seus dados, tarefas e ajustes continuam salvos.</li></ol>`;
  /** Situação da versão (tela Sobre). */
  function blocoAtualizacao(S) {
    const u = S.upd || {}, L = N.LINKS;
    const status = u.nova ? `<div class="res warn"><b>Versão ${esc(u.remota)} disponível</b> — você está na ${esc(S.versao)}.</div>`
      : u.remota ? `<div class="res ok">Você está na versão mais recente (${esc(S.versao)}).</div>`
      : u.erro ? `<div class="res bad">Não consegui verificar agora (${esc(u.erro)}).</div>` : `<div class="res inf">Ainda não verificado.</div>`;
    return `${status}${u.em ? `<div class="small fade" style="margin-top:4px">Última verificação: ${esc(N.atras(new Date(u.em).toISOString()))}</div>` : ''}
      ${u.nova ? passosAtualizar : ''}
      <div class="acts" style="margin-top:10px">${u.nova ? `<a class="btn pri" href="${esc(L.download)}" target="_blank" rel="noopener" style="text-decoration:none">${ic('down')} Baixar versão nova</a><a class="btn" href="${esc(L.novidades)}" target="_blank" rel="noopener" style="text-decoration:none">O que mudou</a>` : ''}
      <button class="btn" data-a="checar-upd">${ic('refresh')} Verificar agora</button><a class="btn" href="${esc(L.repo)}" target="_blank" rel="noopener" style="text-decoration:none">${ic('ext')} GitHub</a></div>`;
  }
  /** Faixa no topo quando há versão nova (some se a pessoa clicar em "depois" para aquela versão). */
  function faixaAtualizacao(S) {
    const u = S.upd;
    if (!u || !u.nova || S.cfg.updIgnorada === u.remota) return '';
    return `<div class="updbar">${ic('down')}<span><b>Nova versão ${esc(u.remota)}</b> do SIGAA+ disponível.</span>
      <a class="btn sm pri" href="${esc(N.LINKS.download)}" target="_blank" rel="noopener" style="text-decoration:none">Baixar</a>
      <button class="btn sm" data-v="sobre">Como atualizar</button><button class="ib" data-a="upd-depois" title="Lembrar depois">${ic('x')}</button></div>`;
  }

  /** Convite discreto para conhecer o autor (aparece depois de algumas aberturas ou após atualizar). */
  function conviteLinkedin(S) {
    const nome = N.AUTOR.nome.split(' ').filter((_, k, a) => k === 0 || k === a.length - 2).join(' '); // "Otávio Zordan"
    return `<div class="card convite topo"><span class="cv-i">💙</span><div class="cv-t"><b>Curtiu o SIGAA+?</b> <span>O SIGAA+ é gratuito e feito por ${esc(nome)}. Que tal se conectar?</span></div>
      <button class="btn li" data-a="linkedin">${ic('link')} Conectar no LinkedIn</button></div>`;
  }


  /* ---------------- SOBRE ---------------- */
  function vSobre(S) {
    const A = N.AUTOR;
    const recursos = [
      ['Início', 'aulas de hoje, próximas provas, alertas de falta e nota, novidades'],
      ['Turmas', 'notas por avaliação, método do professor, anotações, Google Agenda'],
      ['Horário', 'grade com os horários da UNIFEI e exportação .ics'],
      ['Agenda', 'provas, aulas práticas e suas próprias tarefas'],
      ['Desempenho', 'gráfico da média por semestre'],
      ['Organização', 'arraste os cartões pela alça ⠿'],
    ];
    return `<div class="hero"><h2>📚 SIGAA+</h2><p>${S.versao ? 'Versão ' + esc(S.versao) + ' · ' : ''}painel do estudante para o SIGAA da UNIFEI</p>
        <div class="pills"><span class="pill">Feito por ${esc(A.nome)}</span></div></div>
      <div class="cols"><div>
        <div class="card"><h3>${ic('sobre')} Autor</h3>
          <div class="row"><span class="logo" style="padding:0"><span class="m" style="width:46px;height:46px;font-size:16px;border-radius:12px">OZ</span></span>
          <div class="grow"><div class="b" style="font-size:16px">${esc(A.nome)}</div><div class="small muted">Criador e desenvolvedor do SIGAA+</div>
          <p class="small" style="margin:8px 0 0">Estudante da UNIFEI. Fiz o SIGAA+ para deixar o dia a dia da faculdade mais simples. Sugestões são bem-vindas!</p>
          ${A.linkedin ? `<div class="acts" style="margin-top:10px"><button class="btn li" data-a="linkedin">${ic('link')} Ver meu perfil no LinkedIn</button></div>` : ''}</div></div></div>
        <div class="card"><h3>${ic('refresh')} Atualizações</h3>${blocoAtualizacao(S)}</div>
        <div class="card"><h3>${ic('info')} Privacidade</h3><p class="small" style="margin:0">Tudo roda no seu navegador, com o login que você já fez no SIGAA. A extensão não pede senha e não envia seus dados para nenhum servidor além do próprio SIGAA. Os botões "Google Agenda" só abrem o Google quando você clica. A checagem de versão nova só lê o número da versão no GitHub (dá para desligar em Ajustes).</p></div>
      </div><div>
        <div class="card"><h3>${ic('funcoes')} O que dá para fazer</h3><div class="small">${recursos.map(([a, b]) => `<div class="row"><b style="width:100px;flex:none">${a}</b><span class="muted">${b}</span></div>`).join('')}</div></div>
      </div></div>`;
  }

  /** Turma virtual aberta dentro do painel: menu da turma à esquerda, página do SIGAA (limpa) à direita. */
  function vTurmaVirtual(S) {
    const tv = S.tv;
    if (!tv) return vazio('Abra uma turma em Turmas › "Abrir turma virtual".');
    const t = S.dados.turmas[tv.i] || {};
    const icones = { principal: 'inicio', noticia: 'info', particip: 'turmas', frequ: 'faltas', nota: 'notas', tarefa: 'agenda', questionar: 'agenda', forum: 'link', material: 'down', arquivo: 'down', conteudo: 'down', aula: 'horario' };
    const icDe = s => { const n = norm(s).toLowerCase(); const k = Object.keys(icones).find(k => n.includes(k)); return ic(k ? icones[k] : 'ext'); };
    const menu = (tv.menu || []).map((g, gi) => `<div class="tvm-g">${g.g ? `<div class="tvm-t">${esc(g.g)}</div>` : ''}${g.itens.map((x, j) => `<button class="tvm-i ${tv.atual === `m${gi}.${j}` ? 'on' : ''}" data-a="tv-ir" data-k="m${gi}.${j}">${icDe(x.t)}<span>${esc(x.t)}</span></button>`).join('')}</div>`).join('');
    const corpo = tv.erro
      ? `<div class="card"><h3 class="err">Não consegui abrir esta página</h3><p>${esc(tv.erro)}</p><div class="acts"><button class="btn pri" data-a="tv-recarregar">${ic('refresh')} Tentar de novo</button><button class="btn" data-a="tv-sigaa">${ic('ext')} Abrir no SIGAA</button></div></div>`
      : tv.carregando && !tv.html
        ? `<div class="sk" style="height:38px;margin-bottom:12px"></div><div class="sk" style="height:220px"></div>`
        : `<div class="card tv-c ${tv.carregando ? 'carr' : ''}">${tv.vazio ? '<p class="muted">Esta página veio sem conteúdo.</p>' : tv.html}</div>
          <p class="small fade">Para enviar arquivos, responder questionários ou postar no fórum, use ${ic('ext')} <a href="#" data-a="tv-sigaa">Abrir no SIGAA</a>.</p>`;
    return `<div class="tv-top card" style="border-left:5px solid ${t.cor || 'var(--ac)'}">
        <button class="btn sm" data-a="${tv.hist && tv.hist.length ? 'tv-voltar' : 'tv-sair'}" title="Voltar">← ${tv.hist && tv.hist.length ? 'Voltar' : 'Turmas'}</button>
        <div class="grow"><div class="b">${esc(titulo(t.nome || 'Turma virtual'))}</div><div class="small muted">${esc([t.codigo, t.local].filter(Boolean).join(' · ') || 'Turma virtual')}</div></div>
        <button class="ib" data-a="tv-recarregar" title="Recarregar">${ic('refresh')}</button>
        <button class="btn sm" data-a="tv-sigaa" title="Abrir esta página no SIGAA, numa nova aba">${ic('ext')} Abrir no SIGAA</button>
      </div>
      <div class="tv">${menu ? `<nav class="tvm" aria-label="Menu da turma">${menu}</nav>` : ''}<div class="tv-p">${corpo}</div></div>`;
  }

  const TELAS = { tv: vTurmaVirtual, inicio: vInicio, turmas: vTurmas, semanas: vSemanas, faltas: vFaltas, notas: vNotas, desempenho: vDesempenho, curso: vCurso, horario: vHorario, agenda: vAgenda, funcoes: vFuncoes, ajustes: vAjustes, sobre: vSobre };

  /** Esqueleto mostrado enquanto não há nenhum dado. */
  const esqueleto = (msg, p) => `<div class="load"><div class="msg b">${esc(msg)}</div><div class="pg"><i style="width:${Math.round((p || 0) * 100)}%"></i></div><div class="small">Na primeira vez leva uns segundos: o SIGAA só mostra a frequência entrando em cada turma.<br>Depois disso o painel abre na hora.</div></div>
    <div class="grid">${'<div class="sk" style="height:76px"></div>'.repeat(4)}</div><div class="cols"><div class="sk" style="height:260px"></div><div class="sk" style="height:260px"></div></div>`;

  return { resultadoSimIdx, faixaAtualizacao, blocoAtualizacao, ic, VIEWS, nomeView, TELAS, listaNotas, listaFuncoes, novidades, sitClass, esqueleto, itensAgenda, chaveT };
})();
if (typeof module !== 'undefined') module.exports = SMT;
