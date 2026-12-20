/* Registro de guias/documentos do app.
   Para adicionar um novo documento:
   1. Crie a pasta guias/<id>/ com um ou mais arquivos topicos-N.js
      (cada um faz: (window.GUIA_TOPICOS ||= {})["<id>"] = [...].concat([...]))
   2. Adicione uma entrada abaixo, listando os arquivos em `arquivos`.
   3. Suba a versão em sw.js (VERSAO) para os aparelhos baixarem o conteúdo novo.
   Este arquivo também é lido pelo service worker (por isso usa `self`). */
self.GUIAS = [
  {
    id: "antimicrobianos",
    sigla: "ATB",
    titulo: "Antimicrobianos na Prática Clínica",
    subtitulo: "Um guia para profissionais da Atenção Primária do Ceará",
    definicao: "medicamentos que matam ou impedem o crescimento de micro-organismos (antibióticos para bactérias, além de antifúngicos e antivirais). Na APS, usar só quando há indicação, na dose e pelo tempo certos, evita efeitos adversos e a resistência antimicrobiana.",
    fonte: "Secretaria da Saúde do Estado do Ceará (SESA-CE) · CAMO-NET Brasil",
    pdf: "guias/antimicrobianos/guia-antimicrobiano-pratica-clinica-ce.pdf",
    cor: "#1d6fd8",
    arquivos: [
      "guias/antimicrobianos/topicos-1.js",
      "guias/antimicrobianos/topicos-2.js",
      "guias/antimicrobianos/topicos-3.js",
      "guias/antimicrobianos/topicos-4.js",
      "guias/antimicrobianos/topicos-5.js"
    ],
    grupos: [
      { id: "pele", sigla: "PE", eyebrow: "Pele e partes moles", nome: "Infecções de pele" },
      { id: "respiratorio", sigla: "AR", eyebrow: "Vias aéreas", nome: "Respiratórias" },
      { id: "digestivo", sigla: "GI", eyebrow: "Eixo digestivo", nome: "Gastrointestinais" },
      { id: "genital", sigla: "GE", eyebrow: "Genital", nome: "Ginecológicas e ISTs" },
      { id: "urinario", sigla: "GU", eyebrow: "Trato urinário", nome: "Infecção urinária" },
      { id: "odonto", sigla: "OD", eyebrow: "Cuidados odontológicos", nome: "Odontologia" },
      { id: "utilitarios", sigla: "UC", eyebrow: "Apoio à decisão", nome: "Utilitários clínicos" }
    ],
    atalhos: [
      { rotulo: "Sepse", topico: "sepse" },
      { rotulo: "Dosagem pediátrica", topico: "posologia-pediatria" },
      { rotulo: "Ajuste renal", topico: "posologia-adulto-renal" },
      { rotulo: "Profilaxia odontologia", topico: "odontologia" }
    ]
  },
  {
    id: "hanseniase",
    sigla: "HAN",
    titulo: "Hanseníase",
    subtitulo: "Protocolo Clínico e Diretrizes Terapêuticas (PCDT) da Hanseníase — 2022",
    definicao: "doença infecciosa crônica causada pelo <i>Mycobacterium leprae</i>, que atinge a pele e os nervos periféricos (manchas com perda de sensibilidade, nervos espessados). Transmite-se pelas vias aéreas no convívio prolongado com pessoa doente sem tratamento. Tem cura com a poliquimioterapia (PQT-U) do SUS.",
    fonte: "Ministério da Saúde · Portaria SCTIE/MS nº 67/2022",
    pdf: "guias/hanseniase/pcdt-hanseniase-2022.pdf",
    cor: "#7b3fa0",
    notificacao: "Doença de notificação compulsória (Sinan)",
    fichas: [
      { titulo: "Avaliação Neurológica Simplificada (ANS) e grau de incapacidade física", desc: "Formulário do Ministério da Saúde para o diagnóstico, a cada 3 meses e na alta.", arquivo: "guias/hanseniase/fichas/formulario-avaliacao-neurologica-simplificada.pdf", tipo: "PDF", tamanho: "590 KB", origem: "Ministério da Saúde" },
      { titulo: "Solicitação de baciloscopia (hanseníase)", desc: "Pedido do exame com diagrama corporal e campo de resultado (IB).", arquivo: "guias/hanseniase/fichas/solicitacao-baciloscopia-sobral.pdf", tipo: "PDF", tamanho: "165 KB", origem: "Prefeitura de Sobral · CRIS" }
    ],
    preencher: { titulo: "Preencher a ficha de notificação SINAN de Hanseníase", desc: "Notificações Compulsórias — APS: preenche a ficha oficial no navegador e gera o PDF pronto. Os dados do paciente ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/hanseniase/" },
    links: [
      { titulo: "Portal Sinan — fichas por doença e agravo", desc: "Ficha de notificação/investigação da hanseníase e instruções de preenchimento.", url: "https://portalsinan.saude.gov.br/doencas-e-agravos" }
    ],
    arquivos: [
      "guias/hanseniase/topicos-1.js",
      "guias/hanseniase/topicos-2.js"
    ],
    grupos: [
      { id: "diagnostico", sigla: "DX", eyebrow: "Suspeição e classificação", nome: "Diagnóstico" },
      { id: "tratamento", sigla: "TX", eyebrow: "Poliquimioterapia", nome: "Tratamento (PQT-U)" },
      { id: "reacoes", sigla: "RE", eyebrow: "Reações e neurites", nome: "Reações hansênicas" },
      { id: "seguimento", sigla: "SG", eyebrow: "Acompanhamento e vigilância", nome: "Seguimento e contatos" },
      { id: "utilitarios", sigla: "UC", eyebrow: "Apoio à decisão", nome: "Utilitários clínicos" }
    ],
    atalhos: [
      { rotulo: "PQT-U", topico: "pqtu" },
      { rotulo: "Reação tipo 1", topico: "reacao-tipo1" },
      { rotulo: "Contatos e BCG", topico: "contatos" },
      { rotulo: "Grau de incapacidade", topico: "calc-gif" }
    ]
  },
  {
    id: "insulinoterapia",
    sigla: "INS",
    titulo: "Insulinoterapia na APS",
    subtitulo: "Diabetes mellitus, insulinas no SUS, dispositivos, plano de cuidado, autocuidado apoiado, AMG e migração para análogas",
    definicao: "o diabetes mellitus é a elevação crônica da glicose no sangue por falta de produção ou de ação da insulina. Insulinoterapia é o tratamento com insulina: obrigatório no diabetes tipo 1 e indicado no tipo 2 quando os comprimidos não bastam ou há descompensação.",
    fonte: "Ministério da Saúde · CONASEMS (2026)",
    cor: "#d9622b",
    arquivos: [
      "guias/insulinoterapia/topicos-1.js",
      "guias/insulinoterapia/topicos-2.js",
      "guias/insulinoterapia/topicos-3.js",
      "guias/insulinoterapia/topicos-4.js",
      "guias/insulinoterapia/topicos-5.js",
      "guias/insulinoterapia/topicos-6.js"
    ],
    fichas: [
      { titulo: "EVFAM-BR — Escala de Vulnerabilidade Familiar", desc: "14 perguntas sim/não (renda, cuidado em saúde, família, violência) com apuração do escore. Anexo 1.", arquivo: "guias/insulinoterapia/fichas/evfam-br-escala-vulnerabilidade-familiar.pdf", tipo: "PDF", tamanho: "250 KB", origem: "MS/CONASEMS · Einstein/PROADI-SUS" },
      { titulo: "Ficha de Plano de Cuidado Singular (PCS) — Diabetes", desc: "Para o prontuário: diagnóstico multidimensional, barreiras, plano de ação pactuado e cronograma de monitoramento. Anexo 2.", arquivo: "guias/insulinoterapia/fichas/ficha-plano-cuidado-singular-diabetes.pdf", tipo: "PDF", tamanho: "280 KB", origem: "MS/CONASEMS" },
      { titulo: "Meu Plano de Cuidado e Metas", desc: "Fica com o paciente: metas SMART do mês, medicamentos por horário e o que fazer na hipoglicemia. Anexo 3.", arquivo: "guias/insulinoterapia/fichas/meu-plano-de-cuidado-e-metas.pdf", tipo: "PDF", tamanho: "345 KB", origem: "MS/CONASEMS" },
      { titulo: "Meu Diário de Glicemia", desc: "Tabela mensal (jejum, almoço, jantar, antes de dormir/madrugada) para trazer às consultas. Anexo 4.", arquivo: "guias/insulinoterapia/fichas/meu-diario-de-glicemia.pdf", tipo: "PDF", tamanho: "105 KB", origem: "MS/CONASEMS" },
      { titulo: "PCDT do Diabete Melito Tipo 1 (2019)", desc: "Protocolo completo: diagnóstico, insulinoterapia, critérios para análogas, monitoramento e complicações. Portaria Conjunta nº 17/2019.", arquivo: "guias/insulinoterapia/fichas/pcdt-diabete-melito-tipo-1.pdf", tipo: "PDF", tamanho: "1,5 MB", origem: "Ministério da Saúde" },
      { titulo: "PCDT do Diabete Melito Tipo 2 (2026)", desc: "Protocolo completo atualizado: tratamento, insulinização, análogas no DM2, metas e encaminhamentos. Portaria SCTIE/MS nº 13/2026.", arquivo: "guias/insulinoterapia/fichas/pcdt-diabete-melito-tipo-2-2026.pdf", tipo: "PDF", tamanho: "1,8 MB", origem: "Ministério da Saúde" }
    ],
    grupos: [
      { id: "diabetes", sigla: "DM", eyebrow: "Diagnóstico, metas e tratamento", nome: "Diabetes mellitus" },
      { id: "insulinas", sigla: "IN", eyebrow: "Tipos, apresentações e acesso", nome: "Insulinas no SUS" },
      { id: "aps", sigla: "AP", eyebrow: "Organização do cuidado", nome: "Insulinoterapia na APS" },
      { id: "dispositivos", sigla: "DI", eyebrow: "Hipoglicemia, canetas, conservação e descarte", nome: "Uso seguro e dispositivos" },
      { id: "tecnica", sigla: "TA", eyebrow: "Agulhas, locais, caneta e erros de dose", nome: "Preparo e técnica de aplicação" },
      { id: "gestao", sigla: "GC", eyebrow: "Determinantes sociais, plano de cuidado e encaminhamentos", nome: "Gestão clínica da condição crônica" },
      { id: "migracao", sigla: "MG", eyebrow: "Humanas → análogas, critérios, acompanhamento e PCDT", nome: "Migração para insulinas análogas" },
      { id: "autocuidado", sigla: "AA", eyebrow: "5 A's, metas SMART, metas glicêmicas e AMG", nome: "Autocuidado apoiado e monitorização" },
      { id: "utilitarios", sigla: "UC", eyebrow: "Apoio à decisão", nome: "Utilitários clínicos" }
    ],
    atalhos: [
      { rotulo: "Hipoglicemia", topico: "hipoglicemia" },
      { rotulo: "Início de NPH", topico: "insulina-dm2" },
      { rotulo: "NPH → glargina", topico: "transicao-glargina" },
      { rotulo: "Técnica com caneta", topico: "caneta-passo-a-passo" },
      { rotulo: "Metas", topico: "metas-glicemicas" },
      { rotulo: "Plano de cuidado", topico: "plano-cuidado-singular" },
      { rotulo: "AMG e tiras", topico: "amg" },
      { rotulo: "Quem migra", topico: "criterios-migracao" }
    ]
  },
  {
    id: "mpox",
    sigla: "MPX",
    titulo: "Mpox",
    subtitulo: "Nota Técnica Mpox 2026, notificação, coleta, contatos e vacinação",
    definicao: "doença viral causada pelo vírus mpox (gênero <i>Orthopoxvirus</i>), transmitida principalmente por contato próximo pele a pele — inclusive sexual — com lesões, secreções ou objetos contaminados. Causa lesões de pele e mucosas, febre e ínguas.",
    fonte: "SESA-CE (Nota Técnica Mpox 2026) · Ministério da Saúde (e-SUS Sinan) · Lacen-CE",
    pdf: "guias/mpox/nota-tecnica-mpox-sesa-ce-2026.pdf",
    cor: "#c0392b",
    notificacao: "Notificação compulsória imediata (e-SUS Sinan em até 24 h)",
    arquivos: ["guias/mpox/topicos-1.js"],
    preencher: {
      titulo: "Preencher a notificação de Mpox",
      desc: "Notificações Compulsórias — APS: ficha individual do e-SUS Sinan + investigação de mpox, como apoio e registro local. A notificação oficial é no e-SUS Sinan em até 24 h. Os dados ficam só no seu aparelho.",
      url: "https://notifica-aps-vjt.vercel.app/mpox/"
    },
    fichas: [
      { titulo: "Ficha Individual de Notificação — e-SUS Sinan", desc: "Primeira ficha a preencher: dados da notificação, identificação, agravo (CID), sinais e sintomas e início dos sintomas. Versão 01/03/2023.", arquivo: "guias/mpox/fichas/ficha-notificacao-esus-sinan.pdf", tipo: "PDF", tamanho: "2,1 MB", origem: "Ministério da Saúde" },
      { titulo: "Ficha de Investigação de Mpox — e-SUS Sinan (V003)", desc: "Hospitalização, laboratório, diagnósticos diferenciais, exposição de 21 dias e classificação final. Versão 25/06/2025.", arquivo: "guias/mpox/fichas/ficha-investigacao-mpox-v003-2025.pdf", tipo: "PDF", tamanho: "1,5 MB", origem: "Ministério da Saúde" },
      { titulo: "Ficha de Investigação Complementar de Mpox", desc: "Para casos confirmados: percurso assistencial, isolamento, exposições, parceiros e contatos dos últimos 21 dias. Editável no Word.", arquivo: "guias/mpox/fichas/ficha-investigacao-complementar-mpox-sesa-ce.docx", tipo: "Word", tamanho: "1,0 MB", origem: "Secretaria da Saúde do Ceará" },
      { titulo: "Formulário para Diagnóstico de Mpox Ampliado (FOR.545.011)", desc: "Requisição ao LACEN para Orthopoxvírus, Mpox e Varicela zoster, com critérios de inclusão.", arquivo: "guias/mpox/fichas/formulario-diagnostico-mpox-ampliado-lacen.pdf", tipo: "PDF", tamanho: "88 KB", origem: "Lacen-CE" }
    ],
    links: [
      { titulo: "Nota Técnica Mpox 2026 — notícia da Saúde Ceará (06/11/2026)", desc: "Página da Secretaria da Saúde do Ceará sobre a nova nota técnica.", url: "https://www.ce.gov.br/saude/2026/11/06/saude-ceara-reforca-orientacoes-para-prevencao-da-mpox-em-nova-nota-tecnica/" },
      { titulo: "e-SUS Sinan — notificar on-line", desc: "Sistema oficial para a notificação e a investigação (login gov.br).", url: "https://esussinan.saude.gov.br/login" },
      { titulo: "Ficha e-SUS de mpox (link da nota técnica)", desc: "Anexo da nota técnica com a ficha de notificação.", url: "https://drive.google.com/file/d/1EEgxr38160OpT3WPCjmRiFCep-UNlnzL/view" },
      { titulo: "Ficha de Investigação Complementar — Word e PDF", desc: "Versões disponibilizadas pela SESA-CE.", url: "https://docs.google.com/document/d/1k2swXdsnxHWz-I67rlkAxjqf62j5QLKF/edit" },
      { titulo: "Formulários GAL (FOR.545.011)", desc: "Pasta do Lacen-CE indicada pela nota técnica.", url: "https://drive.google.com/drive/folders/1W2S5wbQ0pPR9Yh_UnXQXlEdRtk02TYhJ" },
      { titulo: "Manual de instruções do e-SUS Sinan", desc: "Ministério da Saúde: preenchimento da notificação e da investigação.", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/vigilancia/e-sus-sinan-manual-de-instrucoes" }
    ],
    grupos: [
      { id: "clinica", sigla: "CL", eyebrow: "Definição de caso, doença e prevenção", nome: "Doença e definição de caso" },
      { id: "notificacao", sigla: "NT", eyebrow: "Fluxo e fichas", nome: "Notificação" },
      { id: "laboratorio", sigla: "LB", eyebrow: "Coleta, GAL e diferenciais", nome: "Coleta e laboratório" },
      { id: "investigacao", sigla: "IV", eyebrow: "Contatos e encerramento", nome: "Investigação" },
      { id: "vacinacao", sigla: "VC", eyebrow: "Jynneos", nome: "Vacinação" }
    ],
    atalhos: [
      { rotulo: "Definição de caso", topico: "definicao-caso" },
      { rotulo: "Como notificar", topico: "como-notificar" },
      { rotulo: "Coleta e GAL", topico: "coleta-laboratorio" },
      { rotulo: "Contatos", topico: "contatos" },
      { rotulo: "Vacinação", topico: "vacinacao" }
    ]
  },
  {
    id: "sifilis",
    sigla: "SIF",
    titulo: "Sífilis",
    subtitulo: "Adquirida, em gestante e congênita: mapas de conduta rápida, diagnóstico, tratamento, monitoramento e notificação",
    definicao: "infecção sexualmente transmissível curável, causada pela bactéria <i>Treponema pallidum</i>. Transmite-se por relação sexual sem preservativo e da gestante para o bebê (sífilis congênita). O tratamento é feito com benzilpenicilina benzatina, também para as parcerias.",
    fonte: "Ministério da Saúde · PCDT IST 2022 · PCDT TV 2020 · Manual Técnico de Diagnóstico 2021 · NI nº 2/2017 · NT nº 14/2023",
    pdf: "guias/sifilis/pcdt-ist-2022.pdf",
    cor: "#b0306a",
    notificacao: "Notificação compulsória (Sinan): sífilis adquirida, em gestante e congênita",
    preencher: [
      { titulo: "Preencher a ficha SINAN de Sífilis em gestante", desc: "Notificações Compulsórias — APS: preenche a ficha oficial no navegador e gera o PDF pronto. Os dados da paciente ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/sifilis-gestante/" },
      { titulo: "Preencher a ficha SINAN de Sífilis adquirida", desc: "Notificações Compulsórias — APS: mesma ficha oficial do Sinan, preenchida no navegador e baixada em PDF.", url: "https://notifica-aps-vjt.vercel.app/sifilis-adquirida/" },
      { titulo: "Preencher a ficha SINAN de Sífilis congênita", desc: "Notificações Compulsórias — APS: ficha oficial da criança, preenchida no navegador e baixada em PDF.", url: "https://notifica-aps-vjt.vercel.app/sifilis-congenita/" }
    ],
    arquivos: ["guias/sifilis/topicos-1.js", "guias/sifilis/topicos-2.js", "guias/sifilis/topicos-3.js"],
    fichas: [
      { titulo: "Mapa de conduta rápida — Sífilis adquirida (para imprimir)", desc: "Infográfico A4: testar, tratar, notificar, parcerias e monitoramento.", arquivo: "guias/sifilis/fichas/mapa-conduta-sifilis-adquirida.pdf", tipo: "PDF", tamanho: "204 KB", origem: "Guia + Enfermagem · PCDT IST 2022" },
      { titulo: "Mapa de conduta rápida — Sífilis na gestante (para imprimir)", desc: "Infográfico A4: testagem, tratamento, intervalo das doses, notificação e VDRL mensal.", arquivo: "guias/sifilis/fichas/mapa-conduta-sifilis-gestante.pdf", tipo: "PDF", tamanho: "220 KB", origem: "Guia + Enfermagem · PCDT IST 2022 · NT 14/2023" },
      { titulo: "Mapa de conduta rápida — Sífilis congênita e criança exposta (para imprimir)", desc: "Infográfico A4: manejo na maternidade (Figura 9) e seguimento na APS.", arquivo: "guias/sifilis/fichas/mapa-conduta-sifilis-congenita.pdf", tipo: "PDF", tamanho: "200 KB", origem: "Guia + Enfermagem · PCDT IST 2022" },
      { titulo: "Ficha de investigação — Sífilis em gestante (Sinan)", desc: "Ficha oficial do Sinan com a definição de caso atual (situações 1 a 3).", arquivo: "guias/sifilis/fichas/ficha-investigacao-sifilis-em-gestante-sinan.pdf", tipo: "PDF", tamanho: "21 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Ficha de investigação — Sífilis adquirida (Sinan)", desc: "Versão Sinan NET 2010: a definição de caso impressa é antiga — use o Quadro 56 do PCDT para decidir.", arquivo: "guias/sifilis/fichas/ficha-investigacao-sifilis-adquirida-sinan.pdf", tipo: "PDF", tamanho: "28 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "PCDT IST 2022 (completo)", desc: "Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com IST — capítulos 5 (sífilis adquirida) e 6 (congênita).", arquivo: "guias/sifilis/pcdt-ist-2022.pdf", tipo: "PDF", tamanho: "2,6 MB", origem: "Ministério da Saúde" }
    ],
    links: [
      { titulo: "PCDTs — Ministério da Saúde (IST, HIV, hepatites)", desc: "Página oficial com o PCDT IST e o PCDT de Transmissão Vertical.", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/pcdts" },
      { titulo: "Portal Sinan — fichas por agravo", desc: "Inclui a ficha de sífilis congênita.", url: "https://portalsinan.saude.gov.br/doencas-e-agravos" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográficos e ferramenta", nome: "Mapas de conduta rápida" },
      { id: "adquirida", sigla: "AD", eyebrow: "Capítulo 5 do PCDT", nome: "Sífilis adquirida" },
      { id: "gestante", sigla: "GE", eyebrow: "Pré-natal", nome: "Sífilis na gestante" },
      { id: "congenita", sigla: "SC", eyebrow: "Capítulo 6 do PCDT", nome: "Congênita e criança exposta" },
      { id: "vigilancia", sigla: "VG", eyebrow: "Sinan", nome: "Notificação e fichas" }
    ],
    atalhos: [
      { rotulo: "Mapa: adquirida", topico: "mapa-adquirida" },
      { rotulo: "Mapa: gestante", topico: "mapa-gestante" },
      { rotulo: "Mapa: congênita", topico: "mapa-congenita" },
      { rotulo: "Comparar títulos", topico: "comparador-titulos" },
      { rotulo: "Tratamento", topico: "tratamento" },
      { rotulo: "Notificação", topico: "definicao-caso" }
    ]
  },
  {
    id: "raiva",
    sigla: "RAI",
    titulo: "Profilaxia da Raiva Humana",
    subtitulo: "Atendimento antirrábico humano: mapa de conduta, decisor animal × exposição, vacina, soro, reexposição e notificação",
    definicao: "encefalite viral aguda, transmitida pela saliva de mamíferos infectados (mordedura, arranhadura ou lambedura), com letalidade de quase 100%. A profilaxia logo após a exposição — lavar o ferimento, vacina e, quando indicado, soro ou imunoglobulina — evita a doença.",
    fonte: "Ministério da Saúde · Cartazes de profilaxia da raiva humana 2022 · NT nº 8/2022 · NT nº 134/2022 · NT nº 160/2024 · NT Conjunta nº 35/2026",
    pdf: "guias/raiva/nota-tecnica-8-2022-profilaxia-raiva.pdf",
    cor: "#b7791f",
    notificacao: "Atendimento antirrábico humano: notificar no Sinan (CID W64)",
    preencher: { titulo: "Preencher a ficha de Atendimento Antirrábico Humano", desc: "Notificações Compulsórias — APS: preenche a ficha oficial no navegador e gera o PDF pronto. Os dados do paciente ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/anti-rabico/" },
    arquivos: ["guias/raiva/topicos-1.js", "guias/raiva/topicos-2.js", "guias/raiva/topicos-3.js"],
    fichas: [
      { titulo: "Mapa de conduta rápida — Atendimento antirrábico (para imprimir)", desc: "Infográfico A4: lavar, classificar animal e exposição, vacina anterior, vacina ± soro, notificar e agendar.", arquivo: "guias/raiva/fichas/mapa-conduta-antirrabica.pdf", tipo: "PDF", tamanho: "230 KB", origem: "Guia + Enfermagem · MS 2022–2026" },
      { titulo: "Cartaz — Fluxograma da profilaxia da raiva humana", desc: "Cartaz oficial do Ministério da Saúde (2022).", arquivo: "guias/raiva/fichas/cartaz-fluxograma-profilaxia-raiva-ms-2022.pdf", tipo: "PDF", tamanho: "1,1 MB", origem: "Ministério da Saúde" },
      { titulo: "Cartaz — Quadro da profilaxia da raiva humana", desc: "Quadro oficial exposição × animal agressor (2022).", arquivo: "guias/raiva/fichas/cartaz-quadro-profilaxia-raiva-ms-2022.pdf", tipo: "PDF", tamanho: "570 KB", origem: "Ministério da Saúde" },
      { titulo: "Ficha de investigação — Atendimento antirrábico humano (Sinan)", desc: "Ficha oficial do Sinan (versão 27/09/2005).", arquivo: "guias/raiva/fichas/ficha-sinan-atendimento-antirrabico.pdf", tipo: "PDF", tamanho: "22 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Nota Técnica nº 8/2022 — Atualização da profilaxia pré, pós e reexposição", desc: "Protocolo vigente: esquemas, soro, reexposição, faltosos, Quadro 3 e fluxograma.", arquivo: "guias/raiva/nota-tecnica-8-2022-profilaxia-raiva.pdf", tipo: "PDF", tamanho: "1,1 MB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica nº 134/2022 — Uso racional de SAR e IGHAR", desc: "Infiltração só na ferida, um frasco por vez, fracionamento, animais de baixo risco.", arquivo: "guias/raiva/fichas/nt-134-2022-escassez-soro.pdf", tipo: "PDF", tamanho: "174 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica nº 160/2024 — PrEP na Amazônia Legal", desc: "Pré-exposição para comunidades de difícil acesso (2024–2027).", arquivo: "guias/raiva/fichas/nt-160-2024-prep-amazonia.pdf", tipo: "PDF", tamanho: "114 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica Conjunta nº 35/2026 — Soro VINRAB 1000 UI e uso do soro", desc: "Novo SAR na rede, critérios de indicação, regra do soro uma vez na vida, diluição.", arquivo: "guias/raiva/fichas/nota-tecnica-conjunta-35-2026-soro-antirrabico.pdf", tipo: "PDF", tamanho: "167 KB", origem: "Ministério da Saúde" }
    ],
    links: [
      { titulo: "Raiva — Ministério da Saúde", desc: "Página oficial com prevenção, PrEP e conduta após a exposição.", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/r/raiva" },
      { titulo: "Notas técnicas e informativas sobre raiva", desc: "Lista oficial das notas vigentes.", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/r/raiva/notas-tecnicas-e-informativas" },
      { titulo: "Nota Técnica nº 8/2022 — protocolo de profilaxia pré, pós e reexposição", desc: "Documento base do esquema atual (Ministério da Saúde).", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/notas-tecnicas/2022/copy_of_nota-tecnica-n-8_2022-cgzv_deidt_svs_ms.pdf/view" },
      { titulo: "Portal Sinan — fichas por doença e agravo", desc: "Ficha de atendimento antirrábico humano e instruções de preenchimento.", url: "https://portalsinan.saude.gov.br/doencas-e-agravos" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográfico e ferramentas", nome: "Mapa de conduta rápida" },
      { id: "exposicao", sigla: "EX", eyebrow: "Animal e ferimento", nome: "Avaliação do acidente" },
      { id: "imunobiologicos", sigla: "IM", eyebrow: "Vacina, SAR e IGHAR", nome: "Imunobiológicos" },
      { id: "situacoes", sigla: "SE", eyebrow: "Reexposição, faltosos, PrEP", nome: "Situações especiais" },
      { id: "vigilancia", sigla: "VG", eyebrow: "Sinan e SI-PNI", nome: "Notificação e documentos" }
    ],
    atalhos: [
      { rotulo: "Mapa rápido", topico: "mapa-atendimento" },
      { rotulo: "Calculadora de conduta", topico: "calc-conduta" },
      { rotulo: "Calcular soro", topico: "calculadora-soro" },
      { rotulo: "Quadro oficial", topico: "quadro-conduta" },
      { rotulo: "Reexposição", topico: "reexposicao" },
      { rotulo: "Notificação", topico: "notificacao" }
    ]
  },
  {
    id: "hiv",
    sigla: "HIV",
    titulo: "HIV / Aids",
    subtitulo: "Diagnóstico (fluxogramas), TARV, gestante, criança exposta, PEP, PrEP e notificação: mapas de conduta rápida e calculadoras",
    definicao: "o HIV é o vírus da imunodeficiência humana, que destrói os linfócitos T CD4+; a aids é o estágio avançado da infecção. Transmite-se por via sexual, sanguínea e vertical. Não tem cura, mas o tratamento antirretroviral controla o vírus: pessoa com carga viral indetectável não transmite por via sexual.",
    fonte: "Ministério da Saúde · PCDT HIV Adultos Módulo 1 2024 · PCDT Criança Exposta 2024 · PCDT TV 2020 · PCDT PEP 2024 · PCDT PrEP 2025 · NT nº 104/2026 · NT nº 200/2025 · NT nº 167/2024 · NT Conjunta nº 10/2026 · Manual de Diagnóstico 2018",
    pdf: "guias/hiv/pcdt-hiv-adultos-modulo1-tratamento-2024.pdf",
    cor: "#0f7a5a",
    notificacao: "Notificação compulsória (Sinan): HIV/aids, gestante/parturiente/puérpera com HIV e criança exposta",
    preencher: [
      { titulo: "Preencher a ficha SINAN de Aids — 13 anos ou mais", desc: "Notificações Compulsórias — APS: ficha oficial preenchida no navegador, com critérios Rio de Janeiro/Caracas e CDC. Modo sigilo: nada sai do aparelho.", url: "https://notifica-aps-vjt.vercel.app/hiv-aids-adulto/" },
      { titulo: "Preencher a ficha SINAN de Aids — menores de 13 anos", desc: "Dados da mãe, laboratório antes/após 18 meses e critério CDC. Modo sigilo: nada sai do aparelho.", url: "https://notifica-aps-vjt.vercel.app/hiv-aids-crianca/" },
      { titulo: "Preencher a ficha SINAN de Gestante HIV", desc: "Gestante, parturiente ou puérpera com HIV: pré-natal, profilaxia e parto. Modo sigilo: nada sai do aparelho.", url: "https://notifica-aps-vjt.vercel.app/gestante-hiv/" }
    ],
    arquivos: ["guias/hiv/topicos-1.js", "guias/hiv/topicos-2.js", "guias/hiv/topicos-3.js"],
    fichas: [
      { titulo: "Mapa de conduta rápida — Diagnóstico e início do cuidado (para imprimir)", desc: "Infográfico A4: TR1 + TR2, CV e CD4, TARV em até 7 dias, notificação e retorno.", arquivo: "guias/hiv/fichas/mapa-conduta-hiv-diagnostico.pdf", tipo: "PDF", tamanho: "198 KB", origem: "Guia + Enfermagem · Manual de Diagnóstico 2018 · PCDT 2024" },
      { titulo: "Mapa de conduta rápida — Gestante vivendo com HIV (para imprimir)", desc: "Infográfico A4: testagem, TARV, CV na 34ª semana, via de parto, AZT IV e puerpério.", arquivo: "guias/hiv/fichas/mapa-conduta-hiv-gestante.pdf", tipo: "PDF", tamanho: "184 KB", origem: "Guia + Enfermagem · PCDT TV 2020 · PCDT 2024" },
      { titulo: "Mapa de conduta rápida — Criança exposta ao HIV (para imprimir)", desc: "Infográfico A4: sala de parto, risco, profilaxia, CV, SMX-TMP e notificação.", arquivo: "guias/hiv/fichas/mapa-conduta-hiv-crianca-exposta.pdf", tipo: "PDF", tamanho: "185 KB", origem: "Guia + Enfermagem · PCDT Criança Exposta 2024" },
      { titulo: "Mapa de conduta rápida — PEP (para imprimir)", desc: "Infográfico A4: os quatro passos, esquema de 28 dias, notificação e seguimento.", arquivo: "guias/hiv/fichas/mapa-conduta-hiv-pep.pdf", tipo: "PDF", tamanho: "174 KB", origem: "Guia + Enfermagem · PCDT PEP 2024" },
      { titulo: "Ficha de notificação/investigação — Aids adulto, 13 anos ou mais (Sinan)", desc: "Ficha oficial usada para notificar a infecção pelo HIV e a aids.", arquivo: "guias/hiv/fichas/ficha-sinan-hiv-aids-adulto.pdf", tipo: "PDF", tamanho: "21 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Ficha de notificação/investigação — Aids criança, menores de 13 anos (Sinan)", desc: "Ficha oficial para HIV/aids na criança.", arquivo: "guias/hiv/fichas/ficha-sinan-hiv-aids-crianca.pdf", tipo: "PDF", tamanho: "23 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Ficha de investigação — Gestante HIV (Sinan)", desc: "Inclui pré-natal, parto e início da profilaxia do recém-nascido.", arquivo: "guias/hiv/fichas/ficha-sinan-gestante-hiv.pdf", tipo: "PDF", tamanho: "18 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Instrucional de preenchimento — Gestante HIV (Sinan)", desc: "Campo a campo, com os obrigatórios e essenciais.", arquivo: "guias/hiv/fichas/instrucional-sinan-gestante-hiv.pdf", tipo: "PDF", tamanho: "154 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "PCDT HIV em Adultos — Módulo 1: Tratamento (2024)", desc: "Início da TARV, esquemas, TB-HIV, monitoramento, falha e retomada.", arquivo: "guias/hiv/pcdt-hiv-adultos-modulo1-tratamento-2024.pdf", tipo: "PDF", tamanho: "2,1 MB", origem: "Ministério da Saúde" },
      { titulo: "PCDT HIV em Crianças — Módulo 1: Criança exposta (2024)", desc: "Sala de parto, profilaxia do RN, diagnóstico, SMX-TMP, seguimento e notificação.", arquivo: "guias/hiv/fichas/pcdt-hiv-crianca-exposta-2024.pdf", tipo: "PDF", tamanho: "1,4 MB", origem: "Ministério da Saúde" },
      { titulo: "PCDT PEP — Profilaxia pós-exposição (2024)", desc: "HIV, IST e hepatites virais: avaliação, esquemas e seguimento.", arquivo: "guias/hiv/fichas/pcdt-pep-2024.pdf", tipo: "PDF", tamanho: "1,1 MB", origem: "Ministério da Saúde" },
      { titulo: "PCDT PrEP Oral (2025)", desc: "Indicação, PrEP diária e sob demanda, seguimento.", arquivo: "guias/hiv/fichas/pcdt-prep-oral-2025.pdf", tipo: "PDF", tamanho: "1,5 MB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica nº 200/2025 — Lamivudina/dolutegravir em dose fixa", desc: "Quem recebe 3TC/DTG em comprimido único e critérios da terapia dupla.", arquivo: "guias/hiv/fichas/nt-200-2025-3tc-dtg.pdf", tipo: "PDF", tamanho: "57 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica nº 167/2024 — Fim do raltegravir 400 mg e esquemas preferenciais", desc: "DTG + TDF/3TC preferencial (inclusive gestantes); RAL granulado só para profilaxia do RN.", arquivo: "guias/hiv/fichas/nt-167-2024-raltegravir-esquemas.pdf", tipo: "PDF", tamanho: "82 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica Conjunta nº 10/2026 — Vacina HPV para PVHA e PrEP acima de 45 anos", desc: "Esquema de 3 doses (0, 2 e 6 meses), locais de oferta e registro.", arquivo: "guias/hiv/fichas/nt-conjunta-10-2026-hpv-pvha-prep.pdf", tipo: "PDF", tamanho: "88 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica nº 104/2026 — Bictegravir/entricitabina/tenofovir alafenamida", desc: "Critérios de uso de BIC/FTC/TAF e de simplificação para 3TC/DTG.", arquivo: "guias/hiv/fichas/nt-104-2026-bictegravir.pdf", tipo: "PDF", tamanho: "290 KB", origem: "Ministério da Saúde" }
    ],
    links: [
      { titulo: "PCDTs — HIV, IST e hepatites (Ministério da Saúde)", desc: "Página oficial com todos os protocolos vigentes.", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/pcdts" },
      { titulo: "Manual Técnico para o Diagnóstico da Infecção pelo HIV (2018)", desc: "Fluxogramas oficiais de diagnóstico (PDF de 6 MB).", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/publicacoes/2018/manual_tecnico_hiv_27_11_2018_web.pdf" },
      { titulo: "Portal Sinan — fichas por agravo", desc: "Fichas de HIV/aids, gestante HIV e criança exposta.", url: "https://portalsinan.saude.gov.br/doencas-e-agravos" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográficos e calculadoras", nome: "Mapas de conduta rápida" },
      { id: "diagnostico", sigla: "DX", eyebrow: "Manual Técnico 2018", nome: "Diagnóstico" },
      { id: "tratamento", sigla: "TA", eyebrow: "PCDT Adultos 2024", nome: "Tratamento e monitoramento" },
      { id: "gestante", sigla: "GE", eyebrow: "Transmissão vertical", nome: "Gestante e parto" },
      { id: "crianca", sigla: "CE", eyebrow: "PCDT 2024", nome: "Criança exposta" },
      { id: "prevencao", sigla: "PV", eyebrow: "Prevenção combinada", nome: "PEP e PrEP" },
      { id: "vigilancia", sigla: "VG", eyebrow: "Sinan", nome: "Notificação e documentos" }
    ],
    atalhos: [
      { rotulo: "Mapa: diagnóstico", topico: "mapa-diagnostico" },
      { rotulo: "Mapa: gestante", topico: "mapa-gestante" },
      { rotulo: "Mapa: criança exposta", topico: "mapa-crianca" },
      { rotulo: "Profilaxia do RN", topico: "calc-rn" },
      { rotulo: "Esquema de TARV", topico: "esquema-inicial" },
      { rotulo: "Notificação", topico: "notificacao" }
    ]
  },
  {
    id: "tuberculose",
    sigla: "TB",
    titulo: "Tuberculose",
    subtitulo: "Sintomático respiratório, TRM-TB, Esquema Básico, TDO, contatos, ILTB e notificação: mapas de conduta rápida e calculadoras",
    definicao: "doença infecciosa causada pelo <i>Mycobacterium tuberculosis</i>, que atinge principalmente os pulmões e se transmite pelo ar quando a pessoa com TB pulmonar tosse, fala ou espirra. Tem cura com o tratamento completo e supervisionado, oferecido pelo SUS.",
    fonte: "Ministério da Saúde · Manual de Recomendações para o Controle da TB no Brasil 2019 · Protocolo de Enfermagem TB na APS 2022 · NI nº 4/2024 e nº 2/2025-CGTM · PCDT HIV Módulo 2 2024 · Boletim Epidemiológico 2026",
    pdf: "guias/tuberculose/manual-recomendacoes-controle-tb-2019.pdf",
    cor: "#3d5a80",
    notificacao: "Notificação compulsória (Sinan-TB) do caso confirmado; ILTB no IL-TB; esquemas especiais e TB DR no Site-TB",
    preencher: [
      { titulo: "Preencher a ficha SINAN de Tuberculose", desc: "Notificações Compulsórias — APS: ficha oficial do caso confirmado, preenchida no navegador e baixada em PDF. Os dados do paciente ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/tuberculose/" },
      { titulo: "Preencher o Boletim de acompanhamento da TB", desc: "Baciloscopias mês a mês, TDO, contatos examinados e encerramento.", url: "https://notifica-aps-vjt.vercel.app/tuberculose-acompanhamento/" }
    ],
    arquivos: ["guias/tuberculose/topicos-1.js", "guias/tuberculose/topicos-2.js", "guias/tuberculose/topicos-3.js"],
    fichas: [
      { titulo: "Mapa de conduta rápida — Sintomático respiratório e diagnóstico (para imprimir)", desc: "Infográfico A4: tempo de tosse, classificação de risco, escarro e leitura do TRM-TB.", arquivo: "guias/tuberculose/fichas/mapa-conduta-tb-diagnostico.pdf", tipo: "PDF", tamanho: "175 KB", origem: "Guia + Enfermagem · Protocolo de Enfermagem 2022 · Manual 2019" },
      { titulo: "Mapa de conduta rápida — Tratamento e encerramento (para imprimir)", desc: "Infográfico A4: notificação, Esquema Básico, TDO, seguimento mensal e encerramento.", arquivo: "guias/tuberculose/fichas/mapa-conduta-tb-tratamento.pdf", tipo: "PDF", tamanho: "202 KB", origem: "Guia + Enfermagem · Manual 2019" },
      { titulo: "Mapa de conduta rápida — Contatos e ILTB (para imprimir)", desc: "Infográfico A4: contatos ≥ 10 e < 10 anos, RN, esquemas 3HP/4R/H e IL-TB.", arquivo: "guias/tuberculose/fichas/mapa-conduta-tb-contatos-iltb.pdf", tipo: "PDF", tamanho: "193 KB", origem: "Guia + Enfermagem · Manual 2019 · NI nº 4/2024" },
      { titulo: "Ficha de notificação/investigação — Tuberculose (Sinan NET v5)", desc: "Ficha oficial para notificar o caso confirmado.", arquivo: "guias/tuberculose/fichas/ficha-sinan-tuberculose.pdf", tipo: "PDF", tamanho: "26 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Tela/boletim de acompanhamento — Tuberculose (Sinan)", desc: "Atualização mensal do caso até o encerramento.", arquivo: "guias/tuberculose/fichas/boletim-acompanhamento-sinan-tb.pdf", tipo: "PDF", tamanho: "12 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Instruções de preenchimento — Ficha de TB (Sinan NET 5.0)", desc: "Campo a campo, obrigatórios e essenciais.", arquivo: "guias/tuberculose/fichas/instrutivo-sinan-tuberculose.pdf", tipo: "PDF", tamanho: "287 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Livro de Registro de Pessoas com TB e Acompanhamento do Tratamento", desc: "Modelo do livro e orientações para o estudo de coorte.", arquivo: "guias/tuberculose/fichas/livro-registro-tb.pdf", tipo: "PDF", tamanho: "880 KB", origem: "Ministério da Saúde" },
      { titulo: "Tuberculose na Atenção Primária: Protocolo de Enfermagem (2022)", desc: "Acolhimento do SR, TDO, vigilância e atribuições do enfermeiro.", arquivo: "guias/tuberculose/fichas/protocolo-enfermagem-tb-aps-2022.pdf", tipo: "PDF", tamanho: "3,2 MB", origem: "Ministério da Saúde" },
      { titulo: "Manual de Recomendações para o Controle da Tuberculose no Brasil (2ª ed., 2019)", desc: "Documento-base: diagnóstico, esquemas, reações adversas, ILTB e vigilância.", arquivo: "guias/tuberculose/manual-recomendacoes-controle-tb-2019.pdf", tipo: "PDF", tamanho: "3,6 MB", origem: "Ministério da Saúde" },
      { titulo: "Folder — Tratamento da TB em adolescentes e adultos", desc: "Tabela de comprimidos RHZE e RH por faixa de peso.", arquivo: "guias/tuberculose/fichas/folder-tratamento-tb-adultos.pdf", tipo: "PDF", tamanho: "114 KB", origem: "Ministério da Saúde" },
      { titulo: "Folder — Tratamento da TB em crianças", desc: "DFC pediátricas, ≥ 25 kg e menores de 4 kg.", arquivo: "guias/tuberculose/fichas/folder-tratamento-tb-criancas.pdf", tipo: "PDF", tamanho: "121 KB", origem: "Ministério da Saúde" },
      { titulo: "Folder — Tratamento da ILTB com 3HP", desc: "Doses de rifapentina + isoniazida para adultos e crianças.", arquivo: "guias/tuberculose/fichas/folder-iltb-3hp.pdf", tipo: "PDF", tamanho: "221 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Informativa nº 4/2024 — Enfermeiros e o tratamento da ILTB", desc: "IGRA, PT, radiografia, indicações, algoritmos e esquemas (MS + Cofen).", arquivo: "guias/tuberculose/fichas/ni-04-2024-enfermeiros-iltb.pdf", tipo: "PDF", tamanho: "826 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Informativa nº 2/2025 — “Interrupção do tratamento” no Site-TB", desc: "Substitui o termo “abandono” nos esquemas especiais.", arquivo: "guias/tuberculose/fichas/ni-02-2025-interrupcao-tratamento.pdf", tipo: "PDF", tamanho: "53 KB", origem: "Ministério da Saúde" }
    ],
    links: [
      { titulo: "Publicações de tuberculose (Ministério da Saúde)", desc: "Manual, protocolo de enfermagem, folders, TRM-TB.", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/tuberculose" },
      { titulo: "Folder TRM-TB (teste rápido molecular)", desc: "Fluxos de diagnóstico com TRM-TB (PDF de 3,8 MB).", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/tuberculose/teste-rapido-molecular-para-tuberculose-trm-tb/view" },
      { titulo: "Portal Sinan — Tuberculose", desc: "Ficha, tela de acompanhamento e instrutivo.", url: "https://portalsinan.saude.gov.br/tuberculose" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográficos e calculadoras", nome: "Mapas de conduta rápida" },
      { id: "diagnostico", sigla: "DX", eyebrow: "SR, TRM-TB, criança", nome: "Diagnóstico" },
      { id: "tratamento", sigla: "TA", eyebrow: "Esquema Básico e TDO", nome: "Tratamento e acompanhamento" },
      { id: "prevencao", sigla: "PV", eyebrow: "Contatos, ILTB, BCG", nome: "Prevenção" },
      { id: "vigilancia", sigla: "VG", eyebrow: "Sinan, IL-TB, Site-TB", nome: "Notificação e vigilância" }
    ],
    atalhos: [
      { rotulo: "Mapa: SR e diagnóstico", topico: "mapa-sr" },
      { rotulo: "Mapa: tratamento", topico: "mapa-tratamento" },
      { rotulo: "Dose do Esquema Básico", topico: "calc-dose" },
      { rotulo: "Escore da criança", topico: "calc-escore" },
      { rotulo: "ILTB / 3HP", topico: "calc-3hp" },
      { rotulo: "Notificação", topico: "notificacao" }
    ]
  },
  {
    id: "hepatites",
    sigla: "HV",
    titulo: "Hepatites virais",
    subtitulo: "Testagem, diagnóstico e tratamento das hepatites B e C, gestante e criança exposta, vacina, IGHAHB e notificação: mapas de conduta rápida e calculadoras",
    definicao: "inflamação do fígado causada por vírus (A, B, C, D e E). As hepatites B e C podem ficar silenciosas por anos e evoluir para cirrose e câncer de fígado. A hepatite C tem cura; a B tem vacina e tratamento que a controla.",
    fonte: "Ministério da Saúde · PCDT Hepatite C e Coinfecções 2026 (Portaria SCTIE/MS nº 39/2026) · PCDT Hepatite B e Coinfecções 2023 · NT nº 3/2026-CGIST · NT nº 108/2025-CGICI · NT Conjunta nº 184/2025 · NI nº 55/2019",
    pdf: "guias/hepatites/pcdt-hepatite-c-2026.pdf",
    cor: "#1f7f8c",
    notificacao: "Notificação compulsória (Sinan) do caso confirmado de hepatite A, B, C, D ou E — HBsAg e anti-HCV reagentes no teste rápido já contam; gestante e criança exposta ao HBV também",
    arquivos: ["guias/hepatites/topicos-1.js", "guias/hepatites/topicos-2.js", "guias/hepatites/topicos-3.js"],
    preencher: {
      titulo: "Preencher a ficha SINAN de Hepatites virais",
      desc: "Notificações Compulsórias — APS: ficha única de hepatites A a E (exposições, comunicantes, sorologia e encerramento), preenchida no navegador. Os dados ficam só no seu aparelho.",
      url: "https://notifica-aps-vjt.vercel.app/hepatites-virais/"
    },
    fichas: [
      { titulo: "Mapa de conduta rápida — Hepatite C (para imprimir)", desc: "Infográfico A4: quem testar, anti-HCV, HCV-RNA, APRI, esquemas, encaminhamento e cura.", arquivo: "guias/hepatites/fichas/mapa-conduta-hepatite-c.pdf", tipo: "PDF", tamanho: "188 KB", origem: "Guia + Enfermagem · PCDT Hepatite C 2026" },
      { titulo: "Mapa de conduta rápida — Hepatite B (para imprimir)", desc: "Infográfico A4: TR HBsAg, confirmação, exames, contatos e critérios de tratamento.", arquivo: "guias/hepatites/fichas/mapa-conduta-hepatite-b.pdf", tipo: "PDF", tamanho: "179 KB", origem: "Guia + Enfermagem · PCDT Hepatite B 2023" },
      { titulo: "Mapa de conduta rápida — Gestante e recém-nascido (para imprimir)", desc: "Infográfico A4: HBsAg e anti-HCV no pré-natal, TDF, vacina + IGHAHB e criança exposta.", arquivo: "guias/hepatites/fichas/mapa-conduta-hepatites-gestante-rn.pdf", tipo: "PDF", tamanho: "185 KB", origem: "Guia + Enfermagem · PCDT Hepatite B 2023 · NT nº 3/2026" },
      { titulo: "Ficha de investigação — Hepatites virais (Sinan NET)", desc: "Ficha oficial única para as hepatites A, B, C, D e E.", arquivo: "guias/hepatites/fichas/ficha-sinan-hepatites-virais.pdf", tipo: "PDF", tamanho: "30 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Instrucional de preenchimento — Ficha de hepatites virais", desc: "Campo a campo: obrigatórios, essenciais e encerramento.", arquivo: "guias/hepatites/fichas/instrucional-sinan-hepatites-virais.pdf", tipo: "PDF", tamanho: "100 KB", origem: "Ministério da Saúde · Sinan" },
      { titulo: "Nota Informativa nº 55/2019 — Definição de caso para notificação", desc: "Critérios de caso confirmado e códigos do campo Observações (HBV-DNA_SIM, OBITO_B…).", arquivo: "guias/hepatites/fichas/ni-55-2019-definicao-caso-hepatites.pdf", tipo: "PDF", tamanho: "65 KB", origem: "Ministério da Saúde" },
      { titulo: "PCDT Hepatite C e Coinfecções (2026)", desc: "Documento-base: rastreio, diagnóstico, APRI, esquemas, retratamento, interrupção e pós-cura.", arquivo: "guias/hepatites/pcdt-hepatite-c-2026.pdf", tipo: "PDF", tamanho: "820 KB", origem: "Ministério da Saúde · Portaria SCTIE/MS nº 39/2026" },
      { titulo: "PCDT Hepatite B e Coinfecções (2023)", desc: "Rastreio, marcadores, vacina, PEP, critérios de tratamento, gestação e coinfecções.", arquivo: "guias/hepatites/fichas/pcdt-hepatite-b-2023.pdf", tipo: "PDF", tamanho: "3,4 MB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica nº 3/2026-CGIST — Transmissão vertical da hepatite B", desc: "Vacina nas primeiras 12 h, IGHAHB e notificação da gestante e da criança exposta.", arquivo: "guias/hepatites/fichas/nt-03-2026-tv-hepatite-b.pdf", tipo: "PDF", tamanho: "61 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica nº 108/2025-CGICI — Vacina hepatite B no RN na maternidade", desc: "Dose ao nascer nas primeiras 12 h e IGHAHB para filhos de mãe HBsAg reagente.", arquivo: "guias/hepatites/fichas/nt-108-2025-vacina-hb-rn.pdf", tipo: "PDF", tamanho: "56 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica Conjunta nº 184/2025 — Vacina hepatite A na PrEP", desc: "Esquema de 2 doses para usuários de PrEP.", arquivo: "guias/hepatites/fichas/nt-184-2025-vacina-ha-prep.pdf", tipo: "PDF", tamanho: "67 KB", origem: "Ministério da Saúde" }
    ],
    links: [
      { titulo: "PCDT Hepatite C e Coinfecções — página oficial", desc: "Versão 2026.", url: "https://www.gov.br/saude/pt-br/assuntos/pcdt/h/hepatite-c-coinfeccoes" },
      { titulo: "Notas técnicas e informativas — hepatites virais", desc: "Vacinas, IGHAHB, CRIE.", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/h/hepatites-virais/notas-tecnicas-e-informativas" },
      { titulo: "Portal Sinan — Hepatites virais", desc: "Ficha, instrucional e dicionário de dados.", url: "https://portalsinan.saude.gov.br/hepatites-virais" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográficos e calculadoras", nome: "Mapas de conduta rápida" },
      { id: "diagnostico", sigla: "DX", eyebrow: "Quem testar e marcadores", nome: "Rastreamento e diagnóstico" },
      { id: "tratamento", sigla: "TA", eyebrow: "Hepatite C, hepatite B, coinfecções", nome: "Tratamento e acompanhamento" },
      { id: "gestacao", sigla: "GR", eyebrow: "Pré-natal e criança exposta", nome: "Gestação e transmissão vertical" },
      { id: "prevencao", sigla: "PV", eyebrow: "Vacinas, anti-HBs, IGHAHB", nome: "Prevenção" },
      { id: "vigilancia", sigla: "VG", eyebrow: "Sinan", nome: "Notificação e vigilância" }
    ],
    atalhos: [
      { rotulo: "Mapa: hepatite C", topico: "mapa-hcv" },
      { rotulo: "Mapa: hepatite B", topico: "mapa-hbv" },
      { rotulo: "Gestante e RN", topico: "mapa-gestante" },
      { rotulo: "APRI / FIB-4", topico: "calc-apri" },
      { rotulo: "Vacina hepatite B", topico: "vacina-hb" },
      { rotulo: "Notificação", topico: "notificacao" }
    ]
  },
  {
    id: "hipertensao-diabetes",
    sigla: "HD",
    titulo: "Hipertensão e Diabetes",
    subtitulo: "Rastreamento, diagnóstico, tratamento, crise hipertensiva, gestante, pé diabético, rins e olhos na APS: mapas de conduta rápida e calculadoras",
    definicao: "hipertensão arterial é a pressão persistentemente ≥ 140/90 mmHg; diabetes tipo 2 é a glicose cronicamente elevada por resistência e deficiência relativa de insulina (jejum ≥ 126 mg/dL ou HbA1c ≥ 6,5%). Costumam ser silenciosas e são as principais causas de infarto, AVC, doença renal e amputações.",
    fonte: "Ministério da Saúde · PCDT da Hipertensão Arterial Sistêmica 2025 (Portaria SECTICS/MS nº 49/2025) · PCDT do Diabete Melito tipo 2 2026 (Portaria SCTIE/MS nº 13/2026)",
    pdf: "guias/hipertensao-diabetes/pcdt-hipertensao-arterial-2025.pdf",
    cor: "#3f6e2a",
    arquivos: ["guias/hipertensao-diabetes/topicos-1.js", "guias/hipertensao-diabetes/topicos-2.js", "guias/hipertensao-diabetes/topicos-3.js"],
    fichas: [
      { titulo: "Mapa de conduta rápida — Hipertensão (para imprimir)", desc: "Infográfico A4: rastrear, medir, confirmar, avaliar, tratar, meta, acompanhar e encaminhar.", arquivo: "guias/hipertensao-diabetes/fichas/mapa-conduta-hipertensao.pdf", tipo: "PDF", tamanho: "193 KB", origem: "Guia + Enfermagem · PCDT HAS 2025" },
      { titulo: "Mapa de conduta rápida — Diabetes tipo 2 (para imprimir)", desc: "Infográfico A4: rastreio, diagnóstico, metas, tratamento, complicações e encaminhamento.", arquivo: "guias/hipertensao-diabetes/fichas/mapa-conduta-diabetes-tipo-2.pdf", tipo: "PDF", tamanho: "182 KB", origem: "Guia + Enfermagem · PCDT DM2 2026" },
      { titulo: "Calendário de acompanhamento HAS e DM (para imprimir)", desc: "O que fazer em cada consulta e exames anuais.", arquivo: "guias/hipertensao-diabetes/fichas/mapa-conduta-acompanhamento-has-dm.pdf", tipo: "PDF", tamanho: "118 KB", origem: "Guia + Enfermagem · PCDT HAS 2025 e DM2 2026" },
      { titulo: "PCDT da Hipertensão Arterial Sistêmica (2025)", desc: "Documento-base: rastreio, técnica de medida, diagnóstico, metas, algoritmos, gestação, crianças e acompanhamento.", arquivo: "guias/hipertensao-diabetes/pcdt-hipertensao-arterial-2025.pdf", tipo: "PDF", tamanho: "1,6 MB", origem: "Ministério da Saúde · Portaria SECTICS/MS nº 49/2025" },
      { titulo: "PCDT do Diabete Melito tipo 2 (2026)", desc: "Rastreio, diagnóstico, metas, Figura 2 de tratamento, insulina, complicações e encaminhamentos.", arquivo: "guias/insulinoterapia/fichas/pcdt-diabete-melito-tipo-2-2026.pdf", tipo: "PDF", tamanho: "1,8 MB", origem: "Ministério da Saúde · Portaria SCTIE/MS nº 13/2026" }
    ],
    links: [
      { titulo: "PCDT Hipertensão Arterial Sistêmica — Conitec", desc: "PDF oficial (2025).", url: "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt-hipertensao-arterial-sistemica.pdf/@@download/file" },
      { titulo: "PCDT Diabete Melito tipo 2 — Conitec", desc: "Versão 2026.", url: "https://www.gov.br/conitec/pt-br/midias/protocolos/2026/pcdt-diabete-melito-tipo-2" },
      { titulo: "Calculadora de risco cardiovascular HEARTS (OPAS)", desc: "40 a 74 anos.", url: "https://www.paho.org/pt/hearts-nas-americas/calculadora-risco-cardiovascular" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográficos e calculadoras", nome: "Mapas de conduta rápida" },
      { id: "has-dx", sigla: "HA", eyebrow: "Rastreio, medida, diagnóstico e risco", nome: "Hipertensão: diagnóstico" },
      { id: "has-trat", sigla: "HT", eyebrow: "Metas, remédios, crise, gestante e acompanhamento", nome: "Hipertensão: tratamento" },
      { id: "dm", sigla: "DM", eyebrow: "Rastreio, metas, tratamento e acompanhamento", nome: "Diabetes tipo 2" },
      { id: "complicacoes", sigla: "CO", eyebrow: "Rins, pés, nervos e olhos", nome: "Complicações do diabetes" },
      { id: "fontes", sigla: "FT", eyebrow: "Divergências, documentos e links", nome: "Fontes" }
    ],
    atalhos: [
      { rotulo: "Classificar PA", topico: "calc-pa" },
      { rotulo: "Crise hipertensiva", topico: "has-crise" },
      { rotulo: "Gestante", topico: "has-gestante" },
      { rotulo: "Glicemia / HbA1c", topico: "calc-glicemia" },
      { rotulo: "Pé diabético", topico: "calc-pe" },
      { rotulo: "Divergências", topico: "divergencias" }
    ]
  },
  {
    id: "prenatal",
    sigla: "PN",
    titulo: "Pré-natal (Rede Alyne)",
    subtitulo: "Captação, consultas, exames por trimestre, vacinas, suplementos, sinais de alerta e puerpério na APS — com ponte para os guias de sífilis, HIV, hepatites, hipertensão e diabetes na gestante",
    definicao: "pré-natal é o acompanhamento da gestante desde a descoberta da gravidez até o parto, para prevenir, descobrir cedo e tratar problemas da mãe e do bebê. A Rede Alyne (2024), que substituiu a Rede Cegonha, organiza esse cuidado no SUS para reduzir a mortalidade materna, sobretudo entre mulheres pretas e indígenas.",
    fonte: "Ministério da Saúde · Caderneta Brasileira da Gestante 2026 (1ª ed.) · Rede Alyne (Portaria GM/MS nº 5.350/2024) · Conitec, Relatório nº 728/2026 (AAS)",
    pdf: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-mulher/publicacoes/caderneta-brasileira-da-gestante.pdf",
    cor: "#c2416b",
    arquivos: ["guias/prenatal/topicos-1.js", "guias/prenatal/topicos-2.js"],
    preencher: [
      { titulo: "Preencher a ficha de Toxoplasmose gestacional e congênita", desc: "Notificações Compulsórias — APS: Ficha de Notificação/Conclusão do Sinan NET (não há ficha própria de toxoplasmose), preenchida no navegador. Os dados ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/toxoplasmose/" },
      { titulo: "Preencher a notificação de HTLV", desc: "Notificações Compulsórias — APS: gestante/parturiente/puérpera (Z22.6), criança exposta (Z20.8) e infecção pelo HTLV. Os dados ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/htlv/" }
    ],
    fichas: [
      { titulo: "Mapa de conduta rápida — Pré-natal na UBS (para imprimir)", desc: "Infográfico A4: captação, 1ª consulta, testes rápidos, retornos, sinais de alerta, parto e puerpério.", arquivo: "guias/prenatal/fichas/mapa-conduta-prenatal.pdf", tipo: "PDF", tamanho: "177 KB", origem: "Guia + Enfermagem · Caderneta da Gestante 2026" },
      { titulo: "Calendário do pré-natal (para imprimir)", desc: "Consultas, exames por trimestre e vacinas.", arquivo: "guias/prenatal/fichas/calendario-prenatal.pdf", tipo: "PDF", tamanho: "364 KB", origem: "Guia + Enfermagem · Caderneta da Gestante 2026" }
    ],
    links: [
      { titulo: "Caderneta Brasileira da Gestante (2026)", desc: "PDF oficial do Ministério da Saúde (9 MB).", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-mulher/publicacoes/caderneta-brasileira-da-gestante.pdf" },
      { titulo: "Rede Alyne — apresentação do MS ao CNS", desc: "Metas e mudanças no pré-natal.", url: "https://www.gov.br/conselho-nacional-de-saude/pt-br/reunioes-do-conselho/copy_of_resumos-executivos/2025/366a-reuniao-ordinaria/item-07/rede-alyne-mortalidade-materna_cns.pdf" },
      { titulo: "Conitec — AAS na pré-eclâmpsia", desc: "Relatório para a sociedade nº 728/2026.", url: "https://www.gov.br/conitec/pt-br/midias/relatorios/2026/sociedade/relatorio-para-sociedade-no-728-aas_prevencao_pre-eclampsia-gestantes-alto-risco-1.pdf/@@display-file/file" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográficos e calculadoras", nome: "Mapas de conduta rápida" },
      { id: "rede", sigla: "RA", eyebrow: "O que mudou em 2024", nome: "Rede Alyne" },
      { id: "consultas", sigla: "CO", eyebrow: "Roteiro, calendário, exames, vacinas e suplementos", nome: "Consultas" },
      { id: "risco", sigla: "RI", eyebrow: "Risco, sinais de alerta e puerpério", nome: "Risco e puerpério" },
      { id: "fontes", sigla: "FT", eyebrow: "Divergências, documentos e links", nome: "Fontes" }
    ],
    atalhos: [
      { rotulo: "IG e DPP", topico: "calc-ig" },
      { rotulo: "Exames", topico: "exames" },
      { rotulo: "Vacinas", topico: "vacinas" },
      { rotulo: "Teste rápido reagente", topico: "mapa-infeccoes" },
      { rotulo: "Sinais de alerta", topico: "sinais-alerta" },
      { rotulo: "Divergências", topico: "divergencias" }
    ]
  },
  {
    id: "colo-mama",
    sigla: "CM",
    titulo: "Rastreamento: colo do útero e mama",
    subtitulo: "Teste de DNA-HPV, citologia reflexa, mamografia por idade, BI-RADS, sinais de alerta e encaminhamento na APS: mapas de conduta rápida e calculadoras",
    definicao: "rastreamento é fazer um exame em quem não tem sintoma para achar o câncer ou a lesão que vem antes dele, quando o tratamento é mais simples. No colo do útero, o teste de DNA-HPV procura o vírus que causa quase todos os casos; na mama, a mamografia procura tumores pequenos, antes de virarem nódulo palpável.",
    fonte: "Ministério da Saúde · Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, Partes I (2025) e II (Portaria Conjunta SAES/SCTIE nº 105/2026) · Nota Técnica nº 626/2025 (mamografia) · Protocolo de Acesso em Oncologia 2026 · INCA",
    pdf: "https://www.gov.br/saude/pt-br/assuntos/pcdt/c/cancer-de-colo-do-utero-parte-II/@@download/file",
    cor: "#a0428c",
    arquivos: ["guias/colo-mama/topicos-1.js", "guias/colo-mama/topicos-2.js"],
    fichas: [
      { titulo: "Mapa de conduta rápida — Colo do útero (DNA-HPV) (para imprimir)", desc: "Quem rastrear, coleta, resultado do DNA-HPV, citologia reflexa, seguimento e quando parar.", arquivo: "guias/colo-mama/fichas/mapa-conduta-colo-utero.pdf", tipo: "PDF", tamanho: "164 KB", origem: "Guia + Enfermagem · Diretrizes do colo 2025/2026" },
      { titulo: "Mapa de conduta rápida — Mama (para imprimir)", desc: "Sinais de alerta, mamografia por idade, BI-RADS e alto risco.", arquivo: "guias/colo-mama/fichas/mapa-conduta-mama.pdf", tipo: "PDF", tamanho: "148 KB", origem: "Guia + Enfermagem · NT 626/2025 e Protocolo de Acesso 2026" }
    ],
    links: [
      { titulo: "Diretrizes do colo do útero — Parte II (2026)", desc: "PDF oficial (gov.br).", url: "https://www.gov.br/saude/pt-br/assuntos/pcdt/c/cancer-de-colo-do-utero-parte-II/@@download/file" },
      { titulo: "Protocolo de Acesso em Oncologia (MS, 2026)", desc: "BI-RADS, DNA-HPV e critérios de encaminhamento.", url: "https://www.gov.br/saude/pt-br/composicao/saes/agora-tem-especialistas/publicacoes/protocolo-de-acesso-as-ofertas-de-cuidados-integrados-em-oncologia.pdf" },
      { titulo: "INCA — Detecção precoce do câncer de mama", desc: "Atualizada em 30/09/2025.", url: "https://www.gov.br/inca/pt-br/assuntos/gestor-e-profissional-de-saude/controle-do-cancer-de-mama/acoes/deteccao-precoce" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográficos e calculadoras", nome: "Mapas de conduta rápida" },
      { id: "colo", sigla: "CO", eyebrow: "DNA-HPV, coleta, resultados e sintomas", nome: "Colo do útero" },
      { id: "mama", sigla: "MA", eyebrow: "Mamografia, sinais de alerta e alto risco", nome: "Mama" },
      { id: "fontes", sigla: "FT", eyebrow: "Divergências, documentos e links", nome: "Fontes" }
    ],
    atalhos: [
      { rotulo: "Quem rastrear", topico: "calc-rastreio" },
      { rotulo: "Resultado DNA-HPV", topico: "calc-hpv" },
      { rotulo: "BI-RADS", topico: "calc-birads" },
      { rotulo: "Sinais de alerta mama", topico: "mama-sinais" },
      { rotulo: "Sangramento", topico: "colo-sintomas" },
      { rotulo: "Divergências", topico: "divergencias" }
    ]
  },
  {
    id: "dengue",
    sigla: "DG",
    titulo: "Dengue",
    subtitulo: "Caso suspeito, classificação de risco (grupos A, B, C e D), hidratação, prova do laço, sinais de alarme, gestante, vacina e notificação na APS: mapa de conduta rápida e calculadoras",
    definicao: "dengue é uma doença causada por um vírus transmitido pela picada do mosquito Aedes aegypti. Começa com febre alta, dor no corpo, atrás dos olhos e nas juntas. O momento mais perigoso é quando a febre passa: o líquido do sangue pode vazar dos vasos e causar sangramento e choque. Beber bastante líquido e reconhecer os sinais de alarme salva vidas.",
    fonte: "Ministério da Saúde · Dengue: diagnóstico e manejo clínico — adulto e criança, 6ª edição (2024) · Fluxograma de classificação de risco e manejo · Notas Técnicas nº 4, 58 e 83/2026 (vacinas) · Portaria GM/MS nº 11.211/2026 (Lista Nacional de Notificação)",
    pdf: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/dengue/dengue-diagnostico-e-manejo-clinico-adulto-e-crianca/@@download/file",
    cor: "#6a4c93",
    notificacao: "Doença de notificação compulsória (Sinan): casos semanal, óbitos imediata (24 h)",
    arquivos: ["guias/dengue/topicos-1.js", "guias/dengue/topicos-2.js"],
    preencher: {
      titulo: "Preencher a ficha SINAN de Dengue e Chikungunya",
      desc: "Notificações Compulsórias — APS: notificação e dados clínicos (sinais de alarme e gravidade); a investigação fica com a vigilância. Os dados ficam só no seu aparelho.",
      url: "https://notifica-aps-vjt.vercel.app/dengue-chikungunya/"
    },
    fichas: [
      { titulo: "Mapa de conduta rápida — Dengue (para imprimir)", desc: "Caso suspeito, grupos A a D, hidratação, retorno, sinais de alarme, choque e medicamentos.", arquivo: "guias/dengue/fichas/mapa-conduta-dengue.pdf", tipo: "PDF", tamanho: "226 KB", origem: "Guia + Enfermagem · Manual de manejo clínico da dengue, 6ª ed. (MS, 2024)" },
      { titulo: "Ficha de investigação — Dengue e Chikungunya (Sinan)", desc: "Ficha oficial em branco (versão do portal Sinan, 2016), para notificar e investigar.", arquivo: "guias/dengue/fichas/ficha-sinan-dengue-chikungunya.pdf", tipo: "PDF", tamanho: "256 KB", origem: "Portal Sinan · Ministério da Saúde" },
      { titulo: "Instrucional de preenchimento — Dengue e Chikungunya", desc: "Como preencher cada campo da ficha.", arquivo: "guias/dengue/fichas/instrucional-sinan-dengue-chikungunya.pdf", tipo: "PDF", tamanho: "136 KB", origem: "Portal Sinan · Ministério da Saúde" }
    ],
    links: [
      { titulo: "Ficha Sinan Dengue/Chikungunya", desc: "Ficha de notificação/investigação (PDF, portal do Sinan).", url: "https://portalsinan.saude.gov.br/images/documentos/Agravos/Dengue/Ficha_DENGCHIK_FINAL.pdf" },
      { titulo: "Instrucional de preenchimento da ficha", desc: "Portal do Sinan.", url: "https://portalsinan.saude.gov.br/images/documentos/Agravos/Dengue/Instrucional_DENGUE_CHIK.pdf" },
      { titulo: "Dengue: diagnóstico e manejo clínico, 6ª ed. (2024)", desc: "Manual do Ministério da Saúde (gov.br).", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/dengue/dengue-diagnostico-e-manejo-clinico-adulto-e-crianca" },
      { titulo: "Fluxograma de manejo clínico da dengue", desc: "PDF oficial (gov.br).", url: "https://www.gov.br/saude/pt-br/composicao/svsa/coes/arboviroses/publicacoes/fluxograma-do-manejo-clinico-da-dengue.pdf/@@download/file" },
      { titulo: "Nota Técnica nº 4/2026 — vacina dengue 10 a 14 anos", desc: "Ampliação nacional da Qdenga.", url: "https://www.gov.br/saude/pt-br/vacinacao/notas-tecnicas/nota-tecnica-no-4-2026-cgici-dpni-svsa-ms" },
      { titulo: "Nota Técnica nº 83/2026 — recolhimento da vacina Butantan", desc: "23/07/2026.", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/notas-tecnicas/2026/nota-tecnica-no-83-2026-dpni-svsa-ms.pdf" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográfico e calculadoras", nome: "Mapas de conduta rápida" },
      { id: "clinica", sigla: "CL", eyebrow: "Suspeita, notificação, fases, diferencial e exames", nome: "Reconhecer" },
      { id: "manejo", sigla: "MJ", eyebrow: "Grupos A a D, medicamentos e gestante", nome: "Manejo" },
      { id: "prevencao", sigla: "PV", eyebrow: "Vacina, repelente e criadouros", nome: "Prevenção" },
      { id: "fontes", sigla: "FT", eyebrow: "Divergências, documentos e links", nome: "Fontes" }
    ],
    atalhos: [
      { rotulo: "Qual grupo?", topico: "calc-grupo" },
      { rotulo: "Hidratação", topico: "calc-hidratacao" },
      { rotulo: "Prova do laço", topico: "calc-laco" },
      { rotulo: "Sinais de alarme", topico: "fases" },
      { rotulo: "Notificação", topico: "caso-suspeito" },
      { rotulo: "Divergências", topico: "divergencias" }
    ]
  },
  {
    id: "tabagismo",
    sigla: "TA",
    titulo: "Tabagismo",
    subtitulo: "Abordagem breve (PAAPA), teste de Fagerström, aconselhamento estruturado, reposição de nicotina, bupropiona, casos especiais e cigarro eletrônico na APS: mapa de conduta rápida e calculadoras",
    definicao: "tabagismo é a dependência da nicotina, substância do cigarro (e também do cigarro eletrônico, do palheiro e do narguilé) que vicia o cérebro. Quando a pessoa fica sem fumar, sente irritação, ansiedade e muita vontade de fumar. É uma doença com tratamento no SUS: conversa em grupo ou individual e, quando precisa, adesivo, goma ou remédio.",
    fonte: "Ministério da Saúde · Protocolo Clínico e Diretrizes Terapêuticas do Tabagismo (Portaria Conjunta SAES/SCTIE nº 10/2020) · Portaria GM/MS nº 502/2023 (Programa Nacional de Controle do Tabagismo) · Anvisa RDC nº 855/2024 · INCA",
    pdf: "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt_tabagismo.pdf/@@download/file",
    cor: "#7a5c3e",
    arquivos: ["guias/tabagismo/topicos-1.js", "guias/tabagismo/topicos-2.js"],
    fichas: [
      { titulo: "Mapa de conduta rápida — Tabagismo (para imprimir)", desc: "PAAPA, quando usar medicamento, dose do adesivo, goma/pastilha, bupropiona e contraindicações.", arquivo: "guias/tabagismo/fichas/mapa-conduta-tabagismo.pdf", tipo: "PDF", tamanho: "240 KB", origem: "Guia + Enfermagem · PCDT do Tabagismo (MS, 2020)" }
    ],
    links: [
      { titulo: "PCDT do Tabagismo — completo (2020)", desc: "Portaria Conjunta nº 10/2020 (Conitec).", url: "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt_tabagismo.pdf/@@download/file" },
      { titulo: "PCDT do Tabagismo — resumido", desc: "4 páginas (Conitec).", url: "https://www.gov.br/conitec/pt-br/midias/protocolos/resumidos/20210113_pcdt_resumido_tabagismo.pdf" },
      { titulo: "Programa Nacional de Controle do Tabagismo", desc: "Portaria GM/MS nº 502/2023.", url: "https://www.gov.br/saude/pt-br/composicao/saes/legislacao/portaria-gm-ms-no-502-de-1o-de-junho-de-2023/view" }
    ],
    grupos: [
      { id: "mapas", sigla: "MR", eyebrow: "Infográfico e calculadoras", nome: "Mapas de conduta rápida" },
      { id: "abordagem", sigla: "AB", eyebrow: "PAAPA, diagnóstico e CID", nome: "Abordagem" },
      { id: "tratamento", sigla: "TR", eyebrow: "Sessões, medicamentos, casos especiais e vape", nome: "Tratamento" },
      { id: "fontes", sigla: "FT", eyebrow: "Divergências, documentos e links", nome: "Fontes" }
    ],
    atalhos: [
      { rotulo: "Fagerström", topico: "calc-fagerstrom" },
      { rotulo: "Qual tratamento?", topico: "calc-tratamento" },
      { rotulo: "Doses", topico: "medicamentos" },
      { rotulo: "Abordagem breve", topico: "abordagem-breve" },
      { rotulo: "Cigarro eletrônico", topico: "cigarro-eletronico" },
      { rotulo: "Divergências", topico: "divergencias" }
    ]
  }
];
