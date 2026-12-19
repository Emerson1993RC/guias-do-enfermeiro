/* Hipertensão e Diabetes — mapas de conduta rápida e calculadoras
   Fontes: PCDT da Hipertensão Arterial Sistêmica (Portaria SECTICS/MS nº 49, de 23/07/2025)
   e PCDT do Diabete Melito Tipo 2 (Portaria SCTIE/MS nº 13, de 21/02/2026).
   `pag` = página do PCDT citado em `fonte`. */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["hipertensao-diabetes"] = (window.GUIA_TOPICOS["hipertensao-diabetes"] || []).concat([
{
  id: "mapa-has", num: "01", titulo: "Mapa rápido: hipertensão da medida ao acompanhamento", grupo: "mapas", pag: 4,
  fonte: "PCDT Hipertensão Arterial Sistêmica 2025 (itens 5 a 12; Quadros 1, 18 e 20; Figuras 1 e 2)",
  resumo: "Medir todo adulto 1×/ano → confirmar ≥ 140/90 em 7–14 dias → estratificar o risco (HEARTS) → tratar (mudança de vida + 1 ou 2 medicamentos) → reavaliar em 1 mês até a meta.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — hipertensão na UBS", intro: "Siga as etapas na ordem. Azul = investigar, verde = tratar, laranja = atenção, roxo = acompanhar. Use a <a href=\"#/hipertensao-diabetes/calc-pa\">calculadora de classificação da PA</a>.", etapas: [
      { tag: "Rastrear", cor: "diag", titulo: "Quem medir e como", itens: [
        "<b>Todo adulto (≥ 18 anos) sem diagnóstico: 1 vez por ano</b>, com 2 medidas no consultório",
        "Criança: <b>anualmente a partir dos 3 anos</b>; com obesidade, doença renal, diabetes, coarctação ou remédio que eleva a PA, em qualquer consulta",
        "Técnica correta: bexiga vazia, 3–5 min de repouso, sem falar, sentado, braço na altura do coração, <b>manguito do tamanho do braço</b>",
        "Aparelho eletrônico de braço é preferível; aparelho de pulso/dedo não serve para diagnóstico"] },
      { tag: "Ler a medida", cor: "diag", titulo: "Resultado do rastreamento", ramos: [
        { tipo: "nao-atb", rotulo: "&lt; 130/85", html: "Orientar prevenção. <b>Nova medida em 1 ano.</b>" },
        { tipo: "talvez", rotulo: "130–139 / 85–89 (normal alta)", html: "Consulta para fatores de risco cardiovascular. <b>Com fator de risco: medir mais 2 vezes em 7 a 14 dias.</b> 40–74 anos: estratificar o risco (HEARTS)." },
        { tipo: "atb", rotulo: "≥ 140/90", html: "Seguir para a <b>confirmação diagnóstica</b>." }] },
      { tag: "Confirmar", cor: "diag", titulo: "Diagnóstico", ramos: [
        { tipo: "talvez", rotulo: "140–159 / 90–99", html: "Suspeita de grau 1: <b>2 medidas em 7 a 14 dias</b>. Considerar MRPA/MAPA se suspeita de avental branco." },
        { tipo: "alerta", rotulo: "≥ 160/100", html: "<b>Consulta médica imediata.</b>" },
        { tipo: "alerta", rotulo: "≥ 180/110 ou lesão de órgão-alvo/DCV", html: "Diagnóstico <b>em uma única consulta</b>. PAS ≥ 180 ou PAD ≥ 120: <b>crise hipertensiva</b> — avaliar sinais de lesão aguda." }] },
      { tag: "Avaliar", cor: "alerta", titulo: "Na primeira avaliação", itens: [
        "Peso, altura, IMC, circunferência abdominal, frequência cardíaca, PA nos dois braços",
        "Exames: sódio, potássio, ácido úrico, creatinina + TFGe, albuminúria, perfil lipídico, glicemia de jejum, urina (fita) e <b>ECG</b>",
        "Fundo de olho na 1ª avaliação (sobretudo grau 3, diabetes ou lesão de órgão-alvo)",
        "<b>Risco cardiovascular (calculadora HEARTS) dos 40 aos 74 anos</b>, antes e anualmente durante o tratamento",
        "Procurar sinais de HAS secundária (início &lt; 30 ou &gt; 50 anos com lesão, hipopotassemia, ronco/apneia, tríade cefaleia-sudorese-palpitação)"] },
      { tag: "Tratar", cor: "trat", titulo: "Como começar (prescrição médica)", ramos: [
        { tipo: "nao-atb", rotulo: "Normal alta, risco baixo/moderado", html: "<b>Só mudança de modo de vida.</b> Reavaliar em 3–6 meses." },
        { tipo: "talvez", rotulo: "Grau 1 risco baixo · idoso frágil · normal alta de risco alto", html: "<b>Monoterapia</b> + mudança de modo de vida (normal alta de risco alto/muito alto: + estatina)." },
        { tipo: "atb", rotulo: "Grau 1 risco moderado/alto · grau 2 e 3", html: "<b>2 medicamentos</b> desde o início: (IECA ou BRA) + (BCC ou tiazídico). Sem meta: dose máxima → 3º fármaco → espironolactona." }] },
      { tag: "Meta", cor: "trat", titulo: "Aonde chegar", itens: [
        "Inicial: <b>&lt; 140/90</b> para todos",
        "Se tolerar: <b>&lt; 130/80</b> (&lt; 65 anos e com diabetes, DRC, doença coronariana ou pós-AVC)",
        "65–79 anos: PAS entre 130 e 139 (abaixo de 130 só se tolerar); nunca &lt; 120/70",
        "Idoso frágil: meta flexível, idealmente 140–149 / 70–79"] },
      { tag: "Acompanhar", cor: "monit", titulo: "Retornos", itens: [
        "<b>1 mês após iniciar ou mudar o tratamento</b>, mensalmente até a meta",
        "1º ano: 2 a 4 consultas (a cada 3–6 meses); depois da meta: <b>semestral</b>",
        "PA fora da meta: <b>primeiro conferir adesão, técnica e uso de sal, álcool ou anti-inflamatório</b>; depois intensificar (evitar inércia clínica)",
        "Exames de controle anualmente (ou pelo menos a cada 2 anos)"] },
      { tag: "Encaminhar", cor: "alerta", titulo: "Atenção especializada ou urgência", itens: [
        "<b>Urgência no mesmo dia:</b> emergência hipertensiva (AVC, dor no peito, edema agudo de pulmão, dissecção de aorta, gestante com PA grave) e urgência hipertensiva",
        "Ambulatório: suspeita de HAS secundária (diagnóstico &lt; 40 anos), resistente (3 fármacos em dose adequada por 6 meses com boa adesão), múltiplas comorbidades, risco muito alto",
        "Criança sem resposta à monoterapia em 6 meses",
        "Quem foi encaminhado <b>continua acompanhado pela equipe da APS</b>"] }
    ], nota: "O diagnóstico e a prescrição são médicos. A equipe de enfermagem rastreia, mede com técnica correta, orienta, organiza os retornos e apoia a adesão — o PCDT destaca o enfermeiro e o farmacêutico na adesão ao tratamento." },
    { t: "fichas", guia: "hipertensao-diabetes", so: ["mapa-conduta-hipertensao.pdf", "pcdt-hipertensao-arterial-2025.pdf"] }
  ]
},
{
  id: "mapa-dm", num: "02", titulo: "Mapa rápido: diabetes tipo 2 do rastreio ao acompanhamento", grupo: "mapas", pag: 4,
  fonte: "PCDT Diabete Melito Tipo 2 2026 (itens 4, 5, 8 e 11; Quadros 4, 6, 16 e 17; Figuras 1 a 3)",
  resumo: "Rastrear a partir dos 35 anos → jejum ≥ 126 e HbA1c ≥ 6,5% → metas (HbA1c < 7%) → metformina → sulfonilureia → dapagliflozina ou insulina → pés, rins e olhos todo ano.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — diabetes tipo 2 na UBS", intro: "Use a <a href=\"#/hipertensao-diabetes/calc-glicemia\">calculadora de interpretação das glicemias</a>. Insulina e hipoglicemia em detalhe: guia <a href=\"#/insulinoterapia\">Insulinoterapia na APS</a>.", etapas: [
      { tag: "Rastrear", cor: "diag", titulo: "Quem rastrear", itens: [
        "<b>Todos a partir dos 35 anos</b>",
        "Qualquer idade com <b>sobrepeso/obesidade + 1 fator de risco</b>: parente de 1º grau com diabetes, DCV, sedentarismo, HDL &lt; 35 ou TG &gt; 250, SOP, acantose, esteatose, <b>hipertensão</b>, pré-diabetes prévio, diabetes gestacional ou bebê &gt; 4 kg, antipsicótico, apneia, sono curto, trabalho noturno",
        "Pessoas com HIV, fibrose cística (usar TTGO) e transplantadas; gestantes a partir de 24 semanas",
        "Exame: <b>glicemia de jejum</b> (8–12 h), com HbA1c conforme a disponibilidade"] },
      { tag: "Diagnóstico", cor: "diag", titulo: "Leitura dos exames", ramos: [
        { tipo: "alerta", rotulo: "Com sintomas clássicos", html: "Glicemia aleatória <b>≥ 200</b>, ou jejum ≥ 126 e/ou HbA1c ≥ 6,5% → <b>DM2 confirmado</b>. Abaixo disso → TTGO-1h (≥ 209 confirma)." },
        { tipo: "atb", rotulo: "Sem sintomas", html: "Jejum <b>≥ 126</b> e HbA1c <b>≥ 6,5%</b> (mesma amostra) → <b>DM2</b>. Só um alterado → repetir ou TTGO-1h. Os dois normais → excluído." },
        { tipo: "talvez", rotulo: "Pré-diabetes", html: "Jejum 100–125 · HbA1c 5,7–6,4 · TTGO-1h 155–208: <b>mudança de modo de vida e repetir em 1 ano</b>." }] },
      { tag: "Avaliar", cor: "alerta", titulo: "Ao diagnóstico", itens: [
        "Peso, PA, circunferência abdominal; <b>risco cardiovascular (HEARTS) dos 40 aos 74 anos</b> — o DM2 já é risco alto",
        "Colesterol total e frações, triglicerídeos, creatinina com TFG, <b>razão albumina/creatinina na urina</b>, urina tipo 1, ECG",
        "<b>Exame dos pés</b> (monofilamento + diapasão) e <b>fundo de olho</b>",
        "Educação em diabetes e plano de cuidado"] },
      { tag: "Tratar", cor: "trat", titulo: "Sequência do PCDT (prescrição médica)", ramos: [
        { tipo: "nao-atb", rotulo: "Diagnóstico &lt; 3 meses e sem fator de risco", html: "<b>Só mudança de modo de vida</b>; sem meta em 3 meses → metformina." },
        { tipo: "atb", rotulo: "Demais casos", html: "<b>Metformina + mudança de modo de vida</b> → sem meta: <b>+ sulfonilureia</b> (gliclazida no idoso) → <b>+ dapagliflozina</b> se tiver critério → <b>insulina</b> (NPH à noite)." },
        { tipo: "alerta", rotulo: "HbA1c &gt; 9% ou jejum ≥ 300", html: "Ou sintomas de hiperglicemia aguda: considerar <b>insulina já</b>. HbA1c &gt; 7,5% ao diagnóstico: considerar terapia combinada." }] },
      { tag: "Meta", cor: "trat", titulo: "Aonde chegar", itens: [
        "<b>HbA1c &lt; 7%</b> · jejum 80–130 · 2 h pós-prandial &lt; 180 · ao deitar 90–150",
        "Idoso saudável &lt; 7,5% · idoso comprometido &lt; 8% · muito comprometido: evitar sintomas",
        "Também: PA, colesterol, peso (perder ≥ 5% se excesso de peso) e parar de fumar"] },
      { tag: "Acompanhar", cor: "monit", titulo: "Calendário", itens: [
        "Consulta e glicemia + HbA1c <b>a cada 6 meses</b>; fora da meta, <b>a cada 3 meses</b>",
        "Peso e PA em <b>toda consulta</b>",
        "<b>Anual:</b> lipídios, creatinina + albuminúria, pés, fundo de olho, risco cardiovascular",
        "Glicemia capilar em casa: indicada para quem usa insulina"] },
      { tag: "Encaminhar", cor: "alerta", titulo: "Quando sai da APS (sem perder o vínculo)", itens: [
        "<b>Urgência:</b> cetoacidose ou estado hiperosmolar; pé com úlcera infectada, gangrena, isquemia crítica, Charcot agudo; perda súbita da visão",
        "Endocrinologia: sem controle com insulina basal ≥ 0,75 U/kg/dia e boa adesão; TFG &lt; 25",
        "Nefrologia, oftalmologia, vascular, cardiologia e geriatria: ver os critérios do Quadro 17"] }
    ], nota: "Diagnóstico e prescrição são médicos. A equipe rastreia, orienta, examina os pés, ensina a insulina e a glicemia capilar, organiza o calendário e faz busca ativa." },
    { t: "fichas", guia: "hipertensao-diabetes", so: ["mapa-conduta-diabetes-tipo-2.pdf", "pcdt-diabete-melito-tipo-2-2026.pdf"] }
  ]
},
{
  id: "mapa-consulta", num: "03", titulo: "Mapa rápido: o que fazer em cada consulta de acompanhamento", grupo: "mapas", pag: 56,
  fonte: "PCDT HAS 2025 (item 12, Quadro 20) · PCDT DM2 2026 (item 11, Quadro 16; Material Suplementar E)",
  resumo: "Toda consulta: PA, peso, adesão. A cada 6 meses: glicemia e HbA1c. Todo ano: exames, pés, olhos, risco cardiovascular.",
  secoes: [
    { t: "linha", titulo: "Calendário da pessoa com hipertensão e/ou diabetes", intro: "Quando a pessoa tem as duas condições, junte os calendários na mesma consulta.", marcos: [
      { quando: "Toda consulta", oque: "<b>PA</b> (técnica correta) e <b>peso</b>; adesão aos remédios e à mudança de vida; efeitos adversos; sal, álcool, tabaco, anti-inflamatórios e anticoncepcional; sintomas de lesão (dor no peito, falta de ar, edema, alteração visual ou neurológica, claudicação)", destaque: true },
      { quando: "1 mês após iniciar ou mudar remédio da PA", oque: "Reavaliar a PA; repetir todo mês até alcançar a meta" },
      { quando: "A cada 3 meses", oque: "Diabetes fora da meta: glicemia de jejum + HbA1c e intensificar o tratamento" },
      { quando: "A cada 6 meses", oque: "Diabetes na meta: consulta + glicemia de jejum e HbA1c. Hipertensão na meta: consulta semestral" },
      { quando: "Pé diabético", oque: "Ao diagnóstico e no mínimo anual; mais vezes conforme o risco IWGDF (risco 1: 6–12 meses; 2: 3–6 meses; 3: 1–3 meses)" },
      { quando: "Todo ano", oque: "<b>Risco cardiovascular (HEARTS, 40–74 anos)</b>; colesterol total, HDL, LDL, triglicerídeos; creatinina com TFG; albuminúria; fundo de olho no diabetes. Hipertensão: perfil lipídico, glicemia/HbA1c, creatinina, potássio, sódio (se tiazídico), urina e ECG anual ou pelo menos a cada 2 anos", destaque: true },
      { quando: "Sem diagnóstico (rastreamento)", oque: "PA anual em todo adulto. Glicemia: a cada 3 anos se normal; anual se pré-diabetes ou ≥ 3 fatores de risco" }
    ], nota: "Faltou à consulta? Busca ativa (ACS, visita domiciliar, lembrete por telefone) — sistemas de lembrete reduzem faltas e melhoram o controle da PA (PCDT HAS, item 12)." },
    { t: "fichas", guia: "hipertensao-diabetes", so: ["mapa-conduta-acompanhamento-has-dm.pdf"] }
  ]
},
{
  id: "calc-pa", num: "04", titulo: "Calculadora: classificar a PA e definir a conduta", grupo: "mapas", pag: 7,
  fonte: "PCDT HAS 2025 (itens 5, 7 e 10; Quadro 1; Material Suplementar 2)",
  resumo: "Informe PAS e PAD (média das duas últimas medidas) e a situação: rastreamento, pessoa em tratamento ou gestante.",
  secoes: [
    { t: "pacalc", titulo: "Classificação e conduta", nota: "Use a média das duas últimas medidas (descarte a primeira quando a PA estiver elevada). A classificação segue o maior valor entre PAS e PAD. A calculadora apoia a decisão da equipe; diagnóstico e prescrição são médicos." },
    { t: "tabela", titulo: "Quadro 1 — Classificação da PA no consultório (adultos)", head: ["Categoria", "PAS (mmHg)", "PAD (mmHg)"], rows: [
      ["PA ótima", "&lt; 120", "&lt; 80"], ["Normal", "120–129", "80–84"], ["Normal alta", "130–139", "85–89"],
      ["HAS grau 1", "140–159", "90–99"], ["HAS grau 2", "160–179", "100–109"], ["HAS grau 3", "≥ 180", "≥ 110"]
    ], nota: "Crise hipertensiva: PAS ≥ 180 ou PAD ≥ 120 mmHg (item 7.d)." }
  ]
},
{
  id: "calc-mrpa", num: "05", titulo: "Calculadora: média da MRPA (medida residencial)", grupo: "mapas", pag: 13,
  fonte: "PCDT HAS 2025 (item 7.a.v; Material Suplementar 2, item 3)",
  resumo: "Cole as medidas feitas em casa (manhã e noite). Média ≥ 130/80 confirma hipertensão pela MRPA.",
  secoes: [
    { t: "mrpa", titulo: "Média das medidas residenciais", nota: "Como orientar: 2 medidas pela manhã (antes do café e dos remédios) e 2 à noite (antes do jantar), com 1–2 min entre elas, sentado, após 5 min de repouso, sem falar, ler ou ver TV. Anotar na hora. Aparelho automático de braço, validado." },
    { t: "box", v: "info", titulo: "Limiares diferentes do consultório", html: "<p><b>MRPA:</b> média ≥ 130/80 = hipertensão. <b>MAPA:</b> 24 h ≥ 130/80; vigília ≥ 135/85; sono ≥ 120/70. No consultório, 130–139/85–89 é apenas “normal alta”.</p><p>PA alta no consultório e normal em casa = <b>hipertensão do avental branco</b> (pode não precisar de remédio se o risco for baixo e não houver lesão de órgão-alvo, mas precisa de mudança de vida e seguimento). PA normal no consultório e alta em casa = <b>hipertensão mascarada</b> (mesmo risco da HAS sustentada).</p>" }
  ]
},
{
  id: "calc-glicemia", num: "06", titulo: "Calculadora: interpretar glicemia, HbA1c e TTGO", grupo: "mapas", pag: 7,
  fonte: "PCDT DM2 2026 (itens 4 e 5; Quadros 3 e 4; Figura 1)",
  resumo: "Informe os exames disponíveis e se há sintomas clássicos: normal, pré-diabetes, DM2 ou confirmar.",
  secoes: [
    { t: "glicdiag", titulo: "Interpretação conforme a Figura 1 do PCDT", nota: "Glicemia de jejum: 8–12 h sem ingestão calórica. TTGO: 75 g de glicose; nos 3 dias antes, comer pelo menos 150 g de carboidrato por dia. A HbA1c pode não refletir a glicemia em anemia aguda, hemoglobinopatias, transfusão, deficiência de G6PD, alfaepoetina, alguns antirretrovirais, doença renal crônica/hemodiálise, 2º e 3º trimestres da gestação e puerpério — nesses casos, glicemia de jejum + TTGO." },
    { t: "tabela", titulo: "Quadro 4 — Critérios diagnósticos (≥ 18 anos)", head: ["Exame", "Normal", "Pré-diabetes", "DM2"], rows: [
      ["Glicemia de jejum (mg/dL)", "&lt; 100", "100–125", "≥ 126"], ["Glicemia aleatória + sintomas (mg/dL)", "–", "–", "≥ 200"],
      ["TTGO 1 hora (mg/dL)", "&lt; 155", "155–208", "≥ 209"], ["TTGO 2 horas (mg/dL)", "&lt; 140", "140–199", "≥ 200"], ["HbA1c (%)", "&lt; 5,7", "5,7–6,4", "≥ 6,5"]
    ], nota: "Crianças e adolescentes: mesmos valores de referência. Rastreamento normal: repetir em 3 anos; pré-diabetes ou ≥ 3 fatores de risco: anual." }
  ]
},
{
  id: "calc-pe", num: "07", titulo: "Calculadora: risco de úlcera no pé diabético (IWGDF)", grupo: "mapas", pag: 70,
  fonte: "PCDT DM2 2026 (item 8.5; Material Suplementar E, Quadro S1 — IWGDF 2023)",
  resumo: "Marque os achados do exame dos pés: categoria de risco 0 a 3 e a frequência de reavaliação.",
  secoes: [
    { t: "pedrisco", titulo: "Estratificação do risco", nota: "Perda da sensibilidade protetora (PSP): monofilamento de 10 g + um segundo teste (de preferência o diapasão de 128 Hz; ou picada, ou reflexo aquileu). DAP: pulsos ausentes/diminuídos, claudicação ou ITB alterado. As frequências são opinião de especialistas (IWGDF)." },
    { t: "box", v: "alerta", titulo: "Antes de calcular: tem sinal de urgência?", html: "<p><b>Encaminhar para urgência (atenção imediata):</b> úlcera infectada, infecção em expansão, isquemia crítica do membro, gangrena, suspeita de Charcot agudo, edema e vermelhidão do pé sem explicação.</p><p><b>Isquemia aguda</b> (dor constante em repouso, palidez, sem pulso, pé mais frio, alteração de força ou sensibilidade): urgência/emergência vascular.</p>" }
  ]
},
{
  id: "calc-ecn", num: "08", titulo: "Calculadora: escore de comprometimento neuropático (ECN)", grupo: "mapas", pag: 34,
  fonte: "PCDT DM2 2026 (item 8.5; Quadro 13)",
  resumo: "Soma bilateral de vibração, temperatura, dor e reflexo aquileu: 0–2 ausente, 3–5 leve, 6–8 moderada, 9–10 grave.",
  secoes: [
    { t: "ecn", titulo: "ECN (Neuropathy Disability Score)", nota: "Diapasão de 128 Hz para vibração. O diagnóstico de neuropatia periférica é clínico (2 ou mais testes ou sinais alterados) e de exclusão: considerar deficiência de vitamina B12 (metformina!), álcool, hipotireoidismo, túnel do carpo, excesso de B6, drogas e metais pesados. Rastrear ao diagnóstico e, se negativo, anualmente." }
  ]
},
{
  id: "imprimir", num: "09", titulo: "Mapas para imprimir", grupo: "mapas", pag: 1,
  fonte: "Guia + Enfermagem · PCDT HAS 2025 · PCDT DM2 2026",
  resumo: "Os três mapas de conduta rápida em PDF (A4), para o consultório e a sala de acolhimento.",
  secoes: [
    { t: "texto", html: "<p>Os infográficos repetem as etapas dos mapas deste guia. Imprima em cores; confira sempre a versão vigente do protocolo oficial.</p>" },
    { t: "fichas", guia: "hipertensao-diabetes", so: ["mapa-conduta-hipertensao.pdf", "mapa-conduta-diabetes-tipo-2.pdf", "mapa-conduta-acompanhamento-has-dm.pdf"] }
  ]
}
]);
