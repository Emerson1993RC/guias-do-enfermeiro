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
    fonte: "SESA-CE (Nota Técnica Mpox 2026) · Ministério da Saúde (e-SUS Sinan) · Lacen-CE",
    pdf: "guias/mpox/nota-tecnica-mpox-sesa-ce-2026.pdf",
    cor: "#c0392b",
    notificacao: "Notificação compulsória imediata (e-SUS Sinan em até 24 h)",
    arquivos: ["guias/mpox/topicos-1.js"],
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
    fonte: "Ministério da Saúde · PCDT IST 2022 · Nota Técnica nº 14/2023-DATHI/SVSA/MS",
    pdf: "guias/sifilis/pcdt-ist-2022.pdf",
    cor: "#b0306a",
    notificacao: "Notificação compulsória (Sinan): sífilis adquirida, em gestante e congênita",
    preencher: [
      { titulo: "Preencher a ficha SINAN de Sífilis em gestante", desc: "Notificações Compulsórias — APS: preenche a ficha oficial no navegador e gera o PDF pronto. Os dados da paciente ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/sifilis-gestante/" },
      { titulo: "Preencher a ficha SINAN de Sífilis adquirida", desc: "Notificações Compulsórias — APS: mesma ficha oficial do Sinan, preenchida no navegador e baixada em PDF.", url: "https://notifica-aps-vjt.vercel.app/sifilis-adquirida/" }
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
    subtitulo: "Atendimento antirrábico: classificação da exposição, observação do animal, vacina, soro e reexposição",
    fonte: "Ministério da Saúde · Nota Técnica nº 8/2022-CGZV/DEIDT/SVS/MS e Nota Técnica Conjunta nº 35/2026",
    pdf: "guias/raiva/nota-tecnica-8-2022-profilaxia-raiva.pdf",
    cor: "#b7791f",
    notificacao: "Atendimento antirrábico humano: notificar no Sinan (CID W64)",
    fichas: [
      { titulo: "Ficha de Investigação — Atendimento Antirrábico Humano (Sinan)", desc: "Ficha do Sinan para todo atendimento por exposição a animal potencialmente transmissor da raiva.", arquivo: "guias/raiva/fichas/ficha-sinan-atendimento-antirrabico.pdf", tipo: "PDF", tamanho: "22 KB", origem: "Ministério da Saúde" },
      { titulo: "Nota Técnica Conjunta nº 35/2026 — soro antirrábico (VINRAB) e indicações", desc: "Novo soro equino na rede e reforço das indicações de soro, reexposição e situações especiais.", arquivo: "guias/raiva/fichas/nota-tecnica-conjunta-35-2026-soro-antirrabico.pdf", tipo: "PDF", tamanho: "167 KB", origem: "Ministério da Saúde" }
    ],
    preencher: { titulo: "Preencher a ficha de Atendimento Antirrábico Humano", desc: "Notificações Compulsórias — APS: preenche a ficha oficial no navegador e gera o PDF pronto. Os dados do paciente ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/anti-rabico/" },
    links: [
      { titulo: "Nota Técnica nº 8/2022 — protocolo de profilaxia pré, pós e reexposição", desc: "Documento base do esquema atual (Ministério da Saúde).", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/notas-tecnicas/2022/copy_of_nota-tecnica-n-8_2022-cgzv_deidt_svs_ms.pdf/view" },
      { titulo: "Nota Técnica nº 134/2022 — soro em período de escassez", desc: "Uso do SAR e da IGHAR quando faltam imunobiológicos.", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/notas-tecnicas/2022/nota-tecnica-no-134-2022-cgzv-deidt-svs-ms" },
      { titulo: "Portal Sinan — fichas por doença e agravo", desc: "Ficha de atendimento antirrábico humano e instruções de preenchimento.", url: "https://portalsinan.saude.gov.br/doencas-e-agravos" }
    ],
    arquivos: ["guias/raiva/topicos-1.js"],
    grupos: [
      { id: "exposicao", sigla: "EX", eyebrow: "Acidente e animal", nome: "Avaliação da exposição" },
      { id: "profilaxia", sigla: "PX", eyebrow: "Vacina e soro", nome: "Profilaxia pós-exposição" },
      { id: "situacoes", sigla: "SE", eyebrow: "Reexposição e casos especiais", nome: "Situações especiais" },
      { id: "notificacao", sigla: "NT", eyebrow: "Sinan e SI-PNI", nome: "Notificação" },
      { id: "utilitarios", sigla: "UC", eyebrow: "Apoio à decisão", nome: "Utilitários clínicos" }
    ],
    atalhos: [
      { rotulo: "Calculadora de conduta", topico: "calc-conduta" },
      { rotulo: "Quadro do MS", topico: "quadro-conduta" },
      { rotulo: "Reexposição", topico: "reexposicao" },
      { rotulo: "Soro", topico: "soro" }
    ]
  }
];
