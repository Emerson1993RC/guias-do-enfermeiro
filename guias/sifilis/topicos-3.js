/* Sífilis em gestante, congênita e vigilância — PCDT IST 2022 (5.9.1, cap. 6, cap. 15) e NT 14/2023 */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).sifilis = (window.GUIA_TOPICOS.sifilis || []).concat([
{
  id: "gestante-manejo", num: "13", titulo: "Sífilis na gestante: testagem, tratamento e seguimento", grupo: "gestante", pag: 67,
  fonte: "PCDT IST 2022 · seção 5.9.1 e Figura 6 · Nota Técnica nº 14/2023-DATHI/SVSA/MS",
  resumo: "Testar na 1ª consulta, no 3º trimestre e no parto. TR reagente = tratar na hora (assintomática → 3 doses). Intervalo de 7 dias (tolerância até 9). VDRL mensal. Pré-natal do parceiro.",
  secoes: [
    { t: "lista", titulo: "Cuidados especiais na gestação", itens: [
      "Testar no mínimo na <b>1ª consulta</b>, no <b>início do 3º trimestre</b> e na <b>internação para o parto</b>; também em aborto/natimorto, exposição de risco ou violência sexual",
      "TR reagente = sífilis <b>até prova em contrário</b>",
      "Sem tratamento adequado, recente e documentado: <b>tratar no momento da consulta</b>",
      "Colher (ou solicitar) teste não treponêmico de base no mesmo momento",
      "Esperar o teste complementar para tratar = perder a chance de evitar a transmissão vertical",
      "Seguimento sorológico <b>mensal até o termo</b>; após o parto, trimestral até 12 meses (3, 6, 9 e 12)",
      "Estimular o <b>pré-natal do parceiro</b> (Guia do pré-natal do parceiro)",
      "Gestante com cicatriz sorológica: manter a testagem de rotina (1º e 3º trimestres), de preferência com teste não treponêmico"] },
    { t: "tabela", titulo: "Esquema na gestante", head: ["Situação", "Conduta"], rows: [
      ["Úlcera anogenital ou sinais de secundária (sífilis recente)", "Benzatina <b>2,4 milhões UI, IM, dose única</b>"],
      ["Assintomática, sem tratamento adequado registrado (tardia ou tempo ignorado)", "Benzatina <b>2,4 milhões UI, IM, 1×/semana por 3 semanas</b> (7,2 milhões UI)"],
      ["Reação leve/moderada à penicilina no passado, sem anafilaxia", "Aplicar benzatina normalmente"],
      ["Anafilaxia ou reação grave prévia", "Encaminhar/discutir com especialista — dessensibilização hospitalar"],
      ["Contraindicação à via IM (silicone)", "Discutir com especialista: doxiciclina e ceftriaxona <b>não</b> contam como tratamento adequado"]
    ], nota: "No PCDT há uma nota de rodapé: alguns especialistas recomendam, na sífilis recente da gestante, dose adicional de 2,4 milhões UI uma semana após a primeira — é opinião citada, não a recomendação do esquema." },
    { t: "box", v: "alerta", titulo: "Intervalo entre as doses — atualização", html: "<p><b>PCDT IST 2022:</b> na gestante, reiniciar se o intervalo passar de 7 dias.</p><p><b>Nota Técnica nº 14/2023-DATHI/SVSA/MS (mais recente):</b> intervalo ideal de <b>7 dias</b>, aceitável até <b>9 dias</b>; se passar de 9 dias ou perder uma dose, <b>reiniciar o esquema</b>.</p><p>Programe as doses para o mesmo dia da semana e faça busca ativa se a gestante faltar.</p>" },
    { t: "box", v: "trat", titulo: "Tratamento adequado (para registrar na caderneta)", html: "<ul><li>Benzilpenicilina benzatina</li><li>Esquema completo para o estágio clínico</li><li>Iniciado <b>até 30 dias antes do parto</b> e <b>terminado antes do parto</b></li><li>Respeitando o intervalo entre as doses</li></ul><p>A informação verbal não basta: precisa estar documentada no prontuário ou na caderneta. Qualquer outro tratamento = <b>não adequado</b> (o RN será notificado como sífilis congênita).</p>" }
  ]
},
{
  id: "gestante-resposta", num: "14", titulo: "Gestante: resposta ao tratamento e reinfecção", grupo: "gestante", pag: 81,
  fonte: "PCDT IST 2022 · seções 5.7, 5.9.1 e 6.1",
  resumo: "Resposta adequada: queda de 2 diluições em 3 meses ou 4 em 6 meses (ou 2 diluições em 6/12 meses). Título ≤ 1:4 pode ficar estável. Aumento de 2 diluições = retratar gestante e parceria.",
  secoes: [
    { t: "lista", titulo: "Fatores para avaliar a resposta (uso clínico)", itens: [
      "Tratamento adequado da gestante",
      "Risco de reinfecção (parceria tratada? nova exposição? violência sexual?)",
      "Queda de ≥ 2 diluições em até 3 meses, ou de 4 diluições em até 6 meses após o fim do tratamento (ex.: 1:16 → ≤ 1:4)",
      "Ou queda de ≥ 2 diluições em até 6 meses (recente) ou 12 meses (tardia) — resposta mais lenta não é falha"] },
    { t: "box", v: "info", titulo: "Título inicial baixo", html: "<p>Com título inicial <b>≤ 1:4</b>, é comum o título ficar estável após tratamento adequado, e o tempo da gestação pode ser insuficiente para ver a queda. Por isso o VDRL mensal na gestante serve principalmente para <b>detectar aumento</b>.</p>" },
    { t: "box", v: "alerta", titulo: "Retratar a gestante e a parceria quando", html: "<ul><li>Aumento de <b>≥ 2 diluições</b> (ex.: 1:4 → 1:16)</li><li>Sinais ou sintomas novos, persistentes ou recorrentes</li><li>Tratamento incompleto da gestante ou da parceria com nova exposição</li></ul><p>Use o <a href=\"#/sifilis/comparador-titulos\"><b>comparador de títulos</b></a>.</p>" }
  ]
},
{
  id: "avaliacao-rn", num: "15", titulo: "Avaliação do recém-nascido de mãe com sífilis", grupo: "congenita", pag: 80,
  fonte: "PCDT IST 2022 · seções 6.1–6.2.2, Figura 7 e Quadro 21",
  resumo: "Mãe adequadamente tratada → RN exposto (não notificar se tudo normal). Mãe não tratada ou inadequada → sífilis congênita (notificar). VDRL pareado em sangue periférico; nunca de cordão.",
  secoes: [
    { t: "duas", titulo: "Figura 7 — Classificação pelo histórico materno", a: { tipo: "nao-atb", rotulo: "Mãe ADEQUADAMENTE tratada", passos: ["RN exposto à sífilis", "<b>Não notificar</b>", "Avaliação e manejo pela Figura 9"] }, b: { tipo: "atb", rotulo: "Mãe NÃO tratada ou tratada de forma NÃO adequada", passos: ["RN com sífilis congênita", "<b>Notificar</b>", "Avaliação e manejo pela Figura 9"] }, nota: "Filho de mãe com cicatriz sorológica anterior à gestação: TNT na maternidade; sem sinais, não precisa de avaliação nem tratamento." },
    { t: "lista", titulo: "Testagem do RN", itens: [
      "Todo RN de mãe com sífilis na gestação: teste não treponêmico em <b>sangue periférico</b>, independentemente do tratamento materno",
      "<b>Não usar sangue de cordão</b> (mistura com sangue materno → falso-reagente)",
      "Melhor cenário: mãe e RN testados <b>ao mesmo tempo</b>, com o mesmo teste",
      "RN com título ≥ 2 diluições acima do materno (ex.: mãe 1:4, RN ≥ 1:16) = sífilis congênita",
      "Título do RN igual ou menor <b>não exclui</b> SC (menos de 30% dos casos têm título maior que o materno) — por isso todas as crianças são seguidas",
      "Não fazer teste treponêmico na criança antes dos 18 meses; não usar testes IgM (FTA-Abs IgM)"] },
    { t: "box", v: "alerta", titulo: "Exame físico", html: "<p>Para excluir SC, o exame físico da criança exposta deve ser <b>completamente normal</b>. Qualquer sinal leva à investigação. Atenção: 60–90% dos RN com SC nascem <b>assintomáticos</b>.</p>" }
  ]
},
{
  id: "sc-clinica", num: "16", titulo: "Manifestações da sífilis congênita", grupo: "congenita", pag: 88,
  fonte: "PCDT IST 2022 · seção 6.3.1, Quadros 23 e 24",
  resumo: "Precoce (até 2 anos): hepatoesplenomegalia, icterícia, rinite sifilítica, exantema palmoplantar, pseudoparalisia de Parrot, periostite. Tardia (após 2 anos): nariz em sela, dentes de Hutchinson, ceratite, surdez.",
  secoes: [
    { t: "lista", titulo: "Sinais mais frequentes ao nascer", itens: ["Hepatomegalia", "Esplenomegalia", "Icterícia", "Corrimento nasal (rinite sifilítica)", "Exantema maculopapular", "Linfadenopatia generalizada", "Anormalidades esqueléticas"] },
    { t: "tabela", titulo: "Quadro 23 — Sífilis congênita precoce (até 2 anos)", head: ["Grupo", "Manifestações"], rows: [
      ["Gestacionais/perinatais", "Aborto/natimorto (~40% na sífilis adquirida na gestação), prematuridade, baixo peso, hidropisia não imune; placenta grande, grossa e pálida; funisite necrotizante (rara, patognomônica) — enviar placenta e cordão à anatomia patológica"],
      ["Sistêmicas", "Febre; hepatomegalia (quase todos os casos) com icterícia/colestase; esplenomegalia; linfadenomegalia generalizada; atraso do desenvolvimento; edema"],
      ["Mucocutâneas (<b>infectantes — precaução de contato</b>)", "Rinite sifilítica (~40%, após a 1ª semana); exantema maculopapular oval, cor cobre, palmoplantar, glúteos; pênfigo sifilítico (vesicular); condiloma lata"],
      ["Hematológicas", "Anemia hemolítica (Coombs não reagente), trombocitopenia (pode ser a única manifestação), leucopenia ou leucocitose"],
      ["Musculoesqueléticas", "Pseudoparalisia de Parrot (dor, membro sem movimento); alterações radiográficas em 70–100% dos não tratados: periostite, sinal de Wegner, sinal de Wimberger"],
      ["Neurológicas", "Líquor alterado (células &gt; 25/mm³ OU proteínas &gt; 150 mg/dL OU VDRL reagente); leptomeningite (3–6 meses); sífilis meningovascular crônica"],
      ["Outras", "Pneumonia alba, síndrome nefrótica (2–3 meses)"]
    ] },
    { t: "tabela", titulo: "Quadro 24 — Sífilis congênita tardia (após 2 anos)", head: ["Características", "Manifestações"], rows: [
      ["Faciais", "Fronte olímpica, nariz em sela, hipodesenvolvimento maxilar, palato em ogiva"],
      ["Oftalmológicas", "Ceratite intersticial, coriorretinite, glaucoma secundário, cicatriz córnea, atrofia óptica"],
      ["Auditivas", "Perda auditiva sensorial"],
      ["Orofaríngeas", "Dentes de Hutchinson, molares em amora, perfuração do palato duro"],
      ["Cutâneas", "Rágades (fissuras periorais e perinasais), gomas"],
      ["Neurológicas", "Atraso do desenvolvimento, comprometimento intelectual, hidrocefalia, convulsões, paresia juvenil"],
      ["Esqueléticas", "Tíbia em sabre, sinal de Higoumenakis, juntas de Clutton, escápula escafoide"]
    ] }
  ]
},
{
  id: "sc-exames-tratamento", num: "17", titulo: "Sífilis congênita: exames e tratamento", grupo: "congenita", pag: 93,
  fonte: "PCDT IST 2022 · seções 6.3.2–6.4, Quadros 25 e 26, Figura 8",
  resumo: "Investigação: hemograma, plaquetas, função hepática/renal, líquor, RX de ossos longos e tórax. Tratamento: benzatina dose única (só se tudo normal e TNT não reagente), procaína ou cristalina por 10 dias; neurossífilis = cristalina.",
  secoes: [
    { t: "tabela", titulo: "Quadro 25 — Exames na maternidade", head: ["Exame", "O que avaliar"], rows: [
      ["Teste não treponêmico (pareado mãe × RN)", "Comparar títulos; repetir com 1, 3, 6, 12 e 18 meses"],
      ["Hemograma e plaquetas", "Anemia hemolítica, leuco/leucocitose, plaquetopenia"],
      ["Função hepática, pancreática, renal, eletrólitos", "Transaminases, icterícia, distúrbios hidroeletrolíticos"],
      ["Líquor (células, proteínas, VDRL)", "Neurossífilis; repetir a cada 6 meses se alterado, até normalizar"],
      ["RX de ossos longos", "Bandas metafisárias, Wimberger, Wegner, periostite"],
      ["RX de tórax", "Infiltrado difuso / opacificação de ambos os campos"],
      ["Neuroimagem (a critério clínico)", "Se líquor persistentemente alterado; ultrassom transfontanela é opção"]
    ] },
    { t: "tabela", titulo: "Quadro 26 — Líquor na suspeita de neurossífilis", head: ["Parâmetro", "Sugestivo no RN", "Sugestivo > 28 dias"], rows: [
      ["Leucócitos", "&gt; 25 células/mm³", "&gt; 5 células/mm³"],
      ["Proteínas", "&gt; 150 mg/dL", "&gt; 40 mg/dL"],
      ["VDRL", "Reagente", "Reagente"]
    ], nota: "O líquor deve estar livre de contaminação por sangue (acidente de punção)." },
    { t: "tabela", titulo: "Esquemas para a criança", head: ["Situação", "Medicamento e dose"], rows: [
      ["Mãe não tratada/inadequada + RN com exame físico normal, exames normais e TNT <b>não reagente</b> (Figura 8)", "<b>Benzilpenicilina benzatina 50.000 UI/kg, IM, dose única</b>"],
      ["SC <b>sem</b> neurossífilis", "<b>Procaína</b> 50.000 UI/kg, IM, 1×/dia, 10 dias (pode ser fora do hospital) <b>OU cristalina</b> 50.000 UI/kg, IV, 12/12 h (&lt; 1 semana de vida) ou 8/8 h (&gt; 1 semana), 10 dias, internado"],
      ["SC <b>com</b> neurossífilis", "<b>Cristalina</b> 50.000 UI/kg, IV, 12/12 h (&lt; 1 semana) ou 8/8 h (&gt; 1 semana), 10 dias — internação obrigatória"],
      ["Diagnóstico após 1 mês de idade (ou sífilis adquirida na criança)", "Cristalina 50.000 UI/kg, IV, 4/4 h a 6/6 h, 10 dias"]
    ], nota: "Atraso de mais de 24 h em uma dose de procaína ou cristalina → reiniciar o tratamento. O esquema de 10 dias deve ser feito mesmo se a criança recebeu ampicilina por outra causa. Ceftriaxona só se faltarem cristalina e procaína (sem evidência de eficácia na SC)." },
    { t: "box", v: "trat", titulo: "Única situação sem tratamento", html: "<p>Criança <b>assintomática</b>, mãe <b>adequadamente tratada</b> e TNT <b>não reagente ou até 1 diluição acima</b> do materno = criança exposta: não notificar na maternidade, mas seguir na Atenção Básica.</p>" }
  ]
},
{
  id: "fluxo-maternidade", num: "18", titulo: "Fluxograma da maternidade (Figura 9)", grupo: "congenita", pag: 100,
  fonte: "PCDT IST 2022 · Figura 9",
  resumo: "Passo a passo SIM/NÃO para RN de mãe com sífilis na gestação ou no parto: tratamento materno, TNT pareado, exame físico, exames e líquor.",
  secoes: [
    { t: "fluxo", titulo: "Mãe com teste reagente no parto ou abortamento", passos: [
      { pergunta: "A mãe foi tratada de forma adequada durante a gestação?", itens: ["Fazer TNT em sangue periférico da mãe e do RN ao mesmo tempo, em qualquer caso"], sim: { tipo: "nao-atb", html: "Ir para a pergunta 2." }, nao: { tipo: "atb", html: "<b>Notificar sífilis congênita.</b> No RN: hemograma, glicemia, RX de ossos longos e líquor (células, proteínas, VDRL). Ir para a pergunta 4." } },
      { pergunta: "(Mãe adequada) O TNT do RN é pelo menos 2 diluições MAIOR que o materno?", sim: { tipo: "atb", html: "Notificar SC e seguir como mãe não adequadamente tratada (pergunta 4)." }, nao: { tipo: "nao-atb", html: "Ir para a pergunta 3." } },
      { pergunta: "(Mãe adequada) O exame físico da criança é normal?", sim: { tipo: "nao-atb", html: "<b>Criança exposta à sífilis</b> — sem necessidade de tratamento imediato." }, nao: { tipo: "talvez", html: "TNT não reagente → <b>avaliar STORCH</b>.<br>TNT reagente → <b>notificar SC</b> e seguir como mãe não adequadamente tratada." } },
      { pergunta: "(Mãe não adequada) Exame físico, hemograma, líquor e RX de ossos longos normais E TNT do RN não reagente?", sim: { tipo: "nao-atb", html: "<b>Benzilpenicilina benzatina 50.000 UI/kg, IM, dose única.</b>" }, nao: { tipo: "talvez", html: "Ir para a pergunta 5." } },
      { pergunta: "O líquor é normal?", sim: { tipo: "talvez", html: "<b>SC sem neurossífilis</b>: cristalina OU procaína por 10 dias." }, nao: { tipo: "atb", html: "<b>SC com neurossífilis</b>: cristalina por 10 dias (internado)." } }
    ], nota: "Em todos os casos: referenciar para seguimento clínico e laboratorial na puericultura (APS)." }
  ]
},
{
  id: "seguimento-crianca", num: "19", titulo: "Seguimento da criança exposta e com SC na APS", grupo: "congenita", pag: 86,
  fonte: "PCDT IST 2022 · seções 6.2.3 e 6.3.4, Quadros 21, 22 e 27, Figura 10",
  resumo: "Puericultura na 1ª semana e nos meses 1, 2, 4, 6, 9, 12 e 18. TNT com 1, 3, 6, 12 e 18 meses. SC: oftalmo, audiologia e neuro semestrais por 2 anos. Falha = líquor + penicilina 10 dias.",
  secoes: [
    { t: "tabela", titulo: "Seguimento mínimo", head: ["O quê", "Criança exposta", "Criança com SC"], rows: [
      ["Consultas de puericultura", "1ª semana e meses 1, 2, 4, 6, 9, 12 e 18 — buscar sinais de SC e avaliar desenvolvimento", "Idem, com atenção redobrada"],
      ["Teste não treponêmico", "1, 3, 6, 12 e 18 meses; parar após 2 não reagentes seguidos", "1, 3, 6, 12 e 18 meses; parar após 2 não reagentes seguidos"],
      ["Oftalmologia", "—", "Semestral por 2 anos"],
      ["Audiologia", "—", "Semestral por 2 anos"],
      ["Neurologia", "—", "Semestral por 2 anos; neurossífilis: líquor a cada 6 meses até normalizar"]
    ] },
    { t: "box", v: "alerta", titulo: "Falha / infecção no seguimento", html: "<ul><li>TNT ainda reagente aos <b>6 meses</b></li><li>Aumento de <b>≥ 2 diluições</b> (ex.: 1:2 → 1:8)</li><li>Na criança com SC: não negativar até 18 meses ou títulos baixos persistentes → reavaliar e retratar</li><li>Teste treponêmico reagente após 18 meses sem tratamento prévio</li></ul><p>Conduta: <b>notificar SC</b>, punção lombar (VDRL, células, proteínas) e <b>penicilina parenteral por 10 dias</b>, mesmo se já tratada. Criança tratada de forma inadequada (dose/tempo): busca ativa e reinício do tratamento.</p>" },
    { t: "lista", titulo: "Aproveite a consulta", itens: [
      "Avaliar risco de outras IST na mãe; oferecer testagem à mãe e parcerias enquanto amamenta (HIV pelo menos a cada 6 meses)",
      "Teste rápido e vacina para hepatite B se sem histórico vacinal",
      "Monitorar a puérpera com VDRL até a alta por cura (3, 6, 9 e 12 meses)",
      "Peça os exames antes, para o resultado estar pronto no retorno"] },
    { t: "tabela", titulo: "Figura 10 — Linha de cuidado: quem faz o quê", head: ["Ponto de atenção", "Atribuições principais"], rows: [
      ["<b>Atenção Básica — pré-natal</b>", "Testar (TR e VDRL) no 1º e 3º trimestres; aplicar benzatina e documentar; notificar sífilis em gestante; investigar e tratar parcerias; VDRL mensal; referenciar à maternidade com histórico, exames e nº da notificação"],
      ["<b>Maternidade/casa de parto</b>", "TR de HIV e sífilis no parto/aborto; avaliar todo RN; notificar a mãe (se não notificada) e a criança; tratar a SC; contrarreferência à APS com consulta agendada"],
      ["<b>Atenção Básica — coordenadora do cuidado</b>", "Puericultura e seguimento clínico-laboratorial; notificar se houver alteração no seguimento; referência à especialidade; saúde sexual da puérpera"],
      ["<b>Serviços de especialidade</b>", "Consultas e exames especializados da criança com SC; contrarreferência à APS"]
    ] }
  ]
},
{
  id: "definicao-caso", num: "20", titulo: "Definição de caso e notificação", grupo: "vigilancia", pag: 185,
  fonte: "PCDT IST 2022 · Quadros 53 a 56",
  resumo: "Sífilis adquirida, em gestante e congênita são de notificação compulsória (Sinan). Critérios das três definições de caso; cicatriz sorológica não se notifica.",
  secoes: [
    { t: "tabela", titulo: "Quadro 56 — Sífilis adquirida", head: ["Situação", "Critério"], rows: [
      ["1", "Assintomático com teste <b>não treponêmico reagente</b> (qualquer título) <b>E treponêmico reagente</b>, sem registro de tratamento prévio"],
      ["2", "Sintomático com <b>pelo menos um teste reagente</b> (treponêmico ou não treponêmico), qualquer título"]
    ] },
    { t: "tabela", titulo: "Quadro 55 — Sífilis em gestante", head: ["Situação", "Critério (pré-natal, parto e/ou puerpério)"], rows: [
      ["1", "Assintomática com <b>pelo menos um teste reagente</b> (treponêmico E/OU não treponêmico, qualquer título), sem registro de tratamento prévio"],
      ["2", "Sintomática com <b>pelo menos um teste reagente</b>, qualquer título"],
      ["3", "Teste não treponêmico reagente (qualquer título) <b>E</b> treponêmico reagente, <b>independentemente</b> de sintomas e de tratamento prévio"]
    ], nota: "Todo caso diagnosticado no pré-natal, parto ou puerpério é notificado na ficha de sífilis em gestante. Cicatriz sorológica confirmada não se notifica." },
    { t: "tabela", titulo: "Quadro 54 — Sífilis congênita", head: ["Situação", "Critério"], rows: [
      ["1", "Todo RN, natimorto ou aborto de mulher com sífilis <b>não tratada ou tratada de forma não adequada</b>"],
      ["2 (criança &lt; 13 anos)", "Pelo menos um: manifestação clínica, liquórica ou radiológica de SC <b>E</b> TNT reagente · TNT do lactente ≥ 2 diluições acima do materno (amostras simultâneas no parto) · TNT ascendente ≥ 2 diluições no seguimento · TNT ainda reagente após 6 meses em criança tratada no período neonatal · treponêmico reagente após 18 meses sem diagnóstico prévio de SC"],
      ["3", "Evidência microbiológica de <i>T. pallidum</i> (secreção nasal, lesão cutânea, biópsia ou necrópsia de criança, aborto ou natimorto)"]
    ], nota: "Tratamento adequado = completo para o estágio, com benzatina, iniciado até 30 dias antes do parto. O tratamento da parceria NÃO entra na definição de caso (mas deve ser feito para evitar reinfecção). Na situação 2, afastar sífilis adquirida por violência sexual." },
    { t: "box", v: "info", titulo: "Preenchimento das fichas (Nota Informativa nº 2-SEI/2017-DIAHV/SVS/MS)", html: "<ul><li>Mulher com sífilis diagnosticada no <b>pré-natal, parto ou puerpério</b> é notificada como <b>sífilis em gestante</b>, não como sífilis adquirida.</li><li>Na ficha de sífilis em gestante, campos <b>37 a 40</b> (resultados dos exames): considerar as informações do pré-natal, do parto e/ou do puerpério.</li><li>Na ficha de sífilis congênita, o <b>campo 46</b> (parceiro tratado concomitantemente) recebe provisoriamente <b>“1-SIM”</b>, qualquer que seja a informação coletada — o tratamento da parceria não faz parte da definição de caso.</li><li>Sífilis adquirida: usar a Ficha de Notificação Individual do Sinan.</li></ul><p>As definições de caso desta nota são as mesmas reproduzidas no PCDT IST 2022 (Quadros 54 a 56).</p>" },
    { t: "tabela", titulo: "Quadro 53 — Desde quando é notificação compulsória", head: ["Agravo", "Desde", "Portaria"], rows: [
      ["Sífilis congênita", "1986", "Portaria nº 542/1986"],
      ["Sífilis em gestante", "2005", "Portaria nº 33/2005"],
      ["Sífilis adquirida", "2010", "Portaria nº 2.472/2010"]
    ] }
  ]
},
{
  id: "fichas-links", num: "21", titulo: "Fichas do Sinan e documentos oficiais", grupo: "vigilancia", pag: 187,
  fonte: "Ministério da Saúde · Sinan · PCDT IST 2022",
  resumo: "Fichas de investigação de sífilis em gestante e adquirida para baixar, PCDT IST 2022 completo e links oficiais (Sinan, PCDT, notas técnicas).",
  secoes: [
    { t: "fichas", titulo: "Para baixar", guia: "sifilis" },
    { t: "box", v: "alerta", titulo: "Atenção à versão da ficha de sífilis adquirida", html: "<p>A ficha de sífilis adquirida disponível é a versão Sinan NET de 2010, que traz impressa a definição de caso antiga. Para decidir se notifica, use a definição atual (Quadro 56, no tópico <a href=\"#/sifilis/definicao-caso\">Definição de caso</a>). A ficha de sífilis congênita está no Portal Sinan.</p>" },
    { t: "links", titulo: "Fontes oficiais", itens: [
      { titulo: "PCDT IST — Ministério da Saúde", desc: "Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com IST (página oficial dos PCDTs).", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/pcdts" },
      { titulo: "Notas técnicas — DATHI/MS", desc: "Inclui a Nota Técnica nº 14/2023 (intervalo entre doses de benzatina na gestante).", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/notas-tecnicas" },
      { titulo: "Portal Sinan — fichas por agravo", desc: "Fichas de notificação/investigação de sífilis adquirida, em gestante e congênita.", url: "https://portalsinan.saude.gov.br/doencas-e-agravos" },
      { titulo: "Manual Técnico para o Diagnóstico da Sífilis (2021)", desc: "Fluxogramas laboratoriais, testes, laudos e falsos resultados.", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/publicacoes/2021/manual-tecnico-para-o-diagnostico-da-sifilis" },
      { titulo: "Guia rápido de sífilis — Ministério da Saúde", desc: "Material informativo oficial.", url: "https://www.gov.br/aids/pt-br/assuntos/ist/materiais-informativos/guia-rapido-sifilis.pdf" },
      { titulo: "Boletim Epidemiológico de Sífilis 2025", desc: "Dados nacionais atualizados.", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/boletins-epidemiologicos/2025/boletim_sifilis_2025.pdf" }
    ] }
  ]
}
]);
