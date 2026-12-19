/* Dengue — mapas de conduta rápida e calculadoras
   Fonte principal: Dengue: diagnóstico e manejo clínico — adulto e criança, 6ª edição (MS/SVSA, 2024)
   e o fluxograma de classificação de risco e manejo (MS). `pag` = página do manual de 2024. */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {})["dengue"] = (window.GUIA_TOPICOS["dengue"] || []).concat([
{
  id: "mapa-dengue", num: "01", titulo: "Mapa rápido: classificação de risco e conduta (grupos A a D)", grupo: "mapas", pag: 27,
  fonte: "Dengue: diagnóstico e manejo clínico, 6ª ed. (MS, 2024) — fluxograma da p. 27 e capítulo 6",
  resumo: "Suspeito → notificar → tem sinal de alarme ou gravidade? Não: sangramento de pele/prova do laço, condição especial, risco social ou comorbidade? Não = A (casa, hidratação oral); Sim = B (hemograma, observar). Alarme = C (SF 10 mL/kg na 1ª hora). Grave = D (SF 20 mL/kg em 20 min). Hidratar já, sem esperar exame.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — dengue na UBS", intro: "Hidratar <b>imediatamente</b>, de acordo com o grupo, enquanto aguarda exames. Use as calculadoras de <a href=\"#/dengue/calc-grupo\">grupo</a>, <a href=\"#/dengue/calc-hidratacao\">hidratação</a> e <a href=\"#/dengue/calc-laco\">prova do laço</a>.", etapas: [
      { tag: "Suspeitar", cor: "diag", titulo: "Caso suspeito", itens: [
        "Mora ou esteve (14 dias) em área com dengue/Aedes + <b>febre de 2 a 7 dias</b> + <b>2 ou mais</b>: náusea/vômito, exantema, mialgia, artralgia, cefaleia, dor retro-orbital, petéquias, prova do laço positiva, leucopenia",
        "Criança de área com transmissão com <b>febre aguda de 2 a 7 dias sem foco</b> também é suspeita",
        "<b>Notificar todo caso suspeito</b> (se for a primeira unidade a atender)"] },
      { tag: "Gravidade", cor: "alerta", titulo: "Tem sinal de alarme ou de gravidade?", ramos: [
        { tipo: "alerta", rotulo: "Gravidade → GRUPO D", html: "<b>Choque</b> (taquicardia, extremidades frias, pulso fraco, enchimento capilar &gt; 2 s, PA convergente &lt; 20 mmHg, oligúria, hipotensão), <b>desconforto respiratório</b>, <b>sangramento grave</b>, <b>órgão comprometido</b>. <b>SF 0,9% 20 mL/kg em até 20 min</b> já na UBS e transferir (UTI)." },
        { tipo: "atb", rotulo: "Alarme → GRUPO C", html: "Dor abdominal intensa e contínua, vômitos persistentes, acúmulo de líquidos, hipotensão postural/lipotimia, hepatomegalia &gt; 2 cm, <b>sangramento de mucosa</b>, letargia/irritabilidade, hematócrito subindo. <b>SF 0,9% 10 mL/kg na 1ª hora</b> em qualquer ponto de atenção e transferir (internação ≥ 48 h)." },
        { tipo: "nao-atb", rotulo: "Nenhum → pesquisar B", html: "Seguir para a próxima etapa." }] },
      { tag: "Sem alarme", cor: "diag", titulo: "Sangramento de pele, condição especial, risco social ou comorbidade?", ramos: [
        { tipo: "talvez", rotulo: "Sim → GRUPO B", html: "Petéquias ou <b>prova do laço positiva</b>; ou &lt; 2 anos, gestante, &gt; 65 anos, HAS/cardiopatia grave, DM, DPOC, asma, obesidade, doença hematológica, DRC, doença ácido-péptica, hepatopatia, autoimune; ou risco social. <b>Hemograma obrigatório</b> (resultado em até 2–4 h), hidratação oral e observação até o resultado." },
        { tipo: "nao-atb", rotulo: "Não → GRUPO A", html: "<b>Tratamento em casa</b>: hidratação oral, paracetamol/dipirona, repouso, cartão da dengue e retorno." }] },
      { tag: "Hidratar", cor: "trat", titulo: "Grupos A e B — hidratação oral", itens: [
        "<b>Adulto: 60 mL/kg/dia</b>, 1/3 com SRO (mais volume no começo) e 2/3 com água, suco, chá, água de coco",
        "<b>Criança (&lt; 13 anos)</b>: até 10 kg 130 mL/kg/dia · 10–20 kg 100 mL/kg/dia · &gt; 20 kg 80 mL/kg/dia; 1/3 nas primeiras 4–6 h",
        "Manter durante a febre e até <b>24–48 h depois</b> que a febre passar; manter a amamentação",
        "<b>Paracetamol ou dipirona.</b> Nunca AAS, anti-inflamatório ou corticoide"] },
      { tag: "Retorno", cor: "monit", titulo: "Reavaliar no momento certo", itens: [
        "<b>Grupo A</b>: retorno <b>no dia em que a febre baixar</b> (início da fase crítica) ou no <b>5º dia</b> se a febre não passar",
        "<b>Grupo B</b> com hematócrito normal: <b>reavaliação clínica e laboratorial diária</b> até 48 h após a febre passar; hemoconcentração → grupo C",
        "<b>Qualquer sinal de alarme ou sangramento: voltar na hora</b>",
        "Entregar o <b>cartão de acompanhamento</b>; repelente durante a febre; eliminar criadouros"] }
    ]}
  ]
},
{
  id: "calc-grupo", num: "02", titulo: "Calculadora: em que grupo (A, B, C ou D)?", grupo: "mapas", pag: 27,
  fonte: "Dengue: diagnóstico e manejo clínico, 6ª ed. (MS, 2024) — fluxograma e Quadro 1",
  resumo: "Marque o que a pessoa tem: o guia classifica em A, B, C ou D e mostra a conduta inicial na UBS.",
  secoes: [
    { t: "dggrupo", titulo: "Classificação de risco", nota: "A classificação é dinâmica: a pessoa pode mudar de grupo em horas, sobretudo quando a febre baixa (3º ao 7º dia). Reclassificar a cada reavaliação." }
  ]
},
{
  id: "calc-hidratacao", num: "03", titulo: "Calculadora: volume de hidratação", grupo: "mapas", pag: 30,
  fonte: "Dengue: diagnóstico e manejo clínico, 6ª ed. (MS, 2024) — Quadro 3 e condutas dos grupos C e D",
  resumo: "Oral (A/B): adulto 60 mL/kg/dia; criança 130/100/80 mL/kg/dia por faixa de peso; 1/3 de SRO. Venosa: grupo C 10 mL/kg de SF na 1ª hora; grupo D 20 mL/kg em até 20 min.",
  secoes: [
    { t: "dghidra", titulo: "Calcular o volume", nota: "Idosos, cardiopatas e pessoas com doença renal: ajustar o volume caso a caso para evitar sobrecarga (manual, cap. 7). Especificar o volume por escrito na receita ou no cartão da dengue." }
  ]
},
{
  id: "calc-laco", num: "04", titulo: "Calculadora: prova do laço", grupo: "mapas", pag: 76,
  fonte: "Dengue: diagnóstico e manejo clínico, 6ª ed. (MS, 2024) — Apêndice G",
  resumo: "Insuflar o manguito na PA média ((PAS + PAD) ÷ 2) por 5 min no adulto e 3 min na criança; contar petéquias num quadrado de 2,5 cm. Positiva: ≥ 20 (adulto) ou ≥ 10 (criança).",
  secoes: [
    { t: "dglaco", titulo: "Calcular a pressão do manguito", nota: "⚠️ A prova do laço tem baixo valor para prever gravidade e hospitalização (revisão OPAS/OMS 2022, citada no manual). Costuma dar negativa em obesos e durante o choque. Positiva sem sinais de alarme → grupo B." }
  ]
}
]);
