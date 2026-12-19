/* Tabagismo — abordagem, tratamento, casos especiais, cigarro eletrônico e fontes
   Fonte principal: PCDT do Tabagismo (Portaria Conjunta SAES/SCTIE/MS nº 10/2020).
   `pag` = página do PDF do PCDT. */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["tabagismo"] = (window.GUIA_TOPICOS["tabagismo"] || []).concat([
{
  id: "abordagem-breve", num: "04", titulo: "Abordagem breve: PAAP e PAAPA", grupo: "abordagem", pag: 13,
  fonte: "PCDT do Tabagismo (2020), item 7.1",
  resumo: "PAAPA = Perguntar e Avaliar, Aconselhar, Preparar e Acompanhar, em 3 a 5 minutos, em qualquer consulta. Quem não quer parar agora: aconselhar e voltar ao assunto no próximo contato.",
  secoes: [
    { t: "tabela", head: ["Abordagem", "O que é", "Quando usar"], rows: [
      ["<b>PAAP</b> (breve/mínima)", "Perguntar e avaliar, aconselhar e preparar, <b>sem acompanhar</b>; cerca de 3 minutos", "Onde não dá para acompanhar: pronto-atendimento, triagem, acolhimento"],
      ["<b>PAAPA</b> (básica)", "Perguntar e avaliar, aconselhar, preparar e <b>acompanhar</b>; 3 a 5 minutos por contato", "<b>Indicada para todos os fumantes</b> e preferida, porque prevê o retorno na fase crítica da abstinência"]
    ]},
    { t: "lista", numerada: true, itens: [
      "<b>Você fuma? Há quanto tempo?</b> (separa experimentação de uso regular)",
      "<b>Quantos cigarros por dia?</b> (20 ou mais: abstinência provavelmente mais forte)",
      "<b>Quanto tempo após acordar acende o 1º cigarro?</b> (até 30 minutos: abstinência provavelmente mais forte)",
      "<b>O que acha de marcar uma data para deixar de fumar?</b> Se sim: quando?",
      "<b>Já tentou parar? O que aconteceu?</b> (o que ajudou e o que atrapalhou)"
    ]},
    { t: "fluxo", passos: [
      { pergunta: "Quer parar nos próximos 30 dias?", sim: { tipo: "atb", html: "<b>Preparar</b>: marcar a data; explicar a abstinência; estratégias para a vontade de fumar (tomar água várias vezes, escovar os dentes); quebrar os gatilhos (diminuir café e álcool, jogar fora isqueiros, evitar situações que levam a fumar, aprender a lidar com o estresse). Encaminhar ao tratamento e <b>marcar retorno</b>." }, nao: { tipo: "nao-atb", html: "<b>Aconselhar</b> com mensagem adaptada à idade e às doenças, <b>estimular a pensar no assunto</b> e abordar de novo no próximo contato. Mostrar que a equipe está disponível para apoiar." } }
    ]},
    { t: "texto", html: "Também ajuda: o <b>Disque Saúde 136</b> orienta sobre como parar de fumar. Três ou mais contatos telefônicos aumentam a chance de sucesso (PCDT, item 7.7.3)." }
  ]
},
{
  id: "diagnostico", num: "05", titulo: "Dependência de nicotina: diagnóstico e CID", grupo: "abordagem", pag: 7,
  fonte: "PCDT do Tabagismo (2020), itens 2 e 3",
  resumo: "Diagnóstico clínico: 3 ou mais critérios no último ano (fissura, perda de controle, abstinência, tolerância, abandono de outros prazeres, tempo gasto, uso apesar dos danos). Sem exames. CID-10 F17.",
  secoes: [
    { t: "box", v: "diag", titulo: "Dependente = 3 ou mais critérios nos últimos 12 meses", html: "<ul><li>Desejo forte e compulsivo de fumar (<b>fissura</b>)</li><li><b>Dificuldade para controlar</b> o uso (começar, parar, quantidade)</li><li><b>Abstinência</b> ao reduzir ou parar, e fumar para aliviá-la</li><li><b>Tolerância</b>: precisa de mais para ter o mesmo efeito</li><li><b>Abandono de outros prazeres</b> por causa do fumo</li><li><b>Mais tempo</b> gasto para conseguir, usar ou se recuperar</li><li><b>Continua fumando apesar dos danos</b> (câncer, humor deprimido, alteração cognitiva)</li></ul>" },
    { t: "texto", html: "O diagnóstico é <b>clínico</b>, pelo relato da pessoa: não há exame físico, laboratorial ou de imagem para isso. O grau de dependência pode ser medido com o <a href=\"#/tabagismo/calc-fagerstrom\">teste de Fagerström</a>." },
    { t: "tabela", head: ["CID-10", "Descrição"], rows: [
      ["F17.1", "Uso nocivo do fumo"],
      ["F17.2", "Síndrome de dependência do fumo"],
      ["F17.3", "Síndrome (estado) de abstinência do fumo"],
      ["T65.2", "Efeito tóxico do tabaco e da nicotina"],
      ["U07.0", "Doença relacionada ao uso de cigarro eletrônico (inclui EVALI)"]
    ]},
    { t: "texto", html: "O tabaco é causa de cerca de 50 doenças. Segundo a OMS, citada no PCDT, responde por 71% das mortes por câncer de pulmão, 42% das doenças respiratórias crônicas e cerca de 10% das doenças cardiovasculares, além de ser fator de risco para tuberculose." }
  ]
},
{
  id: "sessoes", num: "06", titulo: "Aconselhamento estruturado: as sessões do grupo", grupo: "tratamento", pag: 16,
  fonte: "PCDT do Tabagismo (2020), item 7.2.1",
  resumo: "Para todos em tratamento. Terapia cognitivo-comportamental, de preferência em grupo: 4 sessões semanais, 2 quinzenais e mensais até completar 12 meses. Material: Manual do Coordenador e Manuais do Participante (INCA).",
  secoes: [
    { t: "linha", marcos: [
      { quando: "Semana 1", oque: "<b>Sessão 1 — Entender por que se fuma e como isso afeta a saúde.</b> Ambivalência, métodos para parar, substâncias da fumaça. Tarefa: medir a própria dependência e escolher a <b>data</b> e o método para parar." },
      { quando: "Semana 2", oque: "<b>Sessão 2 — Os primeiros dias sem fumar.</b> Síndrome de abstinência e como superá-la, respiração e relaxamento, assertividade, pensamento construtivo. Tarefa: <b>parar na data escolhida</b>.", destaque: true },
      { quando: "Semana 3", oque: "<b>Sessão 3 — Como vencer os obstáculos para continuar sem fumar.</b> Benefícios físicos, ganho de peso, álcool, apoio das pessoas, como lidar com a fissura." },
      { quando: "Semana 4", oque: "<b>Sessão 4 — Benefícios de parar de fumar.</b> Armadilhas que levam à recaída, benefícios a longo prazo, plano de prevenção da recaída e orientação a quem ainda não conseguiu." },
      { quando: "Semanas 6 e 8", oque: "<b>Duas sessões quinzenais</b> de manutenção, sem roteiro: dificuldades e estratégias de cada um." },
      { quando: "Até 12 meses", oque: "<b>Uma sessão mensal aberta</b> para prevenir a recaída, até completar 1 ano." }
    ]},
    { t: "lista", itens: [
      "Coordenado por profissional de nível superior capacitado (médico, enfermeiro, psicólogo, nutricionista, farmacêutico, assistente social, entre outros)",
      "Pode ser <b>individual</b> quando o grupo não for possível; o formato depende do que a pessoa e o serviço conseguem",
      "<b>Aconselhamento + medicamento é mais eficaz</b> do que qualquer um dos dois sozinho"
    ]}
  ]
},
{
  id: "medicamentos", num: "07", titulo: "Medicamentos: doses e modo de usar", grupo: "tratamento", pag: 37,
  fonte: "PCDT do Tabagismo (2020), itens 7.3, 7.5 e Tabela 1",
  resumo: "Adesivo 21/14/7 mg (4 semanas cada, a partir da dose inicial), goma ou pastilha 2 mg na fissura (até 5/dia na TRN combinada; até 15/dia na TRN isolada), bupropiona 150 mg 1x/dia por 3 dias e depois 2x/dia até o 84º dia.",
  secoes: [
    { t: "tabela", head: ["Cigarros por dia", "Adesivo inicial"], rows: [
      ["Até 5", "<b>Sem adesivo</b>: goma ou pastilha (até 5 de 2 mg/dia)"],
      ["6 a 10", "<b>7 mg</b>/dia"],
      ["11 a 19", "<b>14 mg</b>/dia"],
      ["20 ou mais", "<b>21 mg</b>/dia"],
      [{ grupo: "Associação de adesivos (mais de 20 cigarros/dia, com dificuldade para reduzir e motivado a parar)" }],
      ["Mais de 20 até 30", "<b>21 + 7 mg</b>/dia"],
      ["Mais de 30 até 40", "<b>21 + 14 mg</b>/dia"],
      ["Mais de 40", "<b>21 + 21 mg</b>/dia (máximo 42 mg/dia)"]
    ]},
    { t: "texto", html: "Regra: <b>1 mg de nicotina por cigarro</b> fumado, sem passar de 42 mg/dia. Na associação, retirar <b>7 mg por semana</b>, conforme os sintomas de abstinência." },
    { t: "tabela", head: ["Medicamento", "Posologia", "Como usar"], rows: [
      ["<b>Adesivo</b> 7, 14, 21 mg", "Semanas 1–4: 21 mg · semanas 5–8: 14 mg · semanas 9–12: 7 mg (a partir da dose inicial)", "Aplicar <b>pela manhã</b> em pele coberta (parte de cima do tórax ou braços), trocar na mesma hora todo dia, <b>fazer rodízio</b> do local, evitar sol no local"],
      ["<b>Goma</b> 2 mg", "TRN combinada: nos momentos de fissura, até <b>5/dia</b>. TRN isolada: 1 a cada 1–2 h (sem. 1–4), 2–4 h (5–8), 4–8 h (9–12); máximo <b>15/dia</b>", "Tomar um copo de água antes. Mascar até sentir sabor forte ou formigamento, <b>parar e deixar entre a bochecha e a gengiva</b> por ~2 min; repetir por 30 min"],
      ["<b>Pastilha</b> 2 mg", "Mesmo esquema da goma; máximo <b>15/dia</b> na TRN isolada", "Mover de um lado para o outro da boca até dissolver (20–30 min). Não partir, mastigar ou engolir. Não comer nem beber com a pastilha na boca"],
      ["<b>Bupropiona</b> 150 mg (liberação prolongada)", "Dias 1–3: 150 mg pela manhã · dias 4–84: 150 mg pela manhã + 150 mg <b>8 h depois</b>. Máximo 300 mg/dia", "Engolir inteiro. Segunda dose <b>não depois das 16 h</b> (insônia). <b>Receita médica de controle especial</b>"]
    ]},
    { t: "box", v: "alerta", titulo: "TRN só depois de parar", html: "A reposição de nicotina, isolada ou combinada, <b>começa no dia em que a pessoa para de fumar</b> e <b>não pode ser usada junto com o cigarro</b> ou outros produtos de tabaco." },
    { t: "box", v: "info", titulo: "Ajustes da bupropiona", html: "<b>Mais de 65 anos</b>, <b>doença renal ou hepática crônica</b>: 150 mg/dia, pela manhã. Quem parou de fumar sem abstinência pode manter 150 mg/dia (critério médico). Trabalhador noturno: 1ª dose ao acordar. Gastrite: tomar após comer." },
    { t: "texto", html: "Vareniclina: não está no SUS. A Conitec recomendou não incorporar em 2019, porque não foi superior à TRN combinada (adesivo + forma rápida)." }
  ]
},
{
  id: "contraindicacoes", num: "08", titulo: "Contraindicações e efeitos adversos", grupo: "tratamento", pag: 21,
  fonte: "PCDT do Tabagismo (2020), itens 7.6 e 7.7",
  resumo: "Adesivo: IAM há menos de 15 dias, arritmia grave, angina instável, doença vascular periférica, úlcera péptica, doença de pele, gravidez e lactação. Bupropiona: epilepsia, convulsão febril na infância, tumor de SNC, TCE, EEG alterado, IMAO (esperar 15 dias).",
  secoes: [
    { t: "tabela", head: ["Medicamento", "Contraindicações"], rows: [
      ["<b>Adesivo</b>", "IAM nos últimos 15 dias, arritmia grave (fibrilação atrial), angina instável, doença vascular isquêmica periférica, úlcera péptica, doenças de pele, <b>gravidez e lactação</b>"],
      ["<b>Goma</b>", "Incapacidade de mascar, lesão na boca, úlcera péptica, subluxação da ATM, prótese dentária móvel"],
      ["<b>Pastilha</b>", "Lesão na boca, úlcera péptica, prótese dentária móvel, edema de corda vocal (edema de Reinke)"],
      ["<b>Bupropiona</b>", "Epilepsia, convulsão febril na infância, tumor do SNC, história de TCE, EEG alterado, uso de <b>IMAO</b> (selegilina, fenelzina, tranilcipromina, isocarboxazida); após parar o IMAO, esperar 15 dias"]
    ]},
    { t: "box", v: "info", titulo: "Cardiopatas", html: "A TRN é <b>bem tolerada no cardiopata crônico estável</b>. Após evento agudo (IAM), evitar nas <b>primeiras 2 semanas</b>; o uso antes disso é decisão médica, pesando risco e benefício." },
    { t: "tabela", head: ["Medicamento", "Efeitos adversos mais comuns"], rows: [
      ["Adesivo", "Coceira e vermelhidão no local, cefaleia, tontura, náusea, dispepsia, <b>sonhos estranhos e insônia</b>; tremor e palpitação sugerem dose alta. Irritação da pele: creme de corticoide na noite anterior e no dia seguinte, lavando e secando antes do próximo adesivo"],
      ["Goma e pastilha", "Tosse, soluço (mais com pastilha), irritação na garganta, estomatite, boca seca, alteração do paladar, indigestão, gases"],
      ["Bupropiona", "Boca seca, <b>insônia</b>, cefaleia, náusea, tontura, ansiedade, alteração de humor, perda de apetite. <b>Convulsão</b>: cerca de 1 em 1.000 na dose de 300 mg"]
    ]},
    { t: "texto", html: "Interações da bupropiona: carbamazepina, barbitúricos, fenitoína, antipsicóticos, corticoides e hipoglicemiantes. Em caso de efeito relevante, ajustar a dose ou suspender." }
  ]
},
{
  id: "abstinencia", num: "09", titulo: "Abstinência, fissura e recaída", grupo: "tratamento", pag: 9,
  fonte: "PCDT do Tabagismo (2020), itens 2, 6.1 e 7.1",
  resumo: "A nicotina dura cerca de 2 horas no sangue; quando cai, vêm irritação, ansiedade, humor deprimido e fome. Estratégias para a fissura e acolhimento na recaída, que pode acontecer em qualquer tratamento de dependência.",
  secoes: [
    { t: "box", v: "info", titulo: "O que a pessoa pode sentir", html: "Irritação, ansiedade, humor deprimido, <b>aumento do apetite</b>, dificuldade de concentração, insônia e <b>fissura</b> (vontade forte de fumar). Costuma ser mais forte em quem fuma <b>20 ou mais cigarros por dia</b> ou acende o 1º cigarro <b>até 30 minutos depois de acordar</b>." },
    { t: "lista", itens: [
      "<b>Na fissura</b>: tomar água várias vezes, escovar os dentes, respirar fundo, mudar de lugar ou de atividade; a vontade passa em poucos minutos",
      "<b>Quebrar os gatilhos</b>: diminuir café e álcool, jogar fora cigarros e isqueiros, evitar lugares e situações ligados ao cigarro",
      "<b>Estresse</b>: exercícios de respiração e relaxamento (sessão 2)",
      "<b>Ganho de peso</b>: alimentação e atividade física (sessão 3); não é motivo para voltar a fumar",
      "Pedir apoio da família e de quem convive com a pessoa"
    ]},
    { t: "box", v: "trat", titulo: "Recaída", html: "Acolher a pessoa, <b>reforçar o que ela já conseguiu</b> e a decisão de parar. Explicar que recair não significa que é impossível parar. Decidir juntos o próximo tratamento: pode manter ou trocar o medicamento (o mesmo remédio continua funcionando numa nova tentativa), considerando os efeitos adversos que teve antes. Se possível, acompanhamento psicológico." }
  ]
},
{
  id: "casos-especiais", num: "10", titulo: "Gestantes, adolescentes, idosos e outros casos", grupo: "tratamento", pag: 9,
  fonte: "PCDT do Tabagismo (2020), item 6",
  resumo: "Gestante e nutriz: só aconselhamento, sem medicamento. Menor de 18: aconselhamento, de preferência em grupo. Idoso: mesmo tratamento (bupropiona 150 mg/dia). TB, câncer, transtorno mental e internados: tratar o tabagismo.",
  secoes: [
    { t: "tabela", head: ["Situação", "Conduta"], rows: [
      ["<b>Gestantes e nutrizes</b>", "<b>Aconselhamento estruturado, sem medicamento</b> (não há evidência suficiente de segurança e eficácia de TRN e bupropiona na gestação). Benefício até 17 meses após o parto"],
      ["<b>Adolescentes</b> (&lt; 18 anos)", "Aconselhamento estruturado, <b>de preferência em grupo</b>. Bupropiona não preconizada. Atenção a produtos novos, como o cigarro eletrônico"],
      ["<b>Idosos</b>", "Mesmo tratamento do adulto, salvo comorbidade que contraindique algum remédio. Acima de 65 anos: bupropiona <b>150 mg/dia pela manhã</b>"],
      ["<b>Tuberculose</b>", "Tratar a dependência em <b>qualquer fase</b> do tratamento da TB, com as mesmas medidas da população geral"],
      ["<b>Câncer</b>", "Começar o tratamento do tabagismo <b>o mais cedo possível</b>, com aconselhamento + medicamento"],
      ["<b>Transtorno mental</b> (inclui álcool e outras drogas)", "Oferecer aconselhamento e medicamento. Quem tem história psiquiátrica deve passar pela saúde mental; o tratamento do tabagismo pode ser junto ou depois. Bupropiona com avaliação médica, de preferência de especialista"],
      ["<b>Internados</b>", "Intervenção intensiva durante a internação, com contato de apoio por pelo menos 1 mês após a alta"],
      ["<b>Instituições de longa permanência e presídios</b>", "Abordagem e medicamento funcionam como na população geral"]
    ]},
    { t: "texto", html: "Veja também os guias <a href=\"#/prenatal\">Pré-natal</a>, <a href=\"#/tuberculose\">Tuberculose</a> e <a href=\"#/hipertensao-diabetes\">Hipertensão e Diabetes</a>." }
  ]
},
{
  id: "cigarro-eletronico", num: "11", titulo: "Cigarro eletrônico (vape, pod) e outros produtos", grupo: "tratamento", pag: 1,
  fonte: "Anvisa RDC nº 855/2024 · MS, Codificação das causas de morte com menção da doença relacionada ao uso de cigarro eletrônico (2025) · Nota Técnica Conjunta nº 233/2025-SVSA/SAPS/MS–INCA–Anvisa (citada) · PCDT do Tabagismo (2020)",
  resumo: "Cigarro eletrônico é proibido no Brasil (RDC 855/2024) e não é tratamento para parar de fumar. Quem usa tem dependência de nicotina e é tratado com a mesma abordagem do PCDT. CID U07.0 para doença relacionada (inclui EVALI).",
  secoes: [
    { t: "lista", itens: [
      "Pergunte sempre: <b>“Você usa cigarro eletrônico, vape ou pod?”</b>, além de cigarro comum, palheiro, narguilé e tabaco aquecido",
      "Os <b>dispositivos eletrônicos para fumar</b> (DEF) têm fabricação, importação, venda, propaganda e transporte <b>proibidos</b> no Brasil (Anvisa, RDC nº 855/2024), incluindo o tabaco aquecido e os refis",
      "O INCA/Ministério da Saúde <b>não reconhece o cigarro eletrônico como tratamento</b> para parar de fumar",
      "A dependência de nicotina do usuário de vape é tratada com a <b>mesma abordagem do PCDT</b>: PAAPA, aconselhamento estruturado e, quando indicado, medicamento",
      "A Atenção Primária tem papel central na prevenção e no tratamento (Nota Técnica Conjunta nº 233/2025, MS/INCA/Anvisa)"
    ]},
    { t: "box", v: "alerta", titulo: "EVALI: lesão pulmonar pelo cigarro eletrônico", html: "Tosse, falta de ar, dor no peito, febre, náusea/vômito ou diarreia em quem usa cigarro eletrônico (sobretudo nos últimos 90 dias): pensar em <b>EVALI</b> e encaminhar para avaliação médica ou urgência. Registrar com o CID <b>U07.0</b> (doença relacionada ao uso de cigarro eletrônico). Na declaração de óbito, o MS (2025) orienta codificar <b>F17.2 + U07.0</b>.<br>⚠️ A lista de sintomas segue a definição do CDC (EUA); o documento do MS trata só da codificação. Há nota técnica INCA/Anvisa (2025) sobre a <b>notificação de EVALI</b>, que não consegui abrir: confirme com a vigilância do seu município como notificar." },
    { t: "box", v: "alerta", titulo: "⚠️ Dose de reposição para quem usa vape", html: "O PCDT de 2020 calcula a dose pelo número de <b>cigarros por dia</b>. Ainda não há equivalência oficial nacional entre puffs, pods ou mL e cigarros. Notas técnicas municipais e do INCA (2025) mantêm o tratamento do cigarro comum; não consegui abrir os textos para conferir as doses. Decida a dose com o médico ou conforme o protocolo do seu município." }
  ]
},
{
  id: "divergencias", num: "12", titulo: "Divergências e pontos de atenção", grupo: "fontes", pag: 1,
  fonte: "Comparação feita pelo Guia + Enfermagem entre as fontes oficiais citadas",
  resumo: "Goma/pastilha 5 x 15 por dia; '3 gomas de 4 mg' que o SUS não fornece; esquema do adesivo só a partir de 21 mg; adolescentes; Fagerström com faixas que não fecham; critérios 'sem remédio' vindos de opinião de especialistas; quem prescreve TRN; vape sem dose oficial.",
  secoes: [
    { t: "tabela", head: ["Ponto", "O que dizem as fontes", "O que o guia faz"], rows: [
      ["Máximo de goma/pastilha", "TRN combinada: até <b>5/dia</b> (“boa prática”). TRN isolada: até <b>15/dia</b>", "Mostra os dois limites, cada um no seu esquema"],
      ["Goma de 4 mg", "Item 7.5.2: “até 5 gomas de 2 mg ou 3 gomas de 4 mg”, mas o PCDT só lista goma e pastilha de <b>2 mg</b> no SUS", "Usa só a apresentação de 2 mg"],
      ["Redução do adesivo", "A Tabela 1 detalha 21 → 14 → 7 mg (4 semanas cada); não detalha quem começa em 14 ou 7 mg", "Reduz a partir da dose inicial até completar cerca de 12 semanas (a confirmar com o prescritor)"],
      ["Sobreposição: 20 a 30 cigarros", "Item 7.5.2: 20 ou mais = 21 mg. Item 7.5.3: mais de 20 a 30 = 21 + 7 mg, se tiver dificuldade para reduzir", "Começa com 21 mg; a associação entra se houver dificuldade/abstinência intensa"],
      ["Adolescentes", "Item 6.2: só a <b>bupropiona</b> não é preconizada em &lt; 18 anos. PCDT resumido: “não há evidência suficiente para o uso de <b>farmacoterapia</b>” em &lt; 18 anos", "Orienta só aconselhamento; medicamento em adolescente apenas com avaliação médica"],
      ["Fagerström, pergunta 4", "Faixas “menos de 10 / 11–20 / 21–30 / mais de 31”: 10 e 31 ficam de fora", "Usa o teste original: ≤ 10 = 0 e ≥ 31 = 3"],
      ["Critérios para não usar remédio", "1º cigarro ≥ 1 h e Fagerström ≤ 4 foram incluídos por <b>painel de especialistas</b> (prática clínica), não por estudos", "Mantém os critérios, com este aviso"],
      ["Início da bupropiona", "O PCDT não diz quantos dias antes da data de parada começar. A bula orienta começar antes de parar de fumar (em geral 1 a 2 semanas)", "Avisa que é decisão do prescritor; a TRN só começa no dia da parada"],
      ["Prescrição de TRN por enfermeiro", "O PCDT exige receita médica só para a bupropiona; não trata da prescrição de TRN pelo enfermeiro", "Pede para seguir o protocolo municipal"],
      ["Cigarro eletrônico", "Sem equivalência oficial de dose; notas técnicas de 2025 (INCA, Porto Alegre, Belo Horizonte) não puderam ser abertas para conferência", "Trata como tabagismo, dose decidida com o médico"],
      ["Atualização do PCDT", "O PCDT vigente é de 2020; não achei revisão publicada até dezembro de 2026", "Usa o PCDT 2020; conferir se saiu versão nova"]
    ]}
  ]
},
{
  id: "fichas-links", num: "13", titulo: "Documentos e links", grupo: "fontes", pag: 1,
  fonte: "Ministério da Saúde · Conitec · INCA · Anvisa",
  resumo: "Mapa de conduta para imprimir, PCDT completo e resumido, portaria do Programa Nacional de Controle do Tabagismo e regra do cigarro eletrônico.",
  secoes: [
    { t: "fichas", titulo: "Para baixar", guia: "tabagismo" },
    { t: "links", titulo: "Fontes oficiais", itens: [
      { titulo: "PCDT do Tabagismo — versão completa (2020)", desc: "Portaria Conjunta SAES/SCTIE nº 10/2020 (PDF, Conitec).", url: "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt_tabagismo.pdf/@@download/file" },
      { titulo: "PCDT do Tabagismo — versão resumida", desc: "4 páginas (Conitec).", url: "https://www.gov.br/conitec/pt-br/midias/protocolos/resumidos/20210113_pcdt_resumido_tabagismo.pdf" },
      { titulo: "Portaria GM/MS nº 502/2023 — Programa Nacional de Controle do Tabagismo", desc: "Diretrizes e atribuições do PNCT no SUS.", url: "https://www.gov.br/saude/pt-br/composicao/saes/legislacao/portaria-gm-ms-no-502-de-1o-de-junho-de-2023/view" },
      { titulo: "Anvisa — RDC nº 855/2024 (cigarro eletrônico)", desc: "Mantém a proibição dos dispositivos eletrônicos para fumar.", url: "https://www.gov.br/anvisa/en/rules-and-regulations/arquivos/rdc-855-2024.pdf" },
      { titulo: "Codificação de mortes por doença do cigarro eletrônico (MS, 2025)", desc: "CID U07.0 e EVALI.", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/doencas-cronicas-nao-transmissiveis-dcnt/codificacao-das-causas-de-morte-com-mencao-da-doenca-relacionada-ao-uso-de-cigarro-eletronico" },
      { titulo: "Relatório Conitec — vareniclina (2019)", desc: "Recomendação de não incorporar.", url: "https://www.gov.br/conitec/pt-br/midias/consultas/relatorios/2019/sociedade/resoc155_vareniclina_tabagismo.pdf" }
    ]}
  ]
}
]);
