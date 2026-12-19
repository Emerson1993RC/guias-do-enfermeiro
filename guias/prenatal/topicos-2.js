/* Pré-natal (Rede Alyne) — consultas, exames, vacinas, suplementos, risco, puerpério e fontes.
   Base: Caderneta Brasileira da Gestante, MS 2026. `pag` = página da Caderneta. */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["prenatal"] = (window.GUIA_TOPICOS["prenatal"] || []).concat([
{
  id: "rede-alyne", num: "06", titulo: "Rede Alyne: o que muda na UBS", grupo: "rede", pag: 3,
  fonte: "Portaria GM/MS nº 5.350/2024 (institui a Rede Alyne) · apresentação do MS ao Conselho Nacional de Saúde (366ª RO, 2025)",
  resumo: "Substitui a Rede Cegonha. Meta: reduzir a mortalidade materna em 25% até 2027 (50% entre mulheres pretas e indígenas). Na APS: mínimo de 7 consultas, novos exames (HTLV, TR hepatite B e C), cálcio e AAS, teste rápido de gravidez, visita até o 7º dia e cuidado até os 2 anos.",
  secoes: [
    { t: "texto", html: "<p>A <b>Rede Alyne</b> leva o nome de <b>Alyne Pimentel</b>, jovem negra que morreu em 2002 por falta de assistência obstétrica adequada — o primeiro caso de morte materna em que o Brasil foi condenado por um comitê da ONU. A rede reorganiza o cuidado da gestante, do parto e da criança até 2 anos, com foco em reduzir as mortes evitáveis e as desigualdades raciais.</p>" },
    { t: "lista", titulo: "O que a Rede Alyne trouxe para o pré-natal na APS", itens: [
      "<b>Mínimo de 7 consultas</b> de pré-natal de risco habitual (antes eram 6)",
      "<b>Novos exames</b>: HTLV, teste rápido de hepatite B e de hepatite C; valor de custeio dos exames triplicado",
      "<b>Cálcio</b> e <b>ácido acetilsalicílico (AAS)</b> na prevenção da pré-eclâmpsia",
      "<b>Teste rápido de gravidez</b> na UBS para captar cedo",
      "<b>Visita domiciliar até o 7º dia</b> após o parto e <b>busca ativa</b> e acompanhamento da mulher e da criança <b>até os 2 anos</b>",
      "Orientar e promover o <b>aleitamento materno</b> e a alimentação complementar saudável",
      "<b>AGPAR</b> (Ambulatório de Gestação e Puerpério de Alto Risco) e compromisso de <b>“vaga sempre”</b> na maternidade, com transporte e regulação"] },
    { t: "box", v: "alerta", titulo: "Metas", html: "<ul><li>Reduzir em <b>25%</b> a mortalidade materna até 2027.</li><li>Reduzir em <b>50%</b> a mortalidade de mulheres <b>pretas e indígenas</b> até 2027.</li><li>Atingir o ODS em 2030: <b>30 óbitos por 100 mil nascidos vivos</b>.</li></ul>" },
    { t: "box", v: "info", titulo: "Atenção à fonte", html: "<p>O texto das Portarias 5.350/2024 e 10.273/2026 não pôde ser aberto (site bvsms.saude.gov.br bloqueou o acesso automático). Os itens acima vêm da apresentação oficial do MS ao CNS e da Caderneta da Gestante 2026, que cita as portarias.</p>" }
  ]
},
{
  id: "primeira-consulta", num: "07", titulo: "Primeira consulta: roteiro", grupo: "consultas", pag: 33,
  fonte: "Caderneta da Gestante 2026 (itens 4.1 a 4.5)",
  resumo: "Acolher, confirmar a gravidez, calcular IG/DPP, anamnese e exame físico, testes rápidos, exames, vacinas, suplementos, classificar o risco, odontologia e parceria.",
  secoes: [
    { t: "lista", numerada: true, titulo: "Passo a passo", itens: [
      "<b>Acolher</b> e perguntar se a gravidez foi planejada e como ela está; identificar violência, sofrimento emocional, insegurança alimentar e outras vulnerabilidades",
      "<b>Calcular IG e DPP</b> (<a href=\"#/prenatal/calc-ig\">calculadora</a>) e registrar na Caderneta",
      "<b>História</b>: doenças prévias (hipertensão, diabetes, coração, rins…), gestações anteriores (pré-eclâmpsia, prematuro, perdas, cesárea), remédios em uso, álcool, tabaco e outras drogas",
      "<b>Exame</b>: PA, peso, altura, <a href=\"#/prenatal/calc-peso\">IMC pré-gestacional</a>, mamas, altura uterina e BCF conforme a IG",
      "<b>Testes rápidos</b> de sífilis, HIV, hepatite B e C — com aconselhamento e resultado na consulta (<a href=\"#/prenatal/mapa-infeccoes\">o que fazer se reagente</a>)",
      "<b>Solicitar exames</b> do 1º trimestre e USG (<a href=\"#/prenatal/exames\">lista</a>)",
      "<b>Vacinas</b>: conferir a caderneta de vacinação (<a href=\"#/prenatal/vacinas\">quadro</a>)",
      "<b>Suplementos</b>: ácido fólico, ferro e cálcio; avaliar AAS (<a href=\"#/prenatal/suplementos\">doses</a>)",
      "<b>Classificar o risco</b> (<a href=\"#/prenatal/risco\">quando compartilhar com o alto risco</a>)",
      "Agendar <b>consulta odontológica</b> e <b>pré-natal do parceiro</b> (testes rápidos, vacinas, consulta)",
      "Orientar <b>sinais de alerta</b>, direitos e a <b>maternidade de referência</b>; agendar o retorno"] },
    { t: "box", v: "trat", titulo: "O que o enfermeiro faz no pré-natal de risco habitual", html: "<p>Consulta de enfermagem intercalada com a consulta médica, solicitação de exames de rotina, testes rápidos, prescrição de suplementos e tratamentos previstos em protocolo (ex.: <a href=\"#/sifilis/gestante-manejo\">penicilina benzatina na sífilis</a>), vacinação e educação em saúde, conforme a Lei 7.498/1986 e o protocolo do município.</p>" }
  ]
},
{
  id: "calendario", num: "08", titulo: "Calendário de consultas", grupo: "consultas", pag: 34,
  fonte: "Caderneta da Gestante 2026 (item 4.1 — programação mínima de consultas)",
  resumo: "Mínimo de 7 consultas intercaladas médico/enfermeiro + 1 odontológica. Mensal até 28 sem; quinzenal 28–36; semanal após 36. No puerpério, 2 consultas. Não existe alta do pré-natal.",
  secoes: [
    { t: "tabela", titulo: "Programação mínima", head: ["Fase", "Frequência"], rows: [
      ["Até 28 semanas", "<b>Mensal</b>"],
      ["28ª a 36ª semana", "<b>Quinzenal</b>"],
      ["A partir de 36 semanas", "<b>Semanal</b> até o parto"],
      ["Após o parto", "<b>No mínimo 2 consultas</b>: na 1ª semana após a alta e por volta de 30 dias"]
    ], nota: "Pelo menos <b>7 consultas</b>, intercalando médico(a) e enfermeiro(a), e pelo menos <b>1 consulta odontológica</b>. Também podem participar psicologia, nutrição, serviço social (eMulti). <b>Não existe alta do pré-natal</b>: o acompanhamento segue até o parto." },
    { t: "linha", titulo: "Marcos da gestação", marcos: [
      { quando: "Até 12 sem", oque: "Início do pré-natal, testes rápidos, exames, USG (7–12 sem)" },
      { quando: "12–16 sem", oque: "AAS se indicado (melhor antes de 16 sem)" },
      { quando: "20 sem", oque: "dTpa (toda gestação)" },
      { quando: "24–28 sem", oque: "TOTG 75 g; Coombs indireto se Rh negativo" },
      { quando: "28 sem", oque: "VSR; consultas quinzenais; exames do 3º trimestre" },
      { quando: "36 sem", oque: "Consultas semanais; plano de parto" },
      { quando: "41 sem", oque: "Encaminhar à maternidade de referência" },
      { quando: "Até 7 dias pós-parto", oque: "Visita domiciliar e 1ª consulta puerperal" },
      { quando: "~30 dias", oque: "2ª consulta puerperal" }
    ]}
  ]
},
{
  id: "exames", num: "09", titulo: "Exames por trimestre", grupo: "consultas", pag: 36,
  fonte: "Caderneta da Gestante 2026 (item 4.2.1 — exames e cuidados de rotina)",
  resumo: "1º tri: TR gravidez, hemograma, ABO-Rh, eletroforese de Hb, jejum, TR sífilis/HIV/HBV/HCV, toxo, HTLV, urina + urocultura, USG. 2º tri: TOTG 24–28 sem. 3º tri: hemograma, jejum, sífilis, HIV, toxo, urina + urocultura.",
  secoes: [
    { t: "tabela", titulo: "Exames de rotina", busca: true, head: ["Exame", "Quando", "Observação"], rows: [
      [{ grupo: "1º trimestre ou 1ª consulta" }],
      ["Teste rápido de gravidez", "Captação", "Na UBS, no mesmo dia"],
      ["Hemograma (Hb e Ht)", "1º e 3º tri", "Anemia: Hb &lt; 11 g/dL (OMS)"],
      ["Tipagem ABO e fator Rh", "1º tri", "Rh negativo: Coombs indireto"],
      ["Coombs indireto", "1º tri; repetir 2º e 3º tri se negativo", "Só para Rh negativo"],
      ["Eletroforese de hemoglobina", "1º tri", "Doença falciforme e outras hemoglobinopatias"],
      ["Glicemia de jejum", "1º e 3º tri", "<a href=\"#/prenatal/calc-dmg\">Classificar</a>; &gt; 24 sem na 1ª consulta: TOTG direto"],
      ["TR sífilis ou VDRL/RPR", "1º e 3º tri e parto", "<a href=\"#/sifilis/mapa-gestante\">Reagente</a>"],
      ["TR HIV ou anti-HIV", "1º e 3º tri e parto", "<a href=\"#/hiv/mapa-gestante\">Reagente</a>"],
      ["TR hepatite B ou HBsAg", "1º tri", "<a href=\"#/hepatites/gestante-hbv\">Reagente</a>"],
      ["TR hepatite C ou anti-HCV", "1º tri", "<a href=\"#/hepatites/gestante-hcv\">Reagente</a>"],
      ["Toxoplasmose IgG e IgM", "1º tri; repetir 2º e 3º tri se suscetível", "IgG não reagente = suscetível: orientar prevenção"],
      ["HTLV", "1º tri", "Novo na Rede Alyne"],
      ["Urina tipo I + urocultura com antibiograma", "1º e 3º tri", "Bacteriúria assintomática também se trata na gestação"],
      ["Chagas (TR e IgG)", "1º tri", "Casos suspeitos"],
      ["Malária (gota espessa ou TR)", "Todo trimestre", "Regiões endêmicas"],
      ["Ultrassonografia obstétrica", "Idealmente 7–12 sem", "Data a gestação"],
      [{ grupo: "2º trimestre" }],
      ["TOTG 75 g", "24–28 semanas", "<a href=\"#/prenatal/calc-dmg\">Classificar</a>"],
      [{ grupo: "Conforme indicação clínica" }],
      ["Tuberculose, TSH, proteinúria, clamídia e gonorreia, colo do útero (citologia ou DNA-HPV), parasitológico de fezes, secreção vaginal", "Quando indicado", "Rastreio do colo do útero segue a faixa etária e o intervalo habituais"],
      [{ grupo: "Alto risco (no serviço especializado)" }],
      ["Plaquetas, proteinúria de 24 h, ureia, creatinina, ácido úrico, ECG, Doppler, cardiotocografia", "Quando indicado", "Hipertensão, diabetes e outras condições"]
    ], nota: "No parto, a maternidade faz TR de HIV e sífilis (e de hepatites, se não feitos no pré-natal). ⚠️ O ponto de corte de anemia (Hb &lt; 11) é da OMS e não está escrito na Caderneta." }
  ]
},
{
  id: "vacinas", num: "10", titulo: "Vacinas na gestação", grupo: "consultas", pag: 39,
  fonte: "Caderneta da Gestante 2026 (item 4.3) · Estratégia de vacinação contra o VSR em gestantes (MS, 2025)",
  resumo: "dTpa a partir de 20 sem em toda gestação; hepatite B completar 3 doses; influenza na temporada; covid-19 1 dose por gestação; VSR dose única a partir de 28 sem. Febre amarela só em situação de risco.",
  secoes: [
    { t: "tabela", titulo: "Calendário da gestante", head: ["Vacina", "Quando", "Observação"], rows: [
      ["<b>dTpa</b>", "<b>A partir de 20 semanas, em toda gestação</b>", "Mesmo que tenha tomado em gestação anterior"],
      ["<b>dT</b>", "Se só tem 1 dose anterior", "1 dose de dT + 1 de dTpa a partir de 20 semanas"],
      ["<b>Hepatite B</b>", "Iniciar ou completar 3 doses", "Se não der tempo, concluir até 45 dias após o parto"],
      ["<b>Influenza</b>", "1 dose por temporada, em qualquer fase", "Se não tomou na gravidez: até 45 dias após o parto"],
      ["<b>Covid-19</b>", "1 dose a cada gestação", "6 meses ou mais após a última dose"],
      ["<b>VSR</b> (vírus sincicial respiratório)", "<b>A partir de 28 semanas</b>", "Dose única a cada gestação; protege o bebê nos primeiros meses"],
      ["Febre amarela", "Só quem mora ou vai para área de risco", "Avaliação individual"],
      ["Raiva pré-exposição", "Grupos específicos", "Orientação da equipe"]
    ], nota: "Vacinas de vírus vivo (como tríplice viral) não são feitas na gestação — conferir e vacinar no puerpério se necessário. ⚠️ A Caderneta não traz o limite superior de IG para a VSR; confira a nota técnica vigente do PNI." }
  ]
},
{
  id: "suplementos", num: "11", titulo: "Ácido fólico, ferro, cálcio e AAS", grupo: "consultas", pag: 37,
  fonte: "Programa Nacional de Suplementação de Ferro (Portaria GM/MS nº 1.555/2013, componente básico) · Nota Técnica Conjunta nº 251/2024 (cálcio) · Conitec, Relatório nº 728/2026 (AAS)",
  resumo: "Ácido fólico 0,4 mg/dia até 12 sem (ideal 30 dias antes de engravidar); sulfato ferroso 40 mg de ferro elementar/dia até o parto; carbonato de cálcio 1.000 mg de cálcio/dia; AAS baixa dose em alto risco de pré-eclâmpsia, iniciar de preferência entre 12 e 16 semanas.",
  secoes: [
    { t: "tabela", titulo: "Suplementação de rotina", head: ["O quê", "Dose", "Até quando", "Para quem"], rows: [
      ["<b>Ácido fólico</b>", "<b>0,4 mg (400 mcg)/dia</b>", "De 30 dias antes da concepção até 12 semanas", "Todas"],
      ["<b>Sulfato ferroso</b>", "<b>40 mg de ferro elementar/dia</b> (1 comp. de 200 mg)", "Do início do pré-natal até o parto (e 3 meses pós-parto)", "Todas"],
      ["<b>Carbonato de cálcio</b>", "<b>1.000 mg de cálcio elementar/dia</b> (2 comp. de 1.250 mg = 500 mg de cálcio cada)", "A partir de 12 semanas até o parto", "Todas (suplementação universal)"]
    ], nota: "Tomar o ferro longe das refeições com leite e do cálcio (o cálcio atrapalha a absorção do ferro). ⚠️ Fontes secundárias: o texto oficial do PNSF e da NT 251/2024 não pôde ser aberto aqui. Há referências a ácido fólico 5 mg/dia — dose para risco aumentado de defeito do tubo neural, não a dose de rotina. Veja <a href=\"#/prenatal/divergencias\">divergências</a>." },
    { t: "box", v: "trat", titulo: "AAS na prevenção da pré-eclâmpsia", html: "<ul><li><b>Para quem:</b> gestante de <b>alto risco</b> de pré-eclâmpsia — pré-eclâmpsia anterior, hipertensão crônica, diabetes, obesidade, doença autoimune, doença renal, gestação múltipla, reprodução assistida (exemplos do relatório da Conitec).</li><li><b>Quando:</b> de preferência <b>entre 12 e 16 semanas</b>; o benefício é maior antes de 20 semanas.</li><li><b>Dose:</b> baixa dose, tendência de melhor efeito com <b>≥ 100 mg/dia</b>; no SUS há o comprimido de <b>100 mg</b>. Usual: à noite, até cerca de 36 semanas.</li><li><b>Prescrição médica</b> (ou conforme protocolo municipal).</li></ul><p>⚠️ A Conitec recomendou a incorporação em <b>agosto de 2026</b>; o protocolo federal com dose, critérios e duração ainda não foi publicado. “À noite” e “até 36 semanas” são prática corrente e de protocolos municipais, não do relatório.</p>" }
  ]
},
{
  id: "risco", num: "12", titulo: "Risco gestacional: quando cuidar mais de perto", grupo: "risco", pag: 35,
  fonte: "Caderneta da Gestante 2026 (itens 4.1.5 e 4.1.6) · Rede Alyne (AGPAR)",
  resumo: "Doenças prévias, complicações em gestação anterior, sinais de alerta, gestação múltipla, vulnerabilidade social e uso contínuo de remédios pedem cuidado mais próximo. Alto risco: compartilhar com o AGPAR/ambulatório, sem perder o vínculo com a UBS.",
  secoes: [
    { t: "lista", titulo: "Situações que pedem acompanhamento mais frequente", itens: [
      "Doenças prévias: <b>hipertensão, diabetes</b>, cardiopatia, doença renal ou outra condição crônica",
      "Complicações em gestação anterior: <b>parto prematuro, pré-eclâmpsia</b>, perdas gestacionais",
      "<b>Sinais de alerta</b> na gestação atual",
      "<b>Gestação múltipla</b>",
      "<b>Vulnerabilidade social</b>: violência, sofrimento emocional intenso, insegurança alimentar, situação de rua, dificuldade de acesso",
      "Uso de <b>medicamentos contínuos</b>"] },
    { t: "duas", titulo: "Onde acompanhar", a: { tipo: "nao-atb", rotulo: "Risco habitual", passos: ["UBS: médico e enfermeiro intercalados", "eMulti conforme necessidade", "No mínimo 7 consultas"] }, b: { tipo: "alerta", rotulo: "Alto risco", passos: ["Ambulatório de alto risco / AGPAR / maternidade de referência", "Cuidado compartilhado: a UBS continua acompanhando", "Busca ativa e visita domiciliar"] }, nota: "A Caderneta 2026 não traz uma lista fechada de critérios de encaminhamento; siga a estratificação de risco do seu estado/município. Hipertensão: <a href=\"#/hipertensao-diabetes/has-gestante\">gestante hipertensa</a>. Diabetes: <a href=\"#/hipertensao-diabetes/dm-especiais\">diabetes na gestação</a>." }
  ]
},
{
  id: "sinais-alerta", num: "13", titulo: "Sinais de alerta na gestação", grupo: "risco", pag: 28,
  fonte: "Caderneta da Gestante 2026 (item 2.6)",
  resumo: "PA ≥ 140/90, sangramento, dor abdominal forte, febre ≥ 37,8 °C, cefaleia intensa, alteração visual, dor epigástrica, ardência urinária, edema súbito, bebê sem mexer > 4 h após 20 sem, falta de ar, convulsão, desmaio → atendimento imediato.",
  secoes: [
    { t: "box", v: "alerta", titulo: "Atendimento imediato (UBS, maternidade ou SAMU 192)", html: "<ul><li>Pressão mais alta que o habitual ou <b>&gt; 140 × 90 mmHg</b></li><li><b>Sangramento vaginal</b></li><li><b>Dor abdominal</b> forte ou persistente</li><li><b>Febre</b> ≥ 37,8 °C</li><li><b>Dor de cabeça</b> intensa ou que não melhora</li><li><b>Alterações na visão</b>: visão turva, sensibilidade à luz, flashes, pontos cegos</li><li><b>Dor forte no estômago</b>, logo abaixo da linha entre as mamas</li><li>Dor ou ardência ao urinar</li><li><b>Inchaço repentino</b> no rosto, mãos ou pernas</li><li><b>Bebê sem se mexer por mais de 4 horas</b> após 20 semanas</li><li>Manchas vermelhas na pele ou olhos vermelhos</li><li>Mal-estar intenso; dor forte no peito; <b>falta de ar</b>; <b>convulsão</b>; desmaio</li></ul>" },
    { t: "fluxo", titulo: "PA alterada na consulta", passos: [
      { pergunta: "PA ≥ 160/110 ou sintomas (cefaleia, visão, epigastralgia, falta de ar)?", sim: { tipo: "alerta", html: "<b>Urgência</b>: encaminhar à maternidade / SAMU 192. Conduta inicial na UBS: <a href=\"#/hipertensao-diabetes/has-gestante\">gestante hipertensa</a>." } },
      { pergunta: "PA ≥ 140/90 confirmada (2 medidas)?", sim: { tipo: "atb", html: "Avaliar no mesmo dia com o médico: proteinúria, exames, IG (≥ 20 sem: suspeitar de pré-eclâmpsia). Compartilhar com o alto risco." }, nao: { tipo: "nao-atb", html: "Manter o acompanhamento; reforçar sinais de alerta." } }
    ]}
  ]
},
{
  id: "puerperio", num: "14", titulo: "Puerpério na APS", grupo: "risco", pag: 34,
  fonte: "Caderneta da Gestante 2026 (itens 4.1 e 6) · Rede Alyne",
  resumo: "Visita domiciliar até o 7º dia; consultas na 1ª semana e por volta de 30 dias. Amamentação, saúde mental, sinais de alerta, vacinas pendentes até 45 dias, planejamento reprodutivo; mulher e criança acompanhadas até 2 anos.",
  secoes: [
    { t: "lista", titulo: "O que fazer", itens: [
      "<b>Visita domiciliar até o 7º dia</b> após o parto (mulher e recém-nascido)",
      "<b>1ª consulta puerperal na 1ª semana</b> e <b>2ª por volta de 30 dias</b>",
      "Amamentação: pega, dor, fissuras, ingurgitamento; apoio e banco de leite",
      "Sinais de alerta: sangramento intenso, febre, dor ou secreção na ferida, PA alta, cefaleia, falta de ar, dor na panturrilha",
      "<b>Saúde mental</b>: tristeza persistente, ansiedade, pensamentos de se machucar ou machucar o bebê → avaliar no mesmo dia",
      "Vacinas: <b>hepatite B e influenza até 45 dias</b> após o parto; vacinas de vírus vivo que ficaram pendentes",
      "<b>Planejamento reprodutivo</b>",
      "Mulher com HIV: <a href=\"#/hiv/puerperio\">puerpério e criança exposta</a> · Hepatite B: <a href=\"#/hepatites/crianca-exposta\">criança exposta</a> · Sífilis: <a href=\"#/sifilis/mapa-congenita\">sífilis congênita</a>"] }
  ]
},
{
  id: "divergencias", num: "15", titulo: "Divergências e pontos a conferir", grupo: "fontes", pag: 1,
  fonte: "Comparação entre Caderneta 2026, Rede Alyne, Conitec e fontes secundárias",
  resumo: "Doses de ácido fólico, cálcio e AAS ainda dependem de textos que não puderam ser abertos; pontos de corte do DMG vêm do consenso 2017; o número mínimo de consultas mudou de 6 para 7.",
  secoes: [
    { t: "tabela", titulo: "O que diverge ou não foi conferido no original", head: ["Tema", "Fonte A", "Fonte B / situação"], rows: [
      ["Nº mínimo de consultas", "Rede Alyne e Caderneta 2026: <b>7</b>", "Rede Cegonha / Cadernos de Atenção Básica nº 32 (2012): <b>6</b>. Vale a regra nova (7)."],
      ["Ácido fólico", "PNSF (fonte secundária): <b>0,4 mg/dia</b> de 30 dias antes até 12 semanas", "Parte da literatura e protocolos citam <b>5 mg/dia</b> (dose para risco aumentado). O texto oficial não pôde ser aberto aqui."],
      ["Cálcio", "NT Conjunta 251/2024 (via SMS-SP e Porto Alegre): 1.000 mg/dia, universal", "O texto federal da NT não pôde ser aberto aqui. Início a partir de 12 semanas segundo a nota municipal de SP."],
      ["AAS", "Conitec (ago/2026): incorporar para alto risco; ≥ 100 mg; iniciar 12–16 sem", "Sem protocolo federal com dose/duração. Porto Alegre (2025): 100–150 mg à noite."],
      ["DMG — pontos de corte", "Consenso OPAS/MS 2017: jejum 92 / 1 h 180 / 2 h 153", "Caderneta 2026 lista os exames, mas não os valores. 2 h = 153 não conferido no PDF original."],
      ["Ganho de peso", "Caderneta 2026: curvas brasileiras (faixas totais lidas do gráfico)", "Quadro de ganho semanal mínimo da Caderneta cita o CAB 32 (2013) e o Guia VAN 2023."],
      ["Portarias Rede Alyne", "5.350/2024 e 10.273/2026 citadas na Caderneta", "Site bvsms bloqueou o acesso; conteúdo conferido pela apresentação do MS ao CNS."]
    ]}
  ]
},
{
  id: "fichas-links", num: "16", titulo: "Documentos e links", grupo: "fontes", pag: 1,
  fonte: "Ministério da Saúde",
  resumo: "Caderneta da Gestante 2026, Rede Alyne, relatório da Conitec sobre AAS e guias relacionados.",
  secoes: [
    { t: "fichas", titulo: "Para baixar", guia: "prenatal" },
    { t: "links", titulo: "Fontes oficiais", itens: [
      { titulo: "Caderneta Brasileira da Gestante (MS, 2026)", desc: "1ª edição — base deste guia.", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-mulher/publicacoes/caderneta-brasileira-da-gestante.pdf" },
      { titulo: "Rede Alyne — apresentação do MS ao CNS", desc: "Metas, exames, cálcio, AAS, AGPAR.", url: "https://www.gov.br/conselho-nacional-de-saude/pt-br/reunioes-do-conselho/copy_of_resumos-executivos/2025/366a-reuniao-ordinaria/item-07/rede-alyne-mortalidade-materna_cns.pdf" },
      { titulo: "Portaria GM/MS nº 5.350/2024 (Rede Alyne)", desc: "Saúde Legis.", url: "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2024/prt5350_13_09_2024.html" },
      { titulo: "Conitec — AAS na prevenção da pré-eclâmpsia (Relatório nº 728/2026)", desc: "Recomendação final de incorporação.", url: "https://www.gov.br/conitec/pt-br/midias/relatorios/2026/sociedade/relatorio-para-sociedade-no-728-aas_prevencao_pre-eclampsia-gestantes-alto-risco-1.pdf/@@display-file/file" }
    ]}
  ]
}
]);
