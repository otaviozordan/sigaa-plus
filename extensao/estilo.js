/* SIGAA+ — estilos do painel (dentro de Shadow DOM, não afeta o SIGAA). */
var SMCSS = `
:host{all:initial}
.app{
 --bg:#f4f6fb;--bg2:#eceff6;--card:#fff;--tx:#161b26;--mut:#4f5a6e;--fade:#677186;--bd:#e2e6ef;--bd2:#d3d9e5;
 --ac:#2457d6;--ac2:#4f7cff;--acs:#e9eefc;--act:#fff;
 --ok:#16803f;--okb:#e2f4e8;--bad:#c4372f;--badb:#fce8e6;--warn:#9a6200;--warnb:#fcf0d7;--inf:#2457d6;--infb:#e9eefc;--nr:#c9cfda;
 --sh:0 1px 2px rgba(16,24,40,.05),0 1px 3px rgba(16,24,40,.06);--shl:0 12px 40px rgba(16,24,40,.18);
 --r:14px;
 position:absolute;inset:0;display:grid;grid-template-columns:232px 1fr;background:var(--bg);color:var(--tx);
 font:15.5px/1.6 "Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased;
}
.app[data-tema=escuro]{
 --bg:#0e1117;--bg2:#151a23;--card:#171c26;--tx:#e7eaf0;--mut:#aab4c5;--fade:#8f9aad;--bd:#252c39;--bd2:#313a4a;
 --ac:#7ea2ff;--ac2:#7ea2ff;--acs:#1c2742;--act:#0e1117;
 --ok:#5ccf8c;--okb:#14301f;--bad:#ff8b80;--badb:#3a1c1a;--warn:#f0c264;--warnb:#382c12;--inf:#8fb0ff;--infb:#1c2742;--nr:#3a4252;
 --sh:0 1px 2px rgba(0,0,0,.3);--shl:0 12px 40px rgba(0,0,0,.55);
}
@media (prefers-color-scheme:dark){.app[data-tema=auto]{
 --bg:#0e1117;--bg2:#151a23;--card:#171c26;--tx:#e7eaf0;--mut:#aab4c5;--fade:#8f9aad;--bd:#252c39;--bd2:#313a4a;
 --ac:#7ea2ff;--ac2:#7ea2ff;--acs:#1c2742;--act:#0e1117;
 --ok:#5ccf8c;--okb:#14301f;--bad:#ff8b80;--badb:#3a1c1a;--warn:#f0c264;--warnb:#382c12;--inf:#8fb0ff;--infb:#1c2742;--nr:#3a4252;
 --sh:0 1px 2px rgba(0,0,0,.3);--shl:0 12px 40px rgba(0,0,0,.55);
}}
*{box-sizing:border-box}
svg.i{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
button{font:inherit;cursor:pointer;color:inherit}
a{color:var(--ac)}
:focus-visible{outline:2px solid var(--ac);outline-offset:2px}

/* barra lateral */
aside{background:var(--card);border-right:1px solid var(--bd);display:flex;flex-direction:column;padding:14px 10px;gap:2px;overflow:auto}
.logo{display:flex;align-items:center;gap:10px;padding:4px 10px 14px;font-weight:700;font-size:15.5px;letter-spacing:-.01em}
.logo .m{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#2457d6,#8a5cf6);color:#fff;display:grid;place-items:center;font-size:15px}
.logo small{display:block;font-weight:500;color:var(--mut);font-size:11.5px;letter-spacing:0}
aside .nv{display:flex;align-items:center;gap:11px;width:100%;border:0;background:none;color:var(--mut);padding:8px 11px;border-radius:9px;text-align:left;font-weight:500;position:relative}
aside .nv:hover{background:var(--bg);color:var(--tx)}
aside .nv.on{background:var(--acs);color:var(--ac);font-weight:600}
aside .nv kbd{margin-left:auto;opacity:0;transition:opacity .15s}aside .nv:hover kbd{opacity:1}
aside .sec{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--fade);padding:14px 11px 4px}
aside .nv .bdg{margin-left:auto;background:#ff5a36;color:#fff;font-size:11px;font-weight:700;border-radius:99px;padding:0 6px;line-height:18px}
aside .sep{height:1px;background:var(--bd);margin:8px 6px}
aside .foot{margin-top:auto;padding:12px 11px 2px;font-size:11.5px;color:var(--fade);text-decoration:none}aside .foot:hover{color:var(--ac)}
kbd{font:600 10.5px ui-monospace,monospace;color:var(--fade);border:1px solid var(--bd2);border-bottom-width:2px;border-radius:5px;padding:0 5px;background:var(--bg)}

/* área principal */
.main{display:flex;flex-direction:column;min-width:0;min-height:0}
.top{display:flex;align-items:center;gap:8px;padding:10px 22px;background:color-mix(in srgb,var(--bg) 85%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--bd);position:relative;z-index:3}
.top h1{font-size:17px;margin:0;font-weight:700;letter-spacing:-.01em;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.srch{display:flex;align-items:center;gap:8px;border:1px solid var(--bd);background:var(--card);color:var(--fade);border-radius:10px;padding:6px 10px;min-width:220px}
.srch:hover{border-color:var(--bd2);color:var(--mut)}
.srch span{flex:1;text-align:left}
.ib{border:1px solid transparent;background:none;color:var(--mut);border-radius:9px;padding:7px;display:inline-flex;align-items:center;gap:6px}
.ib:hover{background:var(--card);border-color:var(--bd);color:var(--tx)}
.ib.spin svg{animation:gira 1s linear infinite}
@keyframes gira{to{transform:rotate(360deg)}}
.sync{font-size:12px;color:var(--fade);white-space:nowrap}
.pbar{position:absolute;left:0;bottom:-1px;height:2px;background:var(--ac);transition:width .4s,opacity .4s}
.updbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 22px;background:var(--okb);color:var(--ok);border-bottom:1px solid var(--bd);font-size:13.5px}
.updbar span{flex:1;min-width:180px}.updbar b{color:inherit}
.scroll{flex:1;overflow:auto;scroll-behavior:smooth}
main{max-width:1180px;margin:0 auto;padding:22px 22px 80px;animation:entra .18s ease-out}
@keyframes entra{from{opacity:0;transform:translateY(4px)}}

/* blocos */
.card{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:16px 18px;margin-bottom:14px;box-shadow:var(--sh)}
.card h3{margin:0 0 12px;font-size:16px;font-weight:650;display:flex;align-items:center;gap:8px}
.card h3 .r{margin-left:auto;font-weight:500}
h2{margin:0 0 6px;font-size:24px;letter-spacing:-.02em}
.sub{color:var(--mut);margin:0 0 18px}
.cols{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));align-items:start}
.cols3{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));align-items:start}
.cols3.c1{grid-template-columns:minmax(0,1fr)}.cols3.c2{grid-template-columns:repeat(2,minmax(0,1fr))}.cols3.c3{grid-template-columns:repeat(3,minmax(0,1fr))}
@media (max-width:760px){.cols3.c2,.cols3.c3{grid-template-columns:minmax(0,1fr)}}
.seg{display:inline-flex;align-items:center;gap:4px;margin:0 0 12px;padding:4px 4px 4px 12px;background:var(--card);border:1px solid var(--bd);border-radius:10px}
.seg .small{margin-right:6px}
.seg button{all:unset;cursor:pointer;font-size:13px;font-weight:600;padding:5px 12px;border-radius:7px;color:var(--mut)}
.seg button:hover{background:var(--bg2)}.seg button.on{background:var(--ac);color:#fff}
.seg button:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));margin-bottom:16px}
.stat{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:12px 15px;box-shadow:var(--sh)}
.stat .v{font-size:24px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.stat .k{color:var(--mut);font-size:13px;line-height:1.3}
.hero{background:var(--hero,linear-gradient(120deg,#2457d6,#6a4fe0 60%,#9a4fd0));color:#fff;border-radius:16px;padding:16px 22px;margin-bottom:16px;position:relative;overflow:hidden}
.hero h2{color:#fff;font-size:22px}
.hero p{margin:2px 0 0;opacity:.88}
.hero .pills{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}
.hero .pill{background:rgba(255,255,255,.17);border-radius:99px;padding:3px 11px;font-size:12.5px;font-weight:500}
.hero:after{content:"";position:absolute;right:-60px;top:-60px;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.08)}
.muted{color:var(--mut)}.fade{color:var(--fade)}.small{font-size:13.5px;line-height:1.55}.b{font-weight:650}
.row{display:flex;gap:11px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--bd)}
.row:first-of-type{border-top:0}
.row .grow{flex:1;min-width:0}
.dot{width:10px;height:10px;border-radius:50%;margin-top:6px;flex:none}
.chip{display:inline-flex;align-items:center;gap:4px;font-size:12.5px;font-weight:550;padding:1px 8px;border-radius:999px;background:var(--acs);color:var(--ac);margin:3px 4px 0 0;white-space:nowrap}
.chip.bad{background:var(--badb);color:var(--bad)}.chip.ok{background:var(--okb);color:var(--ok)}.chip.warn{background:var(--warnb);color:var(--warn)}.chip.gray{background:var(--bg2);color:var(--mut)}
.chip.new{background:#d63c1c;color:#fff;font-weight:700}
.alert{display:flex;gap:10px;align-items:flex-start;border-radius:12px;padding:10px 14px;margin-bottom:10px;font-size:13.5px;border:1px solid}
.alert.bad{background:var(--badb);color:var(--bad);border-color:color-mix(in srgb,var(--bad) 25%,transparent)}
.alert.warn{background:var(--warnb);color:var(--warn);border-color:color-mix(in srgb,var(--warn) 25%,transparent)}
.alert.inf{background:var(--infb);color:var(--inf);border-color:color-mix(in srgb,var(--inf) 25%,transparent)}
.alert b{color:inherit}
.tw{overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:14px}
th,td{padding:8px 9px;border-bottom:1px solid var(--bd);text-align:left;vertical-align:top}
th{color:var(--mut);font-weight:600;font-size:13px;white-space:nowrap;position:sticky;top:0;background:var(--card)}
tr:hover td{background:color-mix(in srgb,var(--acs) 45%,transparent)}
td.n{text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}
.sit{font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:999px;white-space:nowrap}
.s-ok{background:var(--okb);color:var(--ok)}.s-bad{background:var(--badb);color:var(--bad)}.s-inf{background:var(--infb);color:var(--inf)}.s-warn{background:var(--warnb);color:var(--warn)}
.bar{height:8px;border-radius:99px;background:var(--bg2);overflow:hidden;margin:8px 0 5px}
.bar i{display:block;height:100%;border-radius:99px;transition:width .5s}
.dias{display:flex;flex-wrap:wrap;gap:3px;margin-top:10px}
.dia{width:16px;height:16px;border-radius:4px;background:var(--okb);border:1px solid var(--ok);font-size:9.5px;line-height:14px;text-align:center;color:#fff;font-weight:700}
.dia.f{background:var(--bad);border-color:var(--bad)}.dia.nr{background:transparent;border:1px dashed var(--nr)}
details>summary{list-style:none;cursor:pointer}details>summary::-webkit-details-marker{display:none}
.sem{display:flex;justify-content:space-between;align-items:center;gap:8px}
.sem h3{margin:0}
details[open] .arr{transform:rotate(90deg)}.arr{display:inline-block;transition:.15s;color:var(--fade)}
.wk{border-left:3px solid var(--bd);padding:2px 0 2px 16px;margin-bottom:18px}
.wk.cur{border-left-color:var(--ac)}
.wk h3{margin:0 0 6px;font-size:14.5px}
.wk .it{padding:3px 0;font-size:13.5px}
.btn{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--bd);background:var(--card);color:var(--tx);padding:7px 13px;border-radius:10px;font-weight:550;font-size:13px;white-space:nowrap}
.btn:hover{border-color:var(--bd2);background:var(--bg)}
.btn.pri{background:var(--ac);border-color:var(--ac);color:var(--act)}
.btn.pri:hover{filter:brightness(1.08)}
.btn.sm{padding:6px 12px;font-size:13px;min-height:32px}
.btn.dng{color:var(--bad)}
.acts{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
input,select,textarea{font:inherit;color:var(--tx);background:var(--card);border:1px solid var(--bd2);border-radius:10px;padding:8px 11px}
input:focus,select:focus,textarea:focus{outline:2px solid color-mix(in srgb,var(--ac) 45%,transparent);border-color:var(--ac)}
input[type=search]{width:100%}
textarea{width:100%;min-height:70px;resize:vertical;font-size:13.5px}
input.nt{width:64px;text-align:center;padding:6px 4px;font-variant-numeric:tabular-nums}
input.nt.lan{background:var(--bg2);font-weight:650}
label.f{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--mut);font-weight:550}
.mi{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--bd);padding:9px 6px;border-radius:0}
.mi:first-child{border-top:0}
.mi:hover{background:var(--acs)}
.mi .lb{flex:1}.mi small{color:var(--fade);font-size:11.5px}
.star{border:0;background:none;color:var(--fade);font-size:18px;padding:6px;line-height:1;min-width:32px}
.star.on{color:#e6a700}
.load{padding:70px 0;text-align:center;color:var(--mut)}
.pg{height:6px;max-width:380px;margin:16px auto;border-radius:99px;background:var(--bd);overflow:hidden}.pg i{display:block;height:100%;background:linear-gradient(90deg,var(--ac),#8a5cf6);transition:width .35s}
.sk{background:linear-gradient(90deg,var(--bg2),var(--bd),var(--bg2));background-size:200% 100%;animation:sk 1.2s infinite;border-radius:10px}
@keyframes sk{to{background-position:-200% 0}}
.err{color:var(--bad)}
.empty{color:var(--mut);font-size:13px;margin:0;padding:6px 0}

/* horário */
.sched{display:grid;gap:3px;font-size:12px;min-width:620px}
.sched .h{color:var(--mut);font-weight:650;text-align:center;padding:6px 4px;border-radius:8px}
.sched .h.hj{background:var(--acs);color:var(--ac)}
.sched .slot{color:var(--fade);font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;line-height:1.2}
.sched .slot b{color:var(--mut);font-size:12px}
.sched .c{min-height:44px;border-radius:8px;background:var(--bg);padding:5px 7px;overflow:hidden}
.sched .c.f{color:#fff;font-weight:600;line-height:1.25;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}
.sched .c.agora{outline:2px solid var(--tx);outline-offset:1px}
.tl{display:flex;gap:12px;align-items:stretch;padding:8px 0}
.tl .hr{width:84px;flex:none;font-variant-numeric:tabular-nums;font-size:13px;color:var(--mut)}
.tl .hr b{color:var(--tx);display:block;font-size:14px}
.tl .bx{flex:1;border-left:4px solid;border-radius:6px;background:var(--bg);padding:7px 12px}
.tl.agora .bx{background:var(--acs)}
.tl.passou{opacity:.55}

table.mini{font-size:12.5px;margin-top:4px}table.mini td,table.mini th{padding:4px 6px}table.mini th{position:static}
.aval summary{display:flex;gap:6px;align-items:center}
.dnd{position:relative}
.dnd>h3{padding-right:24px}
.dnd:focus-within>.grip,.task:focus-within .del{opacity:1}
@media (hover:none){.task .del{opacity:.7}}
.grip{position:absolute;top:8px;right:8px;border:0;background:none;color:var(--fade);cursor:grab;font-size:15px;line-height:1;padding:3px 4px;border-radius:6px;opacity:0;transition:opacity .15s;touch-action:none}
@media (hover:none){.grip{opacity:.5}}
.dnd:hover>.grip{opacity:1}.grip:hover{background:var(--bg2)}
.grip:active{cursor:grabbing}
.arr-on{opacity:.45;outline:2px dashed var(--ac);outline-offset:2px}
[data-ordem]{min-height:40px}
.gcal{text-decoration:none}
/* simulador */
.sim .uns{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin:6px 0 10px}
.sim .uns label{font-size:11.5px;color:var(--mut);display:flex;flex-direction:column;gap:3px;align-items:center}
.res{border-radius:10px;padding:9px 12px;font-size:13.5px}
.res.ok{background:var(--okb);color:var(--ok)}.res.bad{background:var(--badb);color:var(--bad)}.res.warn{background:var(--warnb);color:var(--warn)}.res.inf{background:var(--infb);color:var(--inf)}
.big{font-size:20px;font-weight:750;font-variant-numeric:tabular-nums}

/* gráfico */
.chart svg{width:100%;height:auto;display:block;overflow:visible}
.chart .gl{stroke:var(--bd);stroke-width:1}
.chart .ax{fill:var(--fade);font-size:11px}
.chart .ln{fill:none;stroke:var(--ac);stroke-width:2}
.chart .ar{fill:var(--ac);opacity:.08}
.chart .pt{fill:var(--ac);stroke:var(--card);stroke-width:2}
.chart .hit{fill:transparent;cursor:default}
.chart .hit:hover+.pt{r:6}
.chart .ref{stroke:var(--warn);stroke-dasharray:4 4;stroke-width:1.3}
.chart .lb{fill:var(--tx);font-size:11.5px;font-weight:650}
.hb{display:flex;align-items:center;gap:8px;font-size:12.5px;margin:5px 0}
.hb .nm{width:64px;color:var(--mut);flex:none;font-variant-numeric:tabular-nums}
.hb .tr{flex:1;display:flex;gap:2px;height:14px}
.hb .tr i{display:block;height:100%;border-radius:3px}
.leg{display:flex;gap:14px;font-size:12px;color:var(--mut);margin-top:8px;flex-wrap:wrap}
.leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}

/* turmas */
.tc .kpis{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}
.kpi{background:var(--bg);border-radius:12px;padding:8px 12px;display:flex;flex-direction:column;line-height:1.25}
.kpi .k{font-size:12.5px;color:var(--mut);font-weight:600}
.kpi .v{font-size:26px;font-weight:750;letter-spacing:-.02em;font-variant-numeric:tabular-nums;margin:2px 0}
.kpi .v small{font-size:15px;color:var(--fade);font-weight:600}
.kpi .s{font-size:13px;font-weight:600;color:var(--mut)}
.kpi .s.ok{color:var(--ok)}.kpi .s.warn{color:var(--warn)}.kpi .s.bad{color:var(--bad)}
.tc .small svg.i{width:15px;height:15px;vertical-align:-3px;color:var(--fade)}
details.mais{margin-top:12px;border-top:1px solid var(--bd);padding-top:10px}
details.mais>summary{color:var(--ac);display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.tc table.tsig{font-size:13px}.tc table.tsig th,.tc table.tsig td{padding:6px 8px}.tc table.tsig tbody td{min-width:42px}
.sec-t{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--fade);margin:14px 0 6px}
/* faltas */
.flist{padding:4px 6px}
.frow{border-top:1px solid var(--bd)}.frow:first-child{border-top:0}
.frow>summary{display:grid;grid-template-columns:12px minmax(0,1fr) minmax(70px,160px) 96px auto 14px;cursor:pointer;gap:12px;align-items:center;padding:12px 10px;border-radius:10px}
.frow>summary:hover{background:var(--bg)}
.frow .fb,.frow .fb .bar{display:block}
.frow .fn{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.frow .fq{text-align:right;font-size:13px;color:var(--mut);font-variant-numeric:tabular-nums;line-height:1.2}
.frow .fq b{font-size:16px;color:var(--tx)}
.frow .fq small{display:block;font-size:12px;color:var(--fade)}
.frow .seta{font-size:20px;line-height:1;color:var(--fade);transition:transform .15s;justify-self:center}
.frow[open] .seta{transform:rotate(90deg);color:var(--ac)}
.frow>summary:hover .seta{color:var(--ac)}
.frow .chip{margin:0;justify-self:end}
.fdet{padding:0 10px 14px 34px;display:flex;flex-direction:column;gap:4px}
@media (max-width:820px){.frow>summary{grid-template-columns:12px minmax(0,1fr) auto 14px;row-gap:6px}.frow .fb{grid-column:2/4}.frow .fq{display:none}.fdet{padding-left:10px}}
.passadas{margin-top:12px;border-top:1px dashed var(--bd2);padding-top:8px}
.passadas>summary{list-style:none;color:var(--mut)}
.passadas .row,.passadas .task{opacity:.65}
/* notas (tabela estilo turma virtual) */
.stack{display:flex;flex-direction:column;gap:0}
.nt-h{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;margin-bottom:12px}
.nt-m{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end;text-align:right}
.nt-m b{font-size:26px;font-weight:750;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.nt-m .chip{margin:0}
table.tsig{width:auto;min-width:100%;border-collapse:separate;border-spacing:0;font-size:15px;border:1px solid var(--bd);border-radius:12px;overflow:hidden}
table.tsig th,table.tsig td{border-bottom:1px solid var(--bd);border-left:1px solid var(--bd);padding:8px 14px;text-align:center;vertical-align:middle;white-space:nowrap}
table.tsig tr>*:first-child{border-left:0}
table.tsig thead th{position:static;background:var(--bg);color:var(--mut);font-size:13px;font-weight:650}
table.tsig thead th.g{color:var(--tx);font-size:13.5px}
table.tsig thead tr:first-child th.g[colspan]{background:var(--bg2)}
table.tsig tbody td{border-bottom:0;font-variant-numeric:tabular-nums;font-weight:550;min-width:58px}
table.tsig .nu{font-weight:750;background:color-mix(in srgb,var(--acs) 55%,transparent)}
table.tsig thead .nu{color:var(--ac)}
table.tsig td.baixa{color:var(--bad)}
table.tsig tr:hover td{background:inherit}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (max-width:820px){.nt-h{flex-direction:column}.nt-m{justify-content:flex-start}table.tsig th,table.tsig td{padding:7px 10px}}
.ini-top{display:flex;justify-content:flex-end;margin:-6px 0 8px}
.personalizar{border-color:var(--ac)}
.blocos{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px}
.bloco{display:flex;gap:8px;align-items:center;padding:8px 10px;border:1px solid var(--bd);border-radius:10px;cursor:pointer;font-size:14px}
.bloco:hover{background:var(--bg)}
.bloco input{width:17px;height:17px;accent-color:var(--ac)}
.meta{color:var(--fade);font-style:italic;font-weight:600;font-size:13.5px}
th small.peso{display:block;font-size:11px;font-weight:600;color:var(--fade);margin-top:1px}
.rn{padding:6px}
.rn-l{display:grid;grid-template-columns:12px minmax(0,1fr) auto 52px auto;gap:12px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:10px 12px;border-radius:10px;border-top:1px solid var(--bd)}
.rn-l:first-child{border-top:0}.rn-l:hover{background:var(--bg)}
.rn-n{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rn-m{font-size:20px;text-align:right;font-variant-numeric:tabular-nums}
.rn-l .chip{margin:0;justify-self:end}
.pisca{animation:pisca 1.2s}@keyframes pisca{0%,60%{box-shadow:0 0 0 3px var(--ac)}}
.fmeses{display:flex;flex-direction:column;gap:6px;margin-top:8px}
.fmes{display:flex;gap:10px;align-items:flex-start}
.fm{width:30px;flex:none;font-size:12px;font-weight:700;text-transform:uppercase;color:var(--fade);padding-top:4px}
.fdias{display:flex;flex-wrap:wrap;gap:4px}
.fd{position:relative;min-width:30px;height:26px;padding:0 4px;border-radius:7px;display:inline-grid;place-items:center;font-size:12.5px;font-weight:650;font-variant-numeric:tabular-nums}
.fd.p{background:var(--okb);color:var(--ok)}
.fd.f{background:var(--bad);color:#fff}
.fd.nr{border:1px dashed var(--nr);color:var(--fade)}
.fd sup{position:absolute;top:-6px;right:-5px;background:var(--tx);color:var(--bg);border-radius:99px;font-size:10px;line-height:15px;min-width:15px;text-align:center;padding:0 3px}
@media (max-width:820px){.rn-l{grid-template-columns:12px minmax(0,1fr) 44px auto}.rn-p{display:none}}
.nn{display:flex;gap:14px;margin:3px 0 2px}
.nn-u{display:flex;flex-direction:column;line-height:1.1}
.nn-u.nn-m{padding-left:14px;border-left:1px solid var(--bd2)}.nn-u.nn-m b{color:var(--ac)}.nn-u.nn-m.baixa b{color:var(--bad)}
.nn-u small{font-size:11.5px;font-weight:700;color:var(--fade)}
.nn-u b{font-size:22px;font-weight:750;font-variant-numeric:tabular-nums}
.nn-u.pend b{color:var(--fade)}.nn-u.parc b{color:var(--mut);font-style:italic}.nn-u.parc small{color:var(--warn)}
.rt-u .parc b{color:var(--mut);font-style:italic}.nn-u.baixa b{color:var(--bad)}
.tc details.mais .tw{margin-top:4px}
.leg-f{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.leg-f .fd{min-width:26px;height:22px;font-size:11.5px}
/* notas — visual novo */
.rts{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;margin-bottom:18px}
.rt{display:flex;flex-direction:column;gap:6px;text-align:left;background:var(--card);border:1px solid var(--bd);border-top:4px solid var(--c);border-radius:14px;padding:12px 14px;box-shadow:var(--sh);transition:transform .12s,box-shadow .12s}
.rt:hover{transform:translateY(-2px);box-shadow:var(--shl)}
.rt-n{font-weight:650;font-size:14.5px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.6em}
.rt-m{display:flex;align-items:center;gap:8px}.rt-m b{font-size:26px;font-weight:750;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.rt-m .chip{margin:0}
.rt-u{display:flex;gap:12px;font-size:13px;color:var(--mut)}.rt-med{padding-left:12px;border-left:1px solid var(--bd2)}.rt-med b{color:var(--ac)}.rt-med.err b{color:var(--bad)}.rt-u b{color:inherit}.rt-u .err b{color:var(--bad)}
.nt2{border-left:5px solid var(--c);padding:18px 20px}
.nt2-h{display:flex;gap:16px;align-items:center;justify-content:space-between;margin-bottom:12px}
.nt2-t h3{margin:0 0 2px;font-size:18px}
.nt2-link{display:inline-block;margin-top:4px;text-decoration:none;font-weight:600}
.anel{width:78px;height:78px;flex:none}
.anel-f{fill:none;stroke:var(--bg2);stroke-width:7}
.anel-v{fill:none;stroke-width:7;stroke-linecap:round;transition:stroke-dasharray .6s}
.anel-m{stroke:var(--tx);stroke-width:2;opacity:.55}
.anel-t{font-size:17px;font-weight:800;fill:var(--tx);font-variant-numeric:tabular-nums}
.nt2-msg{display:flex;gap:10px;align-items:flex-start;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:14.5px}
.nt2-msg svg.i{margin-top:2px}
.nt2-msg.ok{background:var(--okb);color:var(--ok)}.nt2-msg.bad{background:var(--badb);color:var(--bad)}.nt2-msg.warn{background:var(--warnb);color:var(--warn)}.nt2-msg.inf{background:var(--infb);color:var(--inf)}
.nt2-msg b{font-size:16px}
table.tsig .u1{background:color-mix(in srgb,var(--bg2) 70%,transparent)}
table.tsig thead th.g.u0,table.tsig thead th.g.u1{background:var(--bg2)}
table.tsig thead th.g.u1{background:color-mix(in srgb,var(--bd) 70%,var(--bg2))}
table.tsig td.nu,table.tsig th.nu{background:color-mix(in srgb,var(--acs) 80%,transparent)}
.meta{display:inline-block;color:var(--warn);background:var(--warnb);border:1px dashed color-mix(in srgb,var(--warn) 50%,transparent);border-radius:8px;padding:1px 7px;font-style:normal;font-weight:700;font-size:13px}
@media (max-width:820px){.nt2-h{align-items:flex-start}.anel{width:64px;height:64px}.rts{grid-template-columns:1fr 1fr}}
.ini-top.sobre-hero{position:relative;height:0;margin:0}
.ini-top.sobre-hero .btn{position:absolute;right:14px;top:14px;z-index:2;background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.28);color:#fff}
.ini-top.sobre-hero .btn:hover{background:rgba(255,255,255,.26)}
.hero h2{padding-right:130px}
.prox-dia{margin-top:12px;border-top:1px solid var(--bd);padding-top:10px;display:flex;flex-direction:column;gap:6px}
.pd{display:flex;align-items:center;gap:10px;font-size:14px}
.pd-h{width:44px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--mut)}
.cols.ini{align-items:start}
.convite.topo{display:flex;align-items:center;gap:14px;padding:12px 16px;margin-bottom:14px}
.convite.topo .cv-i{font-size:22px}
.convite.topo .cv-t{flex:1;font-size:14.5px;line-height:1.45}
.convite.topo .cv-t span{color:var(--mut)}
@media (max-width:820px){.convite.topo{flex-wrap:wrap}.convite.topo .btn{width:100%;justify-content:center}}
/* faltas — visual novo */
.fx-top{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:16px}
.fx-top>div{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:14px 16px;display:flex;align-items:center;gap:12px;box-shadow:var(--sh)}
.fx-top b{font-size:30px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.fx-top span{font-size:13px;color:var(--mut);line-height:1.3}
.fx-top .warn b{color:var(--warn)}.fx-top .ok b{color:var(--ok)}
.fx-lista{display:flex;flex-direction:column;gap:10px}
.fx{background:var(--card);border:1px solid var(--bd);border-left:5px solid var(--c);border-radius:14px;box-shadow:var(--sh)}
.fx>summary{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(140px,1fr) 118px 16px;gap:16px;align-items:center;padding:14px 16px;cursor:pointer;border-radius:14px}
.fx>summary:hover{background:color-mix(in srgb,var(--bg) 60%,transparent)}
.fx-n{display:flex;flex-direction:column;min-width:0}.fx-n b{font-size:15.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fx-n small{color:var(--fade);font-size:12.5px}
.fx-v{display:flex;flex-direction:column;gap:5px}.fx-v small{font-size:12px;color:var(--mut)}
.vidas{display:flex;gap:3px}
.vidas i{flex:1;height:12px;max-width:22px;border-radius:4px;background:color-mix(in srgb,var(--ok) 22%,var(--bg2))}
.vidas.warn i{background:color-mix(in srgb,var(--warn) 22%,var(--bg2))}.vidas.bad i{background:color-mix(in srgb,var(--bad) 22%,var(--bg2))}
.vidas i.u{background:var(--mut)}.vidas.warn i.u{background:var(--warn)}.vidas.bad i.u{background:var(--bad)}
.fx-b{display:flex;flex-direction:column;align-items:flex-end;text-align:right;line-height:1.1}
.fx-b b{font-size:30px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.fx-b span{font-size:12px;color:var(--mut);margin-top:2px}
.fx-b.ok b{color:var(--ok)}.fx-b.warn b{color:var(--warn)}.fx-b.bad b{color:var(--bad)}
.fx .seta{font-size:22px;color:var(--fade);transition:transform .15s}.fx[open] .seta{transform:rotate(90deg);color:var(--ac)}
.fx-det{display:flex;gap:18px;align-items:flex-start;padding:4px 18px 16px;border-top:1px dashed var(--bd);margin:0 16px;padding-top:14px}
.fx-txt{flex:1;display:flex;flex-direction:column;gap:4px}
@media (max-width:820px){.fx>summary{grid-template-columns:minmax(0,1fr) auto 14px;row-gap:8px}.fx-v{grid-column:1/-1;grid-row:2}.fx-det{flex-direction:column;margin:0 10px}}
/* faltas — cartões */
.fx2-sec{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:750;text-transform:uppercase;letter-spacing:.06em;color:var(--mut);margin:18px 0 10px}
.fx2-sec span{background:var(--bg2);border-radius:99px;padding:0 8px;font-size:12px;letter-spacing:0}
.fx2-sec.warn{color:var(--warn)}.fx2-sec.warn span{background:var(--warnb)}
.fx2-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;align-items:start}
.fx2{background:var(--card);border:1px solid var(--bd);border-top:4px solid var(--c);border-radius:14px;box-shadow:var(--sh);transition:box-shadow .15s}
.fx2:hover{box-shadow:var(--shl)}
.fx2[open]{grid-column:1/-1}
.fx2>summary{display:flex;flex-direction:column;gap:10px;padding:14px 16px;cursor:pointer;list-style:none}
.fx2-h{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}
.fx2-nome{font-weight:650;font-size:15px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.6em}
.fx2 .seta{font-size:22px;line-height:1;color:var(--fade);transition:transform .15s}.fx2[open] .seta{transform:rotate(90deg);color:var(--ac)}
.fx2-m{display:flex;align-items:center;gap:12px}
.fx2-m b{font-size:38px;font-weight:800;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}
.fx2-m span{font-size:13px;color:var(--mut);line-height:1.3}
.fx2-m.ok b{color:var(--ok)}.fx2-m.warn b{color:var(--warn)}.fx2-m.bad b{color:var(--bad)}
.fx2 .vidas i{max-width:none}
.fx2-f{font-size:12.5px;color:var(--fade)}
.fx2-det{display:flex;gap:18px;align-items:flex-start;margin:0 16px;padding:14px 0 16px;border-top:1px dashed var(--bd)}
.vidas i.u{background:color-mix(in srgb,var(--tx) 45%,transparent)}
@media (max-width:820px){.fx2-grid{grid-template-columns:1fr}.fx2-det{flex-direction:column}}
/* faltas — uma por linha */
.fx2-lista{display:flex;flex-direction:column;gap:10px}
.fx2-lista .fx2{border-top:1px solid var(--bd);border-left:5px solid var(--c)}
.fx2-lista .fx2>summary{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(170px,1fr) 210px 16px;gap:18px;align-items:center;flex-direction:initial}
.fx2-lista .fx2-h{flex-direction:column;align-items:flex-start;gap:2px;justify-content:center}
.fx2-lista .fx2-nome{min-height:0;-webkit-line-clamp:1}
.fx2-lista .fx2-h small{font-size:12.5px;color:var(--fade)}
.fx2-v{display:flex;flex-direction:column;gap:6px}
.fx2-lista .fx2-m{justify-content:flex-end}
.fx2-lista .fx2-m b{font-size:34px}
.fx2-lista .fx2[open]{grid-column:auto}
@media (max-width:820px){.fx2-lista .fx2>summary{grid-template-columns:minmax(0,1fr) auto 14px;row-gap:10px}.fx2-lista .fx2-v{grid-column:1/-1;grid-row:2}}
/* vidas: escuro = falta já usada; cinza claro = ainda pode faltar */
.vidas i,.vidas.warn i{height:13px;background:var(--bg2);box-shadow:inset 0 0 0 1px var(--bd2);opacity:1}
.vidas i.u{background:color-mix(in srgb,var(--tx) 78%,transparent);box-shadow:none}
.vidas.warn i.u{background:var(--warn);box-shadow:none}
.vidas.bad i,.vidas.bad i.u{background:var(--bad);box-shadow:none}
/* horário — grade com blocos */
.hcard{padding:14px}
.hgrid{display:grid;gap:4px;min-width:640px}
.hh{text-align:center;padding:6px 4px 8px;border-radius:10px;display:flex;flex-direction:column;line-height:1.15}
.hh b{font-size:13.5px;color:var(--mut)}.hh span{font-size:18px;font-weight:750}
.hh.hj{background:var(--ac);color:var(--act)}.hh.hj b{color:inherit;opacity:.85}
.hsep{display:flex;align-items:center;gap:10px;font-size:11.5px;font-weight:750;text-transform:uppercase;letter-spacing:.08em;color:var(--fade);padding:6px 0 2px}
.hsep:after{content:"";flex:1;height:1px;background:var(--bd)}
.hslot{display:flex;flex-direction:column;align-items:flex-end;justify-content:flex-start;padding:6px 8px 0 0;line-height:1.1}
.hslot b{font-size:13px;font-variant-numeric:tabular-nums}.hslot span{font-size:10.5px;color:var(--fade)}
.hvaz{background:var(--bg);border-radius:8px;min-height:46px}
.hvaz.hj{background:color-mix(in srgb,var(--acs) 55%,var(--bg))}
.hblk{position:relative;min-height:46px;border-radius:10px;padding:7px 9px;background:color-mix(in srgb,var(--c) 15%,var(--card));border-left:4px solid var(--c);display:flex;flex-direction:column;gap:2px;overflow:hidden}
.hblk b{font-size:13px;line-height:1.25;color:var(--tx)}
.hb-h{font-size:11.5px;color:var(--mut);font-variant-numeric:tabular-nums}
.hb-lab{font-size:11px;font-weight:600;color:var(--warn)}
.hblk.agora{box-shadow:0 0 0 2px var(--ac);background:color-mix(in srgb,var(--c) 25%,var(--card))}
.hb-agora{position:absolute;top:6px;right:6px;background:var(--ac);color:var(--act);font-size:10px;font-weight:700;border-radius:99px;padding:0 6px}
.hblk.conf{border-left-style:dashed}
/* agenda — itens com selo de data */
.ag-lista{display:flex;flex-direction:column}
.ag-it{display:flex;align-items:center;gap:12px;padding:10px 4px;border-top:1px solid var(--bd)}
.ag-lista>.ag-it:first-child{border-top:0}
.ag-it>input[type=checkbox]{width:18px;height:18px;accent-color:var(--ac);flex:none}
.ag-it .grow{flex:1;min-width:0}.ag-it .tx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ag-it .chip{margin:0;flex:none}
.ag-it.feito .tx{text-decoration:line-through;color:var(--fade)}
.ag-it .del{border:0;background:none;color:var(--fade);opacity:0;padding:4px}.ag-it:hover .del,.ag-it:focus-within .del{opacity:1}
.ag-d{flex:none;width:46px;height:48px;border-radius:12px;background:color-mix(in srgb,var(--c) 14%,var(--card));border:1px solid color-mix(in srgb,var(--c) 35%,transparent);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.ag-d b{font-size:19px;font-weight:800}.ag-d span{font-size:11px;font-weight:700;text-transform:uppercase;color:var(--mut);margin-top:2px}
.ag-d.sem{--c:var(--fade)}.ag-d.sem b{font-size:15px}.ag-d.sem span{font-size:9px}
.gic{position:relative;flex:none;color:var(--ac);border:1px solid var(--bd);background:var(--card);width:36px;height:36px;justify-content:center;padding:0}
.gic:hover{background:var(--acs);border-color:var(--ac)}
.gic-mais{position:absolute;right:3px;bottom:1px;font-size:12px;font-weight:800;line-height:1}
.gic-vaz{width:36px;flex:none}
.grp{margin-top:14px}
.ev{background:color-mix(in srgb,var(--c) 22%,var(--card));font-weight:600;font-size:11.5px}
.cd .ev span{color:var(--tx)}
@media (max-width:820px){.hgrid{min-width:560px}.ag-it{gap:8px}.ag-it .chip{display:none}}
/* cor de destaque escolhida em Ajustes (vale nos dois temas) */
.app[data-acento=roxo]{--ac:#7c5cff;--ac2:#7c5cff;--hero:linear-gradient(120deg,#5b3fd6,#9a5cf6 60%,#c25ad0)}
.app[data-acento=verde]{--ac:#16a34a;--ac2:#16a34a;--hero:linear-gradient(120deg,#0f8a3e,#16a34a 55%,#0891b2)}
.app[data-acento=laranja]{--ac:#ea7a1a;--ac2:#ea7a1a;--hero:linear-gradient(120deg,#d9480f,#ea7a1a 55%,#e0a100)}
.app[data-acento=rosa]{--ac:#db2777;--ac2:#db2777;--hero:linear-gradient(120deg,#be185d,#db2777 55%,#9a4fd0)}
.app[data-acento=ciano]{--ac:#0891b2;--ac2:#0891b2;--hero:linear-gradient(120deg,#0e7490,#0891b2 55%,#2457d6)}
.app[data-acento]:not([data-acento=azul]){--act:#fff;--acs:color-mix(in srgb,var(--ac) 14%,var(--card));--inf:var(--ac);--infb:var(--acs)}
.app[data-fonte=grande] main{zoom:1.1}
.app[data-fonte=compacta] main{zoom:.92}
/* personalização */
.pers-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:22px}
.pers-ex{font-size:20px;font-weight:750;padding:12px 16px;border-radius:12px;background:var(--hero,linear-gradient(120deg,#2457d6,#6a4fe0 60%,#9a4fd0));color:#fff}
.acentos{display:flex;gap:10px}
.acento{width:34px;height:34px;border-radius:50%;border:3px solid var(--card);background:var(--x);box-shadow:0 0 0 1px var(--bd2);cursor:pointer}
.acento.on{box-shadow:0 0 0 3px var(--x)}
.cores{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px}
.cor-t{display:flex;align-items:center;gap:10px;padding:6px 8px;border:1px solid var(--bd);border-radius:10px;font-size:13.5px;cursor:pointer}
.cor-t:hover{background:var(--bg)}
.cor-t input[type=color]{width:30px;height:30px;padding:0;border:0;border-radius:8px;background:none;cursor:pointer;flex:none}
.cor-t span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cor-mini{flex:none;width:18px;height:18px;border-radius:50%;overflow:hidden;cursor:pointer;box-shadow:0 0 0 2px var(--card),0 0 0 3px var(--bd2);position:relative}
.cor-mini input{position:absolute;inset:-6px;width:30px;height:30px;padding:0;border:0;cursor:pointer}
.cor-mini:hover{box-shadow:0 0 0 2px var(--card),0 0 0 3px var(--ac)}
.personalizar .cores{margin-top:2px}
/* desempenho */
.sa{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
.sa-c{background:var(--bg);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;line-height:1.2}
.sa-c b{font-size:24px;font-weight:800;font-variant-numeric:tabular-nums}.sa-c span{font-size:12.5px;color:var(--mut)}
.hist{display:flex;align-items:flex-end;gap:10px;height:160px;padding-top:6px}
.hist-c{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px}
.hist-c i{display:block;width:100%;max-width:56px;border-radius:6px 6px 2px 2px;min-height:2px}
.hist-c i[style*="height:0%"]{min-height:0}
.hist-n{font-size:12.5px;font-weight:700}.hist-r{font-size:12px;color:var(--mut);font-variant-numeric:tabular-nums}
.hb .nm{width:72px}
/* semanas — visual novo */
.swf{display:grid;grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:5px}
.sw{position:relative;height:40px;border-radius:9px;border:1px solid var(--bd);background:var(--bg);font-size:12.5px;font-weight:700;color:var(--mut);display:grid;place-items:center;padding:0}
.sw:hover{border-color:var(--ac)}
.sw.ev{background:var(--okb);border-color:color-mix(in srgb,var(--ok) 40%,transparent);color:var(--ok)}
.sw.f1{background:var(--badb);border-color:color-mix(in srgb,var(--bad) 45%,transparent);color:var(--bad)}
.sw.f2{background:var(--bad);border-color:var(--bad);color:#fff}
.sw.fut{opacity:.55;border-style:dashed}
.sw.cur{box-shadow:0 0 0 2px var(--ac);color:var(--ac)}
.sw-n{position:absolute;top:1px;right:3px;font-size:10px;font-style:normal;color:#e6a700}
.sw-p{position:absolute;bottom:3px;left:50%;transform:translateX(-50%);width:5px;height:5px;border-radius:50%;background:var(--ac)}
.wk2-lista{display:flex;flex-direction:column;gap:10px}
.wk2{display:flex;gap:16px;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:14px 16px;box-shadow:var(--sh)}
.wk2.cur{border-color:var(--ac);box-shadow:0 0 0 1px var(--ac),var(--sh)}
.wk2.fut{background:color-mix(in srgb,var(--card) 70%,var(--bg));border-style:dashed}
.wk2-n{width:96px;flex:none;display:flex;flex-direction:column;line-height:1.15}
.wk2-n span{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--fade);font-weight:700}
.wk2-n b{font-size:30px;font-weight:800;letter-spacing:-.02em}
.wk2-n small{font-size:12px;color:var(--mut)}
.wk2-n em{font-style:normal;font-size:11px;font-weight:700;color:var(--act);background:var(--ac);border-radius:99px;padding:1px 8px;margin-top:6px;align-self:flex-start}
.wk2-c{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.wk2-chips{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px}.wk2-chips .chip{margin:0}
.wi{display:flex;align-items:center;gap:10px;padding:6px 0;border-top:1px solid var(--bd);font-size:14px}
.wk2-chips+.wi{border-top:0}
.wi .grow{flex:1;min-width:0}
.wi-i{width:24px;height:24px;flex:none;border-radius:7px;display:grid;place-items:center;font-size:12px;font-weight:800;background:var(--bg2)}
.wi-i.falta{background:var(--bad);color:#fff}.wi-i.nota{background:var(--okb);color:#c08a00}
.wi.feito .grow b{text-decoration:line-through;color:var(--fade)}
.wk2-vaz{padding:8px 16px;border:1px dashed var(--bd2);border-radius:12px;font-size:13px;color:var(--mut)}
.wk2-vaz .ok-t{color:var(--ok);font-weight:600}
@media (max-width:820px){.wk2{flex-direction:column;gap:8px}.wk2-n{width:auto;flex-direction:row;align-items:baseline;gap:8px}.wi .small{display:none}}
/* desempenho: faixa de indicadores */
.kstrip{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
.kc{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);box-shadow:var(--sh);padding:14px 16px;display:flex;flex-direction:column;gap:6px;min-width:0}
.kc-k{font-size:12.5px;font-weight:700;color:var(--mut)}
.kc-v{font-size:30px;font-weight:800;line-height:1.05;font-variant-numeric:tabular-nums;display:flex;align-items:baseline;gap:8px}
.kc-d{font-size:13px;font-weight:700}.kc-d.ok{color:var(--ok)}.kc-d.bad{color:var(--bad)}
.kc-s{font-size:12.5px;color:var(--fade);line-height:1.35}
.kc .ig-bar{margin:2px 0 0}
.kc-pri{background:var(--hero,linear-gradient(120deg,#2457d6,#6a4fe0 60%,#9a4fd0));border:0;color:#fff}
.kc-pri .kc-k{color:rgba(255,255,255,.85)}
.kc-idx{display:flex;gap:22px}.kc-idx div{display:flex;flex-direction:column;line-height:1}
.kc-idx b{font-size:34px;font-weight:800;font-variant-numeric:tabular-nums}.kc-idx span{font-size:12px;font-weight:700;opacity:.85;margin-top:3px}
.kc-pri .chip{align-self:flex-start;background:rgba(255,255,255,.2);color:#fff}
.kc-sp{width:100%;height:46px;overflow:visible}
.kc-sp polyline{fill:none;stroke:var(--ac);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.kc-sp circle{fill:var(--card);stroke:var(--ac);stroke-width:2;vector-effect:non-scaling-stroke}
.kc-ax{display:flex;justify-content:space-between;font-size:11.5px;color:var(--fade);font-variant-numeric:tabular-nums}
.kmeta{margin:10px 2px 4px;font-size:13px;color:var(--mut)}
.kc-2{grid-column:span 2}
.kc-ch{width:100%;height:auto;display:block;margin-top:2px;overflow:visible}
.kc-ch polyline{fill:none;stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}
.kc-ch circle{fill:var(--card);stroke-width:2.5}
.kc-ch text{text-anchor:middle;font-family:inherit;font-variant-numeric:tabular-nums}
.kc-ch text.v{font-size:13px;font-weight:700;fill:var(--tx)}.kc-ch text.s{font-size:11.5px;fill:var(--fade)}
.kc-lk{all:unset;cursor:pointer;margin-top:auto;font-size:13px;font-weight:600;color:var(--ac)}.kc-lk:hover{text-decoration:underline}.kc-lk:focus-visible{outline:2px solid var(--ac)}
.kc-pri .kc-v{color:#fff}.kc-bw{background:rgba(255,255,255,.25)}.kc-pri .kc-bw i{background:#fff}.kc-pri .kc-s{color:rgba(255,255,255,.85)}
.curso-cols{margin-top:14px}.curso-cols .docs{flex-direction:column;align-items:flex-start;gap:8px;margin:0}
@media (max-width:760px){.kc-2{grid-column:auto}}
/* desempenho: cabeçalho */
.dh{padding:20px 24px}
.dh-g{display:flex;align-items:center;gap:28px;flex-wrap:wrap;position:relative;z-index:1}
.dh-idx{display:flex;gap:26px}
.dh-idx div{display:flex;flex-direction:column;line-height:1}
.dh-idx span{font-size:12px;font-weight:700;letter-spacing:.08em;opacity:.8}
.dh-idx b{font-size:44px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums;margin-top:4px}
.dh-ring{width:96px;height:96px;flex:none;position:relative}
.dh-ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.dh-ring circle{fill:none;stroke-width:9}.dh-ring .t{stroke:rgba(255,255,255,.22)}.dh-ring .v{stroke:#fff;stroke-linecap:round}
.dh-ring>div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05}
.dh-ring b{font-size:20px;font-weight:800}.dh-ring span{font-size:10.5px;opacity:.85}
.dh-prev{display:flex;flex-direction:column;gap:2px;min-width:170px;flex:1}
.dh-prev>span,.dh-spw>span{font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.78}
.dh-prev>b{font-size:24px;font-weight:800}.dh-prev small{opacity:.85;font-size:12.5px}
.dh-spw{margin-top:8px}.dh-sp{width:150px;height:44px;display:block;margin-top:4px;overflow:visible}
.dh-sp polyline{fill:none;stroke:#fff;stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}.dh-sp circle{fill:#fff}
.dh .pills{position:relative;z-index:1;margin-top:16px}
.dnav{position:sticky;top:-22px;margin-top:6px !important;z-index:5;display:flex;gap:6px;flex-wrap:wrap;padding:8px 0;margin:0 0 4px;background:var(--bg)}
.dnav-b{all:unset;cursor:pointer;font-size:13px;font-weight:600;padding:6px 13px;border-radius:99px;background:var(--card);border:1px solid var(--bd);color:var(--mut)}
.dnav-b:hover{color:var(--ac);border-color:var(--ac)}.dnav-b:focus-visible{outline:2px solid var(--ac)}
.dsec{display:flex;align-items:baseline;gap:10px;margin:22px 0 10px;scroll-margin-top:52px}
.dsec h3{margin:0;font-size:18px;font-weight:800}.dsec span{font-size:13px;color:var(--fade)}
.dsec:after{content:"";flex:1;height:1px;background:var(--bd);transform:translateY(-4px)}
.eq-l{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:5px 0}
.eq-l select{max-width:340px;font:inherit;font-size:13px;padding:5px 8px;border-radius:8px;border:1px solid var(--bd2);background:var(--card);color:var(--tx)}
.cu-eq{font-style:normal;font-weight:700;opacity:.75;margin-left:2px}
@media (max-width:700px){.dh-idx b{font-size:34px}.dh-g{gap:18px}}
/* desempenho: documentos, índices, integralização, currículo */
.docs{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;margin:-4px 2px 6px;font-size:13px}
.docs>span{color:var(--fade);font-weight:600}
.doc{all:unset;cursor:pointer;color:var(--ac);font-weight:600}.doc:hover{text-decoration:underline}.doc:focus-visible{outline:2px solid var(--ac)}
.ix{display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-top:1px solid var(--bd)}.ix:first-of-type{border-top:0}
.ix-v{width:64px;flex:none;display:flex;flex-direction:column;align-items:flex-start;line-height:1.15}
.ix-v b{font-size:20px;font-weight:800;font-variant-numeric:tabular-nums}.ix-v span{font-size:11.5px;font-weight:700;color:var(--fade)}
.ix .chip{margin-left:4px;vertical-align:1px}
.ig-top{display:flex;align-items:baseline;gap:8px}.ig-top b{font-size:30px;font-weight:800}
.ig-bar{height:10px;border-radius:99px;background:var(--bg2);overflow:hidden;margin-top:6px}.ig-bar i{display:block;height:100%;border-radius:99px;background:var(--ac)}
.ig-prev{display:flex;gap:10px;align-items:flex-start;background:var(--acs);border-radius:12px;padding:10px 12px;margin-top:12px}
.ig-prev svg.i{width:20px;height:20px;color:var(--ac);flex:none;margin-top:1px}
.cu-res{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
.cu-res>div{background:var(--bg);border-radius:12px;padding:9px 12px;display:flex;flex-direction:column;line-height:1.2}
.cu-res b{font-size:24px;font-weight:800}.cu-res span{font-size:12.5px;color:var(--mut)}
.cu-per{display:flex;gap:10px;padding:7px 0;border-top:1px solid var(--bd)}
.cu-p{width:30px;flex:none;font-weight:800;color:var(--fade);padding-top:4px}
.cu-l{display:flex;flex-wrap:wrap;gap:6px;flex:1;min-width:0}
.cu{font-size:12.5px;padding:4px 9px;border-radius:8px;border:1px solid var(--bd2);background:var(--card);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cu b{font-weight:700;font-variant-numeric:tabular-nums;margin-right:2px}
.cu-ok{background:var(--okb);border-color:transparent;color:var(--ok)}
.cu-and{background:var(--acs);border-color:var(--ac);color:var(--ac)}
.cu-rep{background:var(--badb);border-color:var(--bad);color:var(--bad)}
.cu-falta{color:var(--tx)}
.leg i.cu-ok,.leg i.cu-and,.leg i.cu-rep,.leg i.cu-falta{border:1px solid var(--bd2)}
.leg i.cu-ok{background:var(--okb);border-color:var(--ok)}.leg i.cu-and{background:var(--acs);border-color:var(--ac)}.leg i.cu-rep{background:var(--badb);border-color:var(--bad)}.leg i.cu-falta{background:var(--card)}
/* simulador de índices */
.si{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:18px;align-items:start}
.si-l{display:flex;align-items:center;gap:10px;padding:5px 0}
.si-n{width:180px;flex:none;font-size:13.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.si-l input[type=range]{flex:1;min-width:80px;accent-color:var(--ac);cursor:pointer}
.si-v{width:58px;flex:none;text-align:center;font-family:inherit;font-weight:700;font-size:16px;font-variant-numeric:tabular-nums;padding:5px 6px;border:1px solid var(--bd2);border-radius:8px;background:var(--card);color:var(--tx)}
.si-v:focus{outline:2px solid var(--ac);border-color:transparent}
.si-v.ok-t{color:var(--ok)}.si-v.err{color:var(--bad)}
.si-res{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
.si-r{background:var(--bg);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;line-height:1.25}
.si-r b{font-size:26px;font-weight:800;font-variant-numeric:tabular-nums}
.si-k{font-size:12px;font-weight:700;color:var(--mut);text-transform:uppercase;letter-spacing:.04em}
.si-d{font-size:13px;font-weight:700}
@media (max-width:900px){.si{grid-template-columns:1fr}.si-n{width:120px}}
/* turma virtual */
.tv-top{display:flex;align-items:center;gap:12px;padding:12px 14px}.tv-top .grow{flex:1;min-width:0}
.tv{display:grid;grid-template-columns:230px 1fr;gap:14px;align-items:start}
.tvm{position:sticky;top:0;background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:8px;max-height:calc(100vh - 170px);overflow:auto}
.tvm-g+.tvm-g{margin-top:6px;padding-top:6px;border-top:1px solid var(--bd)}
.tvm-t{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--fade);padding:6px 8px 4px}
.tvm-i{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;padding:7px 8px;border-radius:8px;font-size:13.5px;cursor:pointer;color:var(--tx)}
.tvm-i:hover{background:var(--bg2)}.tvm-i.on{background:var(--acs);color:var(--ac);font-weight:700}
.tvm-i:focus-visible{outline:2px solid var(--ac)}
.tvm-i svg.i{width:16px;height:16px;flex:none;color:var(--fade)}.tvm-i.on svg.i{color:var(--ac)}
.tv-p{min-width:0}
.tv-c{overflow-x:auto;line-height:1.55;font-size:14.5px;transition:opacity .15s}
.tv-c.carr{opacity:.45;pointer-events:none}
.tv-c h1,.tv-c h2,.tv-c h3,.tv-c h4,.tv-c legend,.tv-c caption{font-size:15.5px;font-weight:700;margin:14px 0 8px;text-align:left}
.tv-c>h3:first-child{margin-top:0;font-size:17px}
.tv-c table{border-collapse:collapse;width:100%;margin:8px 0 12px;font-size:13.5px}
.tv-c th,.tv-c td{padding:7px 9px;border-bottom:1px solid var(--bd);text-align:left;vertical-align:top}
.tv-c th{background:var(--bg2);font-weight:700}
.tv-c tr:hover td{background:var(--bg)}
.tv-c a{color:var(--ac);font-weight:600;text-decoration:none;cursor:pointer}.tv-c a:hover{text-decoration:underline}
.tv-c img{max-width:100%;height:auto;vertical-align:middle}
.tv-c img[src*="/img/"]{max-height:20px}
.tv-c fieldset{border:1px solid var(--bd);border-radius:10px;padding:10px 14px;margin:10px 0}
.tv-c ul,.tv-c ol{padding-left:22px}.tv-c p{margin:6px 0}
.tv-c .btn{margin:2px 4px 2px 0}
.row.clk{cursor:pointer;border-radius:8px}.row.clk:hover{background:var(--bg2)}
@media (max-width:900px){.tv{grid-template-columns:1fr}.tvm{position:static;max-height:none;display:flex;flex-wrap:wrap;gap:4px}.tvm-g{display:contents}.tvm-t{display:none}.tvm-i{width:auto}}
/* filtros */
.filtros{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px}
.filtros select{padding:5px 9px;font-size:13px}
.fchip{border:1px solid var(--bd2);background:var(--card);color:var(--fade);border-radius:99px;padding:4px 11px;font-size:12.5px;font-weight:550;text-decoration:line-through}
.fchip.on{background:var(--acs);border-color:transparent;color:var(--ac);text-decoration:none}
.fchip:hover{border-color:var(--ac)}
/* convite LinkedIn */
.convite{background:linear-gradient(135deg,color-mix(in srgb,#0a66c2 10%,var(--card)),var(--card));border-color:color-mix(in srgb,#0a66c2 35%,var(--bd))}
.btn.li{background:#0a66c2;border-color:#0a66c2;color:#fff;text-decoration:none}
.btn.li:hover{filter:brightness(1.1)}
aside .foot a{color:inherit;font-weight:600}aside .foot a:hover{color:#0a66c2}
/* calendário */
.calh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}
.calg{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.dsem{font-size:11.5px;font-weight:650;color:var(--fade);text-align:center;padding:2px 0}
.cd{border:1px solid var(--bd);background:var(--card);border-radius:10px;min-height:86px;padding:4px 5px;text-align:left;display:flex;flex-direction:column;gap:2px;overflow:hidden;font-size:11px}
.cd:hover{border-color:var(--bd2);background:var(--bg)}
.cd .nd{font-size:12px;font-weight:650;color:var(--mut);width:22px;height:22px;display:grid;place-items:center;border-radius:50%;flex:none}
.cd.fora{opacity:.4}.cd.pass .ev{opacity:.6}
.cd.hj .nd{background:var(--ac);color:var(--act)}
.cd.sel{border-color:var(--ac);box-shadow:0 0 0 1px var(--ac)}
.ev{display:flex;align-items:center;gap:4px;border-radius:5px;padding:1px 4px;background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--tx);white-space:nowrap;min-width:0}
.ev i{width:3px;align-self:stretch;border-radius:2px;background:var(--c);flex:none}
.ev span{overflow:hidden;text-overflow:ellipsis}
.ev.ok span{text-decoration:line-through;color:var(--fade)}
.cd .mais{font-size:10.5px;color:var(--fade);padding-left:4px}
.caldia{border-top:1px solid var(--bd);margin-top:12px;padding-top:10px}
@media (max-width:820px){.cd{min-height:52px;align-items:center}.ev span{display:none}.ev{width:8px;height:8px;padding:0;border-radius:50%;background:var(--c)}.ev i{display:none}.cd{flex-direction:row;flex-wrap:wrap;align-content:flex-start;justify-content:center}.cd .nd{width:100%;place-items:center}}
/* agenda */
.grp{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--fade);margin:16px 0 4px}
.grp:first-child{margin-top:0}
.task{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-top:1px solid var(--bd)}
.task input[type=checkbox]{width:17px;height:17px;margin-top:2px;accent-color:var(--ac)}
.task.feito .tx{text-decoration:line-through;color:var(--fade)}
.task .del{border:0;background:none;color:var(--fade);opacity:0;padding:0 4px}
.task:hover .del{opacity:1}
.addf{display:grid;grid-template-columns:1fr 150px 190px auto;gap:8px}

/* paleta */
.pal{position:absolute;inset:0;background:rgba(10,14,22,.45);display:flex;justify-content:center;align-items:flex-start;padding-top:12vh;z-index:10;animation:fd .12s}
@keyframes fd{from{opacity:0}}
.pal .bx{width:min(620px,92vw);background:var(--card);border:1px solid var(--bd);border-radius:16px;box-shadow:var(--shl);overflow:hidden}
.pal input{width:100%;border:0;border-bottom:1px solid var(--bd);border-radius:0;padding:15px 18px;font-size:16px;background:none;outline:none}
.pal .ls{max-height:min(56vh,460px);overflow:auto;padding:6px}
.pal .op{display:flex;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:9px 12px;border-radius:9px}
.pal .op.sel{background:var(--acs);color:var(--ac)}
.pal .op small{margin-left:auto;color:var(--fade);font-size:11.5px}
.pal .ft{border-top:1px solid var(--bd);padding:7px 14px;font-size:11.5px;color:var(--fade);display:flex;gap:14px}
.toast{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);background:var(--tx);color:var(--bg);padding:10px 16px;border-radius:12px;font-size:13.5px;box-shadow:var(--shl);z-index:20;animation:sobe .2s}
@keyframes sobe{from{opacity:0;transform:translate(-50%,8px)}}

@media (max-width:820px){
 .app{grid-template-columns:1fr;grid-template-rows:1fr auto}
 aside{grid-row:2;flex-direction:row;border-right:0;border-top:1px solid var(--bd);padding:6px;overflow-x:auto}
 aside .logo,aside .sep,aside .sec,aside .foot,aside .nv kbd{display:none}
 aside .nv{flex-direction:column;gap:2px;font-size:10.5px;padding:6px 9px;width:auto;min-width:62px;align-items:center}
 aside .nv .bdg{position:absolute;top:2px;right:6px}
 .srch{min-width:0}.srch span,.srch kbd,.sync{display:none}
 main{padding:16px 14px 40px}
 .addf{grid-template-columns:1fr}
 .top{padding:8px 12px}
}
`;
if (typeof module !== 'undefined') module.exports = SMCSS;
