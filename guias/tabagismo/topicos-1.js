/* Tabagismo — mapa de conduta rápida e calculadoras
   Fonte principal: Protocolo Clínico e Diretrizes Terapêuticas do Tabagismo
   (Portaria Conjunta SAES/SCTIE/MS nº 10, de 16/04/2020). `pag` = página do PDF do PCDT. */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["tabagismo"] = (window.GUIA_TOPICOS["tabagismo"] || []).concat([
{
  id: "mapa-tabagismo", num: "01", titulo: "Mapa rápido: do “você fuma?” ao 12º mês", grupo: "mapas", pag: 36,
  fonte: "PCDT do Tabagismo (Portaria Conjunta nº 10/2020), itens 7.1, 7.2 e 7.5",
  resumo: "Perguntar em toda consulta → avaliar (cigarros/dia, 1º cigarro, Fagerström, motivação) → aconselhar → marcar a data → aconselhamento estruturado (4 sessões) ± medicamento (TRN combinada é a 1ª escolha) → acompanhar até 12 meses.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — tabagismo na UBS", intro: "Toda consulta é uma oportunidade: a abordagem breve leva <b>3 a 5 minutos</b>. Use as calculadoras de <a href=\"#/tabagismo/calc-fagerstrom\">Fagerström</a> e de <a href=\"#/tabagismo/calc-tratamento\">tratamento</a>.", etapas: [
      { tag: "Perguntar", cor: "diag", titulo: "Perguntar e avaliar", itens: [
        "<b>Você fuma?</b> Há quanto tempo? Quantos cigarros por dia? (Pergunte também sobre <b>cigarro eletrônico</b>, palheiro, narguilé.)",
        "<b>Quanto tempo depois de acordar</b> acende o 1º cigarro? (até 30 min = abstinência mais forte)",
        "Já tentou parar? O que ajudou e o que atrapalhou?",
        "<b>Teste de Fagerström</b> e doenças ligadas ao tabaco; registrar no prontuário (CID F17)"] },
      { tag: "Motivação", cor: "alerta", titulo: "Quer parar nos próximos 30 dias?", ramos: [
        { tipo: "nao-atb", rotulo: "Não", html: "Aconselhar com mensagem personalizada (idade, doenças, família), <b>sem julgamento</b>. Deixar a porta aberta e <b>abordar de novo no próximo contato</b>." },
        { tipo: "atb", rotulo: "Sim", html: "<b>Preparar</b>: marcar a <b>data de parada</b>, explicar os sintomas de abstinência, combinar estratégias para a fissura e encaminhar ao grupo/consulta de tratamento." }] },
      { tag: "Tratar", cor: "trat", titulo: "Aconselhamento estruturado para todos", itens: [
        "<b>4 sessões semanais</b> (de preferência em grupo) → <b>2 quinzenais</b> → <b>mensais até 1 ano</b>",
        "Só aconselhamento, sem remédio, se: <b>sem sintomas de abstinência</b>, <b>≤ 5 cigarros/dia</b>, 1º cigarro <b>1 h ou mais</b> após acordar, ou <b>Fagerström ≤ 4</b>",
        "Gestantes, nutrizes e menores de 18 anos: <b>só aconselhamento</b>"] },
      { tag: "Remédio", cor: "monit", titulo: "Medicamento (junto com o aconselhamento)", itens: [
        "<b>1ª escolha: TRN combinada</b> = adesivo (dose pelos cigarros/dia) + goma ou pastilha 2 mg na fissura",
        "Adesivo: 6–10 cig → <b>7 mg</b> · 11–19 → <b>14 mg</b> · 20 ou mais → <b>21 mg</b> (máximo 42 mg/dia)",
        "Opções: bupropiona isolada (<b>receita médica</b>, controle especial), TRN isolada, ou bupropiona + uma TRN",
        "<b>TRN só a partir do dia em que parar de fumar</b>: nunca junto com o cigarro"] },
      { tag: "Acompanhar", cor: "acomp", titulo: "Acompanhar até 12 meses", itens: [
        "Retorno na <b>fase inicial da abstinência</b>, quando a recaída é mais comum",
        "Registrar a situação em relação ao tabaco e o abandono do tratamento",
        "<b>Recaída não é fracasso</b>: acolher, valorizar o que deu certo e combinar nova tentativa",
        "ACS: busca ativa de quem abandonou e sensibilização de fumantes"] }
    ]}
  ]
},
{
  id: "calc-fagerstrom", num: "02", titulo: "Calculadora: teste de Fagerström", grupo: "mapas", pag: 8,
  fonte: "PCDT do Tabagismo (2020), Quadro 1",
  resumo: "Seis perguntas, 0 a 10 pontos: 0–2 muito baixa · 3–4 baixa · 5 média · 6–7 elevada · 8–10 muito elevada. Acima de 6, espere sintomas fortes de abstinência.",
  secoes: [
    { t: "tbfag", titulo: "Grau de dependência à nicotina", nota: "O teste não pega todas as situações: quem fuma mais à noite ou acorda para fumar, quem fuma em outros horários por causa da lei antifumo, e o fumante ocasional que fuma quando bebe (PCDT, item 3). Na pergunta 4, o PCDT escreve “menos de 10 / 11–20 / 21–30 / mais de 31”; aqui 10 cigarros conta 0 e 31 conta 3, como no teste original." }
  ]
},
{
  id: "calc-tratamento", num: "03", titulo: "Calculadora: qual tratamento e qual dose de adesivo?", grupo: "mapas", pag: 18,
  fonte: "PCDT do Tabagismo (2020), itens 6, 7.2.2, 7.5 e 7.7",
  resumo: "Informe cigarros/dia, tempo até o 1º cigarro, Fagerström e as contraindicações: o guia indica se cabe só aconselhamento ou medicamento, a dose inicial do adesivo, a goma/pastilha e se a bupropiona é opção.",
  secoes: [
    { t: "tbtrn", titulo: "Tratamento conforme o PCDT", nota: "Bupropiona exige <b>prescrição médica</b> e receita de controle especial (Portaria SVS nº 344/1998). A prescrição de TRN pelo enfermeiro depende do protocolo do seu município: confira antes de prescrever." }
  ]
}
]);
