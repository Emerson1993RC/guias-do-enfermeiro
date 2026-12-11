/* Guia: Insulinoterapia na APS — Ministério da Saúde · CONASEMS, 2026.
   Tópicos 35–46: "O diabetes: a gestão clínica de uma condição crônica" (Módulo II, Disciplina 6),
   com os anexos (EVFAM-BR, Plano de Cuidado Singular, Plano de Cuidado e Metas, Diário de Glicemia). */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).insulinoterapia = (window.GUIA_TOPICOS.insulinoterapia || []).concat([
{
  id: "vicissitudes", num: "35", titulo: "Vicissitudes e modelos de atenção às condições crônicas", grupo: "gestao", pag: 26,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026)",
  resumo: "A trajetória do diabetes não é linear: há alternância de controle e descompensação conforme a vida acontece. CCM, Pirâmide de Riscos, Dahlgren-Whitehead e MACC organizam a resposta proativa da APS.",
  secoes: [
    { t: "box", v: "info", titulo: "O que são vicissitudes", html: "<p>Do latim <i>vicissitudo</i>: alternância, sucessão de altos e baixos, ganhos e perdas. Na condição crônica, períodos de bom controle se alternam com descompensações; a adesão oscila com o contexto (trabalho, luto, crise financeira, mudança de rotina); a resposta terapêutica muda com o tempo (falência secundária dos antidiabéticos orais, puberdade no DM1); e podem surgir complicações.</p><p>Glicemia fora da meta com a receita “certa” na mão <b>não é, automaticamente, falta de esforço</b>: muitas vezes é a distância entre o que foi prescrito e o que é possível no dia a dia.</p>" },
    { t: "lista", titulo: "Vicissitude não é o mesmo que", itens: [
      "<b>Determinantes sociais da saúde:</b> estruturais e relativamente estáveis (renda, escolaridade, moradia).",
      "<b>Vulnerabilidade:</b> condição de exposição a risco, também relativamente estável.",
      "<b>Vicissitude:</b> é o movimento — a variação, no tempo, dessas condições e da própria trajetória clínica. Não basta mapear DSS e vulnerabilidades: é preciso acompanhar como mudam ao longo da doença.",
      "Inclui o próprio sistema de saúde: desabastecimento, mudança de protocolo ou ruptura no fornecimento de medicamentos e insumos.",
      "A APS, pela longitudinalidade, é o ponto da rede que enxerga as vicissitudes que o especialista, no encontro pontual, não vê."
    ] },
    { t: "tabela", titulo: "Quadro 1 — Condições agudas × crônicas", head: ["Condição aguda", "Condição crônica"], rows: [
      ["Duração curta", "Duração longa"],
      ["Manifestação abrupta", "Manifestação gradual"],
      ["Diagnóstico e prognóstico usualmente precisos", "Diagnóstico e prognóstico usualmente incertos"],
      ["Intervenção usualmente efetiva; resultado: a cura", "Intervenção com algum grau de incerteza; resultado: o cuidado"],
      ["Intervenções centradas no cuidado profissional", "Intervenções centradas no autocuidado apoiado"],
      ["Cuidado centrado no médico", "Cuidado centrado em equipe multiprofissional interdisciplinar"],
      ["Conhecimento e ações clínicas concentrados nos profissionais", "Conhecimento e ações compartilhados entre pessoas usuárias e equipes"]
    ], nota: "Fonte: Von Korff (1997); OMS (2003); Lorig et al. (2012 apud Mendes, 2019)." },
    { t: "box", v: "diag", titulo: "Modelo de Atenção Crônica (CCM)", html: "<p>Bons resultados vêm de <b>interações produtivas</b> entre equipes proativas e preparadas e pessoas usuárias ativas e informadas. Mudanças em: organização da atenção, desenho do sistema de prestação de serviços, suporte às decisões, sistemas de informação clínica e <b>autocuidado apoiado</b>, além da relação com a comunidade. Há evidência de redução do risco cardiovascular em pessoas com diabetes.</p>" },
    { t: "tabela", titulo: "Modelo de Pirâmide de Riscos (MPR)", head: ["Nível", "Proporção", "Perfil e conduta"], rows: [
      ["<b>1</b>", "70% a 80%", "Condição simples e capacidade de autocuidado → ênfase no autocuidado apoiado"],
      ["<b>2</b>", "20% a 30%", "Condição complexa, fator de risco biopsicológico, outras condições crônicas, instabilidade → equipe da APS com apoio de especialistas (gestão da condição de saúde)"],
      ["<b>3</b>", "1% a 5%", "Necessidades altamente complexas e/ou uso frequente de atenção não programada → gestão de caso por um gestor de caso"]
    ], nota: "Fonte: Mendes, 2019." },
    { t: "tabela", titulo: "Dahlgren e Whitehead — camadas dos DSS e como enfrentá-las", head: ["Camada", "Determinantes", "Resposta"], rows: [
      ["5 (distal)", "Macrodeterminantes", "Macropolíticas: reduzir pobreza e desigualdade, iniquidades de sexo e etnia, educação universal, meio ambiente"],
      ["4 (intermediária)", "Condições de vida e trabalho", "Acesso a educação, serviços sociais, habitação, saneamento e saúde; projetos intersetoriais"],
      ["3", "Redes sociais e comunitárias", "Coesão social, redes de suporte, participação social, equipamentos que favoreçam encontros e exercícios"],
      ["2 (proximal)", "Estilo de vida", "Remover barreiras estruturais e criar ambientes de suporte à mudança de comportamento"],
      ["1", "Individuais (idade, sexo, herança)", "Ação dos serviços sobre fatores de risco biopsicológicos e condições já estabelecidas, estratificadas por risco"]
    ] },
    { t: "tabela", titulo: "MACC — Modelo de Atenção às Condições Crônicas (Mendes, 2011)", intro: "Adapta o CCM ao SUS, somando a Pirâmide de Riscos e os DSS, com a APS como coordenadora e ordenadora do cuidado.", head: ["Nível", "Intervenção"], rows: [
      ["1 (base)", "<b>Promoção da saúde</b> — população geral; determinantes sociais e comportamentais"],
      ["2", "<b>Prevenção clínica</b> — pessoas com fatores de risco; prevenção e detecção precoce"],
      ["3", "<b>Gestão da condição crônica de baixo/médio risco</b> — intervenções padronizadas + autocuidado apoiado pela APS"],
      ["4", "<b>Gestão da condição crônica de alto risco</b> — integração estreita com a atenção especializada"],
      ["5 (topo)", "<b>Gestão de casos complexos</b> — altamente vulneráveis ou multimórbidos; plano de cuidado singular e acompanhamento intensivo"]
    ], nota: "Operacionalizar o MACC exige trocar a prática reativa (queixa-conduta) pela proativa e continuada: estratificação de risco, autocuidado apoiado e sistemas de informação integrados com contrarreferência." }
  ]
},
{
  id: "dss-diabetes", num: "36", titulo: "Determinantes sociais no diabetes e estratégias de mitigação", grupo: "gestao", pag: 49,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026)",
  resumo: "Insegurança alimentar, estresse crônico, baixo letramento e barreiras de acesso modulam a resposta ao tratamento. Mitigar com prescrição visual, RENAME/PCDT, grupos eMulti, CRAS e telemonitoramento.",
  secoes: [
    { t: "texto", html: "<p>Os DSS são as condições sociais, econômicas e ambientais em que as pessoas nascem, crescem, vivem, trabalham e envelhecem. No diabetes, atuam como <b>moduladores invisíveis da resposta terapêutica</b>: um esquema tecnicamente adequado, inserido em insegurança alimentar, baixo letramento ou acesso irregular, tende a produzir desfechos aquém do esperado.</p><p>Caminho típico: vulnerabilidade estrutural → ultraprocessados mais baratos, baixo letramento, estresse/cortisol → resistência à insulina e erros de posologia → descontrole da glicemia, da PA e dos lípides e instabilidade glicêmica.</p>" },
    { t: "tabela", titulo: "DSS de maior peso na gestão do DM na APS", head: ["Determinante", "Como age", "Efeito clínico"], rows: [
      ["<b>Insegurança alimentar</b>", "“Desertos alimentares” (pouco acesso a alimento fresco) e “pântanos alimentares” (excesso de ultraprocessados e fast food).", "Excesso de peso persistente e HbA1c, PA e lípides elevados."],
      ["<b>Estresse crônico</b>", "Instabilidade habitacional, desemprego, violência territorial → eixo HHA ativado, cortisol e catecolaminas altos.", "Mais resistência à insulina, imitando falência terapêutica (“meu diabetes é emocional”)."],
      ["<b>Baixo letramento e barreiras linguísticas</b>", "Dificuldade com receitas, preparo e aplicação da insulina, glicosímetro, uso da AMG e reconhecimento de hipoglicemia.", "Mais internações por complicações agudas evitáveis."],
      ["<b>Acesso geográfico e transporte</b>", "Exames centralizados (retinografia, função renal, doppler), custo do transporte, faltas ao trabalho.", "Diagnóstico tardio de doença renal, retinopatia e doença macrovascular."]
    ] },
    { t: "box", v: "trat", titulo: "Adequação prescritiva e terapêutica", html: "<p><b>Esquemas alinhados à RENAME e aos PCDT do DM1 e do DM2</b>, e à <b>Nota Técnica Conjunta nº 169/2026</b> (transição da NPH para a glargina).</p><p><b>Prescrição visual e simplificada</b> para baixo letramento: trocar textos longos por cronogramas ilustrados com cores, símbolos ou figuras — por exemplo, <b>sol</b> para doses da manhã e <b>lua</b> para doses da noite.</p>" },
    { t: "lista", titulo: "Cuidado territorializado e à distância", itens: [
      "<b>Grupos de autocuidado com a eMulti</b> (nutrição, enfermagem, psicologia, educação física), voltados à realidade alimentar e aos recursos do território.",
      "<b>Canal direto com o CRAS</b> para pessoas em insegurança alimentar grave.",
      "<b>Telemonitoramento e mensagens estruturadas</b> por aplicativo, por exemplo para apoiar a titulação da insulina e reduzir deslocamentos.",
      "Organização do processo de trabalho: cadastramento, estratificação de risco, sistemas de informação e indicadores, busca ativa de quem tem acompanhamento irregular e ações coletivas.",
      "Prontuário eletrônico, teleconsultoria e telemonitoramento ajudam, mas dependem de capacitação, infraestrutura e integração ao processo de trabalho: tecnologia sem processo gera retrabalho."
    ] },
    { t: "box", v: "alerta", titulo: "Antes de rotular como “não adesão”", html: "<p>Uso regular dos medicamentos, alimentação, atividade física, AMG e comparecimento às consultas dependem de fatores além da vontade: insegurança alimentar, dificuldade financeira, baixa alfabetização em saúde, sofrimento emocional, isolamento social e limitações funcionais. <b>Investigue as barreiras de contexto primeiro.</b></p>" }
  ]
},
{
  id: "instrumentos-dss", num: "37", titulo: "Instrumentos para avaliar os determinantes sociais", grupo: "gestao", pag: 57,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026)",
  resumo: "Na consulta: EVFAM-BR, EBIA, Cadastro Individual do e-SUS APS, genograma e ecomapa. Para a equipe: PCATool-Brasil. Para o território: IVS-5, IVS (IPEA) e Análise da Situação de Saúde.",
  secoes: [
    { t: "tabela", titulo: "Instrumentos por nível de aplicação", head: ["Instrumento", "Nível", "O que faz"], rows: [
      [{ grupo: "Individual/familiar (na consulta)" }],
      ["<b>EVFAM-BR</b> — Escala de Vulnerabilidade Familiar", "Família", "14 itens sim/não em 4 dimensões (renda, cuidado em saúde, família, violência); escore 0–14 → baixa, moderada ou alta vulnerabilidade. Einstein/PROADI-SUS/MS, validada com mais de 1.200 usuários da APS"],
      ["<b>EBIA</b> — Escala Brasileira de Insegurança Alimentar", "Domicílio", "Classifica segurança alimentar ou insegurança leve, moderada ou grave. Referência oficial do SUS e do SISVAN; versão resumida de 14 itens mantém a validade da original de 16"],
      ["<b>Cadastro Individual e-SUS APS</b> (antigo “Módulo Cidadão”, versão 5.5)", "Pessoa", "Dados pessoais, contatos, residência, informações sociodemográficas e socioeconômicas e condições de saúde; cruzamento territorial no e-SUS/SISAB"],
      ["<b>Genograma e Ecomapa</b>", "Família e rede", "Estrutura familiar (genograma) e rede de apoio social e institucional (ecomapa): vínculos, rupturas e fontes de suporte"],
      [{ grupo: "Equipe/serviço" }],
      ["<b>PCATool-Brasil</b>", "Serviço", "Grau de orientação aos atributos da APS (acesso, longitudinalidade, coordenação, integralidade, orientação familiar e comunitária, competência cultural); indica a capacidade da equipe de reconhecer e manejar os DSS"],
      [{ grupo: "Território/população (equipe e gestão)" }],
      ["<b>IVS-5</b>", "Município", "Cinco indicadores (pobreza, dispersão populacional etc.) do Censo IBGE para alocação equitativa de recursos na APS (validado no RS)"],
      ["<b>IVS — IPEA</b>", "Município", "Infraestrutura urbana, capital humano e renda/trabalho; disponível no Atlas da Vulnerabilidade Social"],
      ["<b>Análise da Situação de Saúde</b>", "Território", "Processo contínuo (não um instrumento único) que integra indicadores demográficos, epidemiológicos e de DSS para planejar (OPAS/MS)"]
    ] },
    { t: "box", v: "info", titulo: "Quem aplica", html: "<p>O <b>enfermeiro</b> lidera a aplicação da EVFAM-BR nas consultas de rotina e registra os DSS no prontuário; o <b>ACS</b> colabora no preenchimento da EVFAM-BR, da EBIA e do Cadastro Individual. A escala está no tópico seguinte, com cálculo do escore e a ficha para imprimir.</p>" }
  ]
},
{
  id: "evfam", num: "38", titulo: "EVFAM-BR — Escala de Vulnerabilidade Familiar", grupo: "gestao", pag: 59,
  fonte: "Anexo 1 — O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026); Souza et al., PLOS ONE, 2023 (CC BY 4.0)",
  resumo: "14 perguntas sim/não sobre o núcleo familiar. Escore 0–4: baixa; 5–6: moderada; 7–14: alta vulnerabilidade.",
  secoes: [
    { t: "box", v: "info", titulo: "Como aplicar", html: "<p>Aplicar a <b>um membro da família</b> (de preferência maior de 18 anos), com respostas referentes ao <b>núcleo familiar como um todo</b>, não só ao respondente. Cada “Sim” vale 1 ponto. Marque abaixo os itens com resposta <b>Sim</b>.</p>" },
    { t: "escore", titulo: "Calcular o escore", dimensoes: [
      { nome: "Renda", itens: [
        "Alguém do domicílio passa por dificuldades financeiras?",
        "Falta dinheiro para atender às necessidades do domicílio?",
        "Existem dificuldades de acesso a diferentes tipos de alimentos?"
      ] },
      { nome: "Cuidado em saúde", itens: [
        "Alguém no domicílio faz uso de medicamentos?",
        "Alguém no domicílio faz uso de 5 ou mais tipos de medicamentos por dia?",
        "Alguém no domicílio possui condição de saúde que requer cuidados contínuos?",
        "Alguém no domicílio tem dificuldades para realizar atividades do dia a dia?",
        "Alguém no domicílio necessita de ajuda para realizar seus cuidados diários de saúde?"
      ] },
      { nome: "Família", itens: [
        "Alguém no domicílio teve a mãe ausente durante a infância?",
        "Alguém no domicílio teve o pai ausente durante a infância?",
        "Algum familiar já esteve em situação de abandono pela família?"
      ] },
      { nome: "Violência", itens: [
        "Alguém no domicílio convive com pessoas violentas?",
        "Alguém em seu domicílio já foi vítima de violência?",
        "Acontece violência em sua casa?"
      ] }
    ], faixas: [
      { ate: 4, classe: "baixo", rotulo: "Baixa vulnerabilidade", texto: "Registrar no prontuário e reaplicar no acompanhamento de rotina." },
      { ate: 6, classe: "medio", rotulo: "Moderada vulnerabilidade", texto: "Considerar as barreiras ao pactuar metas; acionar ACS e eMulti conforme a dimensão pontuada." },
      { ate: 14, classe: "alto", rotulo: "Alta vulnerabilidade", texto: "Candidata a Plano de Cuidado Singular, articulação intersetorial (CRAS) e seguimento mais próximo. Itens de violência pedem conduta e rede de proteção." }
    ], nota: "Faixas do Anexo 1: baixa 0 a 4; moderada 5 a 6; alta 7 a 14. A conduta sugerida em cada faixa é um apoio de organização do cuidado, não faz parte da escala." },
    { t: "fichas", titulo: "Ficha para imprimir", guia: "insulinoterapia", so: ["evfam-br-escala-vulnerabilidade-familiar.pdf"] }
  ]
},
{
  id: "plano-cuidado-singular", num: "39", titulo: "Plano de Cuidado Singular (PCS) e cuidado compartilhado", grupo: "gestao", pag: 79,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026)",
  resumo: "PCS para casos de maior vulnerabilidade, instabilidade clínica ou baixa adesão: diagnóstico multidimensional, metas SMART pactuadas, divisão de responsabilidades e datas fixas de reavaliação.",
  secoes: [
    { t: "box", v: "info", titulo: "Quando fazer", html: "<p>O PCS é um projeto terapêutico dinâmico para <b>casos de maior vulnerabilidade, instabilidade clínica ou baixa adesão</b>. Substitui a abordagem vertical por uma <b>meta comum pactuada</b>. É a passagem “da queixa-problema para o plano de cuidado” e “da atenção centrada na doença para a atenção centrada na pessoa” (MACC).</p>" },
    { t: "lista", numerada: true, titulo: "Passo a passo do PCS", itens: [
      "<b>Diagnóstico multidimensional:</b> além da HbA1c, avaliar situação socioeconômica, letramento em saúde, rede de apoio familiar, sofrimento emocional ligado ao diabetes (<i>diabetes distress</i>) e barreiras ao autocuidado.",
      "<b>Metas pactuadas SMART</b> (específicas, mensuráveis, atingíveis, relevantes, com tempo definido). Em vez de “melhorar a dieta”: “caminhar 30 minutos, 3 vezes por semana” ou “trocar o refrigerante por água nas refeições”.",
      "<b>Divisão de responsabilidades:</b> paciente (ex.: registrar glicemias), família (apoio nas refeições, na glicemia e no preparo e aplicação da insulina) e equipe (educação e reavaliação contínua da eficácia).",
      "<b>Cronograma de reavaliação:</b> datas fixas de monitoramento; o plano é revisto conforme a evolução."
    ] },
    { t: "tabela", titulo: "Cuidado compartilhado — articulação interna (eMulti)", head: ["Núcleo", "Contribuição"], rows: [
      ["<b>Nutrição</b>", "Plano alimentar flexível para controle glicêmico, pressórico, de lípides e de peso, respeitando cultura e orçamento familiar; contagem de carboidratos quando aplicável."],
      ["<b>Psicologia</b>", "Manejo do <i>diabetes distress</i>, ansiedade e depressão; acompanhamento de crianças e adolescentes com DM1."],
      ["<b>Educação física</b>", "Exercício seguro e supervisionado, com avaliação prévia do risco cardiovascular e exame dos pés."]
    ] },
    { t: "box", v: "diag", titulo: "O que a ficha de PCS registra (Anexo 2)", html: "<p><b>1. Diagnóstico multidimensional</b> — clínico (HbA1c, pé em risco, complicações com data/fonte), social/familiar (barreiras, rede de apoio, necessidade de apoio para leitura), psicológico (sofrimento emocional, instrumento, risco imediato, conduta).<br><b>2. Barreiras ao autocuidado</b> — acesso a alimentos, medo da insulina, falta de apoio, limitação física, visão/cognição/destreza, técnica de aplicação, esquecimento de doses, insumos/transporte, armazenamento, segurança alimentar — com impacto, prioridade, recurso, ação, responsável e prazo.<br><b>3. Plano de ação pactuado</b> — meta nas palavras da pessoa; responsabilidades de paciente/família, equipe de referência e eMulti; encaminhamentos.<br><b>4. Cronograma de monitoramento</b> — forma (visita do ACS, consulta, grupo), frequência, o que funcionou, barreiras novas, ajustes e próxima revisão.</p>" },
    { t: "fichas", titulo: "Fichas para imprimir", guia: "insulinoterapia", so: ["ficha-plano-cuidado-singular-diabetes.pdf", "meu-plano-de-cuidado-e-metas.pdf"] },
    { t: "box", v: "info", titulo: "Duas fichas, dois destinos", html: "<p><b>Ficha de PCS (Anexo 2):</b> fica no prontuário; alinha as condutas entre equipe de referência e eMulti.<br><b>Meu Plano de Cuidado e Metas (Anexo 3):</b> fica com a pessoa; metas SMART do mês (alimentação, movimento, cuidado com os pés), quadro de medicamentos por horário (manhã, almoço, tarde/janta, antes de dormir), conduta para glicemia &lt; 70 mg/dL e data da próxima consulta.</p>" }
  ]
},
{
  id: "encaminhamentos", num: "40", titulo: "Critérios de encaminhamento e contrarreferência", grupo: "gestao", pag: 85,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026), conforme PCDT do DM2 (Portaria SCTIE/MS nº 13/2026)",
  resumo: "Encaminhar ao endocrinologista se sem controle com basal ≥ 0,75 U/kg/dia e boa adesão, ou com complicações; nefrologia se TFG < 25 ou perda rápida. A APS segue responsável pelo cuidado.",
  secoes: [
    { t: "tabela", titulo: "Quadro 2 — Critérios de encaminhamento aos especialistas", head: ["Especialidade", "Quando encaminhar"], busca: true, rows: [
      ["<b>Endocrinologista</b>", "Sem controle glicêmico adequado com <b>dose total de insulina basal (NPH ou IAAP) ≥ 0,75 U/kg/dia</b>, boa adesão e hipoglicemias — por exemplo, quando é preciso esquema mais complexo com insulina bolus (regular ou IAAR)."],
      ["<b>Endocrinologista</b>", "Complicações: alteração na fundoscopia, albuminúria ou diminuição da sensibilidade nos pés."],
      ["<b>Endocrinologista e nefrologista</b>", "Doença renal crônica com <b>TFG &lt; 25 mL/min/1,73 m²</b> (estágios 4 e 5). <b>Suspender metformina, secretagogos e iSGLT2 (dapagliflozina)</b>, mantendo insulinoterapia exclusiva até a consulta com o endocrinologista."],
      ["<b>Nefrologista</b>", "Proteinúria (macroalbuminúria); perda rápida da função renal (&gt; 5 mL/min/1,73 m² em 6 meses, com TFG &lt; 60, confirmada em dois exames); suspeita de nefropatia por outras causas."],
      ["<b>Neurologista</b>", "Polineuropatia de causa definida com sintomas progressivos ou refratários ao tratamento otimizado (causa-base, tricíclicos ou gabapentina); sintomas atípicos, refratários ou sem etiologia definida."],
      ["<b>Cirurgião vascular — URGÊNCIA</b>", "Suspeita de isquemia crítica aguda de membro inferior: dor constante em repouso, palidez, ausência de pulso, membro mais frio, alteração de sensibilidade ou força, parestesia, paralisia, sinais de gangrena."],
      ["<b>Cirurgião vascular — ambulatório</b>", "Doença arterial crônica avançada com ameaça ao membro (dor crônica em repouso, úlcera arterial); claudicação que limita a vida diária, refratária a 6 meses de tratamento conservador (cilostazol, exercício, antiagregante, controle de fatores de risco)."],
      ["<b>Oftalmologista</b>", "Avaliação <b>imediata</b>: perda súbita de visão, hemorragia pré-retiniana ou vítrea, descolamento de retina (luzes piscando, muitos corpos flutuantes súbitos, sombra ou cortina no campo visual). Também: retinopatia proliferativa ou pré-proliferativa grave e suspeita de maculopatia."],
      ["<b>Cardiologista</b>", "Angina CCS &gt; 1, equivalente anginoso ou ECG sugestivo de isquemia (com eco e teste funcional antes; encaminhar se sugestivos ou piora apesar de PA e FC controladas); SCA sem estratificação de risco; IC NYHA III–IV otimizada ou disfunção moderada a grave; bradicardia sintomática ou FC &lt; 45 bpm; BAV ou bloqueio bifascicular; FA com possibilidade de cardioversão (&lt; 65 anos e átrio &lt; 5 cm) ou de difícil controle; TSV sintomática recorrente; sopro com valvulopatia moderada/grave ou sintomática."],
      ["<b>Geriatria</b>", "Idoso com multimorbidade, polifarmácia, iatrogenia, difícil controle com hipoglicemias de repetição, quedas, comprometimento cognitivo, transtorno de humor, internações recentes ou declínio funcional."]
    ], nota: "Fonte: PCDT do Diabete Melito Tipo 2, Portaria SCTIE/MS nº 13/2026. Os encaminhamentos dependem da disponibilidade na rede." },
    { t: "lista", titulo: "O que escrever no encaminhamento (mínimo)", itens: [
      "Sinais e sintomas.",
      "HbA1c com data (na suspeita de cetoacidose diabética, não é preciso exame recente).",
      "Frequência e gravidade das hipoglicemias (total, noturna e grave).",
      "Creatinina com data e TFG calculada.",
      "Lipidograma (colesterol total e frações, triglicérides).",
      "Risco cardiovascular (calculadora HEARTS).",
      "Uso ou não de insulina, com doses (de preferência em UI/kg/dia) e horários.",
      "Outros medicamentos, com dose e posologia.",
      "Peso em kg.",
      "Número da teleconsultoria, se o caso foi discutido com o Telessaúde."
    ] },
    { t: "box", v: "alerta", titulo: "Contrarreferência ativa", html: "<p>A APS <b>mantém a responsabilidade</b> pela pessoa mesmo quando ela é acompanhada por especialistas: elabora um plano de cuidado conjunto e garante o cumprimento das orientações especializadas no território.</p>" }
  ]
},
{
  id: "papel-profissionais", num: "41", titulo: "O papel de cada profissional na linha de cuidado", grupo: "gestao", pag: 93,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026) e “O papel específico de cada profissional” (anexo da aula interativa)",
  resumo: "Competências complementares: médico, enfermeiro (EVFAM-BR, genograma/ecomapa, letramento), farmacêutico, nutricionista, saúde bucal, educação física e ACS — os “olhos e ouvidos” da equipe.",
  secoes: [
    { t: "tabela", titulo: "Competências nucleares por categoria", head: ["Profissional", "O que assume"], rows: [
      ["<b>Médico(a)</b>", "<b>Avaliação biopsicossocial</b> (flutuação da glicemia como reflexo de barreiras, não “negligência”); <b>adequação farmacológica equitativa</b> pela RENAME, PCDT DM1/DM2 e NT Conjunta nº 169/2026 (glargina em crianças a partir de 2 anos e adolescentes &lt; 18 anos com DM1 e em pessoas com 70 anos ou mais com DM1 ou DM2); <b>metas flexíveis</b>, por exemplo HbA1c &lt; 8,0% em idosos comprometidos."],
      ["<b>Enfermeiro(a)</b>", "<b>Estratificação de risco e rastreio de DSS</b>: lidera a EVFAM-BR nas consultas de rotina e registra os DSS no prontuário; <b>abordagem familiar</b> com genograma e ecomapa; consulta de enfermagem com foco no autocuidado apoiado, linguagem simples e figuras para os horários dos medicamentos (não alfabetizados ou com baixa visão); <b>avaliação das habilidades para o autocuidado</b>."],
      ["<b>Farmacêutico(a)</b>", "<b>Conciliação medicamentosa</b> e redução da polifarmácia (inclui automedicação e fitoterápicos); pedir que a pessoa <b>repita com as próprias palavras</b> o preparo e a aplicação; <b>vigilância de desabastecimento</b> e substituições antecipadas; avaliação da adesão à farmacoterapia."],
      ["<b>Nutricionista</b>", "Orientação <b>territorializada</b> (alimentos acessíveis nos desertos alimentares, Guia Alimentar, in natura de baixo custo); adaptar para períodos de falta de alimento, prevenindo hipoglicemia por privação."],
      ["<b>Saúde bucal</b>", "Tratar cedo a <b>doença periodontal</b> (foco inflamatório que piora a resistência à insulina e a HbA1c); buscar xerostomia, candidíase e cicatrização lenta."],
      ["<b>Educação física (eMulti)</b>", "Treinos em praças e quadras; <b>grupos de caminhada supervisionada</b> (segurança e coesão social); vigiar hipoglicemia no exercício e orientar calçados e avaliação dos pés."],
      ["<b>Agente Comunitário de Saúde</b>", "Vigilância nas visitas (descompensação, falta de insumos, perda de emprego, luto, mudança); <b>busca ativa</b> de quem faltou ou não retirou medicação; colabora na EVFAM-BR, EBIA e Cadastro Individual; reforça orientações em casa e confere se são exequíveis; mobiliza redes informais e sinaliza isolamento, violência doméstica e sobrecarga do cuidador; acompanha as metas do PCS."]
    ] },
    { t: "box", v: "info", titulo: "Ninguém dá conta sozinho", html: "<p>O ACS é quem entra na casa e testemunha as vicissitudes que o consultório não alcança. Sem ele, muitos determinantes sociais só apareceriam como uma descompensação evitável na consulta seguinte.</p>" }
  ]
},
{
  id: "autocuidado-apoiado", num: "42", titulo: "Autocuidado apoiado: 5 A's e entrevista motivacional", grupo: "autocuidado", pag: 105,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026)",
  resumo: "Autocuidado apoiado é o que a equipe faz para a pessoa conseguir cuidar de si. Em toda consulta: Avaliar, Aconselhar, Pactuar, Apoiar e Organizar; comunicação com OARS.",
  secoes: [
    { t: "box", v: "info", titulo: "Autocuidado × autocuidado apoiado", html: "<p><b>Autocuidado:</b> o que a própria pessoa faz no cotidiano (alimentar-se, medicar-se, monitorar sinais, procurar ajuda).<br><b>Autocuidado apoiado:</b> o que a <b>equipe</b> faz para tornar esse autocuidado informado e sustentável. Desloca o foco de “o que o paciente deveria fazer” para “o que a equipe pode fazer para que o paciente consiga fazer”.</p><p>Entregar receita, cartilha e tabela de glicemias é só um dos elementos: é preciso escuta, metas pactuadas, apoio prático e plano de acompanhamento.</p>" },
    { t: "tabela", titulo: "Quadro 3 — Os 5 A's na prática da APS", head: ["Etapa", "O que fazer", "Exemplo de fala"], rows: [
      ["<b>Avaliar</b> (Assess)", "Explorar conhecimento prévio, crenças, conduta atual e barreiras — antes de orientar", "“O que você entende sobre o motivo de medir a glicemia e aplicar a insulina todos os dias?”"],
      ["<b>Aconselhar</b> (Advise)", "Informação objetiva e personalizada, sem jargão nem excesso", "“Posso explicar como essas glicemias, nesses horários, vão nos ajudar a ajustar a sua dose?”"],
      ["<b>Pactuar</b> (Agree)", "Metas específicas e viáveis definidas juntos, não impostas", "“Dessas mudanças, qual você sente que consegue começar nesta semana?”"],
      ["<b>Apoiar</b> (Assist)", "Identificar barreiras concretas (financeiras, sociais, emocionais) e contorná-las", "“O que poderia atrapalhar você a medir a glicemia e aplicar a insulina? Como lidamos com isso juntos?”"],
      ["<b>Organizar</b> (Arrange)", "Programar o seguimento: quando e como a equipe volta a contatar", "“Vamos marcar um retorno em 3 semanas para ver como você está?”"]
    ], nota: "Ciclo que se repete a cada contato (Glasgow e colaboradores)." },
    { t: "tabela", titulo: "Quadro 4 — OARS da entrevista motivacional", head: ["Princípio", "O que é", "Evitar"], rows: [
      ["<b>Perguntas abertas</b>", "Convidam a pessoa a contar a própria narrativa", "“Você tomou o remédio certinho?” (fechada)"],
      ["<b>Afirmações</b>", "Reconhecem esforços e qualidades genuínas", "Elogios genéricos ou não sinceros"],
      ["<b>Escuta reflexiva</b>", "Devolver com as próprias palavras o que entendeu, antes de responder ou corrigir", "Interromper para corrigir ou informar de imediato"],
      ["<b>Sumarização</b>", "Recapitular os pontos principais e amarrar com o próximo passo", "Encerrar sem retomar o que foi combinado"]
    ], nota: "A entrevista motivacional é um estilo de comunicação: fortalece a motivação da própria pessoa em vez de impô-la." },
    { t: "box", v: "trat", titulo: "Exemplo (Sr. Antônio, 72 anos, DM2 há 14 anos)", html: "<p>“Em casa quem mede a glicemia, aplica a insulina e cozinha é minha filha, e ela trabalha o dia inteiro.”<br>→ <i>Escuta reflexiva:</i> “Então a correria da rotina da sua casa é um dos maiores obstáculos agora, é isso?”<br>→ <i>Pergunta aberta:</i> “Me conta qual o melhor horário para medir a sua glicemia e aplicar a insulina.”</p>" },
    { t: "lista", titulo: "Decisão compartilhada, grupos e tecnologias", itens: [
      "Com mais de uma opção razoável (esquemas de insulina, tipos de atividade física), apresente vantagens, desvantagens e impacto na rotina e deixe a pessoa participar da escolha — sem transferir a responsabilidade técnica.",
      "Grupos operativos, rodas de conversa e oficinas de culinária ou atividade física ampliam o apoio além da consulta.",
      "Aplicativos, lembretes por mensagem, teleconsulta e telemonitoramento reforçam o vínculo, mas <b>avalie antes</b> exclusão digital, escolaridade e conectividade e ofereça alternativa não digital equivalente.",
      "A visita do ACS mantém o contato com a UBS e sustenta o autocuidado apoiado."
    ] }
  ]
},
{
  id: "comportamentos-plano-acao", num: "43", titulo: "Os 7 comportamentos do autocuidado e o plano de ação SMART", grupo: "autocuidado", pag: 121,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026), adaptado de ADA (2021) e Linhas de Cuidado (Brasil, 2021)",
  resumo: "Alimentação, atividade física, vigiar a glicemia, tomar os medicamentos, adaptar-se, resolver problemas e reduzir riscos. O plano de ação traduz a conversa em compromisso nas palavras da pessoa.",
  secoes: [
    { t: "tabela", titulo: "Quadro 5 — As 7 medidas de avaliação comportamental (Linhas de Cuidado da APS)", head: ["Medida", "O que avaliar e orientar"], rows: [
      ["<b>1. Escolhas alimentares</b>", "Escolhas saudáveis, menos ultraprocessados, controle das porções."],
      ["<b>2. Atividade física</b>", "No mínimo <b>150 minutos por semana</b> de caminhada moderada a intensa, sem passar mais de <b>dois dias seguidos</b> sem exercício. Avaliar o risco cardiovascular antes de iniciar."],
      ["<b>3. Vigiar a glicemia</b>", "Uso do dispositivo, frequência dos testes, valores-alvo, o que fazer com o resultado e reconhecimento de padrões."],
      ["<b>4. Tomar os medicamentos</b>", "Seguir a prescrição, monitorar a adesão e manejar efeitos (ex.: metformina após a refeição para reduzir efeitos gastrointestinais)."],
      ["<b>5. Adaptar-se saudavelmente</b>", "Motivação para mudar, metas clínicas e comportamentais alcançáveis, resiliência diante da cronicidade."],
      ["<b>6. Resolver problemas</b>", "Reconhecer e agir na hiper e na hipoglicemia; saber o que fazer em dias de doença e quando o medicamento ou insumo acabar."],
      ["<b>7. Reduzir riscos</b>", "Exame diário dos pés, cessar tabagismo, exame de fundo de olho; ajudar a buscar os serviços de prevenção."]
    ] },
    { t: "tabela", titulo: "Quadro 6 — Plano de ação (exemplo do Sr. Antônio)", head: ["Campo", "O que foi pactuado"], rows: [
      ["O que vou fazer", "Caminhar ao redor do quarteirão, medir a glicemia nos horários sugeridos e aplicar a insulina todos os dias"],
      ["Quanto / frequência", "15 minutos, 4 vezes por semana; glicemia ao acordar, 3 vezes por semana"],
      ["Quando começo", "Na próxima segunda-feira"],
      ["Confiança (0 a 10)", "7 — “acho que consigo caminhar, principalmente pela manhã”; vou pedir à minha filha para medir a glicemia antes do trabalho"],
      ["O que pode atrapalhar", "Dor no joelho em dias de chuva; não consigo medir a glicemia sozinho"],
      ["Como vou lidar", "Caminhar dentro de casa nesses dias; consulta com a enfermeira para aprender a medir a glicemia e aplicar a insulina sozinho"],
      ["Quando reavaliamos", "Retorno com a enfermagem em 3 semanas"]
    ], nota: "SMART: específico, mensurável, alcançável, relevante e com tempo definido. A ficha “Meu Plano de Cuidado e Metas” (tópico 39) segue esse formato." },
    { t: "box", v: "alerta", titulo: "A meta tem que sair da boca da pessoa", html: "<p>Meta pactuada pela equipe, mas não verbalizada pela própria pessoa, tende a ter baixa adesão. Prefira perguntar <b>“o que você acha que consegue fazer?”</b> a oferecer a meta pronta.</p>" }
  ]
},
{
  id: "monitorar-autocuidado", num: "44", titulo: "Monitoramento do autocuidado apoiado", grupo: "autocuidado", pag: 128,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026)",
  resumo: "Monitorar desfechos clínicos e o processo (engajamento, barreiras, ajuste do plano). Registrar sempre meta, prazo e barreira. Reavaliar de semanal (início) a trimestral (manutenção).",
  secoes: [
    { t: "tabela", titulo: "Quadro 7 — Dimensões do monitoramento", head: ["Dimensão", "Exemplos de indicadores"], rows: [
      ["<b>Clínica</b>", "HbA1c, pressão arterial, peso/IMC, tabela das glicemias"],
      ["<b>Comportamental</b>", "Frequência do automonitoramento, adesão à medicação, cumprimento do plano de ação"],
      ["<b>Ativação e percepção</b>", "Confiança para manejar a condição (aplica a insulina e faz a AMG?), autonomia e conhecimento"],
      ["<b>Contextual (DSS)</b>", "Mudanças em moradia, renda, apoio social, acesso a alimentos; alguém ajuda com a insulina e com a “ponta de dedo”?"]
    ] },
    { t: "tabela", titulo: "Quadro 8 — Instrumentos para o monitoramento", head: ["Instrumento", "Para que serve", "Na prática"], rows: [
      ["Diário de automonitoramento (glicemia, PA, sintomas)", "Registrar o dia a dia entre as consultas", "Papel ou aplicativo; revisar juntos a cada contato"],
      ["Revisão do plano de ação pactuado", "Verificar as metas combinadas", "Comparar com a meta que a própria pessoa definiu, não com um padrão externo"]
    ] },
    { t: "lista", titulo: "Registro e periodicidade", itens: [
      "Registrar no e-SUS APS, de forma padronizada: <b>meta pactuada, prazo e barreira identificada</b> — quem atender depois sabe de onde retomar.",
      "Reavaliação conforme complexidade e fase de mudança: <b>contatos semanais</b> no início ou em maior vulnerabilidade; <b>mensais ou trimestrais</b> na manutenção.",
      "O monitoramento é um <b>ciclo contínuo</b> (coletar, avaliar, ajustar, reforçar), não um evento isolado.",
      "Monitorar é recalibrar o apoio, não só cobrar: no exemplo do Sr. Antônio, a chuva e a dependência da filha levaram a um ajuste (lembrete no celular, aprender a medir sozinho)."
    ] },
    { t: "box", v: "alerta", titulo: "Armadilhas comuns", html: "<ul><li>Confundir “dar informação” com “apoiar o autocuidado”.</li><li>Definir metas <b>pela</b> pessoa em vez de <b>com</b> a pessoa.</li><li>Tratar não adesão como falta de vontade sem investigar barreiras.</li><li>Monitorar só indicadores clínicos, sem revisar o plano de ação.</li><li>Interromper o apoio após uma única consulta “bem-sucedida”, sem seguimento programado.</li></ul>" },
    { t: "tabela", titulo: "Quadro 9 — Pontos-chave para a prática", head: ["Tema", "Mensagem central"], rows: [
      ["Autocuidado apoiado", "O que a equipe faz para viabilizar o autocuidado; processo contínuo"],
      ["5 A's", "Avaliar, aconselhar, pactuar, apoiar e organizar o seguimento, em toda consulta"],
      ["Entrevista motivacional", "Perguntas abertas, afirmações, escuta reflexiva e sumarização (OARS)"],
      ["Plano de ação", "Metas específicas, mensuráveis e verbalizadas pela própria pessoa (SMART)"],
      ["Monitoramento", "Ciclo contínuo de coleta, avaliação, ajuste e reforço"],
      ["Determinantes sociais", "Considerar as barreiras de contexto antes de julgar a baixa adesão"]
    ] }
  ]
},
{
  id: "controle-glicemico", num: "45", titulo: "Controle glicêmico: HbA1c, glicemia e metas individualizadas", grupo: "autocuidado", pag: 144,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026); metas: Almeida-Pititto et al. (SBD, 2026)",
  resumo: "HbA1c reflete 2–3 meses; glicemia plasmática é pontual; a AMG guia ajustes de insulina. Metas individualizadas: adulto < 7,0%; idoso saudável < 7,5%; comprometido < 8,0%.",
  secoes: [
    { t: "box", v: "info", titulo: "Por que o controle importa", html: "<p>A hiperglicemia crônica causa glicação de proteínas, estresse oxidativo e disfunção endotelial. O <b>DCCT</b> (DM1) e o <b>UKPDS</b> (DM2) mostraram que reduzir a HbA1c diminui o risco de retinopatia, nefropatia e neuropatia, com benefício cardiovascular a longo prazo.</p>" },
    { t: "tabela", titulo: "Instrumentos de avaliação do controle", head: ["Parâmetro", "O que mostra", "Atenção"], rows: [
      ["<b>HbA1c</b>", "Média glicêmica dos últimos <b>2–3 meses</b>; diagnóstico e acompanhamento a médio prazo; não exige jejum.", "Sofre interferência de variantes de hemoglobina, anemias e condições que mudam a vida das hemácias (ex.: anemia falciforme)."],
      ["<b>Glicemia plasmática</b>", "Retrato pontual (jejum, pré ou pós-prandial); acessível e barata.", "Varia mais em situações agudas; não substitui a HbA1c nem a AMG."],
      ["<b>AMG (glicemia capilar)</b>", "Padrões de hiper e hipoglicemia, resposta ao esquema de insulina e ajuste de dose; educa e corresponsabiliza.", "Especialmente relevante para quem usa insulina."]
    ] },
    { t: "tabela", titulo: "Quadro 10 — Metas individualizadas no diabetes", head: ["Parâmetro", "Adultos", "Idoso saudável", "Idoso comprometido", "Idoso muito comprometido", "Criança e adolescente"], rows: [
      ["HbA1c (%)", "&lt; 7,0", "&lt; 7,5", "&lt; 8,0", "Sem meta", "&lt; 7,0"],
      ["Glicemia de jejum (mg/dL)", "80–130", "80–130", "90–150", "100–180", "70–130"],
      ["Glicemia pré-prandial (mg/dL)", "80–130", "80–130", "90–150", "100–180", "70–130"],
      ["Glicemia 2 h pós-prandial (mg/dL)", "&lt; 180", "&lt; 180", "&lt; 180", "—", "&lt; 180"],
      ["Glicemia ao deitar (mg/dL)", "90–150", "90–150", "100–180", "110–200", "90–150"]
    ], nota: "Fonte: Almeida-Pititto et al., 2026 (SBD). Atenção: as metas de HbA1c para idosos aqui diferem do Quadro 5 do PCDT do DM2 (tópico 04: idoso saudável &lt; 7,0; comprometido &lt; 7,5; muito comprometido &lt; 8,0). Siga o protocolo adotado pelo seu município." },
    { t: "lista", titulo: "Individualizar a meta", itens: [
      "Considerar idade, tempo de doença, comorbidades, risco de hipoglicemia, expectativa de vida e capacidade de autocuidado.",
      "Função renal mais comprometida e idosos comprometidos: HbA1c mais flexível (&lt; 8,0%) para reduzir hipoglicemias graves.",
      "Pactuar objetivos realistas e seguros em vez de perseguir uma meta única e rígida — o vínculo longitudinal da APS permite isso."
    ] },
    { t: "box", v: "alerta", titulo: "Hiperglicemia importante e crônica", html: "<p>Ao iniciar insulina, quem tem HbA1c muito alta pode referir <b>sintomas de hipoglicemia mesmo com glicemias normais</b>. Reduzir a glicemia <b>de forma mais lenta</b>, até a adaptação às metas.</p>" }
  ]
},
{
  id: "amg", num: "46", titulo: "Automonitorização da glicemia (AMG) e tiras por esquema", grupo: "autocuidado", pag: 157,
  fonte: "O diabetes: a gestão clínica de uma condição crônica (MS/CONASEMS, 2026); Quadro 11: Linhas de Cuidado DM2 (Brasil, 2021)",
  resumo: "Lei 11.347/2006 garante os insumos; Portaria 2.583/2007 sugere 3 a 4 testes/dia em média. Cada glicemia precisa de um propósito. Esquema de 8 pontos 1x/mês; queda noturna > 50 mg/dL (adulto) sugere reduzir a basal.",
  secoes: [
    { t: "box", v: "info", titulo: "O que a norma garante", html: "<p><b>Lei nº 11.347/2006:</b> fornecimento gratuito dos materiais de monitorização, sem fixar quantidade diária de tiras.<br><b>Portaria GM/MS nº 2.583/2007:</b> em média <b>3 a 4 aferições por dia</b>, individualizadas conforme condição clínica, esquema terapêutico e protocolo local.</p>" },
    { t: "lista", titulo: "A equipe avalia e registra no prontuário", itens: [
      "<b>Autocuidado:</b> as habilidades da pessoa para o autocuidado.",
      "<b>Uso das informações:</b> se ela compreende e usa os resultados para decidir, e não apenas os anota.",
      "<b>Exatidão do glicosímetro:</b> comparar com a glicemia de jejum laboratorial colhida no mesmo momento, sempre que a pessoa fizer exames."
    ] },
    { t: "tabela", titulo: "Cada glicemia tem um propósito", head: ["Para avaliar", "Quando medir"], rows: [
      ["<b>Efeito da insulina basal</b>", "Jejum, antes das refeições e no período do sono"],
      ["<b>Glicemia durante o sono</b>", "Antes de dormir, na madrugada (2–3 h) e no jejum da manhã seguinte"],
      ["<b>Efeito da insulina prandial</b>", "Antes e 2 horas após a refeição"],
      ["<b>Hipoglicemia assintomática e ajuste de dose</b>", "Conforme o plano pactuado"]
    ] },
    { t: "box", v: "diag", titulo: "Esquema de 8 pontos", html: "<p><b>Antes e 2 h após</b> as três refeições principais, <b>na madrugada</b> e <b>no jejum</b> da manhã seguinte. Mostra o padrão do dia e do sono, reduz risco de hipoglicemia e revela hiperglicemias.</p><p>Ideal: <b>1 esquema de 8 pontos por mês</b>, ou <b>2 antes da consulta médica</b>, em dias representativos da rotina.</p><p><b>Decaimento noturno</b> (após o jantar/antes de dormir → madrugada → jejum): queda <b>&gt; 50 mg/dL em adolescentes e adultos</b> ou <b>&gt; 30 mg/dL em crianças</b> sugere reduzir a dose da insulina basal.</p>" },
    { t: "tabela", titulo: "Quadro 11 — Tiras por mês por esquema de insulina (Linhas de Cuidado DM2)", head: ["Esquema de insulinoterapia", "Tiras/mês", "Monitorização recomendada"], rows: [
      ["NPH antes de dormir (1 dose ao dia)", "<b>25</b>", "1 a 2 glicemias de jejum por semana + esquema de 8 pontos 1x/mês"],
      ["2 ou mais doses de NPH ao dia", "<b>25</b>", "Jejum + antes do jantar no mesmo dia, em 8 dias diferentes + 8 pontos 1x/mês"],
      ["Basal-bolus (NPH + Regular) com dose fixa de Regular", "<b>25</b>", "Esquema de 8 pontos 3x/mês"],
      ["Basal-bolus com ajuste da Regular pela glicemia pré-prandial", "<b>125</b>", "Antes das refeições principais e ao dormir, diariamente + 8 pontos 1x/mês"],
      ["Insuficiência renal, hipoglicemias frequentes/assintomáticas ou comorbidade com comprometimento da consciência", "<b>125</b>", "Antes das refeições principais e ao dormir, diariamente + 8 pontos 1x/mês"],
      ["Gestante com DM2 em uso de insulina", "<b>200</b>", "Antes e 1 h após as principais refeições + 8 pontos 2x/mês"]
    ], nota: "Caráter sugestivo, para apoiar o planejamento da Assistência Farmacêutica — não é norma nem limite de dispensação. Cada município define fluxo e protocolo (REMUME, perfil epidemiológico, capacidade da rede)." },
    { t: "lista", titulo: "Cabe à equipe da APS", itens: [
      "Definir com a pessoa o esquema de AMG adequado ao regime de insulina e ao acesso a tiras e lancetas.",
      "Orientar a técnica de aferição e o registro estruturado dos valores.",
      "Revisar os registros (download do glicosímetro ou <b>Diário da Glicemia</b> em papel) para ajustar doses, evitando tanto a subutilização quanto o excesso de testes sem propósito.",
      "Correlacionar as glicemias capilares com a glicemia média estimada pela HbA1c, para a pessoa entender a relação.",
      "Baixar os dados do glicosímetro quando possível — mas <b>a apresentação do aparelho não pode condicionar</b> o fornecimento de medicamentos e insumos.",
      "Pedir apoio matricial ou encaminhar em hipoglicemias recorrentes de difícil manejo e para contagem de carboidratos quando não houver nutricionista na equipe."
    ] },
    { t: "fichas", titulo: "Diário de Glicemia para entregar ao paciente", guia: "insulinoterapia", so: ["meu-diario-de-glicemia.pdf"] }
  ]
}
]);
