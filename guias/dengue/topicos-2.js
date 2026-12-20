/* Dengue — clínica, manejo por grupo, populações especiais, prevenção e fontes
   Fonte principal: Dengue: diagnóstico e manejo clínico — adulto e criança, 6ª edição (MS/SVSA, 2024).
   `pag` = página do manual de 2024. */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["dengue"] = (window.GUIA_TOPICOS["dengue"] || []).concat([
{
  id: "caso-suspeito", num: "05", titulo: "Caso suspeito e notificação", grupo: "clinica", pag: 54,
  fonte: "Manual 6ª ed. (2024), cap. 10 · Portaria GM/MS nº 11.211/2026 (Lista Nacional) · Ficha Sinan Dengue/Chikungunya",
  resumo: "Febre de 2–7 dias + 2 sinais (náusea/vômito, exantema, mialgia, artralgia, cefaleia, dor retro-orbital, petéquias, laço +, leucopenia) em quem mora ou esteve em área com dengue. Notificar todo suspeito: casos em até 7 dias (semanal); óbito em até 24 h.",
  secoes: [
    { t: "box", v: "diag", titulo: "Caso suspeito de dengue", html: "Pessoa que <b>vive em área com casos de dengue</b>, ou que <b>viajou nos últimos 14 dias</b> para área com transmissão (ou presença de <i>Aedes aegypti</i>), com <b>febre</b>, usualmente de <b>2 a 7 dias</b>, e <b>duas ou mais</b> destas manifestações:" },
    { t: "lista", itens: ["Náuseas, vômitos", "Exantema", "Mialgias, artralgias", "Cefaleia, dor retro-orbital", "Petéquias ou prova do laço positiva", "Leucopenia"] },
    { t: "box", v: "info", titulo: "Criança", html: "Também é suspeita <b>toda criança</b> de área com transmissão com <b>febre aguda de 2 a 7 dias sem foco aparente</b>." },
    { t: "box", v: "alerta", titulo: "Notificar todo caso suspeito", html: "Dengue é de <b>notificação compulsória</b>: suspeito ou confirmado. Notifica a <b>primeira unidade de saúde</b> que atendeu a pessoa. A notificação não espera exame." },
    { t: "tabela", head: ["Situação", "Prazo", "Para quem"], rows: [
      ["Dengue — casos", "<b>Semanal</b> (até 7 dias)", "Vigilância do município (Sinan)"],
      ["Dengue — óbitos", "<b>Imediata (até 24 h)</b>", "Município, Estado e Ministério da Saúde"]
    ]},
    { t: "texto", html: "Ficha: <b>Sinan Dengue/Chikungunya — notificação/investigação</b> (a mesma ficha serve para as duas doenças). Na UBS, preencher a parte de notificação e registrar no <b>cartão de acompanhamento</b>. ⚠️ Prazos conforme a Portaria GM/MS nº 11.211/2026, conferidos em cópias de secretarias. Confira com a vigilância do seu município." },
    { t: "links", titulo: "Preencher a notificação on-line", itens: [
      { titulo: "Preencher a ficha SINAN de Dengue e Chikungunya", desc: "Notificações Compulsórias — APS: notificação e dados clínicos (sinais de alarme e gravidade); a investigação fica com a vigilância. Os dados ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/dengue-chikungunya/" }
    ]}
  ]
},
{
  id: "fases", num: "06", titulo: "Fases da doença, sinais de alarme e choque", grupo: "clinica", pag: 15,
  fonte: "Manual 6ª ed. (2024), cap. 2 e Quadro 1",
  resumo: "Febril (2–7 dias) → crítica (quando a febre baixa, 3º–7º dia: é aí que surgem alarme e choque) → recuperação. Alarme = grupo C. Choque, sangramento grave ou órgão comprometido = grupo D.",
  secoes: [
    { t: "linha", marcos: [
      { quando: "Dias 1–3 (até 7)", oque: "<b>Fase febril</b>: febre alta (39–40 °C) de início súbito, cefaleia, mialgia, artralgia, dor retro-orbital. Exantema em cerca de 50% (às vezes com prurido). Pode haver diarreia." },
      { quando: "Dias 3–7", oque: "<b>Fase crítica</b>: começa quando a <b>febre baixa</b>. Aumento da permeabilidade dos vasos: é quando aparecem os <b>sinais de alarme</b> e pode vir o choque.", destaque: true },
      { quando: "Depois", oque: "<b>Recuperação</b>: o líquido volta aos vasos. Melhora do apetite, diurese; pode haver bradicardia e exantema com prurido. Cuidado com hiper-hidratação nesta fase." }
    ]},
    { t: "box", v: "alerta", titulo: "Sinais de alarme (Quadro 1) → grupo C", html: "<ul><li>Dor abdominal <b>intensa</b> (referida ou à palpação) e <b>contínua</b></li><li><b>Vômitos persistentes</b></li><li><b>Acúmulo de líquidos</b> (ascite, derrame pleural, derrame pericárdico)</li><li><b>Hipotensão postural</b> e/ou lipotimia</li><li><b>Hepatomegalia</b> maior que 2 cm abaixo do rebordo costal</li><li><b>Sangramento de mucosa</b> (gengiva, nariz, vaginal fora da menstruação, digestivo, urinário)</li><li><b>Letargia</b> e/ou <b>irritabilidade</b></li><li><b>Aumento progressivo do hematócrito</b></li></ul>" },
    { t: "box", v: "alerta", titulo: "Dengue grave → grupo D", html: "<b>Choque ou desconforto respiratório</b> por extravasamento de plasma: taquicardia, extremidades frias e pálidas, pulso rápido e fino, <b>enchimento capilar &gt; 2 segundos</b>, <b>PA convergente (diferencial &lt; 20 mmHg)</b>, taquipneia, oligúria (&lt; 1,5 mL/kg/h), hipotensão arterial (fase tardia), cianose (fase tardia).<br><b>Sangramento grave</b> (hematêmese, melena, metrorragia volumosa, sangramento do SNC).<br><b>Comprometimento grave de órgãos</b>: AST/ALT &gt; 1.000, alteração de consciência, miocardite." },
    { t: "tabela", head: ["Parâmetro", "Normal", "Choque compensado", "Choque com hipotensão"], rows: [
      ["Consciência", "Claro e lúcido", "Claro e lúcido (o choque pode passar despercebido se a pessoa não for examinada)", "Alterada (agitação, agressividade)"],
      ["Enchimento capilar", "≤ 2 s", "3 a 5 s", "&gt; 5 s, pele mosqueada"],
      ["Extremidades", "Temperatura normal, rosadas", "Frias", "Muito frias, úmidas, pálidas ou cianóticas"],
      ["Pulso periférico", "Normal", "Fraco e filiforme", "Tênue ou ausente"],
      ["Ritmo cardíaco", "Normal para a idade", "Taquicardia", "Taquicardia no início, bradicardia no choque tardio"],
      ["Pressão arterial", "Normal para a idade", "PAS normal, PAD subindo; diferencial ≤ 20 mmHg; hipotensão postural", "Hipotensão; diferencial &lt; 10 mmHg; PA não detectável"],
      ["Respiração", "Normal para a idade", "Taquipneia", "Acidose metabólica, polipneia ou respiração de Kussmaul"]
    ]},
    { t: "texto", html: "Tabela adaptada da Tabela 1 do manual (avaliação hemodinâmica; OPAS 2016). <b>Hipotensão</b>: PAS &lt; 90 mmHg ou PAM &lt; 70 mmHg no adulto. Na pessoa hipertensa o choque pode vir com PA ainda “normal”: queda de 40% em relação ao habitual pode ser hipotensão." }
  ]
},
{
  id: "diferencial", num: "07", titulo: "Dengue, Zika ou chikungunya?", grupo: "clinica", pag: 21,
  fonte: "Manual 6ª ed. (2024), Tabela 2 e cap. 4",
  resumo: "Dengue: febre alta 2–7 dias, mialgia, leucopenia e plaquetopenia marcantes. Zika: febre baixa ou ausente, exantema precoce com prurido, conjuntivite. Chikungunya: febre alta curta e artralgia intensa.",
  secoes: [
    { t: "tabela", head: ["Sinal ou sintoma", "Dengue", "Zika", "Chikungunya"], rows: [
      ["Febre", "&gt; 38 °C, 2 a 7 dias", "Sem febre ou ≤ 38 °C, 1–2 dias", "&gt; 38 °C, 2 a 3 dias"],
      ["Exantema", "Do 3º ao 6º dia", "Do 1º ao 2º dia", "Do 2º ao 5º dia"],
      ["Mialgia", "+++", "++", "++"],
      ["Artralgia", "+", "++", "+++ (intensa, pode durar meses)"],
      ["Edema articular", "Raro", "Frequente, leve", "Frequente, moderado a intenso"],
      ["Conjuntivite", "Rara", "50% a 90%", "30%"],
      ["Cefaleia", "+++", "++", "++"],
      ["Prurido", "Leve", "Moderado a intenso", "Leve"],
      ["Leucopenia", "+++", "++", "++"],
      ["Plaquetopenia", "+++", "Rara", "++"],
      ["Discrasia hemorrágica", "++", "Ausente", "Leve"]
    ]},
    { t: "box", v: "info", titulo: "Outras doenças para lembrar", html: "<b>Síndromes febris</b>: influenza, covid-19, malária, leptospirose, febre amarela, riquetsioses, hepatites, enteroviroses.<br><b>Exantemáticas</b>: sarampo, rubéola, escarlatina, eritema infeccioso, farmacodermia.<br><b>Abdominais</b>: apendicite, colecistite, pancreatite, pielonefrite.<br><b>Choque</b>: sepse, meningococcemia.<br><b>Meníngeas</b>: meningites.<br>Na gestante: <b>pré-eclâmpsia, HELLP</b> e sepse." }
  ]
},
{
  id: "exames", num: "08", titulo: "Exames: hemograma e confirmação", grupo: "clinica", pag: 54,
  fonte: "Manual 6ª ed. (2024), caps. 6 e 10",
  resumo: "Hemograma: obrigatório a partir do grupo B (resultado em 2–4 h). Confirmação: NS1 ou RT-PCR até o 5º dia; sorologia IgM a partir do 6º dia. O exame confirma o caso, mas não decide o tratamento.",
  secoes: [
    { t: "tabela", head: ["Grupo", "Exames"], rows: [
      ["A", "Específicos e hemograma <b>a critério médico</b> ou conforme a situação epidemiológica"],
      ["B", "<b>Hemograma obrigatório</b>, coletado no atendimento, resultado em <b>até 2 h</b> (máximo 4 h). Comorbidade descompensada: exames conforme o caso"],
      ["C e D", "Hemograma, <b>albumina</b> e <b>transaminases</b> obrigatórios; raio X de tórax e ultrassonografia de abdômen; outros conforme o caso (não atrasar a hidratação)"]
    ]},
    { t: "tabela", head: ["Dia de sintoma", "Exame de confirmação", "Amostra"], rows: [
      ["Até o 5º dia", "<b>NS1</b> (antígeno), <b>RT-PCR</b> ou isolamento viral", "Sangue sem anticoagulante: 10 mL adulto, 5 mL criança; conservar a −70 °C"],
      ["A partir do 6º dia", "<b>Sorologia IgM</b> (ELISA)", "Soro; conservar a −20 °C"]
    ]},
    { t: "lista", itens: [
      "<b>Confirmado</b>: exame reagente (NS1, RT-PCR, IgM, isolamento, ou soroconversão em amostras pareadas) <b>ou vínculo clínico-epidemiológico</b> (em epidemia, a maioria dos casos é confirmada por critério clínico-epidemiológico)",
      "<b>NS1 ou IgM negativos não descartam</b> dengue: trate pela clínica",
      "Atenção à <b>reação cruzada com Zika</b> na sorologia",
      "<b>Hemoconcentração</b>: hematócrito acima do basal do paciente ou do valor de referência para idade e sexo. Leucopenia e plaquetopenia são esperadas; plaqueta baixa isolada não define grupo"
    ]}
  ]
},
{
  id: "grupo-a", num: "09", titulo: "Grupo A: tratamento em casa", grupo: "manejo", pag: 28,
  fonte: "Manual 6ª ed. (2024), item 6.1 e Quadro 3",
  resumo: "Sem alarme, sem sangramento de pele, sem condição especial, sem risco social, sem comorbidade. Hidratação oral (60 mL/kg/dia no adulto), paracetamol ou dipirona, repouso, cartão da dengue e retorno no dia em que a febre baixar (ou no 5º dia).",
  secoes: [
    { t: "box", v: "diag", titulo: "Quem é grupo A", html: "Caso suspeito <b>sem</b> sinais de alarme, <b>sem</b> sangramento espontâneo ou induzido (prova do laço negativa), <b>sem</b> condição especial, <b>sem</b> risco social e <b>sem</b> comorbidade." },
    { t: "lista", numerada: true, itens: [
      "Exames a critério médico.",
      "<b>Hidratação oral</b> começando já na sala de espera: adulto <b>60 mL/kg/dia</b>, 1/3 com SRO (mais volume no começo), 2/3 com líquidos caseiros. Criança: veja a <a href=\"#/dengue/calc-hidratacao\">calculadora</a>. <b>Escrever o volume</b> no cartão.",
      "<b>Paracetamol e/ou dipirona</b> (doses no tópico <a href=\"#/dengue/medicamentos\">Medicamentos</a>). <b>Não usar</b> AAS, anti-inflamatórios nem corticoides.",
      "Repouso; alimentação mantida; amamentação mantida.",
      "<b>Não se automedicar</b>. Procurar a urgência <b>imediatamente</b> se tiver sangramento ou sinal de alarme (explique quais são).",
      "<b>Retorno no dia em que a febre melhorar</b> (início da fase crítica). Sem melhora da febre: retorno no <b>5º dia</b> de doença.",
      "Preencher o <b>cartão de acompanhamento da dengue</b>.",
      "<b>Repelente</b> durante a febre (a pessoa doente pode infectar o mosquito) e eliminar criadouros.",
      "<b>Notificar</b>, se esta for a primeira unidade que atendeu."
    ]},
    { t: "box", v: "info", titulo: "O que ensinar à família", html: "Sinais para voltar <b>na hora</b>: dor de barriga forte e contínua, vômitos repetidos, tontura ao levantar ou desmaio, sangramento de gengiva, nariz ou nas fezes/urina, sonolência ou irritabilidade (criança), diminuição da urina. <b>O perigo aumenta quando a febre passa.</b>" }
  ]
},
{
  id: "grupo-b", num: "10", titulo: "Grupo B: hemograma e observação", grupo: "manejo", pag: 30,
  fonte: "Manual 6ª ed. (2024), item 6.2 e fluxograma",
  resumo: "Sangramento de pele (petéquias ou laço +) ou condição especial, risco social ou comorbidade, sem alarme. Hemograma obrigatório (2–4 h), hidratação oral enquanto espera. Hemoconcentração → grupo C. Hematócrito normal → casa com reavaliação diária até 48 h após a febre.",
  secoes: [
    { t: "box", v: "diag", titulo: "Quem é grupo B", html: "Sem sinais de alarme e com <b>sangramento de pele espontâneo</b> (petéquias) <b>ou induzido</b> (prova do laço positiva), <b>ou</b> com <b>condição especial, risco social ou comorbidade</b> (fluxograma)." },
    { t: "box", v: "info", titulo: "Condições especiais, comorbidades e risco social (grupo B mesmo sem sangramento)", html: "<ul><li>Lactentes (&lt; 24 meses)</li><li>Gestantes</li><li>Adultos com mais de 65 anos</li><li>Hipertensão arterial ou outras doenças cardiovasculares graves</li><li>Diabetes mellitus</li><li>DPOC, asma</li><li>Obesidade</li><li>Doenças hematológicas crônicas (anemia falciforme, púrpuras)</li><li>Doença renal crônica</li><li>Doença ácido-péptica</li><li>Hepatopatias</li><li>Doenças autoimunes</li><li><b>Risco social</b>: mora sozinho, longe do serviço, sem condição de voltar ou de se hidratar em casa</li></ul>" },
    { t: "fluxo", passos: [
      { pergunta: "Coletou hemograma e iniciou hidratação oral (como grupo A) enquanto aguarda?", sim: { tipo: "nao-atb", html: "Manter a pessoa <b>em observação na unidade</b> até o resultado (até 2 h, no máximo 4 h)." }, nao: { tipo: "alerta", html: "Coletar agora e iniciar a hidratação oral já." } },
      { pergunta: "Hemoconcentração ou apareceu sinal de alarme?", sim: { tipo: "alerta", html: "<b>Conduzir como grupo C</b>: SF 0,9% 10 mL/kg na 1ª hora e transferir." }, nao: { tipo: "nao-atb", html: "<b>Hematócrito normal</b>: tratamento ambulatorial com <b>reavaliação clínica e laboratorial diária</b> até <b>48 h após a febre passar</b> (ou imediata se surgir alarme)." } }
    ]},
    { t: "texto", html: "Também: paracetamol ou dipirona, cartão da dengue, repelente, eliminar criadouros, notificar. Explicar que o exame de confirmação não muda o tratamento." },
    { t: "box", v: "alerta", titulo: "⚠️ Divergência no próprio manual", html: "O texto do item 6.2.1 define o grupo B só pelo <b>sangramento de pele</b>. O <b>fluxograma</b> (p. 27) inclui também <b>condição especial, risco social ou comorbidade</b>. O guia segue o fluxograma, que é mais seguro. Ver <a href=\"#/dengue/divergencias\">Divergências</a>." }
  ]
},
{
  id: "grupo-c-d", num: "11", titulo: "Grupos C e D: primeiro atendimento na UBS e transferência", grupo: "manejo", pag: 32,
  fonte: "Manual 6ª ed. (2024), itens 6.3, 6.4 e 6.10",
  resumo: "C (alarme): SF 0,9% 10 mL/kg na 1ª hora, em qualquer serviço, inclusive durante a transferência, sem esperar exame; internação ≥ 48 h. D (grave): SF 0,9% 20 mL/kg em até 20 min, repetir até 3 vezes; UTI.",
  secoes: [
    { t: "duas",
      a: { tipo: "atb", rotulo: "GRUPO C — sinal de alarme", passos: [
        "<b>Acesso venoso e SF 0,9% 10 mL/kg na 1ª hora</b>, já na UBS, mesmo sem exames",
        "Reavaliar após 1 h: sinais vitais, PA, diurese (desejável 1 mL/kg/h)",
        "Manter 10 mL/kg/h na 2ª hora até o hematócrito (2 h após a expansão). Máximo de 20 mL/kg em 2 h por fase",
        "Sem melhora: repetir a expansão até 3 vezes. Sem resposta → grupo D",
        "Com melhora: manutenção 25 mL/kg em 6 h, depois 25 mL/kg em 8 h",
        "<b>Leito de internação até estabilizar (mínimo 48 h)</b>"] },
      b: { tipo: "alerta", rotulo: "GRUPO D — dengue grave", passos: [
        "<b>SF 0,9% 20 mL/kg em até 20 minutos</b>, em qualquer nível, inclusive na transferência",
        "Reavaliação clínica <b>a cada 15–30 min</b>; hematócrito a cada 2 h",
        "Repetir a expansão <b>até 3 vezes</b>. Melhorou → volta à expansão do grupo C",
        "<b>UTI até estabilizar (mínimo 48 h)</b>, depois leito de internação",
        "Persistência do choque: avaliar hemorragia, hemodiluição, coloides e aminas (serviço de referência)"] },
      nota: "Na UBS: iniciar a hidratação venosa, acionar o SAMU/regulação e <b>manter o soro durante o transporte</b>. Use a <a href=\"#/dengue/calc-hidratacao\">calculadora de volume</a>." },
    { t: "box", v: "alerta", titulo: "Idosos, cardiopatas e doença renal", html: "Correm mais risco de choque <b>e</b> de sobrecarga de volume. Hidratar com monitorização cuidadosa, procurando <b>crepitações</b> na ausculta (edema pulmonar), dispneia e ganho de peso." },
    { t: "box", v: "info", titulo: "Alta hospitalar (todos os 5 critérios)", html: "Estabilidade hemodinâmica por 48 h · sem febre há 24 h · melhora visível · hematócrito normal e estável por 24 h · plaquetas em elevação. Depois da alta, o retorno segue o grupo B (reavaliação na UBS)." }
  ]
},
{
  id: "medicamentos", num: "12", titulo: "Medicamentos: febre, dor, anti-hipertensivos e antiagregantes", grupo: "manejo", pag: 79,
  fonte: "Manual 6ª ed. (2024), Apêndice H, cap. 7 e item 11.1",
  resumo: "Dipirona ou paracetamol. Nunca AAS (como analgésico), anti-inflamatório ou corticoide. AAS de prevenção: manter se plaquetas > 30 mil; suspender abaixo de 30 mil. Anti-hipertensivo: manter sem alarme; suspender diurético e vasodilatador se precisar de soro venoso.",
  secoes: [
    { t: "tabela", head: ["Medicamento", "Adulto", "Criança"], rows: [
      ["<b>Dipirona</b>", "20 gotas ou 1 comprimido (500 mg) até de <b>6/6 h</b>", "<b>10 mg/kg/dose</b> até de 6/6 h (respeitar a dose máxima para peso e idade)"],
      ["<b>Paracetamol</b>", "40 gotas ou 1 comprimido (500 mg) de <b>4/4 h</b>, ou 60 gotas / 2 comprimidos até de 6/6 h. <b>Máximo 4 g/dia</b>", "<b>10 mg/kg/dose</b> até de 6/6 h (respeitar a dose máxima para peso e idade)"]
    ]},
    { t: "box", v: "alerta", titulo: "Não usar", html: "<b>Salicilatos (AAS) como analgésico, anti-inflamatórios não esteroides (ibuprofeno, diclofenaco, nimesulida…) e corticoides</b>: aumentam o risco de sangramento ou de complicações. Evitar injeção intramuscular." },
    { t: "tabela", head: ["Plaquetas (×10⁹/L = mil/mm³)", "AAS em prevenção secundária", "Dupla antiagregação (stent recente)"], rows: [
      ["&gt; 50", "Manter", "Manter"],
      ["30 a 50", "Manter em observação", "Manter e observar"],
      ["&lt; 30", "<b>Suspender</b>", "<b>Suspender</b> (avaliar com especialista)"]
    ]},
    { t: "box", v: "info", titulo: "Anti-hipertensivos (cap. 7)", html: "<b>Sem sinal de alarme e PA normal</b>: manter as medicações habituais. Cuidado ao suspender <b>betabloqueador e clonidina</b> (hipertensão rebote).<br><b>Desidratação, sinais de alarme ou necessidade de soro venoso</b>: suspender <b>diuréticos e vasodilatadores</b> durante a observação/internação.<br><b>Dengue grave com extravasamento</b>: suspender os hipotensores." },
    { t: "texto", html: "Valores do Apêndice H e do item 11.1 do manual. Anticoagulantes orais exigem avaliação médica individual (consulte o manual)." }
  ]
},
{
  id: "gestante", num: "13", titulo: "Gestante com dengue", grupo: "manejo", pag: 52,
  fonte: "Manual 6ª ed. (2024), cap. 9",
  resumo: "Gestante é condição especial: no mínimo grupo B. Mesmos volumes de hidratação, com cuidado para não hiper-hidratar. Após 20 semanas, decúbito lateral esquerdo. Pensar em pré-eclâmpsia, HELLP e sepse. Maior letalidade no 3º trimestre.",
  secoes: [
    { t: "lista", itens: [
      "<b>Toda gestante com suspeita de dengue é no mínimo grupo B</b>: hemograma obrigatório e observação",
      "As alterações normais da gravidez (hemodiluição, taquicardia, PA mais baixa) <b>mascaram</b> hemoconcentração e choque: comparar com os exames do pré-natal",
      "Hidratação com os <b>mesmos volumes</b>, monitorando para evitar sobrecarga",
      "Depois de <b>20 semanas</b>: examinar e manter em <b>decúbito lateral esquerdo</b> (evita compressão da veia cava)",
      "Diagnóstico diferencial: <b>pré-eclâmpsia, síndrome HELLP</b>, sepse, outras causas de plaquetopenia",
      "Riscos: aborto (1º trimestre), parto prematuro e baixo peso, morte fetal, hemorragia no parto ou pós-parto; <b>letalidade maior que fora da gestação, sobretudo no 3º trimestre</b>",
      "<b>Qualquer sinal de alarme ou de choque: internar</b> e avisar a maternidade de referência",
      "Paracetamol ou dipirona; nada de AAS ou anti-inflamatório",
      "Repelente na gestação: use os registrados na Anvisa conforme o rótulo (ver <a href=\"#/dengue/vetor\">Vetor e repelente</a>)"
    ]},
    { t: "texto", html: "Veja também o guia <a href=\"#/prenatal\">Pré-natal</a>." }
  ]
},
{
  id: "vacina", num: "14", titulo: "Vacinas contra a dengue", grupo: "prevencao", pag: 1,
  fonte: "Nota Técnica nº 4/2026-CGICI/DPNI/SVSA/MS · NT nº 58/2026 e NT nº 83/2026-DPNI/SVSA/MS",
  resumo: "No SUS: Qdenga (Takeda) para 10 a 14 anos, 2 doses com 3 meses de intervalo. A vacina do Butantan teve o uso suspenso em 2026 e o lote foi recolhido (NT 83/2026).",
  secoes: [
    { t: "tabela", head: ["Vacina", "Quem (SUS)", "Esquema", "Situação (dez/2026)"], rows: [
      ["<b>Qdenga</b> (Takeda, atenuada)", "<b>10 a 14 anos</b>, em todo o país (NT 4/2026)", "<b>2 doses</b>, intervalo de <b>3 meses</b>", "Em uso na rotina"],
      ["<b>Butantan-DV</b> (dose única)", "Começou em janeiro de 2026 (inclusive trabalhadores da saúde)", "Dose única", "⚠️ <b>Uso suspenso</b> (NT 58/2026) e <b>recolhimento</b> do estoque (NT 83/2026, de 23/07/2026), por sinais de segurança parecidos com dengue com alarme/grave"]
    ]},
    { t: "lista", itens: [
      "Adultos de 15 a 59 anos: <b>sem vacina disponível no SUS</b> no momento",
      "Busque adolescentes com <b>esquema incompleto</b> da Qdenga (a 2ª dose costuma ser esquecida)",
      "Precauções e contraindicações (gestação, amamentação, imunossupressão, dengue recente): <b>confira a bula e a nota técnica vigente</b> antes de vacinar"
    ]},
    { t: "box", v: "alerta", titulo: "⚠️ Fontes em conflito", html: "Um texto do portal Afya (outubro/2026) fala da vacinação como se seguisse normalmente. As notas técnicas oficiais (NT 58 e NT 83/2026) suspendem a vacina do Butantan. <b>Siga a nota técnica e confira com a coordenação de imunização do município</b>." }
  ]
},
{
  id: "vetor", num: "15", titulo: "Vetor, repelente e criadouros", grupo: "prevencao", pag: 29,
  fonte: "Manual 6ª ed. (2024), condutas dos grupos A–C · Nota técnica de controle vetorial (MS)",
  resumo: "A pessoa com dengue infecta o mosquito durante a febre: repelente e mosquiteiro nesse período. Eliminar água parada toda semana. ACS e ACE fazem a visita e a busca de casos.",
  secoes: [
    { t: "lista", itens: [
      "<b>Repelente durante a febre</b> (período de viremia): a pessoa doente pode passar o vírus ao mosquito",
      "Use repelentes registrados na <b>Anvisa</b>, seguindo a idade mínima e o intervalo do rótulo",
      "Roupas compridas, telas e mosquiteiro, principalmente para bebês e acamados",
      "<b>10 minutos por semana</b>: virar garrafas e baldes, tampar caixas d'água, limpar calhas, colocar areia nos pratos de plantas, descartar pneus e lixo",
      "Agente comunitário (ACS) e agente de endemias (ACE): orientação nas visitas, busca de febris e de casos com sinal de alarme"
    ]},
    { t: "texto", html: "A orientação sobre criadouros deve seguir o cenário entomológico local (manual, condutas dos grupos A, B e C)." }
  ]
},
{
  id: "divergencias", num: "16", titulo: "Divergências e pontos de atenção", grupo: "fontes", pag: 1,
  fonte: "Comparação feita pelo Guia + Enfermagem entre as fontes oficiais citadas",
  resumo: "Grupo B no texto x fluxograma; prova do laço com baixo valor preditivo mas ainda na definição de caso; vacina Butantan suspensa x notícia de outubro; prazos de notificação conferidos em cópias secundárias; manual de enfermagem 2026 não disponível.",
  secoes: [
    { t: "tabela", head: ["Ponto", "O que dizem as fontes", "O que o guia faz"], rows: [
      ["Definição do grupo B", "Item 6.2.1 do manual: só sangramento de pele. Fluxograma (p. 27): sangramento de pele <b>ou</b> condição especial, risco social, comorbidade", "Segue o <b>fluxograma</b> (mais seguro)"],
      ["Prova do laço", "Faz parte da definição de caso e do grupo B; o próprio manual cita revisão OPAS/OMS 2022 com <b>baixo valor preditivo</b>; costuma dar negativa em obesos e no choque", "Mantém a prova, com aviso: <b>negativa não exclui</b>"],
      ["Vacina Butantan", "NT 58/2026 e NT 83/2026: uso suspenso e estoque recolhido. Texto da Afya (out/2026) fala de vacinação normal", "Segue as <b>notas técnicas</b>; conferir com a imunização local"],
      ["Prazos de notificação", "Portaria GM/MS nº 11.211/2026: casos semanal, óbitos imediata. Conferido em cópias de secretarias estaduais/municipais, não no DOU", "Mostra os prazos com aviso para confirmar com a vigilância"],
      ["Manual de enfermagem (MS, 2026)", "Anunciado pelo Ministério em janeiro/2026; o link do PDF não abriu (erro 404)", "<b>Não usado</b>; o guia se baseia no manual médico de 2024"],
      ["Doses pediátricas", "O Apêndice H traz 10 mg/kg/dose para dipirona e paracetamol, sem a dose máxima diária por idade", "Mostra a dose por kg e pede para respeitar o máximo do medicamento"]
    ]}
  ]
},
{
  id: "fichas-links", num: "17", titulo: "Fichas, documentos e links", grupo: "fontes", pag: 1,
  fonte: "Ministério da Saúde · Sinan",
  resumo: "Mapa de conduta para imprimir, ficha Sinan dengue/chikungunya, manual, fluxograma e notas técnicas.",
  secoes: [
    { t: "fichas", titulo: "Para baixar", guia: "dengue" },
    { t: "links", titulo: "Fontes oficiais", itens: [
      { titulo: "Ficha Sinan Dengue/Chikungunya", desc: "Ficha de notificação/investigação (PDF, portal do Sinan).", url: "https://portalsinan.saude.gov.br/images/documentos/Agravos/Dengue/Ficha_DENGCHIK_FINAL.pdf" },
      { titulo: "Instrucional de preenchimento da ficha", desc: "Portal do Sinan.", url: "https://portalsinan.saude.gov.br/images/documentos/Agravos/Dengue/Instrucional_DENGUE_CHIK.pdf" },
      { titulo: "Dengue: diagnóstico e manejo clínico, 6ª ed. (2024)", desc: "Manual do Ministério da Saúde (gov.br).", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/dengue/dengue-diagnostico-e-manejo-clinico-adulto-e-crianca" },
      { titulo: "Fluxograma de manejo clínico da dengue", desc: "PDF oficial (gov.br).", url: "https://www.gov.br/saude/pt-br/composicao/svsa/coes/arboviroses/publicacoes/fluxograma-do-manejo-clinico-da-dengue.pdf/@@download/file" },
      { titulo: "Nota Técnica nº 4/2026 — vacina dengue 10 a 14 anos", desc: "Ampliação nacional da Qdenga.", url: "https://www.gov.br/saude/pt-br/vacinacao/notas-tecnicas/nota-tecnica-no-4-2026-cgici-dpni-svsa-ms" },
      { titulo: "Nota Técnica nº 83/2026 — recolhimento da vacina Butantan", desc: "23/07/2026.", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/notas-tecnicas/2026/nota-tecnica-no-83-2026-dpni-svsa-ms.pdf" },
      { titulo: "Manual de enfermagem para o cuidado de pessoas com dengue (MS, 2026)", desc: "Notícia da Agência Gov; o PDF não abriu na conferência (404).", url: "https://agenciagov.ebc.com.br/noticias/202601/ministerio-saude-manual-enfermagem-cuidado-pessoas-dengue" }
    ]}
  ]
}
]);
