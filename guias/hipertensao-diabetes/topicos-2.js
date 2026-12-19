/* Hipertensão arterial — PCDT da Hipertensão Arterial Sistêmica (Portaria SECTICS/MS nº 49/2025).
   `pag` = página impressa do PCDT. */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["hipertensao-diabetes"] = (window.GUIA_TOPICOS["hipertensao-diabetes"] || []).concat([
{
  id: "has-rastreio", num: "10", titulo: "Rastreamento da hipertensão: adultos e crianças", grupo: "has-dx", pag: 4,
  fonte: "PCDT HAS 2025 (itens 4 e 5)",
  resumo: "Adulto: PA 1×/ano com 2 medidas. Criança: anual a partir dos 3 anos; antes dos 3 anos só com condição de risco.",
  secoes: [
    { t: "tabela", titulo: "Adultos (≥ 18 anos, sem diagnóstico) — anual, 2 medidas no consultório", head: ["PA obtida", "Conduta"], rows: [
      ["&lt; 130/85", "Orientar prevenção primária; nova medida em <b>1 ano</b>"],
      ["130–139 / 85–89 (normal alta)", "Consulta para identificar fatores de risco cardiovascular. <b>Com fator de risco:</b> medir em mais 2 ocasiões, com 7 a 14 dias de intervalo. <b>Sem fator de risco:</b> consulta para orientar mudança de modo de vida. 40–74 anos sem DCV: estratificar o risco cardiovascular"],
      ["≥ 140/90", "Seguir os critérios de confirmação diagnóstica (ver <a href=\"#/hipertensao-diabetes/has-diagnostico\">Diagnóstico</a>)"]
    ]},
    { t: "box", v: "diag", titulo: "Crianças e adolescentes", html: "<ul><li><b>Anualmente a partir dos 3 anos</b>.</li><li>Em <b>qualquer consulta</b> se tiver obesidade, uso crônico de medicamento que eleva a PA, doença renal, coarctação de aorta ou diabetes.</li><li><b>1 a 13 anos:</b> rastreio positivo se PA ≥ percentil 90 para idade, altura e sexo (tabelas do Material Suplementar 1 do PCDT).</li><li><b>A partir de 13 anos:</b> rastreio positivo se PA ≥ 120/80.</li></ul>" },
    { t: "lista", titulo: "Menores de 3 anos: medir a PA se houver", itens: [
      "Restrição de crescimento intrauterino, prematuridade ou muito baixo peso ao nascer; internação em UTI neonatal; cateterismo umbilical",
      "Cardiopatia congênita (operada ou não), como coarctação da aorta",
      "Doença renal crônica, ITU de repetição, malformação renal, estenose de artéria renal, hematúria/proteinúria, história familiar de doença renal",
      "Transplante de órgão sólido ou de medula, câncer; hipertensão intracraniana",
      "Obstrução de aorta abdominal (neurofibromatose, Williams, Alagille, Takayasu); doenças endócrinas (feocromocitoma, hiperplasia adrenal, hipertireoidismo)",
      "Exposição a metais tóxicos (mercúrio); esclerose tuberosa; corticoide ou anti-inflamatório",
      "Sobrepeso ou obesidade; história familiar de hipertensão"
    ]},
    { t: "box", v: "info", titulo: "Prevenção (vale para todos)", html: "<p>Alimentação com pouco sódio e poucos ultraprocessados, controle do peso, atividade física regular, reduzir ou parar o álcool, não fumar, manejar o estresse, dormir bem, <b>medir a PA regularmente</b> e estratificar o risco cardiovascular. Usar abordagem dialógica e participativa, adaptada à cultura e ao letramento em saúde da pessoa.</p>" }
  ]
},
{
  id: "has-medida", num: "11", titulo: "Técnica de medida da PA (consultório, MAPA e MRPA)", grupo: "has-dx", pag: 82,
  fonte: "PCDT HAS 2025 (Material Suplementar 2)",
  resumo: "Preparo do paciente, manguito pela circunferência do braço, técnica auscultatória e oscilométrica, braço de referência e hipotensão postural.",
  secoes: [
    { t: "lista", titulo: "Preparo do paciente", numerada: true, itens: [
      "Bexiga vazia; sem exercício, álcool, café, alimento ou cigarro nos últimos <b>30 minutos</b> (se não, aguardar);",
      "Repouso de <b>3 a 5 minutos</b> em ambiente calmo;",
      "<b>Não falar</b> durante a medida (tirar dúvidas antes ou depois);",
      "Sentado, <b>pernas descruzadas</b>, pés no chão, costas apoiadas;",
      "Braço apoiado <b>na altura do coração</b>, palma para cima, sem roupa garroteando;",
      "Manguito adequado: <b>pequeno 22–26 cm · médio 27–34 cm · grande 35–44 cm</b> de circunferência (medida no ponto médio entre acrômio e olécrano). Bolsa com largura de 40% e comprimento envolvendo pelo menos 80% do braço."
    ]},
    { t: "duas", titulo: "Aparelho manual × eletrônico", a: { tipo: "atb", rotulo: "Manual (auscultatória)", passos: [
        "Manguito sem folga, 2–3 cm acima da fossa cubital, centro da bolsa sobre a artéria braquial",
        "Estimar a PAS pelo pulso radial (palpatório)",
        "Estetoscópio sobre a braquial sem comprimir; inflar 20–30 mmHg acima da PAS estimada",
        "Desinflar ~2 mmHg/s; PAS = 1º som (fase I de Korotkoff); PAD = desaparecimento (fase V)",
        "Auscultar 20–30 mmHg abaixo do último som. Se os sons forem até zero: PAD no abafamento (fase IV) e anotar PAS/PAD/zero"] },
      b: { tipo: "atb", rotulo: "Eletrônico de braço (preferível)", passos: [
        "Manguito pelo tamanho do braço, 2–3 cm acima da fossa cubital",
        "Pelo menos <b>2 medidas com ~1 minuto</b> de intervalo (1–2 min no mesmo braço)",
        "Diferença ≥ 5 mmHg entre as duas → medidas adicionais",
        "Considerar a <b>média das duas últimas</b>",
        "Aparelho sem manguito de braço (pulso/dedo): acurácia incerta — não usar para diagnóstico"] } },
    { t: "lista", titulo: "Regras finais", itens: [
      "Registrar os <b>valores exatos, sem arredondar</b>, o braço, a posição, o tamanho do manguito e qualquer interferência; <b>informar o valor à pessoa</b>",
      "1ª avaliação: medir nos <b>dois braços</b> e usar o de maior valor. Diferença consistente &gt; 10 mmHg: usar o braço mais alto; &gt; 20 mmHg: investigar",
      "PA normal: 2 medidas, usar a 2ª. PA elevada: pelo menos 3, descartar a 1ª e usar a média das duas últimas",
      "<b>Hipotensão postural</b> (idosos, diabéticos, disautonômicos, em uso de anti-hipertensivo): medir em pé após 3 min. Queda ≥ 20 de PAS ou ≥ 10 de PAD = hipotensão ortostática",
      "Criança: &lt; 3 anos deitada; ≥ 3 anos sentada; medir nos 4 membros na 1ª consulta"
    ]},
    { t: "duas", titulo: "Medidas fora do consultório", a: { tipo: "talvez", rotulo: "MAPA (24 h)", passos: [
        "Monitor na cintura, manguito no braço não dominante",
        "Medidas a cada 15–30 min; diário de atividades e sono",
        "Válida com ≥ 70% de registros utilizáveis",
        "Não retirar, manipular ou desligar durante as 24 h"] },
      b: { tipo: "talvez", rotulo: "MRPA (incorporada ao SUS em 2023)", passos: [
        "Manhã (antes do café e dos remédios) e noite (antes do jantar)",
        "2 medidas por ocasião, 1–2 min entre elas",
        "Sala silenciosa, 5 min de repouso, sentado com costas e braço apoiados; sem falar, ler ou ver TV",
        "Aparelho automático de braço validado; anotar na hora",
        "O profissional treina a pessoa e confere a técnica periodicamente",
        "<a href=\"#/hipertensao-diabetes/calc-mrpa\">Calcular a média</a>"] },
      nota: "⚠️ Duração da MRPA: o corpo do PCDT diz <b>5 dias consecutivos</b>, 2 vezes ao dia (item 7.a.v); o Material Suplementar 2 diz <b>3 a 7 dias</b>, com 2 medidas por ocasião. Ver <a href=\"#/hipertensao-diabetes/divergencias\">Divergências</a>." }
  ]
},
{
  id: "has-diagnostico", num: "12", titulo: "Diagnóstico e classificação da hipertensão", grupo: "has-dx", pag: 7,
  fonte: "PCDT HAS 2025 (item 7.a; Quadros 1 e 5)",
  resumo: "≥ 140/90 confirmado em 2–3 medidas (1 dia a 4 semanas). Grau 1: confirmar em 7–14 dias; ≥ 160/100: consulta médica imediata; ≥ 180/110 ou lesão: diagnóstico na mesma consulta.",
  secoes: [
    { t: "fluxo", titulo: "Confirmação diagnóstica no consultório", passos: [
      { pergunta: "PA entre 140–159 e/ou 90–99 (suspeita de grau 1)?", sim: { tipo: "talvez", html: "<b>Duas novas medidas com 7 a 14 dias de intervalo.</b> Se suspeita de avental branco (grau 1, ou PA muito alta sem lesão e com risco baixo): MAPA ou, se indisponível, MRPA." } },
      { pergunta: "PA ≥ 160/100?", sim: { tipo: "alerta", html: "<b>Consulta médica imediata.</b>" } },
      { pergunta: "PA ≥ 180/110, ou doença cardiovascular / lesão de órgão-alvo?", sim: { tipo: "alerta", html: "<b>Diagnóstico definido em uma consulta</b>; consulta médica imediata. PAS ≥ 180 ou PAD ≥ 120: ver <a href=\"#/hipertensao-diabetes/has-crise\">Crise hipertensiva</a>." } },
      { pergunta: "Não confirmou ≥ 140/90?", sim: { tipo: "nao-atb", html: "Consulta para orientar mudança de modo de vida e <b>estratificar o risco</b> (40–74 anos), se ainda não feito." } }
    ], nota: "Em geral: 2 a 3 medidas, com intervalos de 1 dia a 4 semanas, conforme a gravidade. Confirmado o diagnóstico, a pessoa passa por consulta médica e começa o tratamento conforme o grau e o risco." },
    { t: "tabela", titulo: "Quadro 1 — Classificação (consultório)", head: ["Categoria", "PAS", "PAD"], rows: [
      ["PA ótima", "&lt; 120", "&lt; 80"], ["Normal", "120–129", "80–84"], ["Normal alta", "130–139", "85–89"],
      ["<b>Grau 1</b>", "140–159", "90–99"], ["<b>Grau 2</b>", "160–179", "100–109"], ["<b>Grau 3</b>", "≥ 180", "≥ 110"]
    ]},
    { t: "tabela", titulo: "Quando pedir MAPA ou MRPA", head: ["Situação", "Exame"], rows: [
      ["Suspeita de <b>avental branco</b>: grau 1 no consultório; PA muito alta sem lesão de órgão-alvo e com risco baixo", "MAPA ou, se indisponível, MRPA"],
      ["Suspeita de <b>hipertensão mascarada</b>: PA 130–139/85–89; ou &lt; 140/90 com lesão de órgão-alvo ou risco alto", "MAPA ou MRPA"],
      ["Confirmar hipertensão resistente; resposta exagerada ao exercício; grande variabilidade no consultório", "MAPA ou MRPA"],
      ["Discordância importante consultório × casa; avaliar PA no sono; hipotensão postural ou pós-prandial", "<b>Só MAPA</b>"]
    ], nota: "Limiares: MAPA 24 h ≥ 130/80, vigília ≥ 135/85, sono ≥ 120/70; MRPA ≥ 130/80." },
    { t: "duas", titulo: "Avental branco × mascarada", a: { tipo: "talvez", rotulo: "Avental branco (10–30%)", passos: [
        "Alta no consultório, normal em casa/MAPA", "Risco cardiovascular moderado", "Pode ficar sem remédio se o risco total for baixo e sem lesão de órgão-alvo", "Orientar modo de vida e seguir: pode virar hipertensão"] },
      b: { tipo: "alerta", rotulo: "Mascarada (10–15%)", passos: [
        "Normal no consultório, alta em casa/MAPA", "Mesmo risco da hipertensão sustentada", "Pode ser tratada para normalizar a PA fora do consultório"] } },
    { t: "box", v: "info", titulo: "Determinantes sociais", html: "<p>O PCDT pede que o acolhimento vá além do olhar clínico: identidade de gênero, orientação sexual, raça/etnia, renda, escolaridade e moradia influenciam o adoecimento e a adesão.</p>" }
  ]
},
{
  id: "has-rcv", num: "13", titulo: "Risco cardiovascular (HEARTS) e lesão de órgão-alvo", grupo: "has-dx", pag: 5,
  fonte: "PCDT HAS 2025 (item 6) · PCDT DM2 2026 (item 5.5)",
  resumo: "Calculadora HEARTS/OPAS/OMS dos 40 aos 74 anos, todo ano. Quem já tem DCV é risco muito alto. Crítico = conduta de muito alto.",
  secoes: [
    { t: "box", v: "diag", titulo: "Quem e quando", html: "<ul><li><b>Todos de 40 a 74 anos</b>, com ou sem hipertensão, <b>anualmente</b> (antes e durante o tratamento).</li><li>Quem já tem doença cardiovascular <b>não precisa calcular</b>: é risco muito alto.</li><li>Até 39 e a partir de 75 anos: outras calculadoras adequadas à idade + atenção às condições potencializadoras.</li><li>Não ter a estratificação <b>não pode atrasar</b> o início do tratamento.</li></ul><p>Calculadora: <a href=\"https://www.paho.org/pt/hearts-nas-americas/calculadora-risco-cardiovascular\" target=\"_blank\" rel=\"noopener\">HEARTS/OPAS</a> (melhor calibração para a população brasileira, estudo ELSA-Brasil).</p>" },
    { t: "tabela", titulo: "Dados que a calculadora pede", head: ["Pergunta inicial", "Se não tem DCV, DRC nem DM2"], rows: [
      ["Tem DCV, DRC ou DM2 já estabelecidos?", "Informar se há <b>colesterol total</b> disponível"],
      ["<b>Com colesterol</b>", "Sexo, idade, tabagismo, diabetes, colesterol total e PAS"],
      ["<b>Sem colesterol</b>", "Sexo, idade, tabagismo, PAS, peso e altura (o resultado sem laboratório é válido; com colesterol é mais preciso)"]
    ], nota: "Categorias: baixo, moderado, alto, muito alto e crítico. Para o PCDT, crítico segue a conduta de muito alto." },
    { t: "lista", titulo: "Já são risco elevado (estatina conforme PCDT de Dislipidemias)", itens: [
      "Hipertensão com lesão de órgão-alvo", "LDL ≥ 190 mg/dL", "DRC estágio ≥ 3", "Diabetes com 40 anos ou mais",
      "DM2 até 39 anos com nefropatia ou retinopatia (alto risco)", "DM1: avaliar de forma individualizada, de preferência com a atenção especializada"
    ]},
    { t: "lista", titulo: "Lesões de órgão-alvo na hipertensão", itens: [
      "Doença cerebrovascular: AVC isquêmico ou hemorrágico, AIT",
      "Doença coronariana: angina, infarto, isquemia silenciosa, revascularização ou angioplastia prévias",
      "Insuficiência cardíaca; fibrilação atrial; doença arterial obstrutiva periférica",
      "Aneurisma, hematoma ou úlcera de aorta",
      "DRC estágio 3 (TFGe 30–60); albuminúria 30–300 mg/24 h ou relação albumina/creatinina 30–300",
      "Retinopatia hipertensiva (hemorragias, exsudatos, papiledema)"
    ]},
    { t: "box", v: "info", titulo: "No diabetes", html: "<p>Pela calculadora HEARTS, a pessoa com DM2 já é <b>risco alto</b>; com doença coronariana, AVC ou doença arterial periférica passa a <b>muito alto</b>. A estratificação não muda a conduta do diabetes, mas orienta estatina, PA e outras comorbidades (PCDT DM2, item 5.5).</p>" }
  ]
},
{
  id: "has-avaliacao", num: "14", titulo: "Avaliação inicial: história, exame físico e exames", grupo: "has-dx", pag: 14,
  fonte: "PCDT HAS 2025 (itens 7.b e 7.c; Quadros 2, 4, 6 e 7)",
  resumo: "História completa, exame físico com fundo de olho, exames de sangue e urina, ECG; sinais de HAS secundária e de resistência.",
  secoes: [
    { t: "lista", titulo: "História clínica", numerada: true, itens: [
      "Identificação: ocupação, escolaridade, lazer, rede de apoio, potencial de autocuidado;",
      "Hipertensão: início, PA habitual, remédios atuais e anteriores, intolerâncias, adesão, hipertensão com anticoncepcional ou na gravidez;",
      "Fatores de risco: DCV prévia, diabetes, dislipidemia/hipercolesterolemia familiar, DRC, tabagismo, alimentação, álcool, sedentarismo, aspectos psicossociais, depressão, história familiar;",
      "Risco cardiovascular (HEARTS) dos 40 aos 74 anos;",
      "Sintomas: dor torácica, falta de ar, palpitação, claudicação, edema, cefaleia, visão turva, noctúria, hematúria, tontura;",
      "Sugestivos de causa secundária: fraqueza muscular, câimbras, arritmia (hipopotassemia), edema pulmonar súbito, sudorese + palpitação + cefaleia, ronco e sonolência diurna, sintomas de tireoide."
    ]},
    { t: "tabela", titulo: "Quadro 6 — Exame físico", head: ["O quê", "Itens"], rows: [
      ["Medidas", "Peso (balança calibrada), altura, IMC, circunferência abdominal, frequência cardíaca"],
      ["Lesão de órgão-alvo", "Ausculta pulmonar; exame neurológico e cognitivo; <b>fundo de olho</b>; palpação e ausculta do coração e das carótidas; pulsos periféricos; <b>PA nos dois braços</b>; índice tornozelo-braquial"],
      ["HAS secundária", "Manchas café com leite; rins aumentados; sopros (coração, artérias renais, abdome); pulso radial × femoral; sinais de Cushing, acromegalia ou doença da tireoide"]
    ], nota: "Fundo de olho deve ser feito ou solicitado na 1ª avaliação, em especial no grau 3, com diabetes ou lesão de órgão-alvo." },
    { t: "box", v: "diag", titulo: "Exames de rotina", html: "<ul><li><b>Sangue:</b> sódio, potássio, ácido úrico, creatinina com TFGe, perfil lipídico, glicemia de jejum; albuminúria.</li><li><b>Urina:</b> fita (vareta).</li><li><b>ECG de 12 derivações:</b> fibrilação atrial, hipertrofia ventricular esquerda, isquemia.</li></ul><p>Adicionais conforme o caso (Quadro 7): ecocardiograma, Doppler de carótidas e renal, ITB, relação aldosterona/renina, relação albumina/creatinina, enzimas hepáticas.</p>" },
    { t: "tabela", titulo: "Quadro 2 — Quando suspeitar de hipertensão secundária", head: ["Indício", "Característica"], rows: [
      ["Início precoce ou tardio", "Lesão de órgão-alvo com diagnóstico antes dos 30 ou após os 50 anos"],
      ["Resistente ou refratária", "≥ 140/90 com 3 classes em dose máxima; controlada só com 4 ou mais; refratária: sem controle com 5 ou mais"],
      ["Substâncias", "Hormônios, medicamentos ou drogas que elevam a PA"],
      ["Feocromocitoma", "Crises de palpitação, sudorese e cefaleia"],
      ["Apneia do sono", "Ronco, pausas, sonolência diurna, cefaleia matinal, obesidade"],
      ["Achados físicos", "Fácies de hipertireoidismo, Cushing, acromegalia; sopros; massa abdominal; pulsos assimétricos ou ausentes nas pernas"],
      ["Laboratório", "Hipopotassemia espontânea ou grave com diurético; hematúria dismórfica, albuminúria/proteinúria, queda da TFGe"]
    ], nota: "Na APS, suspeita forte de hipertensão resistente e diagnóstico antes dos 40 anos são critérios para encaminhar à investigação de causa secundária." },
    { t: "box", v: "alerta", titulo: "Antes de chamar de “resistente” (Quadro 4)", html: "<ul><li>Verificar a <b>adesão</b> (causa mais comum de pseudorresistência);</li><li>Otimizar o tratamento não medicamentoso e medicamentoso;</li><li>Conferir a <b>técnica e o manguito</b>;</li><li>Medir fora do consultório (MAPA/MRPA) para afastar o avental branco.</li></ul><p>Medicamentos e drogas que elevam a PA: descongestionantes (fenilefrina), anti-inflamatórios, anticoncepcional oral, corticoides, hormônio tireoidiano, tricíclicos, IMAO, ciclosporina, eritropoietina, alcaçuz, cocaína, anfetamina, ecstasy, Cannabis.</p>" }
  ]
},
{
  id: "has-metas", num: "15", titulo: "Metas de pressão arterial", grupo: "has-trat", pag: 21,
  fonte: "PCDT HAS 2025 (item 10.a; Figura 1, nota b)",
  resumo: "Inicial < 140/90 para todos; < 130/80 se tolerar (< 65 anos e com comorbidades). Idoso: individualizar. Gestante: PAS 120–160 e PAD 80–110.",
  secoes: [
    { t: "tabela", titulo: "Metas por grupo", head: ["Grupo", "Meta"], rows: [
      ["Todos (meta inicial)", "<b>&lt; 140/90</b>, independentemente de comorbidades e do risco"],
      ["Tolerando bem, sobretudo &lt; 65 anos e com diabetes, DRC, doença coronariana ou pós-AVC/AIT", "<b>&lt; 130/80</b>"],
      ["65 a 79 anos", "PAS inicialmente entre <b>130 e 140</b>; &lt; 130 se tolerar e sem sinais de hipoperfusão. PAD &lt; 80. <b>Nunca abaixo de 120/70</b>"],
      ["Idoso frágil", "Meta flexível, idealmente <b>140–149 / 70–79</b>"],
      ["Criança e adolescente", "&lt; percentil 95; com fatores de risco ou lesão de órgão-alvo: &lt; percentil 90"],
      ["Gestante", "PAS &gt; 120 e &lt; 160; PAD &gt; 80 e &lt; 110 (a hipotensão também prejudica a placenta); manter a PAD em torno de 85"]
    ]},
    { t: "box", v: "info", titulo: "Quem é idoso frágil (PCDT)", html: "<p>Pelo menos um: <b>≥ 75 anos</b>; mora em ILPI; acamado; hospitalização recente; doença que causa incapacidade (AVC, demência, neurodegenerativa, etilismo, neoplasia terminal, amputação); pelo menos uma incapacidade funcional básica; vive violência doméstica.</p>" },
    { t: "box", v: "alerta", titulo: "Efeito pleno leva tempo", html: "<p>O anti-hipertensivo começa a agir em minutos a 1 hora, mas o efeito pleno leva <b>1 a 2 semanas (até 2 meses)</b>. Antes de declarar falha, reforçar a adesão e reavaliar em <b>1 mês</b>.</p>" }
  ]
},
{
  id: "has-nao-med", num: "16", titulo: "Tratamento não medicamentoso: sal, potássio, atividade física", grupo: "has-trat", pag: 22,
  fonte: "PCDT HAS 2025 (item 10.b; Quadros 10 e 11)",
  resumo: "Até 5 g de sal/dia (1 colher de chá rasa), mais potássio, padrão DASH, 150–300 min/semana de atividade, sem álcool, sem cigarro, sono de 7–8 h.",
  secoes: [
    { t: "tabela", titulo: "Quadro 10 — Recomendações", head: ["Conduta", "Recomendação"], rows: [
      ["Alimentação", "Padrão saudável (DASH): vegetais in natura, laticínios com pouca gordura, aves e peixes; pouca carne vermelha e processada. <b>Sódio até 2 g/dia = 5 g de sal</b>. Mais potássio (frutas, hortaliças, integrais), exceto com hipercalemia"],
      ["Álcool", "<b>Não há nível seguro</b>; mesmo pequenas doses causam prejuízo"],
      ["Tabagismo", "Cessar; suporte contínuo; medicamentos conforme o PCDT do Tabagismo"],
      ["Atividade física", "Qualquer aumento já ajuda. <b>Pelo menos 150 min/semana</b> moderada (maior benefício com 300). Aeróbico ≥ 3×/semana, ≥ 30 min. Resistido complementar: 8–10 exercícios, 1–3 séries de 8–12 repetições, pausas de 90 s"],
      ["Estresse", "Técnicas de controle (meditação e outras)"],
      ["Autocuidado", "Intervenções educativas que promovam mudança de comportamento"],
      ["Saúde bucal", "Avaliação antes de procedimentos com risco de sangramento"],
      ["Sono", "Horário regular, 7–8 h, evitar telas antes de dormir, menos cafeína e álcool à noite; avaliar insônia e apneia"]
    ]},
    { t: "box", v: "trat", titulo: "Como reduzir o sal na prática", html: "<ul><li><b>Sal de ervas</b>, na mesma quantidade em que se usaria o sal: 1 colher de sopa de sal + 5 colheres de sopa de alecrim + 6 de salsinha + 6 de manjericão + 6 de orégano (todos desidratados).</li><li>Evitar: fast food, bacon, charque, conservas e enlatados, queijos amarelos, embutidos, temperos prontos e caldos em tablete, shoyu, molho inglês, ketchup, mostarda, maionese, sopas desidratadas, salgadinhos.</li><li>Sal rosa do Himalaia e sal marinho têm <b>o mesmo sódio</b> do sal comum.</li><li>Substituto com cloreto de potássio ajuda, mas é <b>contraindicado com hipercalemia</b>.</li><li>Aproveitar cascas, talos e sementes (higienizados).</li></ul>" },
    { t: "tabela", titulo: "Quadro 11 — Potássio por porção", head: ["Alimento", "Porção", "Potássio (mg)"], rows: [
      ["Banana", "1 unidade", "376"], ["Leite", "1 copo", "266"], ["Salada (tomate, cebola, alface)", "1 prato de sobremesa", "260"],
      ["Feijão", "1 concha", "230"], ["Melão", "1 porção", "216"], ["Extrato de tomate", "3 colheres de sopa", "204"],
      ["Laranja", "1 unidade", "163"], ["Iogurte", "1 porção", "150"], ["Pão integral", "1 fatia", "80"]
    ], nota: "Aumentar o potássio só para quem <b>não tem DRC estágio 3 a 5</b>. Preferir alimentos a suplementos." },
    { t: "box", v: "alerta", titulo: "Gestante", html: "<p>O tratamento não medicamentoso <b>não deve ser usado sozinho</b> se a PAS ficar acima de 160 por mais de 15 minutos: hipertensão grave na gestação é indicação de internação.</p>" }
  ]
},
{
  id: "has-inicio", num: "17", titulo: "Quando e como iniciar o anti-hipertensivo", grupo: "has-trat", pag: 32,
  fonte: "PCDT HAS 2025 (item 10.c.i–ii; Figura 1 e algoritmo sem comorbidades)",
  resumo: "Grau 1 de risco baixo e idoso frágil: monoterapia. Grau 1 de risco moderado/alto e graus 2–3: dois fármacos. Sem meta: aumentar dose, 3º fármaco, espironolactona.",
  secoes: [
    { t: "tabela", titulo: "Figura 1 — Definição do tratamento (adultos, PA de consultório)", head: ["Situação", "Tratamento", "Acompanhamento"], rows: [
      ["Normal alta (130–139/85–89), risco baixo ou moderado", "Só não medicamentoso", "3 a 6 meses"],
      ["Normal alta, risco alto ou muito alto", "Não medicamentoso + <b>monoterapia</b> + estatina", "3 a 6 meses"],
      ["Grau 1, risco baixo ou moderado", "Não medicamentoso + medicamentoso", "3 a 6 meses"],
      ["Grau 1, risco alto ou muito alto", "Não medicamentoso + medicamentoso (+ estatina)", "A cada 6 meses (conforme a figura)"],
      ["Grau 2 (160–179/100–109)", "Não medicamentoso + medicamentoso", "A cada 3 meses"],
      ["Grau 3 (≥ 180/110)", "Não medicamentoso + medicamentoso", "A cada 3 meses"]
    ], nota: "PA não controlada no seguimento → reavaliar adesão, retorno em 1 mês. Texto do item 10.c.i: grau 1 de risco baixo ou idoso frágil → <b>monoterapia</b>; grau 1 de risco moderado/alto, ou com lesão de órgão-alvo, e graus 2 e 3 → <b>combinação de 2 fármacos</b> de mecanismos diferentes." },
    { t: "fluxo", titulo: "Algoritmo sem comorbidades (≥ 18 anos)", passos: [
      { pergunta: "Tem doença coronariana, DRC, insuficiência cardíaca com FE reduzida ou fibrilação atrial?", sim: { tipo: "alerta", html: "Usar o <a href=\"#/hipertensao-diabetes/has-comorbidades\">algoritmo específico</a>." } },
      { pergunta: "Grau 1 com risco baixo, ou idoso frágil?", sim: { tipo: "talvez", html: "<b>Monoterapia</b> (classe definida pela equipe e pela preferência da pessoa). Sem meta → combinação dupla." }, nao: { tipo: "atb", html: "<b>Combinação dupla: (IECA ou BRA) + (BCC ou diurético)</b>." } },
      { pergunta: "Atingiu a meta com a combinação dupla?", sim: { tipo: "nao-atb", html: "Manter." }, nao: { tipo: "atb", html: "Aumentar gradualmente até a dose máxima; depois <b>combinação tripla: (IECA ou BRA) + BCC + diurético</b>." } },
      { pergunta: "Atingiu a meta com a tripla?", sim: { tipo: "nao-atb", html: "Manter." }, nao: { tipo: "alerta", html: "<b>4º fármaco:</b> espironolactona (preferencial) ou alfabloqueador, betabloqueador ou hidralazina; considerar cardiologista." } }
    ], nota: "Betabloqueador em qualquer etapa só com indicação específica: angina, pós-infarto, insuficiência cardíaca, controle de frequência, ou <b>mulher em idade reprodutiva ou planejando gravidez</b>. IECA de escolha: enalapril. Antes de intensificar, <b>avaliar a adesão com 1 mês</b>." },
    { t: "box", v: "trat", titulo: "Escolha da classe", html: "<ul><li>As 5 classes principais (IECA, BRA, BCC, diurético tiazídico, betabloqueador) têm desfechos semelhantes; escolher por comorbidade, raça/etnia, contraindicação, acesso e preferência.</li><li><b>IECA/BRA:</b> preferir com proteinúria, diabetes, insuficiência cardíaca ou doença renal. Nunca IECA + BRA juntos.</li><li><b>IECA:</b> tosse em até 10%; angioedema raro (ambos mais frequentes em afrodescendentes).</li><li><b>Diurético de alça:</b> com doença renal (TFGe &lt; 30) ou insuficiência cardíaca.</li><li><b>População preta:</b> em monoterapia, priorizar <b>tiazídico</b> (ou tiazídico + BCC) em vez de IECA/BRA.</li><li>Preferir esquemas com <b>menos comprimidos e menos tomadas</b>.</li></ul>" },
    { t: "box", v: "info", titulo: "Não incorporados ao SUS", html: "<p>Combinações fixas benazepril + anlodipino e losartana + hidroclorotiazida, clortalidona e benazepril: avaliados pela Conitec, <b>não incorporados</b>. O PCDT recomenda associar as classes separadamente.</p>" }
  ]
},
{
  id: "has-comorbidades", num: "18", titulo: "Algoritmo com comorbidades (DRC, IC, FA, coronariopatia)", grupo: "has-trat", pag: 39,
  fonte: "PCDT HAS 2025 (algoritmo na presença de comorbidades e notas)",
  resumo: "DRC: IECA/BRA + BCC ou diurético. ICFEr: IECA/BRA + BB + espironolactona. FA: BRA + BB ou BCC não-DHP. Coronariopatia: IECA/BRA + BB.",
  secoes: [
    { t: "tabela", titulo: "Passos por comorbidade", head: ["Comorbidade", "Passo 1", "Passo 2", "Passo 3"], rows: [
      ["<b>Doença renal crônica</b> (TFGe &lt; 60)", "(IECA ou BRA) + BCC <b>ou</b> (IECA ou BRA) + diurético (tiazídico ou de alça)", "(IECA ou BRA) + BCC + diurético", "+ espironolactona, alfabloqueador, BB ou hidralazina"],
      ["<b>Insuficiência cardíaca com FE reduzida</b>", "Tripla: (IECA ou BRA) + BB + espironolactona", "+ diurético tiazídico ou de alça", "+ BCC-DHP"],
      ["<b>Fibrilação atrial</b>", "BRA + (BB ou BCC não-DHP) <b>ou</b> BB + BCC", "Tripla: (IECA ou BRA) + BB + (BCC-DHP ou tiazídico) <b>ou</b> BB + BCC-DHP + (tiazídico ou hidralazina)", "—"],
      ["<b>Doença arterial coronariana</b>", "Idoso frágil ou ≥ 80 anos: monoterapia. Demais: (IECA ou BRA) + BB", "(IECA ou BRA) + BB + (BCC ou diurético)", "+ espironolactona, outro diurético, alfabloqueador ou hidralazina"]
    ]},
    { t: "lista", titulo: "Notas do algoritmo", itens: [
      "DRC: queda da TFGe e alta da creatinina são esperadas com IECA/BRA; <b>aumento da creatinina &gt; 30%</b> → avaliar doença renovascular",
      "TFGe &lt; 30: usar <b>diurético de alça</b> (tiazídico perde efeito)",
      "<b>Espironolactona:</b> risco de hipercalemia, sobretudo com TFGe &lt; 45 ou potássio basal ≥ 4,5",
      "Insuficiência cardíaca sem necessidade de anti-hipertensivo: seguir o PCDT da ICFEr",
      "FA: considerar anticoagulação pelo escore CHA2DS2-VASc",
      "<b>Não associar BB + BCC não-DHP (verapamil)</b>: bradicardia acentuada",
      "Avaliar adesão em 1 mês antes de definir falha"
    ]}
  ]
},
{
  id: "has-medicamentos", num: "19", titulo: "Anti-hipertensivos do SUS: doses, efeitos e contraindicações", grupo: "has-trat", pag: 41,
  fonte: "PCDT HAS 2025 (itens 10.c.iii–viii; Quadros 12, 13, 14 e 18)",
  resumo: "Doses habituais e máximas, Farmácia Popular, efeitos adversos de cada classe e contraindicações.",
  secoes: [
    { t: "tabela", titulo: "Quadro 18 — Esquemas em adultos", busca: true, head: ["Medicamento (apresentação)", "Dose habitual/dia", "Máxima/dia", "Tomadas"], rows: [
      [{ grupo: "IECA" }],
      ["<b>Captopril</b> (25 mg)", "25–150 mg", "250 mg", "2–3"],
      ["<b>Enalapril</b> (5, 10, 20 mg)", "5–40 mg", "40 mg", "1–2"],
      [{ grupo: "BRA" }],
      ["<b>Losartana</b> (50 mg)", "50–100 mg", "100 mg", "1–2"],
      [{ grupo: "Bloqueadores dos canais de cálcio" }],
      ["<b>Anlodipino</b> (5, 10 mg)", "2,5–10 mg", "10 mg", "1"],
      ["<b>Nifedipino</b> (10 mg)", "10–60 mg", "60 mg", "1–3"],
      ["<b>Verapamil</b> (80, 120 mg)", "120–360 mg", "480 mg", "1–2"],
      [{ grupo: "Betabloqueadores" }],
      ["<b>Propranolol</b> (10, 40 mg)", "80–320 mg", "640 mg", "2–3"],
      ["<b>Atenolol</b> (50, 100 mg)", "50–100 mg", "100 mg", "1–2"],
      ["<b>Carvedilol</b> (3,125; 6,25; 12,5; 25 mg)", "12,5–50 mg", "50 mg", "1–2"],
      ["<b>Metoprolol</b> succinato (25, 50, 100 mg LP) ou tartarato (100 mg)", "50–200 mg", "200 mg", "1–2"],
      [{ grupo: "Diuréticos" }],
      ["<b>Hidroclorotiazida</b> (12,5; 25 mg)", "25–50 mg", "200 mg", "1–2"],
      ["<b>Furosemida</b> (40 mg)", "20–80 mg", "conforme resposta", "1–3"],
      ["<b>Espironolactona</b> (25, 100 mg)", "25–100 mg", "200 mg", "1–2"],
      [{ grupo: "Outros (hipertensão resistente)" }],
      ["<b>Metildopa</b> (250 mg)", "500–2.000 mg", "3 g", "2–3"],
      ["<b>Doxazosina</b> (2, 4 mg)", "1–16 mg", "16 mg", "1"],
      ["<b>Hidralazina</b> (25, 50 mg)", "50–200 mg", "200 mg", "2–3"]
    ], nota: "Com várias tomadas, dividir a dose diária. <b>Farmácia Popular:</b> atenolol 25 mg, anlodipino 5 mg, captopril 25 mg, propranolol 40 mg, espironolactona 25 mg, furosemida 40 mg, hidroclorotiazida 25 mg, losartana 50 mg, enalapril 10 mg e metoprolol succinato 25 mg." },
    { t: "tabela", titulo: "Efeitos adversos a orientar", head: ["Classe", "O que observar"], rows: [
      ["BRA (losartana)", "Alteração transitória de ureia/creatinina, hipercalemia (sobretudo na insuficiência renal), exantema raro. Contraindicado na gestação"],
      ["BCC", "Dose-dependentes: <b>edema maleolar</b>, cefaleia latejante, constipação, tontura. Evitar (sobretudo verapamil) na disfunção miocárdica/IC"],
      ["Diuréticos", "Fraqueza, câimbras, hipovolemia, disfunção erétil. Tiazídico: monitorar sódio, potássio, ácido úrico e cálcio; evitar com gota"],
      ["IECA", "<b>Tosse seca</b> (mais comum); piora renal transitória — suspender e investigar se ureia/creatinina subirem &gt; 30%; hipercalemia; angioedema raro. Contraindicado na gestação"],
      ["Betabloqueadores", "Broncoespasmo, bradicardia, bloqueio AV, extremidades frias, insônia, pesadelos, depressão, disfunção sexual; podem piorar glicose e lipídios (exceto carvedilol). <b>Não suspender abruptamente</b> (retirar em 2–4 semanas)"],
      ["Metildopa", "Febre, anemia hemolítica, galactorreia, disfunção hepática"],
      ["Doxazosina", "Hipotensão postural, incontinência urinária, mais insuficiência cardíaca"],
      ["Hidralazina", "Cefaleia, rubor, taquicardia reflexa, reação lúpus-like"]
    ]},
    { t: "tabela", titulo: "Quadro 12 — Contraindicações e uso cauteloso", head: ["Classe", "Contraindicação", "Cautela"], rows: [
      ["BCC di-hidropiridínico (anlodipino, nifedipino)", "—", "Taquiarritmia; IC com FE reduzida classe III/IV; edema de perna grave prévio"],
      ["BCC não di-hidropiridínico (verapamil)", "Bloqueio sinoatrial/AV de alto grau; FE &lt; 40%; FC &lt; 60", "Constipação"],
      ["Betabloqueadores", "Asma grave; bloqueio sinoatrial/AV de alto grau", "Síndrome metabólica, intolerância à glicose, atletas"],
      ["BRA", "Gravidez; potássio &gt; 5,5; estenose renal bilateral", "Mulher em idade reprodutiva sem contracepção confiável"],
      ["Tiazídicos", "Gota", "Síndrome metabólica, intolerância à glicose, gravidez, hipercalcemia, hipocalemia"],
      ["IECA", "Gravidez; angioedema prévio; potássio &gt; 5,5; estenose renal bilateral", "Mulher em idade reprodutiva sem contracepção confiável"]
    ], nota: "Outras do item 10.c.vii: nifedipino não com rifampicina e não antes de 20 semanas de gestação nem na amamentação (pela bula citada no PCDT); hidroclorotiazida contraindicada com clearance &lt; 30; espironolactona contraindicada com hipercalemia, insuficiência renal aguda ou anúria; metildopa contraindicada em hepatopatia ativa e com IMAO; losartana não no 2º e 3º trimestres." }
  ]
},
{
  id: "has-crise", num: "20", titulo: "Crise hipertensiva na UBS: urgência, emergência e pseudocrise", grupo: "has-trat", pag: 17,
  fonte: "PCDT HAS 2025 (itens 7.d, 10.c.iv e 13; Quadros 8 e 15)",
  resumo: "PAS ≥ 180 ou PAD ≥ 120. Com lesão aguda de órgão-alvo = emergência (urgência, tratamento IV). Sem lesão = urgência: reduzir em 24–48 h por via oral. Captopril é VO, não sublingual.",
  secoes: [
    { t: "fluxo", titulo: "Abordagem", passos: [
      { pergunta: "PAS ≥ 180 ou PAD ≥ 120: a técnica foi correta?", sim: { tipo: "talvez", html: "Repetir com técnica e manguito adequados, em ambiente calmo. Erro de técnica, dor, ansiedade, retenção urinária ou avental branco = <b>pseudocrise</b>." } },
      { pergunta: "Há sinal de lesão aguda de órgão-alvo?", itens: ["Neurológico: cefaleia intensa, confusão, sonolência, convulsão, déficit focal, alteração visual", "Cardíaco: dor no peito, falta de ar, edema pulmonar", "Dor torácica/dorsal intensa (dissecção de aorta)", "Gestação (pré-eclâmpsia grave, eclâmpsia, HELLP)", "Uso de cocaína/crack/anfetamina; suspensão de clonidina ou betabloqueador"],
        sim: { tipo: "alerta", html: "<b>EMERGÊNCIA HIPERTENSIVA:</b> encaminhar ao serviço de urgência no mesmo dia (acionar SAMU/regulação). Tratamento IV, de preferência em UTI. Redução gradual: PA média ≤ 25% na 1ª hora; 160/100–110 em 2–6 h; 135/85 em 24–48 h." },
        nao: { tipo: "atb", html: "<b>URGÊNCIA HIPERTENSIVA ou pseudocrise:</b> ver conduta abaixo." } }
    ]},
    { t: "box", v: "trat", titulo: "Urgência hipertensiva / pseudocrise (sem lesão aguda) — conduta do PCDT", html: "<ul><li>Retirar o fator desencadeante; <b>observação em ambiente calmo</b>, analgésico e tranquilizante se necessário (isso já pode baixar a PA).</li><li><b>Não há benefício em baixar rápido</b>: risco de AVC, infarto, cegueira e lesão renal. Reduzir gradualmente com remédio <b>oral</b> em 24–48 h (alguns dias no idoso).</li><li>Risco iminente (aneurisma de aorta ou cerebral conhecido): reduzir em horas — <b>captopril 25 mg VO</b> (pico em 60–90 min; sem sobrecarga de volume). <b>Não é sublingual.</b></li><li>Já hipertenso: melhor estratégia é ajustar o tratamento e <b>retorno em 24–48 h</b>, buscando ≤ 160/95 em até 48 h.</li><li>Sem diagnóstico prévio: pode receber captopril VO e deve voltar à APS para definir se é hipertensão ou pseudocrise. Pseudocrise: ansiolítico pontual se necessário.</li><li>Permanecer algumas horas em observação; assintomático e com PA em queda → pode ir para casa.</li></ul>" },
    { t: "box", v: "alerta", titulo: "Investigar a causa", html: "<p>Mais comuns: <b>má adesão</b>, modo de vida, anti-inflamatórios, corticoides, anticoncepcional, imunossupressores, anabolizantes e simpaticomiméticos. Sintomas frequentes na urgência: cefaleia, dispneia, epistaxe, palpitação, ansiedade.</p>" },
    { t: "tabela", titulo: "Depois da crise", head: ["Situação", "Retorno"], rows: [
      ["Emergência hipertensiva", "Consulta ambulatorial em <b>7 dias</b> (pode precisar de especialista do órgão acometido)"],
      ["Urgência hipertensiva", "Retorno com o <b>médico da APS</b>, que mantém o cuidado longitudinal"],
      ["Qualquer encaminhado", "Continua acompanhado pela equipe de referência na APS"]
    ]},
    { t: "box", v: "info", titulo: "⚠️ Ponto do PCDT a observar", html: "<p>O item 10.c.iv descreve a urgência hipertensiva com observação no próprio serviço e liberação; o item 13 lista as <b>urgências hipertensivas entre os casos de encaminhamento no mesmo dia ao serviço de urgência</b>. Siga o fluxo de regulação do seu município. Ver <a href=\"#/hipertensao-diabetes/divergencias\">Divergências</a>.</p>" }
  ]
},
{
  id: "has-gestante", num: "21", titulo: "Hipertensão na gestação e no puerpério", grupo: "has-trat", pag: 20,
  fonte: "PCDT HAS 2025 (itens 7.f, 10.a.ii e 10.c.iv; Quadros 16 e 17)",
  resumo: "≥ 140/90 em 2 medidas com 4–6 h; ≥ 160/110 repetir em 15 min e tratar. IECA, BRA, espironolactona e atenolol proibidos. Crise: nifedipino 10 mg VO ou hidralazina 5 mg IV; MgSO4.",
  secoes: [
    { t: "box", v: "diag", titulo: "Como medir e diagnosticar", html: "<ul><li>HAS na gestação: <b>PAS ≥ 140 ou PAD ≥ 90</b> (PAD no desaparecimento dos sons — fase V).</li><li>Sentada, manguito adequado, <b>duas medidas com 4 a 6 horas</b> de intervalo.</li><li><b>PAS ≥ 160 ou PAD ≥ 110: repetir em 15 minutos</b> (não em 4 h); mantendo ou subindo → tratar prontamente.</li><li>Preferir o <b>método manual auscultatório</b>: aparelhos automáticos podem subestimar a PA.</li><li>Decúbito lateral esquerdo pode ser usado para repouso.</li></ul>" },
    { t: "tabela", titulo: "Formas", head: ["Quadro", "Definição"], rows: [
      ["HAS crônica", "Antes da gravidez ou antes de 20 semanas"],
      ["Hipertensão gestacional", "Após 20 semanas, previamente normotensa, <b>sem</b> proteinúria ou disfunção de órgão-alvo"],
      ["<b>Pré-eclâmpsia</b>", "Após 20 semanas + proteinúria significativa <b>ou</b> disfunção de órgão-alvo (plaquetas &lt; 150.000; TGO/TGP &gt; 40; creatinina &gt; 1,2), edema pulmonar, iminência de eclâmpsia. Restrição de crescimento fetal ou Doppler alterado devem levantar a suspeita mesmo sem proteinúria"],
      ["Pré-eclâmpsia sobreposta", "Após 20 semanas: surgimento ou piora de proteinúria, piora do controle (mais remédio) ou disfunção de órgão-alvo"],
      ["Eclâmpsia", "Convulsão tônico-clônica ou coma em qualquer quadro hipertensivo, na gravidez, parto ou puerpério imediato"],
      ["HELLP", "Hemólise (bilirrubina &gt; 1,2), TGO/TGP &gt; 70, plaquetas &lt; 100.000, DHL &gt; 600 — suspeitar na pré-eclâmpsia com plaquetopenia"]
    ]},
    { t: "box", v: "alerta", titulo: "Sinais de iminência de eclâmpsia — encaminhar já", html: "<p><b>Escotomas cintilantes, cefaleia occipital, dor epigástrica ou em hipocôndrio direito.</b> PAS ≥ 160 ou PAD ≥ 110, mesmo sem sintomas: indicação de profilaxia de convulsão com <b>sulfato de magnésio</b> (pode ser feito antes da remoção ao centro de referência).</p>" },
    { t: "tabela", titulo: "Quadro 16 — Anti-hipertensivos na gestação", head: ["Medicamento", "Posologia"], rows: [
      ["<b>Metildopa</b> 250 mg", "750–2.000 mg/dia em 2 a 4 tomadas"],
      ["<b>Nifedipino</b> 10 mg", "20–60 mg/dia em 2–3 tomadas, ou 20–120 mg/dia em 1–3 tomadas"],
      ["<b>Anlodipino</b> 5 e 10 mg", "5–20 mg/dia em 1–2 tomadas, ou 20–60 mg/dia em 2–3 tomadas (assim no Quadro 16)"],
      ["<b>Hidralazina</b> 25 e 50 mg", "50–150 mg/dia em 2–3 tomadas"],
      ["<b>Metoprolol</b> 25, 50, 100 mg", "100–200 mg/dia em 1–2 tomadas"],
      ["<b>Carvedilol</b> 6,25 e 12,5 mg", "12,5–50 mg/dia em 1–2 tomadas; iniciar 12,5 mg/dia por 2 dias e depois aumentar"]
    ], nota: "BB e BCC foram mais eficazes que metildopa para prevenir HAS grave. Tratar a hipertensão persistente ≥ 140/90 visando PAD ~85 (início abaixo de 160/110 ainda é controverso, exceto com lesão de órgão-alvo)." },
    { t: "tabela", titulo: "Quadro 17 — Crise hipertensiva na gestante (serviço de referência)", head: ["Medicamento", "Como usar"], rows: [
      ["<b>Nifedipino</b> 10 mg", "10 mg <b>VO</b>; repetir 10 mg a cada 20–30 min se necessário; máximo 30 mg"],
      ["<b>Hidralazina</b> 20 mg/mL", "Diluir 1 ampola (1 mL) em 19 mL de água destilada = 1 mg/mL. 5 mg IV; repetir 5 mg a cada 20 min; máximo 30 mg"],
      ["Nitroprussiato de sódio 50 mg/2 mL", "Diluir em 248 mL de SG 5% = 200 mcg/mL; 0,5 a 10 mcg/kg/min IV contínuo"]
    ], nota: "Repetir enquanto PA &gt; 160/110. Monitorar o feto; hipotensão com desaceleração ou bradicardia fetal → decúbito lateral esquerdo e aumentar soro fisiológico." },
    { t: "box", v: "alerta", titulo: "Proibidos na gestação", html: "<ul><li><b>IECA, BRA e espironolactona</b> (malformação fetal);</li><li><b>Atenolol</b> (restrição de crescimento);</li><li>Evitar diurético na HAS pré-existente (depleção de volume).</li></ul><p>Mulher em idade reprodutiva com IECA/BRA: garantir contracepção confiável; planejando gravidez, considerar betabloqueador.</p>" },
    { t: "box", v: "trat", titulo: "Puerpério e amamentação", html: "<p>Os benefícios da amamentação superam os riscos. Podem ser usados: <b>nifedipino (prioridade; ou anlodipino se já usava)</b>, IECA, hidroclorotiazida, espironolactona, metoprolol, propranolol, hidralazina e metildopa. <b>Contraindicados:</b> clonidina e atenolol (muita excreção no leite) e BRA (sem estudos suficientes).</p>" }
  ]
},
{
  id: "has-especiais", num: "22", titulo: "Crianças, adolescentes e população preta", grupo: "has-trat", pag: 19,
  fonte: "PCDT HAS 2025 (itens 7.e e 10.c.iv; Quadros 9 e 19)",
  resumo: "Criança: classificar por percentil, 3 visitas; remédio se grau 2, sintomas, lesão, DRC, diabetes ou grau 1 sem resposta. População preta: tiazídico primeiro.",
  secoes: [
    { t: "tabela", titulo: "Quadro 9 — Classificação em crianças e adolescentes (3 visitas)", head: ["Classe", "1 a 13 anos", "≥ 13 anos"], rows: [
      ["Normal", "&lt; P90", "&lt; 120/&lt; 80"],
      ["Elevada", "≥ P90 e &lt; P95, ou 120/80 mas &lt; P95 (o que for menor)", "120–129/&lt; 80"],
      ["HAS grau 1", "≥ P95 e &lt; P95 + 12, ou 130/80 a 139/89 (o que for menor)", "130/80 a 139/89"],
      ["HAS grau 2", "≥ P95 + 12, ou ≥ 140/90 (o que for menor)", "≥ 140/90"]
    ], nota: "Percentis por idade, sexo e altura no Material Suplementar 1 do PCDT. Exames: eletrólitos, ureia, creatinina, perfil lipídico, urina; ultrassom renal em &lt; 6 anos. Com obesidade: HbA1c, enzimas hepáticas, lipídios." },
    { t: "box", v: "trat", titulo: "Tratamento na criança", html: "<p><b>Todos:</b> peso (IMC entre z-score −1 e +1 ou &lt; P95), <b>≥ 60 min/dia</b> de atividade moderada a vigorosa (fortalecimento 3 dias/semana, de forma lúdica), menos telas, controle do estresse, DASH com menos sódio, açúcar e ultraprocessados — com a família.</p><p><b>Remédio quando:</b> grau 1 que persiste apesar das mudanças; HAS sintomática; grau 2; lesão de órgão-alvo; DRC; DM1 ou DM2. Começar com a menor dose e aumentar a cada 2–4 semanas até &lt; P90. 1ª linha: IECA, BRA ou BCC (BB não em asma ou diabetes); 2º: tiazídico. <b>Sem resposta em 6 meses → especialista.</b></p>" },
    { t: "tabela", titulo: "Quadro 19 — Doses pediátricas", head: ["Medicamento", "Inicial", "Máxima"], rows: [
      ["Captopril", "0,3–0,5 mg/kg/dose, 3×/dia", "6 mg/kg/dia"], ["Enalapril", "0,08 mg/kg/dia, 2×/dia", "0,6 mg/kg/dia ou 40 mg/dia"],
      ["Losartana", "0,7 mg/kg/dia", "1,4 mg/kg/dia ou 100 mg/dia"], ["Anlodipino", "0,1 mg/kg/dia", "0,6 mg/kg/dia ou 10 mg/dia"],
      ["Nifedipino", "0,04–0,25 mg/kg/dia", "1–2 mg/kg/dia"], ["Hidroclorotiazida", "1 mg/kg/dia", "3 mg/kg/dia ou 50 mg/dia"],
      ["Atenolol", "0,5–1 mg/kg/dose", "2 mg/kg/dia ou 100 mg/dia"], ["Metoprolol succinato", "1–2 mg/kg/dia", "6 mg/kg/dia ou 200 mg/dia"],
      ["Propranolol", "1–2 mg/kg/dia", "4 mg/kg/dia ou 640 mg/dia"]
    ], nota: "Vários aprovados para adultos, com relatos de uso pediátrico (prescrição médica)." },
    { t: "box", v: "info", titulo: "População preta", html: "<p>Adultos pretos tendem a responder menos à monoterapia com IECA ou BRA. Priorizar <b>diurético tiazídico</b>, sozinho ou com BCC. BRA tem menos eventos adversos que IECA nessa população (tosse e angioedema são mais frequentes com IECA).</p>" }
  ]
},
{
  id: "has-acompanhamento", num: "23", titulo: "Acompanhamento, adesão e encaminhamento", grupo: "has-trat", pag: 55,
  fonte: "PCDT HAS 2025 (itens 11, 12 e 13; Quadro 20)",
  resumo: "Reavaliar 1 mês após iniciar/mudar; 2–4 vezes no 1º ano; semestral na meta. PA alta = procurar a causa antes de aumentar. Encaminhar: secundária, resistente, muito alto risco.",
  secoes: [
    { t: "tabela", titulo: "Quadro 20 — Monitoramento", head: ["Ação", "Quando"], rows: [
      ["Reavaliação", "<b>1 mês</b> após iniciar; 1 mês após cada mudança, até a meta"],
      ["Acompanhamento", "2 a 4 vezes no 1º ano (a cada 3–6 meses); <b>semestral</b> após a meta"],
      ["Exames", "Perfil lipídico, glicemia de jejum ou HbA1c, creatinina, potássio, sódio (com tiazídico), urina e ECG — <b>anualmente ou pelo menos a cada 2 anos</b>"]
    ]},
    { t: "lista", titulo: "Em cada consulta", itens: [
      "PA de consultório (padrão-ouro); MAPA se suspeita de avental branco/mascarada ou sintomas de hipotensão",
      "Adesão ao tratamento medicamentoso e não medicamentoso; efeitos adversos",
      "Alimentação, atividade física, tabaco, álcool, apneia, anticoncepcional e outros remédios que elevam a PA",
      "Sintomas de lesão: cefaleia, síncope, visão, déficit, cognição (cérebro/olhos); dor torácica, dispneia, edema, palpitação (coração); poliúria, noctúria, hematúria (rins); extremidades frias, claudicação",
      "Peso, altura, IMC, circunferência abdominal, ausculta cardíaca, pulsos, exame neurológico sumário",
      "Polifarmácia no idoso"
    ]},
    { t: "box", v: "alerta", titulo: "PA elevada no retorno", html: "<p><b>Sempre procurar a causa:</b> má adesão, avental branco, sal, álcool, anti-inflamatório. Corrigir e repetir a medida nas semanas seguintes. Se continuar alta, <b>intensificar</b> — a inércia clínica é uma das principais causas de mau controle no mundo.</p>" },
    { t: "tabela", titulo: "Adesão: dimensões e estratégias", head: ["Dimensão", "O que fazer"], rows: [
      ["Autocuidado apoiado", "Estratégias motivacionais, PA em casa, telemonitoramento, educação individual e em grupo, lembretes, <b>caixas organizadoras de remédios</b>, apoio familiar, mensagens no celular"],
      ["Tratamento", "Evitar dose alta em monoterapia, preferir remédios com menos efeitos, <b>receita de fácil entendimento</b>, cuidado diferenciado por grupo"],
      ["Equipe e sistema", "Vínculo, linguagem simples, <b>busca ativa de faltosos</b>, visita domiciliar, equipe multiprofissional (ACS, enfermeiro, farmacêutico, nutricionista, educador físico, psicólogo, assistente social), acesso aos remédios"]
    ], nota: "Fatores que pesam: socioeconômicos (renda, distância, zona rural), tratamento (custo, efeitos, complexidade), equipe, a própria pessoa (negação, crenças, apoio) e a doença (ausência de sintomas)." },
    { t: "lista", titulo: "Encaminhar à atenção especializada", itens: [
      "Suspeita de hipertensão secundária — suspeitar em <b>todo diagnóstico antes dos 40 anos</b>",
      "<b>Hipertensão resistente:</b> PA elevada após 6 meses com 3 medicamentos em dose adequada e boa adesão",
      "Múltiplas comorbidades ou complicações; risco cardiovascular muito alto",
      "Criança sem resposta à monoterapia em 6 meses",
      "<b>Mesmo dia, urgência:</b> AVC, síndrome coronariana, edema agudo de pulmão, dissecção de aorta, lesão renal aguda, feocromocitoma, emergência hipertensiva da gestação e urgência hipertensiva"
    ]},
    { t: "box", v: "info", titulo: "Rede de apoio", html: "<p>Medicamentos na Rename e na <b>Farmácia Popular</b>; <b>Programa Academia da Saúde</b> (práticas corporais, alimentação, educação em saúde); PICS como complemento, sem substituir o tratamento.</p>" }
  ]
}
]);
