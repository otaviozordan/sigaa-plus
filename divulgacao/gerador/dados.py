"""Aluna fictícia para os prints de divulgação do SIGAA+ (nada aqui é dado real)."""
from datetime import date, timedelta
import json, random

random.seed(7)
HOJE = date(2026, 11, 30)          # segunda-feira
INI, FIM = date(2026, 8, 3), date(2026, 12, 12)
MAT = '2024009931'
br = lambda d: d.strftime('%d/%m/%Y')

# ---------------- currículo (fictício) ----------------
CURR = {
 1: [('MAT001', 'CÁLCULO I', 96), ('MAT011', 'GEOMETRIA ANALÍTICA', 64), ('FIS001', 'FÍSICA I', 64), ('ECO001', 'ALGORITMOS E PROGRAMAÇÃO', 96), ('ECO002', 'INTRODUÇÃO À ENGENHARIA DE COMPUTAÇÃO', 32)],
 2: [('MAT002', 'CÁLCULO II', 64), ('MAT012', 'ÁLGEBRA LINEAR', 64), ('FIS002', 'FÍSICA II', 64), ('ECO003', 'PROGRAMAÇÃO ORIENTADA A OBJETOS', 64), ('ELT001', 'CIRCUITOS ELÉTRICOS I', 64)],
 3: [('MAT003', 'CÁLCULO III', 64), ('FIS003', 'FÍSICA III', 64), ('ECO004', 'MATEMÁTICA DISCRETA', 64), ('ELT002', 'CIRCUITOS ELÉTRICOS II', 64), ('ELT010', 'ELETRÔNICA DIGITAL', 64)],
 4: [('MAT021', 'EQUAÇÕES DIFERENCIAIS', 64), ('ECO010', 'ARQUITETURA DE COMPUTADORES', 64), ('ELT011', 'ELETRÔNICA ANALÓGICA', 64), ('ECO011', 'LINGUAGENS DE PROGRAMAÇÃO', 64), ('QUI001', 'QUÍMICA GERAL', 48)],
 5: [('ECO012', 'SISTEMAS OPERACIONAIS', 64), ('ECO014', 'TEORIA DA COMPUTAÇÃO', 64), ('ELT020', 'MICROCONTROLADORES', 64), ('MAT031', 'VARIÁVEIS COMPLEXAS', 48), ('ADM001', 'ECONOMIA PARA ENGENHARIA', 32)],
 6: [('ECO013', 'ESTRUTURAS DE DADOS', 64), ('ELT021', 'SINAIS E SISTEMAS', 64), ('MAT032', 'CÁLCULO NUMÉRICO', 64), ('ELT015', 'SISTEMAS DIGITAIS', 64), ('ECO027', 'BANCO DE DADOS', 64), ('MAT041', 'PROBABILIDADE E ESTATÍSTICA', 64)],
 7: [('ECO030', 'REDES DE COMPUTADORES', 64), ('ECO031', 'ENGENHARIA DE SOFTWARE', 64), ('ECO032', 'COMPILADORES', 64), ('ELT030', 'SISTEMAS EMBARCADOS', 64), ('ECO033', 'INTELIGÊNCIA ARTIFICIAL', 64)],
 8: [('ECO040', 'SISTEMAS DISTRIBUÍDOS', 64), ('ECO041', 'COMPUTAÇÃO GRÁFICA', 64), ('ELT040', 'CONTROLE DIGITAL', 64), ('ECO042', 'SEGURANÇA DA INFORMAÇÃO', 48), ('ADM010', 'EMPREENDEDORISMO', 32)],
 9: [('ECO050', 'TRABALHO DE CONCLUSÃO DE CURSO I', 32), ('ECO051', 'PROJETO INTEGRADOR', 64), ('ECO052', 'INTERAÇÃO HUMANO-COMPUTADOR', 48)],
 10: [('ECO060', 'TRABALHO DE CONCLUSÃO DE CURSO II', 32), ('ECO061', 'ESTÁGIO SUPERVISIONADO', 160)],
}
OPT = [('ECO070', 'APRENDIZADO DE MÁQUINA', 64), ('ECO071', 'DESENVOLVIMENTO WEB', 64), ('ECO072', 'VISÃO COMPUTACIONAL', 64), ('ELT071', 'ROBÓTICA MÓVEL', 64)]
comps = [{'cod': c, 'nome': n, 'ch': ch, 'per': str(p), 'tipo': 'obrigatória'} for p, xs in CURR.items() for c, n, ch in xs]
comps += [{'cod': c, 'nome': n, 'ch': ch, 'per': '', 'tipo': 'optativa'} for c, n, ch in OPT]

# ---------------- histórico (relatório "Minhas Notas") ----------------
HDR = ['Código', 'Disciplina', 'Unid. 1', 'Unid. 2', 'Rec.', 'Resultado', 'Faltas', 'Situação']
f1 = lambda x: f'{x:.1f}'.replace('.', ',')
def linha(cod, nome, u1, u2, fal, sit=None, rec=''):
    res = (u1 + u2) / 2 if rec == '' else (min(u1, u2) and (max(u1, u2) + rec) / 2)
    res = round(res, 1)
    return [cod, nome, f1(u1), f1(u2), f1(rec) if rec != '' else '', f1(res), str(fal), sit or ('APROVADO' if res >= 6 else 'REPROVADO')]

base = {'2024.1': 7.0, '2024.2': 6.7, '2025.1': 7.6, '2025.2': 8.0, '2026.1': 8.3}
sems = {'2024.1': [x for x in CURR[1]], '2024.2': [x for x in CURR[2]], '2025.1': CURR[3] + [('FIS002', 'FÍSICA II', 64)],
        '2025.2': CURR[4], '2026.1': CURR[5] + [OPT[1]]}
notas = []
for sem, xs in sems.items():
    ls = []
    for cod, nome, ch in xs:
        if sem == '2024.2' and cod == 'ECO003':       # cursou com outro código (equivalência pelo nome)
            cod = 'COM112'
        m = base[sem] + random.uniform(-1.0, 1.3)
        if sem == '2024.2' and cod == 'FIS002':
            ls.append(linha(cod, nome, 4.2, 5.0, 9, 'REPROVADO')); continue
        u1 = max(5.5, min(10, m + random.uniform(-0.6, 0.6))); u2 = max(5.8, min(10, 2 * m - u1))
        ls.append(linha(cod, nome, round(u1, 1), round(u2, 1), random.choice([0, 0, 2, 2, 4, 6])))
    if sem == '2025.2':
        ls.append(linha('LET010', 'INGLÊS INSTRUMENTAL', 9.0, 9.4, 0))
    notas.append({'titulo': sem, 'headers': HDR, 'linhas': ls})

# ---------------- turmas do semestre atual ----------------
DIAS = {2: 0, 3: 1, 4: 2, 5: 3, 6: 4}
def datas_semana(dias_semana, ini=INI, fim=HOJE - timedelta(days=1)):
    d, out = ini, []
    while d <= fim:
        if d.isoweekday() + 1 in dias_semana: out.append(d)
        d += timedelta(days=1)
    return out

labs = [date(2026, 8, 13) + timedelta(days=14 * k) for k in range(9)]   # quintas, a cada 2 semanas
T = [
  # nome, local, horarios, fixos, aulasData, id, slots/dia, dias, faltasDias, aulasCH, aval
  ('ESTRUTURAS DE DADOS', 'Sala C.3.12 (Prédio I)', ['24M45'], ['24M45'], [], '58101', 2, {2, 4}, 2, 64,
   [('Unid. 1', 'P1', '8,5', 'Prova 1'), ('Unid. 1', 'L1', '9,0', 'Listas'), ('Unid. 1', 'Nota', '8,7', ''),
    ('Unid. 2', 'P2', '', 'Prova 2'), ('Unid. 2', 'L2', '9,5', 'Listas'), ('Unid. 2', 'Nota', '', '')]),
  ('SINAIS E SISTEMAS', 'Sala B.2.04 (Prédio B)', ['35T12'], ['35T12'], [], '58102', 2, {3, 5}, 5, 64,
   [('Unid. 1', 'Nota', '4,0', ''), ('Unid. 2', 'Nota', '', '')]),
  ('CÁLCULO NUMÉRICO', 'Sala I.1.07 (Prédio I)', ['26M12'], ['26M12'], [], '58103', 2, {2, 6}, 1, 64,
   [('Unid. 1', 'P1', '7,5', 'Prova 1'), ('Unid. 1', 'Nota', '7,5', ''), ('Unid. 2', 'P2', '8,8', 'Prova 2'), ('Unid. 2', 'Nota', '8,8', '')]),
  ('SISTEMAS DIGITAIS', 'Lab. de Eletrônica Digital (LED-2)', ['4T34', '5T56'], ['4T34'], [{'code': '5T56', 'data': br(d)} for d in labs], '58104', 2, {4}, 1, 54,
   [('Unid. 1', 'P1T', '9,3', 'Prova teórica 1'), ('Unid. 1', 'P1E', '7,8', 'Prova experimental 1'), ('Unid. 1', 'Nota', '8,3', ''),
    ('Unid. 2', 'P2T', '8,0', 'Prova teórica 2'), ('Unid. 2', 'P2E', '', 'Prova experimental 2'), ('Unid. 2', 'Nota', '', '')]),
  ('BANCO DE DADOS', 'Sala C.2.01 (Prédio C)', ['36M34'], ['36M34'], [], '58105', 2, {3, 6}, 0, 64,
   [('Unid. 1', 'P1', '9,2', 'Prova 1'), ('Unid. 1', 'Nota', '9,2', ''), ('Unid. 2', 'PF', '', 'Projeto final'), ('Unid. 2', 'Nota', '', '')]),
  ('PROBABILIDADE E ESTATÍSTICA', 'Sala I.2.15 (Prédio I)', ['24T12'], ['24T12'], [], '58106', 2, {2, 4}, 3, 64,
   [('Unid. 1', 'P1', '6,5', 'Prova 1'), ('Unid. 1', 'Nota', '6,5', ''), ('Unid. 2', 'P2', '', 'Prova 2'), ('Unid. 2', 'Nota', '', '')]),
]
CODS = {'ESTRUTURAS DE DADOS': 'ECO013', 'SINAIS E SISTEMAS': 'ELT021', 'CÁLCULO NUMÉRICO': 'MAT032', 'SISTEMAS DIGITAIS': 'ELT015', 'BANCO DE DADOS': 'ECO027', 'PROBABILIDADE E ESTATÍSTICA': 'MAT041'}
turmas, linhas_atual, hist_faltas = [], [], {}
for nome, local, hor, fixos, aulasData, idt, porDia, dias, nFaltasDias, ch, aval in T:
    ds = datas_semana(dias)
    if aulasData: ds = sorted(ds + [d for d in labs if d < HOJE])
    faltosos = set(random.sample(range(len(ds) - 1), nFaltasDias)) if nFaltasDias else set()
    if nome == 'SINAIS E SISTEMAS': faltosos.add(len(ds) - 1)   # falta recente (aparece em Novidades)
    regs = []
    for i, d in enumerate(ds):
        f = porDia if i in faltosos else 0
        regs.append({'data': br(d), 'sit': f'{f} Faltas' if f else 'Presente', 'faltas': f})
        hist_faltas[f'{idt}|{br(d)}'] = {'f': f, 'visto': '2026-11-27' if (f and i == len(ds) - 1) else None}
    reg = sum(porDia for _ in ds); falt = sum(r['faltas'] for r in regs)
    u = {c[0]: c[2] for c in aval if c[1] == 'Nota'}
    turmas.append({
        'nome': nome, 'local': local, 'horarios': hor, 'fixos': fixos, 'datas': [a['data'] for a in aulasData], 'aulasData': aulasData,
        'inicio': br(INI), 'fim': br(FIM), 'idTurma': idt, 'jsf': None, 'periodo': '2026.2',
        'freq': {'registros': regs, 'presencas': reg - falt, 'aulasRegistradas': reg, 'aulasCH': ch, 'pctMin': 75},
        'aval': {'avals': [], 'colunas': [{'grupo': g, 'h': h, 'v': v, 'title': t, 'vt': ''} for g, h, v, t in aval] + [{'grupo': '', 'h': 'Resultado', 'v': '', 'title': '', 'vt': ''}],
                 'infos': ['Média da unidade = média ponderada das avaliações da unidade. Média final = média aritmética das unidades.'] if nome == 'SISTEMAS DIGITAIS' else [], 'vazio': False},
    })
    linhas_atual.append([CODS[nome], nome, u.get('Unid. 1', ''), u.get('Unid. 2', ''), '', '', str(falt), 'MATRICULADO'])
notas.append({'titulo': '2026.2', 'headers': HDR, 'linhas': linhas_atual})

atividades = [
  {'data': '01/12/2026', 'hora': '23:59', 'disciplina': 'ESTRUTURAS DE DADOS', 'tipo': 'Tarefa', 'titulo': 'Lista 7 — Árvores AVL'},
  {'data': '02/12/2026', 'hora': '13:30', 'disciplina': 'SINAIS E SISTEMAS', 'tipo': 'Avaliação', 'titulo': 'P2 — Transformada de Laplace'},
  {'data': '04/12/2026', 'hora': '08:50', 'disciplina': 'BANCO DE DADOS', 'tipo': 'Tarefa', 'titulo': 'Entrega do projeto final'},
  {'data': '07/12/2026', 'hora': '13:30', 'disciplina': 'PROBABILIDADE E ESTATÍSTICA', 'tipo': 'Avaliação', 'titulo': 'P2'},
  {'data': '09/12/2026', 'hora': '10:10', 'disciplina': 'ESTRUTURAS DE DADOS', 'tipo': 'Avaliação', 'titulo': 'P2'},
  {'data': '10/12/2026', 'hora': '17:35', 'disciplina': 'SISTEMAS DIGITAIS', 'tipo': 'Avaliação', 'titulo': 'P2E — prova experimental'},
  {'data': '11/12/2026', 'hora': '23:59', 'disciplina': 'CÁLCULO NUMÉRICO', 'tipo': 'Questionário', 'titulo': 'Questionário 5 — EDOs'},
]
atualizacoes = [
  {'data': '28/11/2026', 'turma': 'SISTEMAS DIGITAIS', 'texto': 'Novo arquivo: Roteiro do Lab 8 — Máquinas de estados'},
  {'data': '27/11/2026', 'turma': 'ESTRUTURAS DE DADOS', 'texto': 'Notícia: a P2 foi remarcada para 09/12'},
  {'data': '26/11/2026', 'turma': 'CÁLCULO NUMÉRICO', 'texto': 'Nova tarefa: Questionário 5 — EDOs'},
  {'data': '24/11/2026', 'turma': 'BANCO DE DADOS', 'texto': 'Novo arquivo: Enunciado do projeto final'},
]
ML = ['Consultar Minhas Notas', 'Emitir Histórico', 'Emitir Atestado de Matrícula', 'Emitir Declaração de Vínculo', 'Consultar Índices Acadêmicos',
      'Consultar Estrutura Curricular', 'Comprovante de Matrícula', 'Matrícula On-Line', 'Ver Orientações de Matrícula', 'Trancamento de Matrícula',
      'Consultar Calendário Acadêmico', 'Atualizar Dados Pessoais', 'Solicitar Auxílio Estudantil', 'Consultar Bolsas Disponíveis',
      'Restaurante Universitário — Consultar Saldo', 'Biblioteca — Renovar Empréstimos', 'Biblioteca — Consultar Acervo', 'Avaliação Institucional',
      'Atividades Complementares — Registrar', 'Consultar Turmas Abertas', 'Estágio — Meus Estágios', 'Ouvidoria']
menu = [{'label': l, 'act': '#{demo.acao%d}' % i, 'hint': ''} for i, l in enumerate(ML)]

agora_iso = '2026-11-30T13:25:00.000Z'   # 10:25 em Brasília, 5 min antes do relógio dos prints
dados = {
  'versao': 2, 'atualizadoEm': agora_iso, 'periodo': '2026.2', 'turmas': turmas, 'atividades': atividades,
  'atualizacoes': atualizacoes, 'menu': menu, 'notas': notas, 'erros': [],
  'perfil': {'nome': 'MARINA COSTA RIBEIRO', 'matricula': MAT,
    'campos': [['Matrícula', MAT], ['Curso', 'ENGENHARIA DE COMPUTAÇÃO/IESTI - Itajubá - BACHARELADO - I'], ['Nível', 'GRADUAÇÃO'], ['Status', 'ATIVO'], ['Entrada', '2024.1']],
    'indices': [{'k': 'MC', 'v': '7,8213', 't': 'Média de Conclusão'}, {'k': 'IRA', 'v': '7,4120', 't': 'Índice de Rendimento Acadêmico'},
                {'k': 'IECH', 'v': '0,9600', 't': 'Índice de Eficiência em Carga Horária'}, {'k': 'IEPL', 'v': '1,0200', 't': 'Índice de Eficiência em Períodos Letivos'},
                {'k': 'IEA', 'v': '7,6584', 't': 'Índice de Eficiência Acadêmica'}],
    'integ': [['CH Obrigatória Pendente', 1792], ['CH Optativa Pendente', 128], ['CH Complementar Pendente', 60], ['CH Total Currículo', 3920]],
    'pctInteg': 52},
}
hist = {'inicio': '2026-08-10', 'faltas': hist_faltas, 'notas': {}}
for s in notas:
    for c in s['linhas']:
        for j, h in enumerate(HDR):
            if h in ('Unid. 1', 'Unid. 2', 'Rec.') and c[j]:
                hist['notas'][f"{s['titulo']}|{c[0]}|{h}"] = {'v': c[j], 'visto': None}
hist['notas']['2026.2|ECO013|Unid. 1'] = {'v': '8,7', 'visto': '2026-11-27'}
hist['notas']['2026.2|MAT032|Unid. 2'] = {'v': '8,8', 'visto': '2026-11-26'}
hist['notas']['2026.2|ELT021|Unid. 1'] = {'v': '4,0', 'visto': '2026-11-25'}

fav = lambda l: next(m['act'] for m in menu if m['label'].startswith(l))
pessoal = {'inicioV3': True, 'sim': {}, 'favs': [fav('Emitir Histórico'), fav('Restaurante'), fav('Emitir Atestado'), fav('Biblioteca — Renovar')],
  'anot': {'58104': 'Levar o kit FPGA no lab de quinta. P2E: máquinas de estados + VHDL.', '58101': 'P2 cai árvores AVL, árvores B e heaps.\nLista 7 vale 1 ponto extra na N2.'},
  'tarefas': [
    {'id': 't1', 'txt': 'Revisar Laplace para a P2', 'data': '2026-12-01', 'turma': 'SINAIS E SISTEMAS', 'feito': False},
    {'id': 't2', 'txt': 'Relatório do Lab 8', 'data': '2026-12-03', 'turma': 'SISTEMAS DIGITAIS', 'feito': False},
    {'id': 't3', 'txt': 'Renovar livros na biblioteca', 'data': '2026-12-05', 'turma': '', 'feito': False},
    {'id': 't4', 'txt': 'Lista 6 de Cálculo Numérico', 'data': '2026-11-27', 'turma': 'CÁLCULO NUMÉRICO', 'feito': True}]}
store = {
  'cfg': {'tema': 'claro', 'mediaAprov': 6, 'unidadesPadrao': 2, 'horasVer': 2, 'inicio': '', 'fim': '', 'autoAbrir': False, 'cacheMin': 600,
          'checarAtualizacao': False, 'aberturas': 12, 'ultimaVersao': '2.8.0', 'linkedinVisto': True},
  'ultimo': {'dados': dados}, f'hist:{MAT}': hist, f'pessoal:{MAT}': pessoal,
  f'curriculo:{MAT}': {'em': '2026-11-20T12:00:00.000Z', 'fonte': 'Consultar Estrutura Curricular', 'passos': [], 'comps': comps},
}
if __name__ == '__main__':
    print(json.dumps(store, ensure_ascii=False)[:300])
