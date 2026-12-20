/* Pré-natal (Rede Alyne) — mapas de conduta rápida e calculadoras
   Base: Caderneta Brasileira da Gestante, MS 2026, 1ª ed. (Portaria GM/MS nº 10.273/2026),
   Rede Alyne (Portaria GM/MS nº 5.350/2024). `pag` = página da Caderneta 2026.
   Conteúdo de sífilis, HIV, hepatites, hipertensão e diabetes na gestação fica nos guias
   próprios e é apenas LINKADO aqui (sem duplicar). */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["prenatal"] = (window.GUIA_TOPICOS["prenatal"] || []).concat([
{
  id: "mapa-prenatal", num: "01", titulo: "Mapa rápido: da captação ao puerpério", grupo: "mapas", pag: 33,
  fonte: "Caderneta Brasileira da Gestante 2026 (itens 4.1 a 4.5 e 2.6) · Rede Alyne (Portaria GM/MS nº 5.350/2024)",
  resumo: "Captar até 12 semanas → 1ª consulta com testes rápidos e exames → no mínimo 7 consultas (mensal até 28 sem, quinzenal até 36, semanal depois) → vacinas → sinais de alerta → 2 consultas no puerpério. Não existe alta do pré-natal.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — pré-natal de risco habitual na UBS", intro: "Siga as etapas na ordem. Use as calculadoras de <a href=\"#/prenatal/calc-ig\">IG e DPP</a>, <a href=\"#/prenatal/calc-peso\">ganho de peso</a> e <a href=\"#/prenatal/calc-dmg\">diabetes gestacional</a>.", etapas: [
      { tag: "Captar", cor: "diag", titulo: "Atraso menstrual ou suspeita de gravidez", itens: [
        "<b>Teste rápido de gravidez na própria UBS</b>, no mesmo dia (a Rede Alyne financia o TRG para captação oportuna)",
        "Positivo: <b>abrir o pré-natal na hora</b> — meta: <b>início até 12 semanas</b>",
        "Entregar e preencher a <b>Caderneta da Gestante</b>; cadastrar no e-SUS / prontuário",
        "Negativo e sem desejo de gestar: oferecer planejamento reprodutivo"] },
      { tag: "1ª consulta", cor: "diag", titulo: "Acolher, avaliar e pedir exames", itens: [
        "Calcular <b>IG e DPP</b> (DUM ou USG precoce); peso, altura, <b>IMC pré-gestacional</b>, PA",
        "<b>Testes rápidos: sífilis, HIV, hepatite B e hepatite C</b> — resultado na mesma consulta",
        "Exames do 1º trimestre (hemograma, ABO-Rh, glicemia de jejum, toxo, HTLV, urina + urocultura, eletroforese de Hb…) e <b>USG idealmente 7–12 semanas</b>",
        "Avaliar o <b>risco</b>: condição que pede cuidado mais próximo ou alto risco (compartilhado, sem perder o vínculo com a UBS)",
        "Vacinas em atraso, ácido fólico e ferro, <b>cálcio</b>; AAS se risco de pré-eclâmpsia (prescrição médica)",
        "Agendar <b>consulta odontológica</b> e convidar a <b>parceria</b> para o pré-natal do parceiro"] },
      { tag: "Testes rápidos", cor: "alerta", titulo: "Se algum for reagente", ramos: [
        { tipo: "atb", rotulo: "Sífilis", html: "<a href=\"#/sifilis/mapa-gestante\">Mapa da gestante com sífilis</a>: tratar na hora, notificar, tratar a parceria." },
        { tipo: "atb", rotulo: "HIV", html: "<a href=\"#/hiv/mapa-gestante\">Mapa da gestante com HIV</a>: TARV o quanto antes, carga viral, notificar." },
        { tipo: "atb", rotulo: "Hepatite B ou C", html: "<a href=\"#/hepatites/mapa-gestante\">Mapa da gestante com hepatite</a>: carga viral, profilaxia do bebê, notificar." }] },
      { tag: "Retornos", cor: "trat", titulo: "No mínimo 7 consultas, intercalando médico e enfermeiro", itens: [
        "<b>Até 28 semanas: mensal</b> · <b>28 a 36: quinzenal</b> · <b>a partir de 36: semanal</b>",
        "Em toda consulta: PA, peso e ganho de peso, altura uterina, BCF (após ~12 sem com sonar), movimentos fetais, edema, queixas, sinais de alerta",
        "<b>dTpa a partir de 20 semanas</b> · <b>TOTG 24–28 semanas</b> · <b>VSR a partir de 28 semanas</b> · exames do 3º trimestre",
        "Faltou? <b>Busca ativa</b> (ACS / visita domiciliar)"] },
      { tag: "Alerta", cor: "alerta", titulo: "Sinais de alerta → avaliar no mesmo dia", itens: [
        "PA ≥ 140/90 ou acima do habitual; cefaleia intensa, alteração visual, dor no estômago (epigástrio)",
        "Sangramento vaginal, perda de líquido, dor abdominal forte, febre ≥ 37,8 °C",
        "Bebê sem se mexer por mais de 4 horas após 20 semanas; falta de ar, dor no peito, convulsão, desmaio",
        "<b>PA ≥ 160/110 = urgência</b> → <a href=\"#/hipertensao-diabetes/has-gestante\">conduta na gestante hipertensa</a> e maternidade / SAMU 192"] },
      { tag: "Fim da gestação", cor: "acomp", titulo: "Parto e maternidade de referência", itens: [
        "Vincular a gestante à <b>maternidade de referência</b> e fazer o <b>plano de parto</b>",
        "Direito a <b>acompanhante</b> no parto (Lei 11.108/2005)",
        "<b>41 semanas ou mais: encaminhar à maternidade</b> para avaliação",
        "Na maternidade: testes rápidos de HIV e sífilis (e hepatites se não feitos)"] },
      { tag: "Puerpério", cor: "acomp", titulo: "Não termina no parto", itens: [
        "<b>Visita domiciliar até o 7º dia</b> e <b>2 consultas puerperais</b>: na 1ª semana e por volta de 30 dias",
        "Amamentação, sinais de alerta da mulher e do bebê, saúde mental, planejamento reprodutivo",
        "Hepatite B e influenza ainda podem ser completadas <b>até 45 dias após o parto</b>",
        "Acompanhamento da mulher e da criança <b>até os 2 anos</b> (Rede Alyne)"] }
    ]}
  ]
},
{
  id: "calc-ig", num: "02", titulo: "Calculadora: idade gestacional e DPP", grupo: "mapas", pag: 33,
  fonte: "Regra de Naegele (início + 280 dias) · calendário de consultas e vacinas da Caderneta da Gestante 2026",
  resumo: "IG pela DUM ou pela USG; DPP = DUM + 280 dias (7 dias + 9 meses). Mostra a frequência de consultas e o que está pendente para a semana.",
  secoes: [
    { t: "pnig", titulo: "Calcular IG e DPP", nota: "Quando houver DUM e USG, o cálculo usa a USG (a mais precoce é a mais confiável; a Caderneta indica USG idealmente entre 7 e 12 semanas). A regra de quando trocar a DUM pela USG não está escrita na Caderneta — discuta com a equipe quando a diferença for grande." },
    { t: "box", v: "info", titulo: "Pela DUM, sem calculadora (Naegele)", html: "<ul><li><b>DPP:</b> some <b>7 dias</b> ao 1º dia da DUM e <b>9 meses</b> (ou subtraia 3 meses). Ex.: DUM 10/03 → DPP 17/12.</li><li><b>IG:</b> conte os dias da DUM até hoje e divida por 7 (semanas + dias).</li><li>DUM desconhecida ou incerta: estime pela <b>altura uterina</b> e peça USG.</li></ul>" }
  ]
},
{
  id: "calc-peso", num: "03", titulo: "Calculadora: IMC pré-gestacional e ganho de peso", grupo: "mapas", pag: 86,
  fonte: "Caderneta da Gestante 2026 (Anexo — ganho de peso gestacional; curvas brasileiras) · Guia de Vigilância Alimentar e Nutricional na APS (MS, 2023)",
  resumo: "IMC antes da gestação define a faixa de ganho: baixo peso 9,7–12,2 kg; eutrofia 8–12 kg; sobrepeso 7–9 kg; obesidade 5–7,2 kg. Passou do máximo: não perder peso — manter ganho mínimo semanal.",
  secoes: [
    { t: "pnpeso", titulo: "Calcular IMC e ganho" },
    { t: "tabela", titulo: "Faixas de ganho de peso até 40 semanas", head: ["IMC pré-gestacional", "Classificação", "Ganho total", "Se já passou do máximo: ganho mínimo/semana"], rows: [
      ["&lt; 18,5", "Baixo peso", "9,7 a 12,2 kg", "242 g"],
      ["18,5 a &lt; 25", "Eutrofia", "8 a 12 kg", "200 g"],
      ["25 a &lt; 30", "Sobrepeso", "7 a 9 kg", "175 g"],
      ["≥ 30", "Obesidade", "5 a 7,2 kg", "125 g"]
    ], nota: "Pesar com o mínimo de roupa, descalça, no centro da balança, pés juntos e braços ao longo do corpo. Ganho = peso da consulta − peso pré-gestacional. Marcar no gráfico da Caderneta da faixa de IMC. ⚠️ As faixas totais vêm das curvas brasileiras impressas na Caderneta (leitura do gráfico); confira no próprio gráfico em caso de dúvida." }
  ]
},
{
  id: "calc-dmg", num: "04", titulo: "Calculadora: diabetes gestacional", grupo: "mapas", pag: 37,
  fonte: "Rastreamento e diagnóstico de diabetes mellitus gestacional no Brasil (OPAS/MS/FEBRASGO/SBD, 2017) · Caderneta 2026 (exames por trimestre)",
  resumo: "Jejum na 1ª consulta: ≥ 126 = diabetes prévio; 92–125 = DMG; < 92 → TOTG 75 g com 24–28 semanas. TOTG: jejum ≥ 92, 1 h ≥ 180 ou 2 h ≥ 153 = DMG (basta um).",
  secoes: [
    { t: "pndmg", titulo: "Classificar a glicemia na gestação", nota: "⚠️ Os pontos de corte são do consenso OPAS/MS 2017 (critérios IADPSG). A Caderneta 2026 traz os exames, mas não os valores. O valor de 2 h (153) não pôde ser conferido no PDF original (site bvsms bloqueado); os demais foram confirmados em fontes secundárias." },
    { t: "tabela", titulo: "Pontos de corte", head: ["Exame", "Normal", "DMG", "Diabetes prévio (overt)"], rows: [
      ["Glicemia de jejum (1ª consulta)", "&lt; 92", "92 a 125", "≥ 126"],
      ["TOTG 75 g — jejum", "&lt; 92", "92 a 125", "≥ 126"],
      ["TOTG 75 g — 1 hora", "&lt; 180", "≥ 180", "—"],
      ["TOTG 75 g — 2 horas", "&lt; 153", "153 a 199", "≥ 200"]
    ], nota: "Primeira consulta com mais de 24 semanas: fazer o TOTG direto (Caderneta). DMG → orientar alimentação e atividade física, monitorar glicemia e compartilhar o cuidado conforme o fluxo local; diabetes prévio → pré-natal de alto risco. Mais sobre diabetes na gestação: <a href=\"#/hipertensao-diabetes/dm-especiais\">guia Hipertensão e Diabetes</a>." }
  ]
},
{
  id: "mapa-infeccoes", num: "05", titulo: "Mapa: testes rápidos e infecções na gestante", grupo: "mapas", pag: 36,
  fonte: "Caderneta 2026 (exames por trimestre) · guias de Sífilis, HIV e Hepatites deste app",
  resumo: "Testes rápidos de sífilis, HIV, hepatite B e C na 1ª consulta; sífilis e HIV de novo no 3º trimestre e no parto. Reagente → abrir o guia específico (cada um tem o mapa da gestante).",
  secoes: [
    { t: "tabela", titulo: "Quando testar e para onde ir", head: ["Agravo", "Quando", "Reagente → abrir", "Notificar?"], rows: [
      ["<b>Sífilis</b>", "1ª consulta, 3º trimestre e parto (e se exposição de risco)", "<a href=\"#/sifilis/mapa-gestante\">Mapa gestante</a> · <a href=\"#/sifilis/gestante-manejo\">manejo</a> · <a href=\"#/sifilis/gestante-resposta\">resposta ao tratamento</a> · <a href=\"#/sifilis/mapa-congenita\">congênita</a>", "Sim — sífilis em gestante"],
      ["<b>HIV</b>", "1ª consulta, 3º trimestre e parto", "<a href=\"#/hiv/mapa-gestante\">Mapa gestante</a> · <a href=\"#/hiv/gestante-tarv\">TARV</a> · <a href=\"#/hiv/via-parto\">via de parto</a> · <a href=\"#/hiv/puerperio\">puerpério</a>", "Sim — gestante HIV e criança exposta"],
      ["<b>Hepatite B</b>", "1ª consulta (TR ou HBsAg); repetir no parto se não feito", "<a href=\"#/hepatites/mapa-gestante\">Mapa gestante</a> · <a href=\"#/hepatites/gestante-hbv\">HBV na gestação</a> · <a href=\"#/hepatites/crianca-exposta\">criança exposta</a>", "Sim — hepatites virais"],
      ["<b>Hepatite C</b>", "1ª consulta (TR ou anti-HCV)", "<a href=\"#/hepatites/gestante-hcv\">HCV na gestação</a> · <a href=\"#/hepatites/crianca-exposta\">criança exposta</a>", "Sim — hepatites virais"],
      ["<b>HTLV</b>", "1ª consulta (incluído pela Rede Alyne)", "Reagente: confirmar, orientar a <b>não amamentar</b> e compartilhar com o serviço de referência", "Sim — HTLV em gestante (Portaria GM/MS nº 3.148/2024) (<a href=\"https://notifica-aps-vjt.vercel.app/htlv/\" target=\"_blank\" rel=\"noopener\">preencher a ficha</a>)"],
      ["<b>Toxoplasmose</b>", "1ª consulta (IgG/IgM); repetir se IgG não reagente (suscetível)", "IgM reagente: discutir com o médico / referência no mesmo dia; suscetível: orientar prevenção", "Sim — toxoplasmose gestacional e congênita (<a href=\"https://notifica-aps-vjt.vercel.app/toxoplasmose/\" target=\"_blank\" rel=\"noopener\">preencher a ficha</a>)"]
    ], nota: "Fichas de notificação: veja <a href=\"#/fichas\">Fichas</a>. ⚠️ A notificação de HTLV em gestante e a de toxoplasmose estão na Lista Nacional (Portaria de Consolidação nº 4/2017, atualizada) — confira a ficha vigente no município."},
    { t: "links", titulo: "Preencher a notificação on-line", itens: [
      { titulo: "Preencher a ficha de Toxoplasmose gestacional e congênita", desc: "Notificações Compulsórias — APS: não há ficha própria no Sinan; usa a Ficha de Notificação/Conclusão do Sinan NET, como manda o protocolo do MS (2018). Os dados ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/toxoplasmose/" },
      { titulo: "Preencher a notificação de HTLV", desc: "Notificações Compulsórias — APS: gestante/parturiente/puérpera (Z22.6), criança exposta (Z20.8) e infecção pelo HTLV. Os dados ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/htlv/" }
    ]}
  ]
}
]);
