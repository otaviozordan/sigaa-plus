"""Roda a extensão SIGAA+ real sobre uma página falsa do SIGAA (aluna fictícia) e tira os prints."""
import json, sys, os
from datetime import datetime, timezone, timedelta
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(__file__))
from dados import store

EXT = Path(sys.argv[1])
OUT = Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
SO = sys.argv[3:]  # opcional: só esses prints

PORTAL = """<!doctype html><html><head><meta charset="utf-8"><title>SIGAA - Portal do Discente</title>
<style>body{margin:0;font:13px Verdana,Arial,sans-serif;background:#f3f3f3;color:#333}
.top{background:#1f3a68;color:#fff;padding:10px 20px;font-weight:bold;font-size:15px}
.menu{background:#dfe6f1;border-bottom:1px solid #b9c6dc;padding:6px 20px;color:#1f3a68}
.menu span{margin-right:22px}.wrap{display:flex;gap:16px;padding:16px 20px}
.box{background:#fff;border:1px solid #c9d3e3;padding:12px}.box h4{margin:0 0 8px;background:#e9eef6;padding:6px;font-size:12px;color:#1f3a68}
table{border-collapse:collapse;width:100%;font-size:11px}td{border-bottom:1px solid #eee;padding:5px}.l{width:240px}.c{flex:1}</style></head>
<body><div class="top">SIGAA - Sistema Integrado de Gestão de Atividades Acadêmicas</div>
<div class="menu"><span>Ensino</span><span>Pesquisa</span><span>Extensão</span><span>Bolsas</span><span>Estágio</span><span>Biblioteca</span><span>Outros</span></div>
<div class="wrap"><div class="box l"><h4>DADOS DO DISCENTE</h4><table><tr><td>Matrícula:</td><td>2024009931</td></tr><tr><td>Curso:</td><td>ENG. DE COMPUTAÇÃO</td></tr>
<tr><td>Nível:</td><td>GRADUAÇÃO</td></tr><tr><td>Status:</td><td>ATIVO</td></tr><tr><td>Entrada:</td><td>2024.1</td></tr></table></div>
<div class="box c"><h4>TURMAS DO SEMESTRE</h4><table>
<tr><td>ESTRUTURAS DE DADOS</td><td>Sala C.3.12</td><td>24M45</td></tr><tr><td>SINAIS E SISTEMAS</td><td>Sala B.2.04</td><td>35T12</td></tr>
<tr><td>CÁLCULO NUMÉRICO</td><td>Sala I.1.07</td><td>26M12</td></tr><tr><td>SISTEMAS DIGITAIS</td><td>LED-2</td><td>4T34 5T56</td></tr>
<tr><td>BANCO DE DADOS</td><td>Sala C.2.01</td><td>36M34</td></tr><tr><td>PROBABILIDADE E ESTATÍSTICA</td><td>Sala I.2.15</td><td>24T12</td></tr></table>
<h4 style="margin-top:14px">ATIVIDADES</h4><table><tr><td>02/12/2026</td><td>SINAIS E SISTEMAS — Avaliação: P2</td></tr><tr><td>04/12/2026</td><td>BANCO DE DADOS — Tarefa: Entrega do projeto final</td></tr>
<tr><td>07/12/2026</td><td>PROBABILIDADE E ESTATÍSTICA — Avaliação: P2</td></tr></table></div></div></body></html>"""

SHIM = """(() => {
  const db = %s;
  const clone = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  window.chrome = { runtime: { getManifest: () => ({ version: '%s' }) }, storage: { local: {
    get: async k => ({ [k]: clone(db[k]) }), set: async o => { Object.assign(db, clone(o)); },
    remove: async k => { delete db[k]; }, clear: async () => { for (const k in db) delete db[k]; } } } };
})();"""

versao = json.loads((EXT / 'manifest.json').read_text(encoding='utf-8'))['version']
scripts = [(EXT / f).read_text(encoding='utf-8') for f in ['parsers.js', 'nucleo.js', 'estilo.js', 'telas.js', 'content.js']]
BR = timezone(timedelta(hours=-3))

def preparar(p, tema='claro', viewport=(1440, 900)):
    ctx = p.chromium.launch(channel='chrome').new_context(viewport={'width': viewport[0], 'height': viewport[1]}, device_scale_factor=2,
                                                         timezone_id='America/Sao_Paulo', locale='pt-BR')
    pg = ctx.new_page()
    pg.clock.set_fixed_time(datetime(2026, 11, 30, 10, 30, tzinfo=BR))
    pg.route('**/*', lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=PORTAL) if 'sigaa.unifei.edu.br' in r.request.url else r.abort())
    st = json.loads(json.dumps(store)); st['cfg']['tema'] = tema
    pg.add_init_script(SHIM % (json.dumps(st, ensure_ascii=False), versao))
    pg.goto('https://sigaa.unifei.edu.br/sigaa/portais/discente/discente.jsf')
    for s in scripts: pg.add_script_tag(content=s)
    pg.wait_for_timeout(300)
    return pg

def abrir(pg):
    pg.keyboard.press('Alt+s'); pg.wait_for_selector('.app main .card', timeout=8000); pg.wait_for_timeout(500)

def ir(pg, v):
    pg.locator(f'aside .nv[data-v="{v}"]').click(); pg.wait_for_timeout(450)

def rolar(pg, sel, extra=0):
    pg.evaluate("""([sel, extra]) => { const h = [...document.querySelectorAll('div')].find(d => d.shadowRoot && d.shadowRoot.querySelector('.app'));
      const r = h.shadowRoot, sc = r.querySelector('.scroll'), el = r.querySelector(sel);
      sc.scrollTop = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 12 + extra; }""", [sel, extra])
    pg.wait_for_timeout(350)

def foto(pg, nome):
    if SO and nome not in SO: return
    pg.mouse.move(5, 895); pg.wait_for_timeout(150)
    pg.screenshot(path=str(OUT / f'{nome}.png')); print('ok', nome)

with sync_playwright() as p:
    pg = preparar(p)
    foto(pg, '00-botao')
    abrir(pg)
    erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    foto(pg, '01-inicio')
    rolar(pg, '.cols.ini'); foto(pg, '01b-inicio-cards')
    ir(pg, 'turmas'); foto(pg, '02-turmas')
    pg.locator('#t3 details.mais > summary').click(); pg.wait_for_timeout(300); rolar(pg, '#t3'); foto(pg, '02b-turma-detalhes')
    ir(pg, 'agenda'); foto(pg, '03-agenda')
    ir(pg, 'horario'); foto(pg, '04-horario')
    ir(pg, 'faltas'); pg.locator('details.fx2').first.locator('summary').click(); pg.wait_for_timeout(300); foto(pg, '05-faltas')
    ir(pg, 'notas'); foto(pg, '06-notas')
    rolar(pg, '.nt2[data-id="58104"]'); foto(pg, '06b-notas-pesos')
    ir(pg, 'desempenho'); foto(pg, '07-desempenho')
    rolar(pg, '#sim-idx'); foto(pg, '07b-simulador')
    rolar(pg, '.card.chart'); foto(pg, '07c-historico')
    ir(pg, 'curso'); foto(pg, '08-curso')
    rolar(pg, '#curr'); foto(pg, '08b-curriculo')
    ir(pg, 'semanas'); foto(pg, '09-semanas')
    ir(pg, 'funcoes'); foto(pg, '10-funcoes')
    ir(pg, 'inicio'); pg.keyboard.press('Control+k'); pg.wait_for_timeout(300); pg.keyboard.type('matr', delay=40); pg.wait_for_timeout(300); foto(pg, '11-busca')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
    ir(pg, 'ajustes'); foto(pg, '12-ajustes')
    print('erros:', erros)
    pg.context.browser.close()
    pg = preparar(p, tema='escuro'); abrir(pg); foto(pg, '13-escuro-inicio')
    ir(pg, 'desempenho'); foto(pg, '13b-escuro-desempenho')
    pg.context.browser.close()
