/* Diabete melito tipo 2 — PCDT do DM2 (Portaria SCTIE/MS nº 13/2026). `pag` = página impressa do PCDT DM2. */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["hipertensao-diabetes"] = (window.GUIA_TOPICOS["hipertensao-diabetes"] || []).concat([
{
  id: "dm-rastreio", num: "24", titulo: "Rastreamento e diagnóstico do diabetes tipo 2", grupo: "dm", pag: 4,
  fonte: "PCDT DM2 2026 (itens 4 e 5; Quadros 1 a 4)",
  resumo: "Rastrear todos a partir de 35 anos e qualquer idade com sobrepeso + 1 fator de risco. Jejum normal: repetir em 3 anos; pré-diabetes: anual.",
  secoes: [
    { t: "box", v: "diag", titulo: "Quem rastrear", html: "<ul><li><b>Todos a partir dos 35 anos.</b></li><li>Qualquer idade com <b>sobrepeso ou obesidade + 1 ou mais fatores de risco</b> (lista abaixo).</li><li>Todas as <b>gestantes a partir da 24ª semana</b>.</li><li>Pessoas vivendo com HIV/aids, fibrose cística ou transplantadas.</li></ul><p>Método: <b>glicemia de jejum</b> (8 a 12 h sem calorias; normal &lt; 100 mg/dL), podendo incluir HbA1c conforme disponibilidade.</p>" },
    { t: "lista", titulo: "Quadro 1 — Fatores de risco", itens: [
      "Parente de 1º grau com diabetes; histórico de doença cardiovascular; sedentarismo",
      "Dislipidemia (HDL &lt; 35 ou triglicerídeos &gt; 250 mg/dL); hipertensão arterial",
      "Síndrome dos ovários policísticos; acantose nigricans; doença hepática esteatótica",
      "Pré-diabetes em exame anterior; diabetes gestacional ou bebê &gt; 4 kg",
      "Antipsicótico; apneia do sono; privação crônica de sono; trabalho noturno",
      "FINDRISC alto ou muito alto"
    ]},
    { t: "tabela", titulo: "FINDRISC (máximo 26 pontos)", head: ["Pontos", "Risco de desenvolver DM2"], rows: [
      ["&lt; 7", "Baixo"], ["7–11", "Levemente elevado"], ["12–14", "Moderado"], ["15–20", "Alto"], ["&gt; 20", "Muito alto"]
    ], nota: "Itens: idade, IMC, circunferência abdominal, alimentação, atividade física, história familiar e pressão arterial. O questionário está na Linha de Cuidado do DM2 no adulto (Ministério da Saúde)." },
    { t: "tabela", titulo: "Depois do rastreio", head: ["Resultado", "Conduta"], rows: [
      ["Jejum normal", "Repetir em <b>3 anos</b>; com ≥ 3 fatores de risco, <b>anual</b>"],
      ["Pré-diabetes", "Orientar mudança de modo de vida e <b>reavaliar anualmente</b>"],
      ["Alterado", "Confirmar pela <a href=\"#/hipertensao-diabetes/calc-glicemia\">calculadora de diagnóstico</a> (Quadro 4)"]
    ]},
    { t: "lista", titulo: "Quadro 2 — Quando suspeitar de hiperglicemia", itens: [
      "<b>Clássicos:</b> poliúria, polidipsia, perda de peso sem intenção",
      "Outros: polifagia, visão turva, fadiga, infecções de repetição (candidíase, ITU), cicatrização lenta, prurido, formigamento nos pés",
      "Complicações já presentes: doença cardiovascular, neuropatia, retinopatia, doença renal"
    ]},
    { t: "box", v: "alerta", titulo: "Quadro 3 — Quando a HbA1c engana", html: "<p>Anemia aguda, hemoglobinopatias e variantes, transfusão, deficiência de G6PD, alfaepoetina, <b>antirretrovirais</b> (ITRN e inibidores de protease), insuficiência renal crônica e hemodiálise, 2º e 3º trimestres da gestação e puerpério. Nesses casos, preferir glicemia.</p>" },
    { t: "box", v: "info", titulo: "Crianças e adolescentes", html: "<p>Suspeitar com sobrepeso (IMC ≥ P85) ou obesidade (≥ P95) + pelo menos um: diabetes materno, DM2 em parente de 1º ou 2º grau, acantose nigricans, hipertensão, dislipidemia, SOP, baixo peso ao nascer — em especial a partir de 10 anos ou da puberdade. Mesmos critérios laboratoriais do adulto. Dúvida entre DM1 e DM2 → endocrinologista.</p>" }
  ]
},
{
  id: "dm-metas", num: "25", titulo: "Metas glicêmicas (Quadro 6)", grupo: "dm", pag: 13,
  fonte: "PCDT DM2 2026 (item 7; Quadro 6)",
  resumo: "Adulto: HbA1c < 7%. Idoso saudável < 7,5%; comprometido < 8%; muito comprometido: evitar sintomas. Criança < 7%.",
  secoes: [
    { t: "tabela", titulo: "Quadro 6 — Metas no tratamento do DM2", head: ["Exame", "Adulto com DM2", "Idoso saudável", "Idoso comprometido", "Idoso muito comprometido", "Criança e adolescente"], rows: [
      ["HbA1c (%)", "&lt; 7,0", "&lt; 7,5", "&lt; 8,0", "Evitar sintomas de hiper ou hipoglicemia", "&lt; 7,0"],
      ["Glicemia de jejum (mg/dL)", "80–130", "80–130", "90–150", "100–180", "70–130"],
      ["2 h pós-prandial (mg/dL)", "&lt; 180", "&lt; 180", "&lt; 180", "—", "&lt; 180"],
      ["Ao deitar (mg/dL)", "90–150", "90–150", "100–180", "110–200", "90–150"]
    ]},
    { t: "tabela", titulo: "Quem é cada idoso", head: ["Categoria", "Perfil"], rows: [
      ["Saudável", "Poucas comorbidades, estado funcional e cognitivo preservados"],
      ["Comprometido", "Múltiplas comorbidades, comprometimento funcional leve a moderado, cognitivo moderado"],
      ["Muito comprometido", "Doença terminal (câncer metastático, IC classe IV, doença pulmonar com oxigênio, diálise); comprometimento funcional e cognitivo grave"]
    ]},
    { t: "box", v: "alerta", titulo: "Idoso: HbA1c baixa demais também é risco", html: "<p>O PCDT cita que valores de HbA1c &lt; 7,0% em idosos se associaram a maior mortalidade. Individualizar e evitar hipoglicemia.</p>" }
  ]
},
{
  id: "dm-tratamento", num: "26", titulo: "Tratamento: metformina, sulfonilureia e dapagliflozina", grupo: "dm", pag: 20,
  fonte: "PCDT DM2 2026 (itens 8.1 a 8.3; Figura 2; Quadro 15)",
  resumo: "Metformina desde o diagnóstico; reavaliar em 3–6 meses. HbA1c > 7,5% no diagnóstico: pode começar combinado. 2ª linha: sulfonilureia, dapagliflozina (com critério) ou insulina.",
  secoes: [
    { t: "fluxo", titulo: "Figura 2 — Sequência do tratamento (≥ 18 anos)", passos: [
      { pergunta: "HbA1c &gt; 9%, jejum ≥ 300 mg/dL, sintomas de hiperglicemia aguda (polidipsia, poliúria, perda de peso) ou intercorrência/internação?", sim: { tipo: "alerta", html: "<b>Iniciar insulina</b> (nota b da Figura 2). Os orais podem ser mantidos, sobretudo a metformina." } },
      { pergunta: "Diagnóstico há menos de 3 meses e sem fator de risco?", sim: { tipo: "talvez", html: "Começar só com <b>mudança de modo de vida</b>; sem meta → metformina + modo de vida." }, nao: { tipo: "atb", html: "Diagnóstico há 3 meses ou mais, ou com fator de risco (IMC ≥ 30, sedentarismo, familiar com DM, DMG/bebê ≥ 4 kg, PA ≥ 140/90, HDL ≤ 35 ou TG ≥ 250, SOP, resistência insulínica, DCV): <b>metformina + modo de vida</b>." } },
      { pergunta: "Atingiu a meta e tolerou a metformina?", sim: { tipo: "nao-atb", html: "Monitorar." }, nao: { tipo: "atb", html: "<b>Adicionar sulfonilureia</b> (no idoso, gliclazida em vez de glibenclamida)." } },
      { pergunta: "Atingiu a meta e tolerou a sulfonilureia?", sim: { tipo: "nao-atb", html: "Monitorar." }, nao: { tipo: "atb", html: "Tem critério para dapagliflozina? <b>Sim → adicionar dapagliflozina</b> (sem meta depois → insulina). <b>Não → insulinoterapia.</b>" } }
    ], nota: "Avaliar a glicemia em no máximo 3 a 6 meses (texto) — a nota c da figura diz 2 a 6 meses. Meta: HbA1c &lt; 7% (idoso 7,5–8%). Com HbA1c &gt; 7,5% ao diagnóstico, o texto admite começar com combinação. Atrasar a intensificação (inércia terapêutica) favorece complicações." },
    { t: "tabela", titulo: "Quadro 15 — Antidiabéticos orais do SUS", head: ["Medicamento", "Dose habitual", "Máxima/dia", "Tomadas"], rows: [
      ["<b>Metformina</b> 500 e 850 mg", "500 ou 850 mg", "2.550 mg", "2–3"],
      ["<b>Glibenclamida</b> 5 mg", "5 mg", "20 mg", "1–2"],
      ["<b>Gliclazida MR</b> 30 e 60 mg (e 80 mg)", "30 ou 60 mg", "120 mg", "1"],
      ["<b>Dapagliflozina</b> 10 mg", "10 mg", "10 mg", "1"]
    ], nota: "Metformina 500 mg de ação prolongada: <b>Farmácia Popular</b>. Não incorporados ao SUS: acarbose, inibidores da DPP-4, agonistas do GLP-1, meglitinidas e glitazonas." },
    { t: "box", v: "trat", titulo: "Metformina — como orientar", html: "<ul><li>Começar com <b>500 ou 850 mg 1×/dia</b>, durante ou após a refeição (café ou jantar).</li><li>Sem efeito adverso em <b>5 a 7 dias</b>: 2×/dia. Máximo 850 mg no café, almoço e jantar (2.550 mg).</li><li>Sintomas gastrointestinais: reduzir e tentar subir de novo em 3–6 meses; versão prolongada é mais tolerada.</li><li>Efeitos: diarreia, náusea, gosto metálico, distensão; <b>deficiência de B12</b>; acidose lática (rara).</li><li><b>TFG 30–45: até 1 g/dia. TFG &lt; 30: suspender.</b></li><li>Contraindicada: gestação, amamentação, insuficiência hepática descompensada, insuficiência cardíaca ou pulmonar, infecção grave/sepse, alcoolismo, peri-operatório e exame com contraste. Manter ao iniciar insulina.</li><li>Idoso com emagrecimento progressivo e intolerância: considerar versão prolongada ou desprescrever.</li></ul>" },
    { t: "box", v: "trat", titulo: "Sulfonilureias", html: "<ul><li>Gliclazida MR (1×/dia) e glibenclamida têm eficácia parecida; <b>gliclazida causa menos hipoglicemia</b> — preferir com hipoglicemia prévia e em idosos.</li><li><b>Glibenclamida não é recomendada a partir de 60 anos.</b></li><li>Ganho de peso e hipoglicemia.</li><li>Contraindicadas: TFG &lt; 30 (gliclazida MR só com muita cautela e dose reduzida), gestação, amamentação, insuficiência hepática, infecção grave, deficiência grave de insulina.</li><li>Com insulina bolus geralmente não trazem benefício; manter só com insulina basal.</li></ul>" },
    { t: "box", v: "diag", titulo: "Dapagliflozina 10 mg — critérios do PCDT", html: "<p>Pessoa na <b>2ª intensificação</b> e:</p><ul><li><b>≥ 40 anos com doença cardiovascular estabelecida</b>; ou</li><li><b>Homem ≥ 55 anos ou mulher ≥ 60 anos</b> com hipertensão, dislipidemia ou tabagismo (⚠️ a nota g da Figura 2 diz homem ≥ <b>65</b> anos).</li></ul><p>DCV estabelecida: infarto, revascularização ou angioplastia coronária prévias, angina, AVC isquêmico ou AIT prévios, insuficiência cardíaca com FE &lt; 40%.</p><p>Não iniciar com <b>TFG &lt; 25</b>. Contraindicada na gestação e amamentação. Orientar: <b>infecção genital e urinária</b>, cetoacidose euglicêmica, gangrena de Fournier, desidratação.</p>" }
  ]
},
{
  id: "dm-insulina", num: "27", titulo: "Insulina no DM2: quando e como iniciar", grupo: "dm", pag: 26,
  fonte: "PCDT DM2 2026 (itens 8.3.4 e 8.8; Quadros 7, 8 e 15)",
  resumo: "Basal 0,1–0,2 U/kg à noite (NPH antes da ceia), titular 2 U a cada 3 dias pela glicemia de jejum. Bolus 3–4 U antes da refeição se hiperglicemia pós-prandial.",
  secoes: [
    { t: "lista", titulo: "Quando indicar", itens: [
      "HbA1c &gt; 9% ou glicemia de jejum ≥ 300 mg/dL",
      "Sintomas de hiperglicemia acentuada (poliúria, polidipsia, perda de peso)",
      "Intercorrências (infecção grave, cirurgia, internação), gestação",
      "Falta de controle com os orais na 2ª intensificação"
    ]},
    { t: "tabela", titulo: "Doses do Quadro 15", head: ["Insulina", "Início", "Ajuste / máximo", "Quando"], rows: [
      ["<b>NPH</b>", "0,1–0,2 U/kg/dia (obeso com resistência: 0,5–0,75)", "+2 U a cada 3 dias até a meta de jejum; manutenção 0,3–0,5 U/kg; máx. 0,5 U/kg/dia (até 0,75 na resistência)", "1–2×/dia; começar <b>à noite, antes da ceia</b>"],
      ["<b>Regular</b> ou análoga rápida", "3–4 U", "+1 U duas vezes por semana; &gt; 50% da dose total diária", "Antes das refeições principais"],
      ["<b>Análoga prolongada</b>", "0,1–0,2 U/kg/dia", "Igual à NPH; degludeca ajusta semanalmente", "1×/dia (glargina U100 no mesmo horário; U300 ± 3 h; degludeca ± 8 h)"]
    ], nota: "Jejum na meta e hiperglicemia ao longo do dia: dose de NPH pela manhã. Hiperglicemia pós-prandial: insulina rápida antes das refeições. Manter metformina." },
    { t: "box", v: "info", titulo: "Técnica, conservação e hipoglicemia", html: "<p>Passo a passo de caneta, agulhas, rodízio, conservação e a calculadora de dose estão no guia <a href=\"#/insulinoterapia\">Insulinoterapia</a>: <a href=\"#/insulinoterapia/insulina-dm2\">insulina no DM2</a>, <a href=\"#/insulinoterapia/analogos-dm2\">análogas</a>, <a href=\"#/insulinoterapia/caneta-passo-a-passo\">caneta passo a passo</a>, <a href=\"#/insulinoterapia/calc-insulina\">calculadora</a> e <a href=\"#/insulinoterapia/transicao-glargina\">transição para glargina</a>.</p>" },
    { t: "box", v: "alerta", titulo: "Automonitorização", html: "<p>A glicemia capilar em casa é indicada para quem <b>usa insulina</b>. Estudos não mostram benefício significativo para quem usa só antidiabéticos orais não insulinotrópicos.</p>" }
  ]
},
{
  id: "dm-hipoglicemia", num: "28", titulo: "Hipoglicemia: reconhecer e tratar (regra dos 15)", grupo: "dm", pag: 31,
  fonte: "PCDT DM2 2026 (item 8.4; Quadros 9 e 10)",
  resumo: "< 70 mg/dL. Nível 1: 15 g de carboidrato, repetir em 15 min. Nível 2 (< 54): 30 g. Nível 3 (confusão, coma): emergência.",
  secoes: [
    { t: "duas", titulo: "Quadro 9 — Sinais e sintomas", a: { tipo: "talvez", rotulo: "Autonômicos (alerta)", passos: ["Sudorese", "Tremor", "Palpitação, taquicardia", "Ansiedade", "Fome", "Palidez", "PA elevada, midríase"] },
      b: { tipo: "alerta", rotulo: "Neuroglicopênicos (cérebro)", passos: ["Fraqueza, sonolência", "Dificuldade para pensar e falar", "Irritabilidade, tontura, parestesia", "Déficit focal transitório, confusão", "Convulsão, coma"] } },
    { t: "tabela", titulo: "Quadro 10 — Níveis e conduta", head: ["Nível", "Glicemia", "O que fazer"], rows: [
      ["<b>1 — Alerta</b>", "≥ 54 e &lt; 70", "<b>15 g</b> de carboidrato rápido: 1 colher de sopa de açúcar ou mel, 150 mL de suco de laranja ou refrigerante comum, 1 fruta (banana, pera, maçã) ou 4 bolachas maisena. Medir após <b>15 min</b>; se não normalizou, repetir 15 g"],
      ["<b>2 — Clinicamente importante</b>", "&lt; 54", "Consciente: <b>30 g</b> de carboidrato rápido (mel, açúcar, gel). Intervenção imediata"],
      ["<b>3 — Emergência</b>", "Qualquer valor", "Confusão grave ou coma, precisa de ajuda de outra pessoa: <b>atendimento de emergência</b> (SAMU). Não dar nada pela boca a quem não engole"]
    ], nota: "Evitar alimentos com gordura (chocolate) no tratamento: atrasam a subida. Controlar a quantidade para não causar hiperglicemia depois." },
    { t: "box", v: "info", titulo: "Prevenção", html: "<ul><li>Causas: dose excessiva de insulina ou sulfonilureia, pular refeição, exercício a mais, álcool.</li><li><b>Lanche antes de dormir</b> com carboidrato, proteína e gordura (por ex., copo de leite) previne a hipoglicemia noturna.</li><li>Idosos têm mais risco (insulina, rim, cognição); hipoglicemia grave se associa a demência — ajustar metas.</li><li>Hipoglicemia sem sintomas de alerta (episódios repetidos): é reversível evitando novas hipoglicemias.</li></ul><p>Mais detalhes no guia <a href=\"#/insulinoterapia/hipoglicemia\">Insulinoterapia → Hipoglicemia</a>.</p>" }
  ]
},
{
  id: "dm-rins", num: "29", titulo: "Rins: rastreio da doença renal do diabetes e remédios por TFG", grupo: "complicacoes", pag: 33,
  fonte: "PCDT DM2 2026 (item 8.5; Quadro 11)",
  resumo: "Albumina/creatinina na urina + TFG (CKD-EPI) ao diagnóstico e 1 a 4×/ano. Metformina ≤ 1 g com TFG 30–44; evitar < 30. Dapagliflozina só inicia com TFG > 25.",
  secoes: [
    { t: "box", v: "diag", titulo: "Rastreio", html: "<p><b>Relação albumina/creatinina (RAC)</b> em amostra de urina + <b>TFG estimada</b> pela creatinina (CKD-EPI), <b>no diagnóstico do DM2</b> e repetida 1 a 4 vezes ao ano conforme o risco. Calculadoras em sbn.org.br e kidney.org.</p><p>Tratamento: controlar glicemia e PA, dislipidemia, albuminúria e parar de fumar.</p>" },
    { t: "tabela", titulo: "Quadro 11 — Antidiabéticos conforme a função renal", head: ["TFG (mL/min/1,73 m²)", "Metformina", "Controle adicional"], rows: [
      ["&gt; 60 com RAC &gt; 30", "Usar (meta HbA1c 7–7,9%)", "Insulina, gliclazida MR"],
      ["59–45", "Usar (meta HbA1c 7–7,9%)", "Insulina, gliclazida MR"],
      ["44–30", "<b>Reduzir para ≤ 1 g/dia</b>", "Insulina; gliclazida MR pode ser considerada"],
      ["29–20", "<b>Evitar</b>", "Insulina; gliclazida MR com cautela"],
      ["&lt; 20", "<b>Evitar</b>", "<b>Só insulina</b>; evitar sulfonilureias"]
    ], nota: "iSGLT2 (dapagliflozina) recomendado em todas as faixas conforme critérios do PCDT, iniciando só com TFG &gt; 25. <b>Queda da TFG &gt; 30%: suspender e investigar estenose de artéria renal.</b> Reduzir gliclazida MR com TFG &lt; 30." },
    { t: "box", v: "alerta", titulo: "Encaminhar", html: "<ul><li><b>TFG &lt; 25 (estágios 4 e 5): endocrinologista + nefrologista.</b> Suspender metformina, sulfonilureia e dapagliflozina e manter só insulina até a consulta.</li><li><b>Nefrologista:</b> macroalbuminúria; perda &gt; 5 mL/min em 6 meses com TFG &lt; 60 (confirmada em 2 exames); suspeita de outra causa de nefropatia.</li></ul>" }
  ]
},
{
  id: "dm-pe", num: "30", titulo: "Pé diabético: exame, risco e autocuidado", grupo: "complicacoes", pag: 36,
  fonte: "PCDT DM2 2026 (item 8.5; Material Suplementar E, Quadro S1 — IWGDF 2023)",
  resumo: "Examinar os pés no diagnóstico e pelo menos 1×/ano. Monofilamento 10 g + 2º teste (de preferência diapasão). Classificar o risco IWGDF e definir o retorno.",
  secoes: [
    { t: "lista", titulo: "Exame do pé (rotina sistemática)", numerada: true, itens: [
      "Anamnese: úlcera ou amputação prévia, dor, claudicação, sintomas neuropáticos;",
      "Pele: ressecamento, fissuras, calos, micoses, unhas, lesões entre os dedos;",
      "Musculoesquelético: deformidades (dedos em garra, hálux valgo, Charcot), calçado;",
      "Vascular: pulsos pedioso e tibial posterior, temperatura, enchimento; <b>índice tornozelo-braquial</b> se disponível;",
      "Neurológico (perda da sensibilidade protetora): <b>monofilamento de 10 g</b> + pelo menos mais um teste — <b>diapasão de 128 Hz</b> (preferencial), picada ou reflexo aquileu."
    ]},
    { t: "tabela", titulo: "Quadro S1 — Risco de úlcera (IWGDF)", head: ["Categoria", "Risco", "Características", "Reavaliar"], rows: [
      ["0", "Muito baixo", "Sem perda de sensibilidade (PSP) e sem doença arterial (DAP)", "1×/ano"],
      ["1", "Baixo", "PSP ou DAP", "6–12 meses"],
      ["2", "Moderado", "PSP + DAP, ou PSP + deformidade, ou DAP + deformidade", "3–6 meses"],
      ["3", "Alto", "PSP ou DAP + úlcera prévia, amputação ou doença renal terminal", "1–3 meses"]
    ], nota: "<a href=\"#/hipertensao-diabetes/calc-pe\">Calcular a categoria</a>. Intervalos baseados em opinião de especialistas. Úlcera: escore SINBAD para gravidade; WIfI para risco de amputação." },
    { t: "box", v: "trat", titulo: "Orientar o autocuidado", html: "<ul><li><b>Olhar os pés todos os dias</b> (espelho ou ajuda) e o interior do calçado antes de calçar.</li><li>Lavar regularmente e <b>secar bem entre os dedos</b>.</li><li>Cortar as unhas retas, sem tirar cutícula nem calos por conta própria.</li><li><b>Nunca andar descalço</b>; usar sempre calçado adequado.</li></ul>" },
    { t: "box", v: "alerta", titulo: "Para onde mandar", html: "<ul><li><b>Urgência imediata:</b> úlcera infectada, infecção se espalhando, isquemia crítica, gangrena, suspeita de <b>Charcot agudo</b> (pé quente, vermelho, inchado sem explicação). Isquemia aguda: dor em repouso, palidez, sem pulso, membro frio, perda de força ou sensibilidade.</li><li><b>Nível mais complexo:</b> deformidade importante, pulsos ausentes, suspeita de isquemia; úlcera quando a UBS não tem profissional ou material.</li><li><b>Cirurgia vascular ambulatorial:</b> dor crônica em repouso, úlcera arterial; claudicação que limita a vida apesar de 6 meses de tratamento.</li></ul>" }
  ]
},
{
  id: "dm-neuro-retina", num: "31", titulo: "Neuropatia e retinopatia diabéticas", grupo: "complicacoes", pag: 34,
  fonte: "PCDT DM2 2026 (item 8.5; Quadros 12, 13 e 14; Quadro 17)",
  resumo: "Neuropatia: pesquisar no diagnóstico e anualmente (biotesiômetro e térmica; ECN confirma). Retinopatia: fundo de olho com pupila dilatada no diagnóstico e anual.",
  secoes: [
    { t: "box", v: "diag", titulo: "Neuropatia periférica", html: "<ul><li>Pesquisar <b>no diagnóstico</b> e, se negativo, <b>anualmente</b>.</li><li>Diagnóstico clínico: 2 ou mais testes ou sinais alterados, depois de excluir outras causas (falta de B12 — atenção à metformina —, álcool, hipotireoidismo, túnel do carpo, excesso de B6, tóxicos).</li><li>Rastreio: biotesiômetro e sensibilidade térmica. Confirmação: <a href=\"#/hipertensao-diabetes/calc-ecn\">Escore de Comprometimento Neuropático</a>.</li><li>Dor: controle glicêmico; analgésico não opioide; tricíclico ou anticonvulsivante conforme o PCDT de Dor Crônica.</li></ul>" },
    { t: "tabela", titulo: "Quadro 12 — Tipos de neuropatia", head: ["Grupo", "Formas"], rows: [
      ["Difusas", "Polineuropatia sensitivo-motora (fibras finas, grossas ou mistas — mais comum); autonômica (cardiovascular, geniturinária, gastrointestinal, sudomotora, metabólica); atípicas (caquexia diabética, induzida pelo tratamento)"],
      ["Focais", "Mononeuropatias (múltipla, túnel do carpo e do tarso, fibular — “pé caído”, meralgia parestésica, ocular); radiculoneuropatias (torácica, lombar, amiotrofia)"]
    ]},
    { t: "tabela", titulo: "Quadro 14 — Retinopatia diabética", head: ["Classe", "Achados"], rows: [
      ["Sem retinopatia", "Normal"], ["Não proliferativa leve", "Só microaneurismas"],
      ["Não proliferativa moderada", "Microaneurismas e outras alterações sem critério de grave"],
      ["Não proliferativa grave", "Qualquer um: hemorragias nos 4 quadrantes; dilatação venosa em ≥ 2 quadrantes; alterações vasculares intrarretinianas em ≥ 1 quadrante"],
      ["Não proliferativa muito grave", "Duas das três alterações da forma grave"],
      ["<b>Proliferativa</b>", "Neovasos no disco ou na retina; hemorragia vítrea"]
    ], nota: "Exame inicial <b>com pupila dilatada</b>: retinografia ou mapeamento de retina + biomicroscopia de fundo. Sem retinopatia ou leve: <b>anual</b>; moderada ou grave: mais frequente. Telerretinografia amplia o acesso. Gestante ou planejando gravidez com diabetes: aconselhar e encaminhar ao oftalmologista." },
    { t: "box", v: "alerta", titulo: "Oftalmologista", html: "<p><b>Imediato:</b> perda súbita de visão, hemorragia pré-retiniana ou vítrea, sinais de descolamento (luzes piscando, muitos “mosquinhas” de repente, sombra ou cortina no campo visual). <b>Considerar:</b> retinopatia proliferativa ou pré-proliferativa grave, suspeita de maculopatia.</p>" }
  ]
},
{
  id: "dm-especiais", num: "32", titulo: "Gestante, criança e idoso com DM2", grupo: "dm", pag: 21,
  fonte: "PCDT DM2 2026 (itens 8.2, 8.11.1 e 8.11.2)",
  resumo: "Gestante: trocar os orais por insulina. Criança estável com HbA1c < 8,5%: metformina; ≥ 250 mg/dL e HbA1c ≥ 8,5% com sintomas: insulina + metformina. Idoso: simplificar.",
  secoes: [
    { t: "box", v: "alerta", titulo: "Gestante com DM2 prévio", html: "<p>Interromper os antidiabéticos não insulínicos <b>antes ou logo no início da gestação</b>, garantindo a <b>troca imediata por insulina</b>. Buscar glicemia segura antes da concepção para reduzir malformação, prematuridade e UTI neonatal. Metformina, sulfonilureias e dapagliflozina são contraindicadas na gestação e na amamentação.</p>" },
    { t: "tabela", titulo: "Criança e adolescente", head: ["Situação", "Tratamento"], rows: [
      ["Diagnóstico incidental ou estável, <b>HbA1c &lt; 8,5%</b>, sem sintomas", "<b>Metformina</b> (função renal normal)"],
      ["<b>Glicemia ≥ 250 e HbA1c ≥ 8,5%</b>, sem acidose, com poliúria, polidipsia, noctúria ou perda de peso", "<b>Insulina de ação prolongada</b> enquanto a metformina é iniciada e titulada"],
      ["Na meta com insulina + metformina", "Reduzir a insulina em 2 a 6 semanas (10–30% a cada poucos dias)"]
    ]},
    { t: "box", v: "info", titulo: "Idoso", html: "<ul><li>Com perda funcional, déficit cognitivo, multimorbidade, polifarmácia, sarcopenia ou fragilidade: mais risco de hipoglicemia — <b>terapias de menor risco e esquemas simples</b>.</li><li>Avaliar se consegue tomar os remédios, se come com regularidade, se usa o glicosímetro e a função renal.</li><li>Metformina continua 1ª escolha; sulfonilureia: preferir <b>gliclazida</b>.</li><li>Baixo peso com hiperglicemia que compromete a nutrição: insulina basal com cautela.</li></ul>" }
  ]
},
{
  id: "dm-acompanhamento", num: "33", titulo: "Acompanhamento, exames e encaminhamento do DM2", grupo: "dm", pag: 42,
  fonte: "PCDT DM2 2026 (itens 9 a 12; Quadros 16 e 17)",
  resumo: "Peso e PA em toda consulta; glicemia + HbA1c a cada 6 meses (3 se fora da meta); pés, lipídios, rins, fundo de olho e risco CV anuais.",
  secoes: [
    { t: "tabela", titulo: "Quadro 16 — Periodicidade", head: ["Avaliação", "Quando"], rows: [
      ["Peso; pressão arterial", "Toda consulta"],
      ["Glicemia de jejum e HbA1c", "Ao diagnóstico e <b>a cada 6 meses</b> (a cada 3 meses se fora da meta)"],
      ["Exame dos pés", "Ao diagnóstico e anualmente (ou conforme risco IWGDF)"],
      ["Lipídios (CT, TG, HDL, LDL)", "Ao diagnóstico e anualmente"],
      ["Creatinina + albuminúria", "Ao diagnóstico e anualmente"],
      ["Fundo de olho", "Ao diagnóstico e anualmente"],
      ["Risco cardiovascular", "Anualmente"]
    ], nota: "Avaliações podem ser antecipadas conforme a necessidade." },
    { t: "box", v: "info", titulo: "Adesão", html: "<p>A <b>principal causa de descompensação do DM2 é a má adesão</b>. Educação em saúde, cuidado farmacêutico na dispensação (como usar, interações, efeitos adversos), Academia da Saúde e plano de cuidado conjunto com a atenção especializada — a APS continua coordenando o cuidado.</p>" },
    { t: "tabela", titulo: "Quadro 17 — Encaminhamentos", head: ["Especialidade", "Quando"], rows: [
      ["Endocrinologia", "Sem controle com insulina basal ≥ <b>0,75 U/kg/dia</b> e boa adesão, com hipoglicemias (esquemas complexos, bolus); complicações (fundo de olho alterado, albuminúria, sensibilidade diminuída nos pés)"],
      ["Endocrinologia + nefrologia", "<b>TFG &lt; 25</b>: suspender metformina, secretagogos e dapagliflozina; só insulina até a consulta"],
      ["Nefrologia", "Macroalbuminúria; perda &gt; 5 mL/min em 6 meses com TFG &lt; 60 (2 exames); suspeita de outra causa"],
      ["Neurologia", "Polineuropatia progressiva ou refratária ao tratamento otimizado; sintomas atípicos ou sem causa definida"],
      ["Cirurgia vascular", "<b>Urgência:</b> isquemia aguda. Ambulatório: dor em repouso, úlcera arterial, claudicação limitante após 6 meses"],
      ["Oftalmologia", "<b>Imediato:</b> perda súbita de visão, hemorragia, descolamento. Retinopatia proliferativa/grave, maculopatia"],
      ["Cardiologia", "Angina CCS &gt; 1, equivalente anginoso ou ECG sugestivo de isquemia (pedir antes ecocardiograma e teste funcional), entre outros"]
    ]},
    { t: "lista", titulo: "O que escrever no encaminhamento", itens: [
      "Sinais e sintomas; HbA1c com a data; hipoglicemias",
      "Creatinina e TFG; lipidograma; risco cardiovascular (HEARTS)",
      "Doses de insulina e outros medicamentos; peso",
      "Número da teleconsultoria, se houver"
    ]}
  ]
},
{
  id: "divergencias", num: "34", titulo: "Divergências e pontos de atenção nas fontes", grupo: "fontes", pag: 1,
  fonte: "Comparação interna dos PCDT HAS 2025 e DM2 2026 e com o guia Insulinoterapia",
  resumo: "Onde o próprio documento oficial se contradiz ou diverge de outras fontes — o guia mostra os dois lados, sem resolver por conta própria.",
  secoes: [
    { t: "tabela", titulo: "PCDT da Hipertensão Arterial (2025)", head: ["Tema", "Uma parte diz", "Outra parte diz"], rows: [
      ["Duração da MRPA", "5 dias, 2×/dia (item 7.a.v)", "3 a 7 dias, 2 ocasiões × 2 medidas (Material Suplementar 2)"],
      ["Urgência hipertensiva", "Observar no próprio serviço e liberar (item 10.c.iv)", "Encaminhar no mesmo dia ao serviço de urgência (item 13)"],
      ["Emergência hipertensiva", "“Usualmente com risco de vida”", "Trecho da definição fala em “sem risco iminente de morte”"],
      ["Limite de PAD", "Crise: PAD ≥ 120", "Grau 3: PAD ≥ 110"],
      ["Hidralazina na gestante", "Repetir “a cada 20 a 30 min” (texto)", "“A cada 20 min” (Quadro 17)"],
      ["Quadro 15", "Título: “eventos adversos”", "Conteúdo: emergências hipertensivas"],
      ["Retorno no grau 1 de risco alto", "A cada 6 meses (Figura 1)", "Demais grupos: 3–6 meses; monitoramento “trimestral, idealmente 3–6 meses”"],
      ["Diltiazem", "Aparece em legenda", "Não está na lista de medicamentos do SUS do PCDT"],
      ["Meta de PA", "&lt; 130/80 (nota da Figura 1)", "&lt; 140/90 como meta inicial para todos (texto)"],
      ["Nomenclatura", "PCDT: normal alta 130–139/85–89", "Diretriz Brasileira SBC 2025 usa outra nomenclatura (“pré-hipertensão”) — não conferida neste guia"]
    ]},
    { t: "tabela", titulo: "PCDT do Diabete Melito tipo 2 (2026)", head: ["Tema", "Uma parte diz", "Outra parte diz"], rows: [
      ["Pré-diabetes no jejum", "101–125 mg/dL (item 4)", "100–125 mg/dL (Quadro 4)"],
      ["Meta do idoso", "≥ 60 anos: HbA1c 7,5–8,0% (texto)", "Quadro 6: saudável &lt; 7,5; comprometido &lt; 8,0; muito comprometido: evitar sintomas"],
      ["Dapagliflozina — idade do homem", "≥ 55 anos (itens 6 e 8.3.3)", "≥ 65 anos (nota g da Figura 2)"],
      ["Reavaliar a glicemia", "Após 3 a 6 meses no máximo (item 8.3)", "Após 2 a 6 meses no máximo (nota c da Figura 2)"],
      ["Início da metformina", "Aumentar após 5–7 dias (item 8.3.1)", "850 mg 1×/dia, aumentar após 2 semanas (nota da Figura 2)"],
      ["Sulfonilureias no idoso", "Evitar as de ação curta", "Trecho diz que as de ação curta são preferidas; glibenclamida não recomendada ≥ 60 anos"],
      ["Titulação do bolus", "Pela glicemia pós-prandial (Quadro 15, coluna de dose)", "Nota d: até glicemia <b>pré-prandial</b> 90–180"],
      ["ECN — dor superficial", "Quadro 13: “Ausente 0 / Presente 1”", "Nos demais itens e no NDS original, a alteração (ausência) é que pontua. A calculadora usa “preservada 0 / alterada 1”"],
      ["Portarias das análogas", "Texto: “SECTICS 948/2025 e 949/2025”", "Apêndice: Portarias SECTICS nº 58 e 59, de 28/11/2024 (948/949 parecem ser números de relatório)"],
      ["CKD-EPI", "Fórmula mostrada inclui fator raça", "O guia Insulinoterapia cita a CKD-EPI 2021 (sem raça)"]
    ]},
    { t: "box", v: "info", titulo: "Correção no guia Insulinoterapia", html: "<p>A linha de HbA1c da tabela de metas glicêmicas do guia <a href=\"#/insulinoterapia/metas-glicemicas\">Insulinoterapia</a> estava deslocada uma coluna. Foi corrigida conforme o Quadro 6 do PCDT DM2 2026: adulto &lt; 7,0; idoso saudável &lt; 7,5; comprometido &lt; 8,0; muito comprometido: evitar sintomas; criança &lt; 7,0.</p>" },
    { t: "box", v: "alerta", titulo: "Notificação", html: "<p>Hipertensão e diabetes <b>não são agravos de notificação compulsória</b> (não há ficha do Sinan). O registro é feito no prontuário (e-SUS APS) e acompanhado pelos indicadores da APS.</p>" }
  ]
},
{
  id: "fichas-links", num: "35", titulo: "Documentos oficiais e links", grupo: "fontes", pag: 1,
  fonte: "Ministério da Saúde · Conitec · OPAS",
  resumo: "PCDT da Hipertensão Arterial 2025, PCDT do DM2 2026, mapas para imprimir e calculadora HEARTS.",
  secoes: [
    { t: "fichas", titulo: "Para baixar", guia: "hipertensao-diabetes" },
    { t: "links", titulo: "Fontes oficiais", itens: [
      { titulo: "PCDT Hipertensão Arterial Sistêmica — Conitec", desc: "Portaria SECTICS/MS nº 49/2025.", url: "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt-hipertensao-arterial-sistemica.pdf/@@download/file" },
      { titulo: "PCDT Diabete Melito tipo 2 — Conitec", desc: "Portaria SCTIE/MS nº 13/2026.", url: "https://www.gov.br/conitec/pt-br/midias/protocolos/2026/pcdt-diabete-melito-tipo-2" },
      { titulo: "Calculadora de risco cardiovascular HEARTS (OPAS)", desc: "40 a 74 anos, com ou sem colesterol.", url: "https://www.paho.org/pt/hearts-nas-americas/calculadora-risco-cardiovascular" }
    ]}
  ]
}
]);
