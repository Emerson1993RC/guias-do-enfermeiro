/* Guia: Insulinoterapia na APS — Ministério da Saúde · CONASEMS, 2026.
   Tópicos 47–52: "Migração de insulinas humanas para análogas e monitoramento" (Módulo II, Disciplina 7),
   com trechos do PCDT do DM2 (Portaria SCTIE/MS nº 13/2026) e do PCDT do DM1 (Portaria Conjunta nº 17/2019). */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).insulinoterapia = (window.GUIA_TOPICOS.insulinoterapia || []).concat([
{
  id: "contexto-migracao", num: "47", titulo: "Por que o SUS está migrando para as insulinas análogas", grupo: "migracao", pag: 13,
  fonte: "Migração de insulinas humanas para análogas e monitoramento (MS/CONASEMS, 2026)",
  resumo: "Escassez global de insulina humana, pregões fracassados e poucos fabricantes. No SUS, mais de 90% da insulina distribuída ainda é humana; nos países da OCDE, as análogas dominam.",
  secoes: [
    { t: "box", v: "info", titulo: "A pergunta de fundo", html: "<p>Como garantir a continuidade do tratamento de quem usa insulina, com segurança clínica e abastecimento sustentável? A resposta do Ministério da Saúde foi a <b>migração gradual, segura e estruturada</b> das insulinas humanas para as análogas: incorporação, capacitação, projeto-piloto e só depois a ampliação nacional.</p>" },
    { t: "tabela", titulo: "Quadro 1 — Fatores que impulsionam a migração", head: ["Fator", "Impacto observado"], rows: [
      ["Escassez global de insulinas humanas", "Redução da oferta"],
      ["Pregões fracassados", "Dificuldade de aquisição"],
      ["Concentração de fabricantes", "Menor concorrência"],
      ["Incorporação de análogas para o DM2", "Necessidade de planejar a expansão"],
      ["Evolução tecnológica", "Novas alternativas terapêuticas"]
    ], nota: "Entre 2023 e 2024 houve pregões eletrônicos fracassados, menos fornecedores, apresentações descontinuadas e dependência crescente do mercado internacional." },
    { t: "tabela", titulo: "O cenário em números", head: ["Onde", "Situação"], rows: [
      ["Países da OCDE (2018, por volume)", "Análogas dominam: de 71% (Alemanha) a 96% (França). Insulina humana: Alemanha 29%, Reino Unido 19%, Canadá 17%, EUA 9%, Japão 8%, Austrália 7%, França 4%"],
      ["SUS (2023 a 2025)", "Insulina humana = 96%, 96% e 94% do volume distribuído; análogas = 4%, 4% e 6%"],
      ["Componente Básico", "NPH e regular para DM1 e DM2 desde 2000"],
      ["Componente Especializado", "Análoga de ação rápida para DM1 desde 2018; análoga de ação prolongada desde 2025"]
    ], nota: "Fontes: OMS (2021); CGAFB e CGCEAF/DAF/SCTIE/MS (2026)." },
    { t: "box", v: "diag", titulo: "Meta prevista pela CONITEC para o DM2", html: "<p>A recomendação de incorporação das análogas para o DM2 previu migração progressiva: <b>30% no 1º ano, 50% no 2º e 85% no 3º ano</b> de implementação.</p><p>A produção nacional da glargina vem de uma <b>Parceria para o Desenvolvimento Produtivo (PDP)</b> de Bio-Manguinhos/Fiocruz com um laboratório nacional e uma empresa da China (projeto executivo aprovado em fevereiro de 2025). Em julho de 2026 foi instituída a ENSCEIS, para reduzir a dependência externa de insumos e medicamentos.</p>" }
  ]
},
{
  id: "linha-tempo-migracao", num: "48", titulo: "Linha do tempo da migração e resultados do projeto-piloto", grupo: "migracao", pag: 19,
  fonte: "Migração de insulinas humanas para análogas e monitoramento (MS/CONASEMS, 2026)",
  resumo: "Incorporação em nov/2024, GT Insulina em out/2025, piloto (AP, DF, PB, PR) de mar a jun/2026 com 4.017 pessoas migradas (24,21% do público), nacionalização da glargina a partir de jul/2026.",
  secoes: [
    { t: "tabela", titulo: "Do papel à farmácia da UBS", head: ["Quando", "O que aconteceu"], rows: [
      ["Nov/2024", "Análogas incorporadas ao Componente Básico (CBAF) pelas Portarias SECTICS/MS nº 58 (ação rápida) e nº 59 (ação prolongada), de 28/11/2024"],
      ["Fev/2025", "Aprovado o Projeto Executivo da glargina (PDP Bio-Manguinhos/Fiocruz)"],
      ["Abr/2025", "Portaria GM/MS nº 6.685: o público elegível às análogas passa a ser definido por Notas Técnicas, que podem ser atualizadas"],
      ["Out/2025", "GT Insulina (Portaria GM/MS nº 8.171), com SCTIE, SAPS, SE/MS, CONASS, CONASEMS, CNS e SBD"],
      ["Nov/2025", "Consulta pública com fornecedores: a migração começaria pela análoga de ação prolongada (lacunas no mercado nacional de ação rápida)"],
      ["Dez/2025", "Convênio MS–CONASEMS: oficinas macrorregionais e capacitação autoinstrucional em insulinoterapia"],
      ["Jan/2026", "Relatório final do GT: migração gradual NPH → glargina, começando por projeto-piloto"],
      ["Fev/2026", "Capacitação das equipes dos estados-piloto"],
      ["Mar/2026", "Início do piloto no Amapá, Distrito Federal, Paraíba e Paraná: 2 a 17 anos com DM1 e 80 anos ou mais com DM1 ou DM2"],
      ["Abr–Mai/2026", "Monitoramento do piloto, gargalos e pontos de controle"],
      ["Jun/2026", "Fim do piloto: cerca de 24,21% do público-alvo migrado"],
      ["Jul/2026", "Nacionalização: glargina distribuída aos estados para 2 a &lt; 18 anos com DM1 e 70 anos ou mais com DM1 ou DM2; plano nacional de comunicação"],
      ["21/05/2026", "Pregão da análoga de ação rápida para o CBAF; ata assinada e disponibilização na APS em análise pelo MS"]
    ] },
    { t: "tabela", titulo: "Figura 3 — Pessoas migradas no projeto-piloto (mar a jun/2026)", head: ["UF", "2 a &lt; 18 anos", "80 anos ou mais", "% do público estimado"], rows: [
      ["Paraíba", "68", "1.528", "45,65%"],
      ["Amapá", "20", "40", "21,82%"],
      ["Paraná", "104", "1.953", "19,47%"],
      ["Distrito Federal", "40", "264", "17,46%"],
      ["<b>Total</b>", "<b>232</b>", "<b>3.785</b>", "<b>24,21% (4.017 pessoas)</b>"]
    ], nota: "Percentual = pessoas migradas ÷ pessoas estimadas. Fonte: CGAFB/DAF/SCTIE/MS (2026)." },
    { t: "box", v: "info", titulo: "O que o piloto mostrou", html: "<p>Viabilidade operacional, consumo real da glargina, aceitação pelas equipes e ajustes necessários na dispensação e no acompanhamento clínico — base para ampliar o público em âmbito nacional.</p>" }
  ]
},
{
  id: "criterios-migracao", num: "49", titulo: "Quem migra: critérios do piloto e da estratégia nacional", grupo: "migracao", pag: 30,
  fonte: "Migração de insulinas humanas para análogas e monitoramento (MS/CONASEMS, 2026), conforme Nota Técnica Conjunta nº 169/2026",
  resumo: "Quem pode migrar para a glargina hoje (NT 169/2026): 2 a < 18 anos com DM1 e 70 anos ou mais com DM1 ou DM2. Exige prescrição válida, avaliação clínica individual e acompanhamento na APS. Nunca troca automática.",
  secoes: [
    { t: "tabela", titulo: "Quadro 2 — Qual análoga substitui qual humana", head: ["Insulina humana", "Análoga que pode substituí-la"], rows: [
      ["NPH (basal)", "Análoga de ação prolongada (IAAP) — ex.: glargina"],
      ["Regular (bolus)", "Análoga de ação rápida (IAAR) — ex.: asparte, lispro, glulisina"]
    ], nota: "Humanas: estrutura idêntica à insulina do corpo (DNA recombinante). Análogas: cadeia de aminoácidos modificada para mudar o tempo de ação. IAAP: efeito contínuo, sem pico. IAAR: início mais rápido e duração curta, mais flexível no horário. Todas por via subcutânea." },
    { t: "duas", titulo: "Público elegível à glargina", a: { tipo: "talvez", rotulo: "Projeto-piloto (mar–jun/2026: AP, DF, PB, PR)", passos: ["Crianças e adolescentes de <b>2 a 17 anos</b> com DM1;", "Pessoas com <b>80 anos ou mais</b> com DM1 ou DM2."] }, b: { tipo: "atb", rotulo: "Estratégia nacional (Nota Técnica Conjunta nº 169/2026)", passos: ["Crianças e adolescentes com <b>2 anos ou mais e menos de 18 anos</b> com DM1;", "Pessoas com <b>70 anos ou mais</b> com DM1 ou DM2."] } },
    { t: "lista", titulo: "Por que esses grupos", itens: ["Maior risco de hipoglicemia.", "Maior vulnerabilidade clínica.", "Necessidade de esquemas mais estáveis.", "Maior benefício potencial em segurança do tratamento."] },
    { t: "box", v: "alerta", titulo: "Critérios assistenciais obrigatórios", html: "<ul><li>Prescrição válida;</li><li>Avaliação clínica individualizada;</li><li>Observância dos fluxos assistenciais locais;</li><li>Acompanhamento pela Atenção Primária à Saúde;</li><li>Implementação gradual da estratégia.</li></ul><p><b>A transição não é automática:</b> estar na faixa etária não substitui a avaliação clínica do profissional nem o acompanhamento longitudinal.</p>" },
    { t: "box", v: "info", titulo: "Situações especiais", html: "<p><b>Novos diagnósticos</b> também são elegíveis. Quem <b>completa 18 anos</b> durante a implementação pode permanecer no esquema já definido. Pessoas acompanhadas pelo <b>CEAF</b> (Componente Especializado) permanecem nesse componente, conforme as regras vigentes.</p><p>Conversão de dose e passo a passo da troca: ver o tópico 15 (Transição da NPH para a glargina) e o tópico 50.</p>" }
  ]
},
{
  id: "acompanhamento-migracao", num: "50", titulo: "Depois da troca: acompanhamento e ajuste da dose", grupo: "migracao", pag: 41,
  fonte: "Migração de insulinas humanas para análogas e monitoramento (MS/CONASEMS, 2026) e PCDT do DM2 (Portaria SCTIE/MS nº 13/2026)",
  resumo: "Monitorar de perto nas primeiras semanas: hipo e hiperglicemias, técnica, adesão e dificuldades. NPH 1x/dia → glargina 1:1; NPH 2x/dia ou mais → dose total −20%, 1x/dia. Titular como a NPH, a cada 3 dias.",
  secoes: [
    { t: "box", v: "info", titulo: "Trocar a insulina não garante a meta", html: "<p>A glargina tem ação mais estável que a NPH, mas a resposta varia com idade, peso, alimentação, atividade física, comorbidades e adesão. A transição deve ser <b>gradual, individualizada e monitorada, sobretudo nas primeiras semanas</b>, com a APS no centro do acompanhamento.</p>" },
    { t: "lista", titulo: "O que avaliar a cada contato após a troca", itens: [
      "Adaptação ao novo esquema.",
      "Ocorrência de <b>hipoglicemias</b> (inclusive noturnas).",
      "Episódios de <b>hiperglicemia</b>.",
      "Necessidade de ajuste da dose.",
      "Adesão ao tratamento.",
      "Técnica de aplicação da insulina (caneta, agulha, rodízio).",
      "Dificuldades da pessoa ou do cuidador."
    ] },
    { t: "tabela", titulo: "Troca e titulação da análoga de ação prolongada (PCDT do DM2)", head: ["Situação", "Conduta"], rows: [
      ["NPH 1 vez ao dia", "Glargina na <b>mesma dose (1 U : 1 U)</b>"],
      ["NPH 2 ou mais vezes ao dia", "<b>Somar as doses e reduzir 20%</b>; glargina 1 vez ao dia, de manhã ou à noite"],
      ["Titulação", "Como a NPH: ajustar pela glicemia de jejum <b>a cada 3 dias</b>, com a pessoa treinada, até a meta. No DM2, em geral não precisa de 2ª dose"],
      ["Horário — glargina 100 U/mL", "<b>Manter o horário da aplicação constante</b>"],
      ["Horário — glargina 300 U/mL", "Flexibilidade de 3 horas a mais ou a menos"],
      ["Horário — degludeca", "Flexibilidade de 8 horas a mais ou a menos; ajuste geralmente semanal"],
      ["Hiperglicemia pós-prandial com basal ajustada", "Associar insulina regular ou análoga de ação rápida antes das refeições"],
      ["Troca regular → análoga de ação rápida", "<b>1 U : 1 U</b>; asparte, lispro e glulisina são intercambiáveis 1:1. Regular 30 min antes da refeição; análoga de 15 min antes a imediatamente antes"]
    ], nota: "Glargina é a escolha para hipoglicemias noturnas e graves; degludeca é opção para quem continua com hipoglicemias usando glargina. Ver também o tópico 19 (sinais de excesso de insulina basal) e o 27 (calculadoras)." },
    { t: "box", v: "alerta", titulo: "Sinal de alerta na madrugada", html: "<p>Avaliar a excursão glicêmica noturna (antes de dormir, madrugada e ao acordar). Pelo PCDT do DM2, uma <b>queda maior que 60 mg/dL</b> nesse período indica risco aumentado de hipoglicemia noturna. (O Módulo II usa &gt; 50 mg/dL em adolescentes e adultos e &gt; 30 mg/dL em crianças como sinal para reduzir a basal — tópico 46.)</p>" },
    { t: "box", v: "info", titulo: "Onde aprofundar", html: "<p>Metas, exames, acompanhamento farmacoterapêutico e ajuste clínico serão detalhados nas Disciplinas 11 (cuidado farmacêutico), 12 (atuação do enfermeiro) e 13 (atualização para prescritores).</p>" }
  ]
},
{
  id: "incorporacao-conitec", num: "51", titulo: "Como uma tecnologia entra no SUS (CONITEC)", grupo: "migracao", pag: 48,
  fonte: "Migração de insulinas humanas para análogas e monitoramento (MS/CONASEMS, 2026)",
  resumo: "Avaliação de Tecnologias em Saúde pela CONITEC (Lei 12.401/2011, Decreto 7.646/2011); decisão final da SCTIE. Análogas: rápida para DM1 em 2017, prolongada para DM1 em 2019, ambas para DM2 em 2024.",
  secoes: [
    { t: "box", v: "info", titulo: "O fluxo", html: "<p>A incorporação de medicamentos, produtos e procedimentos se baseia na <b>Avaliação de Tecnologias em Saúde (ATS)</b>: eficácia, segurança, efetividade, impacto orçamentário e custo-efetividade. Marco legal: <b>Lei nº 12.401/2011</b> (altera a Lei 8.080/1990) e <b>Decreto nº 7.646/2011</b>.</p><p>A <b>CONITEC</b> analisa e emite o relatório de recomendação; a <b>decisão final</b> é do secretário da SCTIE/MS. Incorporar não encerra o ciclo: em seguida vêm a elaboração ou atualização das diretrizes clínicas.</p>" },
    { t: "tabela", titulo: "Quadro 3 — Histórico de incorporações para diabetes", head: ["Ano", "Tecnologia", "Decisão do MS", "Tipo", "Indicação"], rows: [
      ["2014", "Insulinas análogas", "Não incorporar", "Medicamento", "DM1"],
      ["2014", "Insulinas análogas", "Não incorporar", "Medicamento", "DM2"],
      ["2017", "Caneta para insulina humana NPH e análogas de ação rápida", "<b>Incorporar</b>", "Produto", "DM"],
      ["2017", "Análogas de ação rápida", "<b>Incorporar</b>", "Medicamento", "DM1"],
      ["2018", "Infusão contínua de insulina", "Não incorporar", "Produto", "DM1 em segunda linha"],
      ["2019", "Análogas de ação prolongada", "<b>Incorporar</b>", "Medicamento", "DM1"],
      ["2019", "Análogas de ação prolongada", "Não incorporar", "Medicamento", "DM2"],
      ["2022", "Análogas de ação prolongada", "Não alterar", "Medicamento", "DM1"],
      ["2024", "Análogas de ação prolongada", "<b>Incorporar</b>", "Medicamento", "DM2"],
      ["2024", "Análogas de ação rápida", "<b>Incorporar</b>", "Medicamento", "DM2"]
    ] },
    { t: "tabela", titulo: "Tipos de diretriz do Ministério da Saúde", head: ["Documento", "Para que serve", "Exemplo"], rows: [
      ["<b>PCDT</b> — Protocolo Clínico e Diretrizes Terapêuticas", "Diagnóstico, tratamento com as tecnologias incorporadas ao SUS, monitoramento e organização do cuidado", "PCDT do DM1 e do DM2"],
      ["<b>DDT</b> — Diretrizes Diagnósticas e Terapêuticas", "Oncologia; não se restringem ao incorporado, por causa do financiamento diferenciado", "Carcinoma hepatocelular no adulto"],
      ["<b>Protocolo de Uso</b>", "Limites de uso de uma tecnologia específica em uma doença", "Isotretinoína na acne grave"],
      ["<b>Diretrizes Nacionais/Brasileiras</b>", "Boas práticas amplas, para a rede pública e a privada", "Intoxicações por agrotóxicos"]
    ], nota: "O MS também publica guias, cartilhas, Cadernos de Atenção Básica e manuais de vigilância." },
    { t: "links", titulo: "Fonte oficial", itens: [
      { titulo: "Fluxo de incorporação de tecnologias no SUS — CONITEC", desc: "Etapas da solicitação à decisão.", url: "https://www.gov.br/conitec/pt-br/assuntos/fluxo-de-incorporacao-de-tecnologias-no-sus" },
      { titulo: "Decreto nº 7.646/2011", desc: "CONITEC e processo administrativo de incorporação.", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/decreto/d7646.htm" }
    ] }
  ]
},
{
  id: "pcdt-diabetes", num: "52", titulo: "PCDT do DM1, PCDT do DM2, Linha de Cuidado e Notas Técnicas", grupo: "migracao", pag: 55,
  fonte: "Migração de insulinas humanas para análogas e monitoramento (MS/CONASEMS, 2026); PCDT DM1 (Portaria Conjunta nº 17/2019); PCDT DM2 (Portaria SCTIE/MS nº 13/2026)",
  resumo: "PCDT orienta diagnóstico, metas, medicamentos e insulinização; a Linha de Cuidado organiza o percurso na rede; as Notas Técnicas definem quem recebe as análogas e podem mudar. PCDTs completos para baixar.",
  secoes: [
    { t: "tabela", titulo: "Quem orienta o quê", head: ["Documento", "O que traz"], rows: [
      ["<b>PCDT do Diabete Melito Tipo 1</b> (Portaria Conjunta SAES/SCTIE nº 17/2019)", "Diagnóstico, insulinoterapia, monitoramento glicêmico, manejo das complicações e critérios para as tecnologias do SUS (inclusive análogas no CEAF)"],
      ["<b>PCDT do Diabete Melito Tipo 2</b> (Portaria SCTIE/MS nº 13/2026)", "Tratamento não medicamentoso e medicamentoso, critérios de insulinização, análogas no DM2, metas e acompanhamento"],
      ["<b>Linha de Cuidado do DM2 no Adulto</b>", "Percurso assistencial e papel de cada ponto da Rede de Atenção, com a APS coordenando o cuidado"],
      ["<b>Notas Técnicas</b> (ex.: Nota Técnica Conjunta nº 169/2026)", "Elegibilidade, dispensação, monitoramento e organização da migração. Pela Portaria GM/MS nº 6.685/2025, o público das análogas é definido por Notas Técnicas, <b>que podem ser atualizadas</b>"]
    ] },
    { t: "box", v: "alerta", titulo: "Atenção às atualizações", html: "<p>Novas ampliações de público e ajustes de critério podem sair a qualquer momento por Nota Técnica. Antes de orientar a troca, confira a versão vigente com a Assistência Farmacêutica do município.</p>" },
    { t: "fichas", titulo: "PCDTs completos para baixar (uso offline)", guia: "insulinoterapia", so: ["pcdt-diabete-melito-tipo-1.pdf", "pcdt-diabete-melito-tipo-2-2026.pdf"] },
    { t: "links", titulo: "Acesse na fonte oficial", itens: [
      { titulo: "PCDT do Diabete Melito Tipo 1", desc: "Página do Ministério da Saúde.", url: "https://www.gov.br/saude/pt-br/assuntos/pcdt/d/diabete-melito-tipo-1/view" },
      { titulo: "PCDT do Diabete Melito Tipo 2 (2026)", desc: "CONITEC — protocolo atualizado.", url: "https://www.gov.br/conitec/pt-br/midias/protocolos/2026/pcdt-diabete-melito-tipo-2" },
      { titulo: "Portaria SCTIE/MS nº 13/2026", desc: "Atualiza o PCDT do DM2.", url: "https://www.gov.br/conitec/pt-br/midias/relatorios/portaria/2026/portaria-sctie-ms-no-13-de-21-de-fevereiro-de-2026" },
      { titulo: "Linha de Cuidado — DM2 no adulto", desc: "Portal Linhas de Cuidado do Ministério da Saúde.", url: "https://linhasdecuidado.saude.gov.br/portal/diabetes-mellitus-tipo-2-(DM2)-no-adulto/" },
      { titulo: "Relatório do GT Insulina (2026)", desc: "Proposta de migração das insulinas humanas para análogas.", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/relatorios/2026/relatorio-grupo-de-trabalho-insulina.pdf" }
    ] }
  ]
}
]);
