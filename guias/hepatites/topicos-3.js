/* Hepatites virais — gestação, criança exposta, vacinação, PEP e vigilância
   Fontes: PCDT Hepatite B e Coinfecções 2023, PCDT Hepatite C e Coinfecções 2026,
   NT nº 3/2026-CGIST, NT nº 108/2025-CGICI, Ficha e instrucional Sinan, NI nº 55/2019 */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).hepatites = (window.GUIA_TOPICOS.hepatites || []).concat([
{
  id: "gestante-hbv", num: "18", titulo: "Gestante com hepatite B", grupo: "gestacao", pag: 92,
  fonte: "PCDT Hepatite B 2023 (cap. 17, Figura 7) · NT nº 3/2026-CGIST",
  resumo: "HBsAg no 1º trimestre. Reagente: notificar, exames até a 24ª semana, TDF se tratamento ou profilaxia (HBV-DNA ≥ 200.000 e/ou HBeAg reagente), RN com vacina + IGHAHB, amamentação liberada.",
  secoes: [
    { t: "fluxo", titulo: "Rastreamento e profilaxia da transmissão vertical (Figura 7)", passos: [
      { pergunta: "HBsAg reagente na 1ª consulta (TR)?",
        nao: { tipo: "nao-atb", html: "Conferir a caderneta: <b>sem esquema completo → vacinar</b> o quanto antes (segura na gestação e na amamentação). Completo → imunizada. Garantir a vacina do RN ao nascer." } },
      { pergunta: "Reagente: já tem critério de tratamento (HBV-DNA ≥ 2.000 + ALT ≥ 1,5× o limite por &gt; 3 meses)?",
        sim: { tipo: "atb", html: "<b>TDF 300 mg 1×/dia</b> (único antiviral com segurança comprovada na gestação). Quem já tratava com outro AN troca para TDF." } },
      { pergunta: "HBV-DNA ≥ 200.000 UI/mL e/ou HBeAg reagente?",
        sim: { tipo: "atb", html: "<b>Profilaxia com TDF 300 mg/dia a partir da 24ª semana</b> (entre 24 e 28), mantida até o parto. Pode antecipar no 2º trimestre se risco de prematuridade, gemelar, procedimento invasivo ou HBV-DNA ≥ 10⁹. Começou tarde? Ainda vale iniciar até o fim da gestação." },
        nao: { tipo: "nao-atb", html: "Sem antiviral. Garantir a profilaxia do RN (vacina + IGHAHB)." } }
    ], nota: "Fibrose avançada ou cirrose (F3/F4) que não tratava: iniciar TDF e manter por tempo indefinido; encaminhar com urgência ao alto risco, assim como a infecção aguda." },
    { t: "lista", titulo: "Na APS, assim que o HBsAg der reagente", numerada: true, itens: [
      "<b>Notificar</b> (ficha de hepatites virais; NT nº 3/2026 reforça a notificação de gestante, parturiente, puérpera e criança exposta)",
      "Acolher e aconselhar; encaminhar ao <b>pré-natal de alto risco / serviço de referência</b>, mantendo o cuidado compartilhado",
      "Solicitar (médico ou enfermeiro): HBV-DNA, HBeAg, anti-HBc, ALT, AST, bilirrubinas, proteínas, RNI, hemograma, creatinina, anti-HAV (não reagente → vacina hepatite A); anti-HDV se vínculo amazônico; TR de HIV, sífilis e HCV",
      "Pelo menos <b>2 dosagens de ALT, HBV-DNA e HBeAg</b> para quem não trata, a 1ª no 1º trimestre — resultados até a 24ª semana",
      "Testar e conferir vacina de parcerias sexuais, contatos domiciliares e parentes de 1º grau",
      "Avisar a maternidade: RN precisa de <b>vacina + IGHAHB nas primeiras 12 horas</b>"] },
    { t: "tabela", titulo: "Parto e puerpério", head: ["Ponto", "Conduta"], rows: [
      ["Via de parto", "Por indicação obstétrica — cesárea não reduz a transmissão"],
      ["Amamentação", "<b>Liberada</b>, com ou sem antiviral, se não houver fissura/lesão e sem HIV"],
      ["TDF usado só como profilaxia", "Suspensão no puerpério a critério do especialista (manter 1–3 meses parece reduzir discretamente flares)"],
      ["Todas com HBsAg reagente", "<b>ALT mensal nos 3 primeiros meses</b> e aos 6 meses após o parto"],
      ["Exames na gestação", "Elastografia e escores não invasivos não são validados; alfafetoproteína não serve para rastrear CHC na gestante"]
    ] }
  ]
},
{
  id: "gestante-hcv", num: "19", titulo: "Gestante com hepatite C", grupo: "gestacao", pag: 36,
  fonte: "PCDT Hepatite C 2026 (itens 7 e 11.5)",
  resumo: "Anti-HCV em toda gestação. Reagente: notificar, HCV-RNA, pré-natal de risco junto com a APS. Não tratar na gestação; amamentação permitida.",
  secoes: [
    { t: "lista", titulo: "Conduta", itens: [
      "TR anti-HCV <b>em cada gestação</b>",
      "Reagente → <b>notificar</b>, pedir HCV-RNA e encaminhar ao <b>pré-natal de risco</b> (acompanhamento conjunto com a APS)",
      "<b>Não tratar durante a gestação</b>: não há segurança estabelecida dos DAA",
      "Amamentação <b>permitida</b> (não há transmissão pelo leite), exceto com lesão de mamilo ou coinfecção pelo HIV",
      "DAA não recomendados durante a amamentação: de preferência <b>tratar após o desmame</b>; casos graves → avaliação individual",
      "Cesárea não diminui a transmissão vertical (3–5%; cerca de 19% se coinfecção com HIV)"] },
    { t: "box", v: "info", titulo: "Melhor momento: antes de engravidar", html: "Pessoas em idade fértil, sobretudo as que planejam filhos, devem ser testadas — e tratadas <b>antes</b> da gestação. Durante os DAA, gestação é contraindicada: teste de gravidez e contracepção segura antes de iniciar." },
    { t: "box", v: "alerta", titulo: "Criança exposta", html: "Agendar <b>HCV-RNA entre 3 e 6 meses</b> e <b>anti-HCV aos 18 meses</b>. Detalhes no tópico <a href=\"#/hepatites/crianca-exposta\">Criança exposta</a>." }
  ]
},
{
  id: "crianca-exposta", num: "20", titulo: "Criança exposta às hepatites B e C", grupo: "gestacao", pag: 95,
  fonte: "PCDT Hepatite B 2023 (itens 7.1, 7.2 e 17.3) · PCDT Hepatite C 2026 (item 11.1) · NT nº 108/2025 · NT nº 3/2026",
  resumo: "HBV: vacina ao nascer + IGHAHB, pentavalente 2-4-6 meses, HBsAg + anti-HBs depois do esquema (a partir dos 9 meses se IGHAHB). HCV: HCV-RNA aos 3–6 meses e anti-HCV aos 18 meses.",
  secoes: [
    { t: "duas", titulo: "Seguimento na puericultura",
      a: { rotulo: "Mãe com HBsAg reagente", tipo: "talvez", passos: [
        "Vacina hepatite B monovalente nas primeiras 12 h + <b>IGHAHB</b> (12 h; até 24 h; máximo 7 dias), em locais diferentes",
        "Pentavalente aos <b>2, 4 e 6 meses</b> (3ª dose nunca antes dos 6 meses)",
        "<b>HBsAg + anti-HBs</b> 1–2 meses (até 6) após a última dose; se recebeu IGHAHB, <b>a partir dos 9 meses</b>",
        "Anti-HBs ≥ 10 mUI/mL e HBsAg não reagente = protegida",
        "Anti-HBs &lt; 10 e HBsAg não reagente = revacinar (esquema completo) e repetir",
        "HBsAg reagente = criança infectada → notificar e encaminhar"] },
      b: { rotulo: "Mãe com hepatite C", tipo: "talvez", passos: [
        "<b>HCV-RNA entre 3 e 6 meses</b> (vincula a criança ao serviço e identifica as de maior risco)",
        "<b>Anti-HCV a partir dos 18 meses</b> (antes disso pode ser anticorpo materno)",
        "Anti-HCV reagente → HCV-RNA",
        "RNA detectável → <b>notificar</b> e repetir em 6 meses para definir hepatite C crônica; encaminhar à referência",
        "Tratamento a partir de 3 anos e 17 kg (sofosbuvir/velpatasvir granulado, 12 semanas)"] },
      nota: "Criança exposta ao HIV também faz anti-HBs 30–60 dias após o fim do esquema e reforço de pentavalente aos 15 meses; se anti-HBs ≤ 10, repetir 4 doses da monovalente com o dobro do volume." },
    { t: "box", v: "info", titulo: "Creche e escola", html: "Criança com hepatite B não pode ser excluída de creche, escola, esportes nem isolada. O vírus não passa por beijo nem por compartilhar talheres." },
    { t: "hepnasc", titulo: "Calcular prazos a partir do nascimento", nota: "Use a data e a hora registradas na DNV." }
  ]
},
{
  id: "vacina-hb", num: "21", titulo: "Vacina hepatite B: esquemas e atrasos", grupo: "prevencao", pag: 35,
  fonte: "PCDT Hepatite B 2023 (item 7.1) · NT nº 108/2025-CGICI",
  resumo: "Ao nascer (12 h) + pentavalente 2-4-6 meses. A partir de 7 anos sem comprovação: 3 doses (0, 1 e 6 meses). Esquema incompleto não recomeça. Imunossuprimidos: 4 doses com o dobro do volume.",
  secoes: [
    { t: "tabela", titulo: "Esquemas", head: ["Quem", "Esquema"], rows: [
      ["Recém-nascido (a termo ou prematuro)", "Monovalente ao nascer — preferência nas <b>primeiras 12 h</b>, na maternidade; pode até 30 dias de vida — + <b>pentavalente aos 2, 4 e 6 meses</b>"],
      ["Não recebeu a dose ao nascer até 30 dias", "<b>Não aplicar</b> a monovalente; só as 3 pentavalentes a partir dos 2 meses"],
      ["Até 6 anos, 11 meses e 29 dias sem esquema", "Iniciar ou completar com pentavalente, intervalo de 60 dias"],
      ["A partir de 7 anos sem comprovação", "3 doses de monovalente: <b>0, 1 e 6 meses</b> (pentavalente não)"],
      ["Gestante", "Iniciar/completar na gestação; terminar após o parto se preciso"],
      ["PVHIV (crianças não vacinadas ao nascer e adultos), renais crônicos/diálise, transplantados, neoplasias e quimio/radio/corticoterapia, imunodeficiências, cirróticos", "<b>4 doses com o dobro do volume</b> para a idade: 0, 1, 2 e 6 (a 12) meses"]
    ], nota: "Intervalos mínimos: 4 semanas entre 1ª e 2ª, 8 semanas entre 2ª e 3ª e 16 semanas entre 1ª e 3ª. Atrasou? <b>Não reiniciar</b> — aplicar a dose que falta o quanto antes. Desde 2016 a vacina é universal no SUS, para todas as idades." },
    { t: "box", v: "alerta", titulo: "Teste x vacina", html: "Não fazer HBsAg nas 4 semanas seguintes a uma dose (8 semanas em diálise): o antígeno vacinal pode dar falso reagente. Mas nunca deixe de vacinar por não ter o teste." }
  ]
},
{
  id: "anti-hbs", num: "22", titulo: "Anti-HBs pós-vacinal: quem testa e o que fazer", grupo: "prevencao", pag: 38,
  fonte: "PCDT Hepatite B 2023 (item 7.2)",
  resumo: "Anti-HBs 1–2 meses (até 6) após o esquema só para grupos de risco. &lt; 10: revacinar (máximo 2 esquemas em imunocompetente). Fora do prazo e &lt; 10: 1 dose de reforço e repetir.",
  secoes: [
    { t: "lista", titulo: "Quem faz anti-HBs após o esquema completo", itens: [
      "Filhos de mãe com HBsAg reagente ou desconhecido (anti-HBs + HBsAg)",
      "Trabalhadores da saúde e da segurança pública com risco de exposição a sangue",
      "Diálise · PVHIV · imunossuprimidos · em lista de transplante",
      "Parcerias sexuais de pessoa com HBsAg reagente",
      "A critério: contatos domiciliares, trabalhadoras(es) do sexo, HSH"] },
    { t: "fluxo", titulo: "Leitura do anti-HBs", passos: [
      { pergunta: "Anti-HBs ≥ 10 mUI/mL (coletado 1–2 meses, até 6, após a última dose)?",
        sim: { tipo: "nao-atb", html: "<b>Imune.</b> Registrar na caderneta e no sistema. Imunocompetente não precisa repetir. Diálise: anti-HBs anual; outros imunossuprimidos: a critério médico, com reforço se cair abaixo de 10." },
        nao: { tipo: "talvez", html: "<b>Revacinar com esquema completo</b> e repetir o anti-HBs 1–2 meses depois. Máximo de <b>2 esquemas</b> no imunocompetente." } },
      { pergunta: "Continua &lt; 10 após 2 esquemas?",
        sim: { tipo: "alerta", html: "Pedir HBsAg (≥ 4 semanas após a última dose) e anti-HBc. Ambos não reagentes = <b>não respondedor</b>: suscetível — orientar outras formas de prevenção, HBsAg anual se mantém risco e <b>IGHAHB</b> se houver exposição." } }
    ], nota: "Anti-HBs feito <b>depois de 6 meses</b> da última dose e &lt; 10: dar <b>1 dose de reforço</b> e repetir em 1–2 meses; se continuar &lt; 10, completar o 2º esquema. Não pedir anti-HBs para quem não tem esquema comprovado." }
  ]
},
{
  id: "pep-hb", num: "23", titulo: "Profilaxia pós-exposição à hepatite B (IGHAHB)", grupo: "prevencao", pag: 41,
  fonte: "PCDT Hepatite B 2023 (item 7.3)",
  resumo: "Exposição a fonte HBsAg reagente ou desconhecida: TR de HBsAg; suscetível → vacina no mesmo atendimento + IGHAHB nas situações de alto risco (até 7 dias percutânea/mucosa, 14 dias sexual).",
  secoes: [
    { t: "fluxo", titulo: "Atendimento à exposição", passos: [
      { pergunta: "Exposição percutânea, mucosa ou sexual (inclusive violência) a fonte HBsAg reagente ou desconhecida?",
        sim: { tipo: "talvez", html: "TR de <b>HBsAg</b> na pessoa exposta e avaliar a vacina." } },
      { pergunta: "Esquema completo comprovado ou anti-HBs ≥ 10?",
        sim: { tipo: "nao-atb", html: "<b>Imune</b> — não precisa de vacina nem IGHAHB." },
        nao: { tipo: "atb", html: "<b>Suscetível</b> (HBsAg não reagente): iniciar/completar a <b>vacina no mesmo atendimento</b> + <b>IGHAHB</b> dose única em outro músculo, de preferência nas primeiras 24 h." } }
    ], nota: "HBsAg reagente na pessoa exposta = já tinha hepatite B: conduzir pelo PCDT." },
    { t: "tabela", titulo: "IGHAHB — quando e até quando", head: ["Exposição de alto risco", "Prazo máximo"], rows: [
      ["Perinatal (RN de mãe HBsAg reagente)", "Ideal 12 h · até 7 dias"],
      ["Perfurocortante (inclui mordedura e acidente ocupacional) ou mucosa", "Ideal 24 h · até 7 dias"],
      ["Sexual consentida sem preservativo com HBsAg reagente ou desconhecido de alto risco", "Até 14 dias"],
      ["Violência sexual", "Até 14 dias"],
      ["Profissional não respondedor a 2 esquemas (ou alergia grave à vacina) com acidente perfurocortante", "2 doses de IGHAHB com 1 mês de intervalo"]
    ], nota: "A falta de IGHAHB no momento <b>não impede a vacina</b>. Anti-HBs de controle 1–2 meses após a última dose da vacina; se usou IGHAHB, pelo menos 6 meses depois dela. O gestor local define o fluxo de acesso à vacina e à IGHAHB em tempo hábil (detalhes no Manual dos CRIE e no PCDT de PEP)." }
  ]
},
{
  id: "orientacoes", num: "24", titulo: "Orientações para a pessoa com hepatite e contatos", grupo: "prevencao", pag: 43,
  fonte: "PCDT Hepatite B 2023 (caps. 7 e 8) · PCDT Hepatite C 2026 (itens 7, 10.3 e 15)",
  resumo: "Não compartilhar objetos com sangue, preservativo se parceria não imune, testar e vacinar contatos, álcool zero, não doar sangue.",
  secoes: [
    { t: "lista", titulo: "Para a pessoa com hepatite B ou C", itens: [
      "Não compartilhar lâmina de barbear/depilar, escova de dente, alicate, material de manicure, equipamento de uso de drogas",
      "Cobrir feridas; limpar respingos de sangue com solução clorada",
      "Preservativo nas relações se a parceria não for imune (hepatite B) e como prevenção combinada (hepatite C, HIV, IST)",
      "Não doar sangue, esperma ou órgãos fora dos critérios",
      "Evitar álcool e medicamentos hepatotóxicos; controlar peso, diabetes e colesterol",
      "Hepatite C: a cura <b>não dá imunidade</b> — pode se infectar de novo",
      "Hepatite B: tratamento costuma ser longo; não parar o antiviral por conta própria"] },
    { t: "lista", titulo: "Contatos", itens: [
      "Hepatite B: parcerias sexuais, domicílio e parentes de 1º grau → TR HBsAg + caderneta; suscetível → vacinar",
      "Hepatite C: domicílio (objetos com sangue) e parcerias estáveis → TR de HCV, HBV e HIV; atualizar vacinas",
      "Registrar os contatos no campo 41 da ficha do Sinan"] },
    { t: "box", v: "info", titulo: "Sem discriminação", html: "A criança com hepatite B não pode ser excluída da creche, da escola ou de esportes, nem isolada. A hepatite B não passa por beijo nem por compartilhar talheres e utensílios de comer." }
  ]
},
{
  id: "notificacao", num: "25", titulo: "Notificação no Sinan e encerramento", grupo: "vigilancia", pag: 1,
  fonte: "Ficha de investigação Hepatites Virais (Sinan NET) e instrucional · Nota Informativa nº 55/2019-CGAE/DIAHV · NT nº 3/2026-CGIST",
  resumo: "Uma única ficha para A, B, C, D e E. Notifica-se o caso confirmado: anti-HCV reagente (inclusive TR), HBsAg reagente (inclusive TR), anti-HBc IgM, HBV-DNA, HCV-RNA, anti-HAV IgM etc.",
  secoes: [
    { t: "tabela", titulo: "Caso confirmado para notificar (NI nº 55/2019)", head: ["Hepatite", "Critério"], rows: [
      ["A", "Anti-HAV IgM reagente; ou vínculo epidemiológico com caso confirmado"],
      ["B", "HBsAg reagente (inclusive TR), anti-HBc IgM reagente ou HBV-DNA detectável"],
      ["C", "Anti-HCV reagente (inclusive TR) ou HCV-RNA detectável"],
      ["D", "Caso de hepatite B + anti-HDV total reagente ou HDV-RNA detectável"],
      ["E", "Anti-HEV IgM e IgG reagentes ou HEV-RNA detectável"],
      ["Todas", "Óbito com menção da hepatite na declaração de óbito, ou hepatite sem etiologia confirmada após investigação"]
    ], nota: "Gestante, parturiente ou puérpera com HBV e criança exposta à hepatite B: notificação compulsória reforçada pela NT nº 3/2026 (que cita a NT nº 11/2025-CGIST sobre o preenchimento no e-SUS Sinan)." },
    { t: "lista", titulo: "Campos que mais geram dúvida", itens: [
      "<b>12 Gestante</b>: obrigatório para sexo feminino (trimestre)",
      "<b>34 Tomou vacina</b> para hepatite A e B: completa, incompleta, não vacinado",
      "<b>41 Comunicantes</b>: nome, idade, tipo de contato, HBsAg, anti-HBc, anti-HCV e se foi indicada vacina e IGHAHB",
      "<b>45/46</b>: data e resultados — vale <b>teste rápido</b> (o TR de hepatite B detecta HBsAg; o de hepatite C, anti-HCV)",
      "<b>Confirmado só por teste molecular</b> (não há campo): escrever em Observações exatamente <b>HBV-DNA_SIM</b>, <b>HDV-RNA_SIM</b> ou <b>HEV-RNA_SIM</b>",
      "<b>Confirmado só pelo óbito</b>: escrever <b>OBITO_A</b>, <b>OBITO_B</b>, <b>OBITO_C</b>, <b>OBITO_D</b> ou <b>OBITO_E</b>",
      "<b>47 Genótipo HCV</b>: só para hepatite C confirmada (hoje a genotipagem não é exigida para tratar)"] },
    { t: "tabela", titulo: "Encerramento (campos 48 a 52)", head: ["Campo", "Opções e regras"], rows: [
      ["48 Classificação final", "1 Confirmação laboratorial · 2 Clínico-epidemiológica (só hepatite A) · 3 Descartado · 4 <b>Cicatriz sorológica</b> (infecção passada curada: HCV = anti-HCV reagente e HCV-RNA não detectável; HBV = anti-HBc e anti-HBs reagentes) · 8 Inconclusivo"],
      ["49 Forma clínica", "1 Aguda · 2 Crônica/portador (só B, C, D; HCV = anti-HCV reagente e RNA detectável) · 3 Fulminante (encefalopatia até 8 semanas da icterícia) · 4 Inconclusivo"],
      ["50 Classificação etiológica", "Vírus A, B, C, B+D, E, B+C, A+B, A+C"],
      ["51 Fonte/mecanismo", "Sexual, transfusional, drogas, vertical, acidente de trabalho, hemodiálise, domiciliar, tratamento, dentário, pessoa/pessoa e alimento/água (só A). Não preencher se descartado/inconclusivo"],
      ["52 Data do encerramento", "Campo essencial"]
    ] },
    { t: "fichas", guia: "hepatites", so: ["ficha-sinan-hepatites-virais.pdf", "instrucional-sinan-hepatites-virais.pdf", "ni-55-2019-definicao-caso-hepatites.pdf"] },
    { t: "links", titulo: "Preencher a notificação on-line", itens: [
      { titulo: "Preencher a ficha SINAN de Hepatites virais", desc: "Notificações Compulsórias — APS: ficha única de hepatites A a E (exposições, comunicantes, sorologia e encerramento), preenchida no navegador. Os dados ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/hepatites-virais/" }
    ]}
  ]
},
{
  id: "fichas-links", num: "26", titulo: "Fichas, documentos e links oficiais", grupo: "vigilancia", pag: 1,
  fonte: "Ministério da Saúde · Sinan · Conitec",
  resumo: "Ficha do Sinan, instrucional, PCDTs de hepatite B (2023) e C (2026), notas técnicas da transmissão vertical e da vacina.",
  secoes: [
    { t: "fichas", guia: "hepatites" },
    { t: "links", itens: [
      { titulo: "PCDT Hepatite C e Coinfecções — página oficial", desc: "Versão 2026 (Portaria SCTIE/MS nº 39/2026).", url: "https://www.gov.br/saude/pt-br/assuntos/pcdt/h/hepatite-c-coinfeccoes" },
      { titulo: "PCDTs de HIV, IST e hepatites (DATHI)", desc: "Hepatite B 2023, PEP e transmissão vertical. Atenção: em dez/2026 a página ainda lista o PCDT de hepatite C de 2019.", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/pcdts" },
      { titulo: "Notas técnicas e informativas — hepatites virais", desc: "Vacina no RN, IGHAHB, vacina hepatite A na PrEP, CRIE.", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/h/hepatites-virais/notas-tecnicas-e-informativas" },
      { titulo: "Portal Sinan — Hepatites virais", desc: "Ficha, instrucional, dicionário de dados e NI nº 55/2019.", url: "https://portalsinan.saude.gov.br/hepatites-virais" },
      { titulo: "Linha de cuidado das hepatites B e C no adulto", desc: "Fluxos para a APS.", url: "https://linhasdecuidado.saude.gov.br/portal/hepatites-virais/unidade-de-atencao-primaria/rastreamento-diagnostico/" },
      { titulo: "Interações medicamentosas com os DAA", desc: "Universidade de Liverpool (citado no PCDT).", url: "https://www.hep-druginteractions.org" }
    ] }
  ]
}
]);
