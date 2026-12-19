/* Rastreamento do câncer do colo do útero e de mama — mapas e calculadoras
   Fontes: Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero — Parte I (DNA-HPV;
   Portaria Conjunta SAES/SECTICS nº 13/2025; Relatório Conitec nº 977/2025) e Parte II (Portaria Conjunta
   SAES/SCTIE nº 105/2026); Protocolo de Acesso às Ofertas de Cuidados Integrados na Atenção Especializada
   em Oncologia (MS, 2026); Nota Técnica nº 626/2025-CGCAN/DECAN/SAES/MS (mamografia); Diretrizes para a
   Detecção Precoce do Câncer de Mama no Brasil (INCA, 2015). `pag` = página do Protocolo de Acesso 2026. */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["colo-mama"] = (window.GUIA_TOPICOS["colo-mama"] || []).concat([
{
  id: "mapa-colo", num: "01", titulo: "Mapa rápido: rastreamento do colo do útero com DNA-HPV", grupo: "mapas", pag: 13,
  fonte: "Diretrizes de Rastreamento do Câncer do Colo do Útero, Parte I (2025) — Figura 1 e Recomendações 1 a 25 · Protocolo de Acesso em Oncologia (MS, 2026), Quadros 3 a 5",
  resumo: "25 a 64 anos, teste de DNA-HPV a cada 5 anos. Negativo → 5 anos. HPV 16/18 → colposcopia. Outros tipos → citologia reflexa: alterada ou insatisfatória → colposcopia; negativa → repetir DNA-HPV em 12 meses.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — colo do útero na UBS", intro: "Onde o município já usa o teste de DNA-HPV. Sem o teste, siga a <a href=\"#/colo-mama/colo-transicao\">citologia de transição</a>. Use a <a href=\"#/colo-mama/calc-rastreio\">calculadora de quem rastrear</a> e a de <a href=\"#/colo-mama/calc-hpv\">resultado do DNA-HPV</a>.", etapas: [
      { tag: "Quem", cor: "diag", titulo: "População-alvo", itens: [
        "Pessoas com colo do útero de <b>25 a 64 anos</b> que já tiveram atividade sexual, <b>vacinadas ou não</b> contra HPV",
        "<b>Antes dos 25 anos: não rastrear</b> (se feito por engano, desconsiderar o resultado e orientar)",
        "<b>HIV e imunossupressão: começar após o início da vida sexual</b>, intervalo de 3 anos e sem idade para parar",
        "Prioridade na convocação: <b>30–49 anos com exame atrasado (&gt; 36 meses) ou nunca feito</b>"] },
      { tag: "Coletar", cor: "trat", titulo: "Teste de DNA-HPV oncogênico", itens: [
        "Coleta por <b>enfermeiro(a) ou médico(a)</b>, nos mesmos locais da citologia (ecto e endocérvice); <b>autocoleta</b> em situações específicas",
        "<b>Não fazer citologia junto</b> (sem coteste)",
        "Aconselhar antes: é rastreio; HPV positivo <b>não significa câncer</b>",
        "Gestante com exame em atraso pode coletar no pré-natal, em qualquer IG"] },
      { tag: "Resultado", cor: "alerta", titulo: "O que fazer com o DNA-HPV", ramos: [
        { tipo: "nao-atb", rotulo: "Não detectado", html: "<b>Repetir em 5 anos</b>." },
        { tipo: "atb", rotulo: "HPV 16 e/ou 18", html: "<b>Colposcopia</b> direto." },
        { tipo: "talvez", rotulo: "Outros tipos oncogênicos", html: "<b>Citologia reflexa</b> na mesma amostra (autocoleta: nova coleta pelo profissional). Alterada (ASC-US ou pior) ou insatisfatória → <b>colposcopia</b>. Negativa → <b>DNA-HPV em 12 meses</b>." }] },
      { tag: "Seguir", cor: "monit", titulo: "Depois da citologia reflexa negativa", itens: [
        "DNA-HPV em 12 meses <b>negativo → volta para 5 anos</b>",
        "Positivo para <b>16/18 → colposcopia</b>",
        "Positivo para outros tipos com reflexa negativa → <b>repetir em mais 12 meses</b>; positivo de novo (24 meses) → <b>colposcopia</b>, qualquer que seja a citologia",
        "Resultado <b>inválido</b> → nova coleta pelo profissional"] },
      { tag: "Parar", cor: "acomp", titulo: "Quando encerrar", itens: [
        "Último teste <b>negativo após os 60 anos</b> (Recomendação 12) — o Protocolo de Acesso 2026 fala em <b>64 anos</b>; ver <a href=\"#/colo-mama/divergencias\">divergências</a>",
        "Mais de 60 anos <b>sem teste prévio</b>: fazer um; negativo → encerrar",
        "Tratou NIC 2/3 ou AIS: manter <b>até 25 anos após o tratamento</b>",
        "Histerectomia total por doença benigna, com exames anteriores normais: pode sair do rastreamento"] },
      { tag: "Sintoma", cor: "alerta", titulo: "Não é rastreamento", itens: [
        "Sangramento pós-coito, intermenstrual, pós-menopausa ou colo suspeito: <b>examinar com espéculo</b> e seguir a <a href=\"#/colo-mama/colo-sintomas\">investigação</a>",
        "<b>Suspeita clínica de câncer</b> (úlcera, lesão vegetante, necrose, sangramento intenso): <b>especialista em até 2 semanas</b>"] }
    ]}
  ]
},
{
  id: "mapa-mama", num: "02", titulo: "Mapa rápido: mama — rastreamento e sinais de alerta", grupo: "mapas", pag: 8,
  fonte: "Nota Técnica nº 626/2025-CGCAN/DECAN/SAES/MS · Protocolo de Acesso em Oncologia (MS, 2026), Quadro 2 e critérios de encaminhamento · INCA, Detecção precoce (atualizado em 30/09/2025)",
  resumo: "50 a 74 anos: mamografia a cada 2 anos. 40 a 49: sob demanda, com decisão compartilhada. Acima de 74: individualizar. Sinal de alerta em qualquer idade → avaliação diagnóstica (não é rastreamento).",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — mama na UBS", intro: "Use a <a href=\"#/colo-mama/calc-birads\">calculadora do BI-RADS</a>.", etapas: [
      { tag: "Primeiro", cor: "alerta", titulo: "Tem sinal ou sintoma?", itens: [
        "Nódulo endurecido, fixo ou que cresce (qualquer idade adulta); <b>qualquer nódulo acima de 50 anos</b>; nódulo que persiste mais de 1 ciclo acima de 30 anos",
        "Descarga papilar <b>sanguinolenta unilateral</b>; lesão eczematosa que não melhora; <b>pele em casca de laranja</b>, retração da pele ou mudança do mamilo",
        "Linfonodo axilar; homem com nódulo unilateral; mastite que não melhora com antibiótico",
        "<b>Sim → encaminhar para avaliação diagnóstica</b> (mamografia diagnóstica/US e especialista), com prioridade — <a href=\"#/colo-mama/mama-sinais\">critérios</a>"] },
      { tag: "Sem sintoma", cor: "diag", titulo: "Rastreamento por idade", ramos: [
        { tipo: "nao-atb", rotulo: "&lt; 40 anos", html: "Não rastrear (risco padrão). Orientar a conhecer as próprias mamas." },
        { tipo: "talvez", rotulo: "40 a 49 anos", html: "<b>Sob demanda</b>: explicar benefícios e danos (falso-positivo, sobrediagnóstico) e decidir junto. Sem periodicidade fixa." },
        { tipo: "atb", rotulo: "50 a 74 anos", html: "<b>Mamografia bilateral a cada 2 anos</b>, com convocação ativa." },
        { tipo: "talvez", rotulo: "&gt; 74 anos", html: "Individualizar: comorbidades e expectativa de vida." }] },
      { tag: "Laudo", cor: "trat", titulo: "BI-RADS da mamografia", itens: [
        "<b>1 ou 2</b>: rotina",
        "<b>3</b>: controle semestral no 1º ano e anual no 2º e 3º",
        "<b>4 ou 5</b>: <b>biópsia</b> — encaminhar à avaliação diagnóstica",
        "<b>0 (incompleto)</b>: complementar (incidências, US) e reclassificar"] },
      { tag: "Alto risco", cor: "monit", titulo: "Acompanhamento individualizado", itens: [
        "Mutação BRCA1/2 e outras (PALB2, CHEK2, TP53, PTEN…), radioterapia no tórax antes dos 36 anos",
        "Sem estratégia de rastreamento comprovada: <b>acompanhamento com especialista</b> — <a href=\"#/colo-mama/mama-alto-risco\">detalhes</a>"] }
    ]}
  ]
},
{
  id: "calc-rastreio", num: "03", titulo: "Calculadora: o que rastrear nesta pessoa", grupo: "mapas", pag: 13,
  fonte: "Diretrizes do colo do útero, Parte I (2025) · Nota Técnica nº 626/2025 (mamografia)",
  resumo: "Informe idade e situações especiais: o guia diz se deve fazer DNA-HPV e/ou mamografia agora e com que intervalo.",
  secoes: [
    { t: "ccrast", titulo: "Quem, quando e com que intervalo", nota: "Para pessoas sem sintomas. Com sinal ou sintoma, não é rastreamento: veja <a href=\"#/colo-mama/colo-sintomas\">colo</a> e <a href=\"#/colo-mama/mama-sinais\">mama</a>. Inclui homens trans e pessoas não binárias com colo do útero ou mamas." }
  ]
},
{
  id: "calc-hpv", num: "04", titulo: "Calculadora: resultado do DNA-HPV e da citologia reflexa", grupo: "mapas", pag: 14,
  fonte: "Protocolo de Acesso em Oncologia (MS, 2026), Quadros 4 e 5 · Diretrizes do colo do útero, Parte I, Recomendações 18 a 25, 39 e 40",
  resumo: "Não detectado → 5 anos (3 anos se HIV/imunossupressão). 16/18 → colposcopia. Outros tipos → citologia reflexa; qualquer alteração ou insatisfatória → colposcopia; negativa → 12 meses.",
  secoes: [
    { t: "cchpv", titulo: "Conduta pelo resultado" }
  ]
},
{
  id: "calc-birads", num: "05", titulo: "Calculadora: BI-RADS da mamografia", grupo: "mapas", pag: 9,
  fonte: "Protocolo de Acesso em Oncologia (MS, 2026), Quadro 2 (Parâmetros técnicos para detecção precoce do câncer de mama, INCA 2022)",
  resumo: "1–2: rotina · 3: controle por 3 anos (6 em 6 meses no 1º ano) · 4–5: biópsia · 6: tratar · 0: complementar e reclassificar.",
  secoes: [
    { t: "ccbirads", titulo: "Conduta pelo BI-RADS" },
    { t: "tabela", titulo: "Quadro 2 — Conduta por categoria BI-RADS®", head: ["Categoria", "Achado", "Conduta"], rows: [
      ["<b>0</b> — incompleta", "Precisa de avaliação adicional", "Complementar (incidências, US) e reclassificar"],
      ["<b>1</b> — negativo", "Sem achados", "Rotina de rastreamento"],
      ["<b>2</b> — benigno", "Achados benignos", "Rotina de rastreamento"],
      ["<b>3</b> — provavelmente benigno", "Provavelmente benignos", "Controle por 3 anos: <b>semestral no 1º ano</b>, anual no 2º e 3º; estável → rotina. Eventualmente biópsia"],
      ["<b>4</b> — suspeito", "Suspeitos de malignidade", "<b>Biópsia</b> e estudo histológico"],
      ["<b>5</b> — altamente suspeito", "Altamente suspeitos", "<b>Biópsia</b> e estudo histológico"],
      ["<b>6</b> — câncer comprovado", "Câncer confirmado na histologia", "Seguir tratamento"]
    ], nota: "No Quadro 2 do Protocolo a categoria incompleta aparece como “7”; no sistema BI-RADS® ela é a categoria <b>0</b>. BI-RADS 4 ou 5 dá acesso direto à progressão da avaliação diagnóstica (punção/biópsia)." }
  ]
}
]);
