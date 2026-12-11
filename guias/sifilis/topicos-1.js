/* Sífilis — mapas de conduta rápida (PCDT IST 2022, Figura 6 lâminas 1–6, Figura 9, Figura 10; NT 14/2023) */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).sifilis = (window.GUIA_TOPICOS.sifilis || []).concat([
{
  id: "mapa-adquirida", num: "01", titulo: "Mapa rápido: sífilis adquirida", grupo: "mapas", pag: 73,
  fonte: "PCDT IST 2022 · Figura 6 (lâminas 1, 3 e 6), Quadro 15 e seção 5.10",
  resumo: "Testar → tratar na mesma consulta → notificar → tratar parcerias → monitorar com VDRL/RPR a cada 3 meses por 12 meses.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — pessoa com sífilis adquirida (não gestante)", intro: "Siga as etapas na ordem. Cada cor indica o tipo de ação: azul = testar, verde = tratar, laranja = notificar/atenção, roxo = monitorar.", etapas: [
      { tag: "Testar", cor: "diag", titulo: "Ofereça o teste rápido (treponêmico) na hora", itens: [
        "Sempre: exposição sexual sem preservativo, violência sexual, outra IST, parceria com sífilis, úlcera anogenital, erupção cutânea sem causa, linfadenopatia sem causa",
        "Anual: adolescente/jovem ≤ 30 anos com vida sexual ativa",
        "A cada 6 meses: gays, HSH, trabalhadores(as) do sexo, travestis/transexuais, uso de álcool/drogas, privados de liberdade, PVHIV",
        "A cada 3 meses: usuários de PrEP",
        "Sem teste rápido no serviço: solicitar “Diagnóstico de sífilis” ao laboratório"] },
      { tag: "Interpretar", cor: "diag", titulo: "Teste rápido reagente → solicitar “Diagnóstico de sífilis após TR reagente” (VDRL/RPR)", ramos: [
        { tipo: "atb", rotulo: "Trate já, com 1 teste reagente", html: "Úlcera anogenital ou sinais de secundária, parceria com sífilis, violência sexual, risco de perda de seguimento, ou sem diagnóstico prévio de sífilis → <b>tratar como sífilis recente</b> e notificar." },
        { tipo: "talvez", rotulo: "Tem tratamento anterior?", html: "Compare com o VDRL/RPR pós-tratamento: subiu ≥ 2 diluições = nova infecção (tratar). Sem subida e sem sinais = <b>cicatriz sorológica</b> (só orientar)." }] },
      { tag: "Tratar", cor: "trat", titulo: "Benzilpenicilina benzatina na mesma consulta (via IM, ventroglútea preferencial)", ramos: [
        { tipo: "nao-atb", rotulo: "Sífilis recente (≤ 1 ano)", html: "Primária, secundária ou latente recente: <b>2,4 milhões UI, IM, dose única</b> (1,2 milhão em cada glúteo)." },
        { tipo: "atb", rotulo: "Sífilis tardia (> 1 ano ou ignorada)", html: "Latente tardia, duração ignorada ou terciária: <b>2,4 milhões UI, IM, 1×/semana por 3 semanas</b> (7,2 milhões UI). Intervalo > 14 dias = reiniciar." }] },
      { tag: "Alternativa", cor: "alerta", titulo: "Só se contraindicação à benzatina (e não gestante nem amamentando)", itens: [
        "Contraindicação = anafilaxia/alergia grave à penicilina ou silicone nos locais de aplicação",
        "Recente: doxiciclina 100 mg VO 12/12 h por 15 dias · Tardia: doxiciclina 100 mg VO 12/12 h por 30 dias",
        "Exige seguimento clínico e laboratorial rigoroso",
        "Avise sobre a reação de Jarisch-Herxheimer (febre, cefaleia, mialgia, exantema nas primeiras 24 h): paracetamol ou dipirona 500 mg 6/6 h se necessário — não é alergia"] },
      { tag: "Notificar", cor: "notif", titulo: "Notificar no Sinan (ficha de sífilis adquirida)", itens: [
        "Assintomático: teste não treponêmico reagente (qualquer título) + treponêmico reagente, sem tratamento prévio",
        "Sintomático: pelo menos 1 teste reagente (qualquer título)",
        "Cicatriz sorológica confirmada não se notifica"] },
      { tag: "Parcerias", cor: "trat", titulo: "Parcerias sexuais dos últimos 90 dias (3 meses)", itens: [
        "Tratar presuntivamente com <b>benzatina 2,4 milhões UI, IM, dose única</b>, independentemente de sintomas ou resultado",
        "Testar na mesma semana: se reagente, completar o esquema conforme o estágio"] },
      { tag: "Monitorar", cor: "monit", titulo: "VDRL/RPR aos 3, 6, 9 e 12 meses (mesmo método e laboratório)", itens: [
        "Colete o VDRL/RPR de base no dia do tratamento",
        "Resposta adequada: queda de ≥ 2 diluições em até 6 meses (recente) ou 12 meses (tardia), ou não reagente",
        "Retratar se: não caiu 2 diluições no prazo, subiu ≥ 2 diluições, ou sinais persistem/voltam",
        "Sem nova exposição (ou PVHIV): punção lombar para investigar neurossífilis antes de retratar"] },
      { tag: "Atenção", cor: "alerta", titulo: "Sinais neurológicos ou oculares = investigar neurossífilis", itens: [
        "Uveíte, perda visual/auditiva, paralisia de nervo craniano, meningite, alterações cognitivas ou de comportamento",
        "Encaminhar para punção lombar e tratamento hospitalar (penicilina cristalina IV por 14 dias)",
        "PVHIV com sífilis: exame neurológico minucioso sempre"] }
    ], nota: "Fonte: PCDT IST 2022, Figura 6 (lâminas 1, 3 e 6), Quadro 15 e seções 5.6–5.10." },
    { t: "linha", titulo: "Linha do tempo do monitoramento (não gestante, inclusive PVHIV)", marcos: [
      { quando: "Dia 0", oque: "Tratar + coletar VDRL/RPR de base", destaque: true },
      { quando: "3 meses", oque: "VDRL/RPR: afastar aumento de ≥ 2 diluições" },
      { quando: "6 meses", oque: "Recente: esperada queda de ≥ 2 diluições" },
      { quando: "9 meses", oque: "VDRL/RPR: afastar aumento" },
      { quando: "12 meses", oque: "Tardia: esperada queda de ≥ 2 diluições → alta se estável", destaque: true }
    ], nota: "Os controles de 3 e 9 meses servem principalmente para descartar aumento de títulos (reinfecção/reativação). Variação de 1 diluição deve ser interpretada com cautela." },
    { t: "fichas", titulo: "Versão para imprimir", guia: "sifilis", so: ["mapa-conduta-sifilis-adquirida.pdf"] }
  ]
},
{
  id: "mapa-gestante", num: "02", titulo: "Mapa rápido: sífilis na gestante", grupo: "mapas", pag: 67,
  fonte: "PCDT IST 2022 · seção 5.9.1, Figura 6 (lâminas 3 e 6), Quadro 15 · Nota Técnica nº 14/2023-DATHI/SVSA/MS",
  resumo: "Testar no 1º e no 3º trimestre e no parto; com 1 teste reagente, tratar na hora com benzatina; monitorar VDRL mensal; tratamento adequado = completo e iniciado até 30 dias antes do parto.",
  secoes: [
    { t: "box", v: "alerta", titulo: "Regra de ouro", html: "<p>Gestante com <b>teste rápido reagente é considerada com sífilis até prova em contrário</b>. Sem tratamento adequado, recente e documentado, <b>trate no momento da consulta</b> — não espere o VDRL. A benzilpenicilina benzatina é a <b>única</b> opção que conta como tratamento adequado na gestação.</p>" },
    { t: "mapa", titulo: "Conduta rápida — gestante", etapas: [
      { tag: "Testar", cor: "diag", titulo: "Teste rápido em 3 momentos (no mínimo)", itens: [
        "1ª consulta de pré-natal",
        "Início do 3º trimestre (28ª semana)",
        "Internação para o parto, aborto/natimorto, ou após exposição de risco/violência sexual",
        "Pré-natal do parceiro: testar e tratar a(s) parceria(s)"] },
      { tag: "Tratar", cor: "trat", titulo: "TR reagente → 1ª dose de benzatina 2,4 milhões UI IM na mesma consulta", itens: [
        "Colher (ou solicitar) VDRL/RPR de base no mesmo momento",
        "Ver tratamento anterior: só vale se adequado, recente e <b>documentado</b> (caderneta/prontuário; não aceitar só informação verbal)"],
        ramos: [
        { tipo: "nao-atb", rotulo: "Recente (com sinais de primária/secundária)", html: "Úlcera anogenital ou sinais de secundária: <b>2,4 milhões UI, IM, dose única</b>." },
        { tipo: "atb", rotulo: "Assintomática ou tempo ignorado", html: "Sem registro de tratamento adequado: tratar como <b>sífilis tardia</b> — <b>2,4 milhões UI, IM, 1×/semana por 3 semanas</b> (7,2 milhões UI)." }] },
      { tag: "Intervalo", cor: "alerta", titulo: "Intervalo entre as doses: 7 dias", itens: [
        "<b>Nota Técnica nº 14/2023 (MS):</b> intervalo ideal de 7 dias, tolerado até <b>9 dias</b>; passou de 9 dias ou perdeu dose → <b>reiniciar o esquema</b>",
        "O PCDT IST 2022 (texto anterior) dizia reiniciar se passar de 7 dias — a nota de 2023 é a recomendação mais recente",
        "Registre cada dose (data) na caderneta da gestante"] },
      { tag: "Alergia", cor: "alerta", titulo: "Relato de alergia à penicilina", ramos: [
        { tipo: "nao-atb", rotulo: "Reação leve/moderada, sem anafilaxia", html: "Aplicar a benzatina normalmente (anafilaxia ≈ 0,002%). Dor local, rash, náusea ou reação há mais de 10 anos não configuram alergia." },
        { tipo: "atb", rotulo: "Anafilaxia ou reação grave prévia", html: "Encaminhar/discutir com especialista: <b>dessensibilização em ambiente hospitalar</b>. Doxiciclina é contraindicada na gestação." }] },
      { tag: "Notificar", cor: "notif", titulo: "Notificar como sífilis em gestante (Sinan)", itens: [
        "Todo caso diagnosticado no pré-natal, parto ou puerpério",
        "Cicatriz sorológica confirmada não se notifica",
        "Anotar o nº da notificação na caderneta para a maternidade"] },
      { tag: "Parcerias", cor: "trat", titulo: "Parceria(s) dos últimos 3 meses", itens: [
        "Benzatina 2,4 milhões UI dose única presuntiva + testar na mesma semana",
        "Parceria não tratada não muda a definição de tratamento adequado da gestante, mas é o principal risco de <b>reinfecção</b>"] },
      { tag: "Monitorar", cor: "monit", titulo: "VDRL/RPR mensal até o parto; depois 3, 6, 9 e 12 meses", itens: [
        "Objetivo mensal: detectar <b>aumento de ≥ 2 diluições</b> (reinfecção/reativação → retratar gestante e parceria)",
        "Queda lenta pode ser normal na gestação, sobretudo com título inicial ≤ 1:4"] },
      { tag: "Registrar", cor: "info", titulo: "Tratamento adequado na caderneta", itens: [
        "<b>Adequado</b> = benzatina, esquema completo para o estágio, <b>iniciado até 30 dias antes do parto</b> e terminado antes do parto, respeitando o intervalo",
        "Qualquer outro cenário = tratamento não adequado → o RN será notificado como sífilis congênita",
        "Encaminhar à maternidade com histórico de tratamento, exames e nº da notificação"] }
    ], nota: "Fontes: PCDT IST 2022 (seção 5.9.1, Figura 6 lâminas 3 e 6, Quadro 15 e seção 6.1) e Nota Técnica nº 14/2023-DATHI/SVSA/MS (intervalo entre doses na gestante)." },
    { t: "linha", titulo: "Linha do tempo da gestante com sífilis", marcos: [
      { quando: "1ª consulta", oque: "TR + tratar na hora + VDRL de base + notificar", destaque: true },
      { quando: "+7 dias", oque: "2ª dose (tardia/ignorada) — máx. 9 dias" },
      { quando: "+14 dias", oque: "3ª dose — máx. 9 dias da anterior" },
      { quando: "Todo mês", oque: "VDRL/RPR até o parto" },
      { quando: "28ª semana", oque: "Novo teste (se ainda não tem diagnóstico)" },
      { quando: "≥ 30 dias antes do parto", oque: "Limite para iniciar o tratamento adequado", destaque: true },
      { quando: "Parto", oque: "TR + VDRL da mãe e do RN (sangue periférico)" },
      { quando: "Pós-parto", oque: "VDRL aos 3, 6, 9 e 12 meses" }
    ] },
    { t: "fichas", titulo: "Versão para imprimir", guia: "sifilis", so: ["mapa-conduta-sifilis-gestante.pdf"] }
  ]
},
{
  id: "mapa-congenita", num: "03", titulo: "Mapa rápido: sífilis congênita e criança exposta", grupo: "mapas", pag: 100,
  fonte: "PCDT IST 2022 · Figura 9 (manejo na maternidade), Figura 8, seções 6.2–6.4, Quadros 21, 22 e 27",
  resumo: "Na maternidade: mãe adequadamente tratada? VDRL pareado mãe × RN, exame físico, líquor e RX quando indicado → criança exposta (seguir) ou sífilis congênita (notificar e tratar 10 dias).",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida na maternidade (Figura 9)", intro: "Teste rápido em toda mulher que chega à maternidade (parto ou abortamento). Se reagente, avaliar o histórico de tratamento.", etapas: [
      { tag: "Perguntar", cor: "diag", titulo: "A mãe foi tratada de forma adequada na gestação?", itens: [
        "Adequado = benzatina, esquema completo para o estágio, iniciado até 30 dias antes do parto (documentado)",
        "Em todos os casos: VDRL/RPR <b>em sangue periférico</b> da mãe e do RN, ao mesmo tempo (nunca sangue de cordão)"] },
      { tag: "Mãe adequada", cor: "trat", titulo: "Comparar o título do RN com o da mãe", ramos: [
        { tipo: "atb", rotulo: "RN ≥ 2 diluições acima da mãe", html: "<b>Notificar sífilis congênita</b> e seguir como mãe não adequadamente tratada (próxima etapa)." },
        { tipo: "nao-atb", rotulo: "RN não reagente ou até 1 diluição acima", html: "Exame físico <b>normal</b> → <b>criança exposta</b>, sem tratamento imediato.<br>Exame físico alterado: TNT não reagente → avaliar STORCH; TNT reagente → notificar SC." }] },
      { tag: "Mãe não adequada", cor: "notif", titulo: "Notificar sífilis congênita e investigar o RN", itens: [
        "Hemograma completo, glicemia, RX de ossos longos",
        "Líquor: celularidade, proteínas e VDRL",
        "Exame físico completo"] },
      { tag: "Tratar", cor: "trat", titulo: "Escolher o tratamento pelo resultado", ramos: [
        { tipo: "nao-atb", rotulo: "Tudo normal + TNT do RN não reagente", html: "<b>Benzilpenicilina benzatina 50.000 UI/kg, IM, dose única.</b>" },
        { tipo: "talvez", rotulo: "Algo alterado, líquor normal", html: "SC <b>sem</b> neurossífilis: <b>cristalina</b> 50.000 UI/kg IV 12/12 h (1ª semana) ou 8/8 h (após 1 semana) <b>OU procaína</b> 50.000 UI/kg IM 1×/dia — <b>10 dias</b>." }] },
      { tag: "Neurossífilis", cor: "alerta", titulo: "Líquor alterado = SC com neurossífilis", itens: [
        "<b>Benzilpenicilina cristalina</b> 50.000 UI/kg IV, 12/12 h (até 7 dias de vida) ou 8/8 h (após), por <b>10 dias</b>, internado",
        "Atraso > 24 h em uma dose (cristalina ou procaína) → reiniciar o esquema",
        "RN: líquor sugestivo se leucócitos > 25/mm³, proteínas > 150 mg/dL ou VDRL reagente"] },
      { tag: "Seguir na APS", cor: "monit", titulo: "Referenciar TODAS para a puericultura", itens: [
        "Consultas: 1ª semana e meses 1, 2, 4, 6, 9, 12 e 18",
        "VDRL/RPR com 1, 3, 6, 12 e 18 meses (parar após 2 não reagentes seguidos)",
        "Esperado: queda aos 3 meses e não reagente aos 6 meses",
        "SC: consultas oftalmológica, audiológica e neurológica semestrais por 2 anos"] },
      { tag: "Alerta", cor: "alerta", titulo: "Falha no seguimento → investigar e tratar 10 dias", itens: [
        "Título ainda reagente aos 6 meses, ou aumento de ≥ 2 diluições",
        "Sinais clínicos compatíveis em qualquer consulta",
        "Teste treponêmico reagente após 18 meses sem tratamento prévio",
        "Conduta: notificar SC, líquor, tratar com penicilina por 10 dias (mesmo se já tratada)"] }
    ], nota: "Fonte: PCDT IST 2022, Figura 9 (p. 100), Figura 8, seções 6.2.3 e 6.4, Quadros 21, 22, 26 e 27. Filho de mãe com cicatriz sorológica anterior à gestação: fazer TNT na maternidade; sem sinais, não precisa de avaliação nem tratamento." },
    { t: "linha", titulo: "Seguimento laboratorial da criança (exposta ou com SC)", marcos: [
      { quando: "Nascimento", oque: "TNT pareado mãe × RN (sangue periférico)", destaque: true },
      { quando: "1 mês", oque: "TNT — coleta especialmente importante" },
      { quando: "3 meses", oque: "TNT: esperada queda" },
      { quando: "6 meses", oque: "TNT: esperado não reagente", destaque: true },
      { quando: "12 meses", oque: "TNT" },
      { quando: "18 meses", oque: "TNT; treponêmico opcional — sem achados = SC excluída" }
    ], nota: "Interromper o seguimento laboratorial após dois testes não treponêmicos não reagentes consecutivos. Não fazer teste treponêmico antes dos 18 meses." },
    { t: "fichas", titulo: "Versão para imprimir", guia: "sifilis", so: ["mapa-conduta-sifilis-congenita.pdf"] }
  ]
},
{
  id: "comparador-titulos", num: "04", titulo: "Comparador de títulos (VDRL/RPR)", grupo: "mapas", pag: 62,
  fonte: "PCDT IST 2022 · seções 5.7.1, 5.7.2, 6.2.2 e Figura 9",
  resumo: "Ferramenta: compare dois títulos de teste não treponêmico e veja se houve queda ou aumento de 2 diluições, critério de retratamento, ou se o RN está 2 diluições acima da mãe.",
  secoes: [
    { t: "titulos", titulo: "Comparar títulos", nota: "Uma diluição = dobro/metade do título (1:16 → 1:8). Cair 2 diluições = título 4 vezes menor (1:64 → 1:16). Use sempre o mesmo método (VDRL com VDRL, RPR com RPR), de preferência no mesmo laboratório. Persistência ou recorrência de sinais e sintomas também é critério de retratamento, qualquer que seja o título. A ferramenta apoia a decisão; não substitui a avaliação clínica." },
    { t: "box", v: "info", titulo: "Título × diluição", html: "<p>No Brasil a maioria dos laboratórios libera o resultado como diluição (1:2, 1:4, 1:8…). A última diluição ainda reagente define o título. Títulos baixos (≤ 1:4) aparecem em infecção recente, sífilis tardia e cicatriz sorológica — <b>não</b> analise um título isolado como “ativo” ou “inativo”.</p>" }
  ]
}
]);
