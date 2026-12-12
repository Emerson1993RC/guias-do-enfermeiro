/* Sífilis adquirida — PCDT IST 2022, capítulo 5 */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).sifilis = (window.GUIA_TOPICOS.sifilis || []).concat([
{
  id: "estagios-clinicos", num: "05", titulo: "Transmissão e estágios clínicos", grupo: "adquirida", pag: 44,
  fonte: "PCDT IST 2022 · seções 5.1–5.3 e Quadro 11",
  resumo: "Sífilis recente (primária, secundária, latente recente: até 1 ano) e tardia (latente tardia, terciária: mais de 1 ano). Cancro duro, roséola, lesões palmoplantares, latência.",
  secoes: [
    { t: "texto", html: "<p>Infecção bacteriana sistêmica, crônica e curável, causada pelo <i>Treponema pallidum</i>. Transmissão principalmente sexual e vertical (até <b>80% intraútero</b> na gestante não tratada). A maioria das pessoas é <b>assintomática</b>. A transmissibilidade é maior nos estágios iniciais (primária e secundária); no 1º ano de latência, 25% têm recrudescimento do secundarismo.</p>" },
    { t: "duas", titulo: "Classificação que orienta tratamento e monitoramento", a: { tipo: "nao-atb", rotulo: "Sífilis recente — até 1 ano", passos: ["Primária", "Secundária", "Latente recente"] }, b: { tipo: "atb", rotulo: "Sífilis tardia — mais de 1 ano", passos: ["Latente tardia", "Latente com duração ignorada", "Terciária"] } },
    { t: "tabela", titulo: "Quadro 11 — Manifestações por estágio", head: ["Estágio", "Manifestações clínicas"], rows: [
      ["<b>Primária</b> (incubação 10–90 dias, média 3 semanas)", "<b>Cancro duro</b>: úlcera geralmente única, <b>indolor</b>, borda regular, base endurecida e fundo limpo, no local de entrada (pênis, vulva, vagina, colo, ânus, boca). Linfonodos regionais. Some sozinha em 3–8 semanas."],
      ["<b>Secundária</b> (6 semanas a 6 meses após o cancro)", "Roséola (máculas no tronco), placas mucosas, sifílides papulosas, <b>lesões palmoplantares</b> com colarinho de escamação, condiloma plano, alopecia em clareira, madarose, rouquidão; micropoliadenopatia (epitrocleares), febre, mal-estar, cefaleia. Pode haver uveíte e neurossífilis precoce."],
      ["<b>Latente recente</b>", "Assintomática, até 1 ano de infecção. Diagnóstico só pelos testes."],
      ["<b>Latente tardia</b>", "Assintomática, mais de 1 ano de infecção (ou tempo ignorado)."],
      ["<b>Terciária</b> (1 a 40 anos depois; 15–25% dos não tratados)", "Gomas (pele, mucosas, ossos), periostite, aortite e aneurisma de aorta, meningite, tabes dorsalis, paralisia geral, atrofia óptica, demência."]
    ] },
    { t: "box", v: "alerta", titulo: "Lembre", html: "<p><b>Toda erupção cutânea sem causa determinada deve ser investigada com testes para sífilis.</b> Os sinais da primária e da secundária desaparecem sem tratamento, dando falsa impressão de cura.</p>" }
  ]
},
{
  id: "testes-diagnosticos", num: "06", titulo: "Testes treponêmicos e não treponêmicos", grupo: "adquirida", pag: 47,
  fonte: "PCDT IST 2022 · seções 5.4–5.5, Quadros 12 e 13, Figura 4",
  resumo: "Comece pelo teste rápido (treponêmico). VDRL/RPR dá o título e serve para monitorar. Treponêmico fica reagente por toda a vida: não serve para controle de cura.",
  secoes: [
    { t: "duas", titulo: "Os dois tipos de teste imunológico", a: { tipo: "nao-atb", rotulo: "Treponêmicos", passos: ["Teste rápido (TR), FTA-Abs, ELISA/CMIA/EQL, TPHA/TPPA/MHA-TP", "<b>Primeiros</b> a ficar reagentes", "Ficam reagentes por toda a vida em ~85% (mesmo após tratamento)", "Diagnóstico — <b>não</b> servem para monitorar"] }, b: { tipo: "talvez", rotulo: "Não treponêmicos", passos: ["VDRL, RPR, TRUST, USR", "Quantitativos: resultado em <b>título</b> (1:2, 1:4, 1:8…)", "Reagentes 1–3 semanas após o cancro", "Diagnóstico <b>e monitoramento</b> (controle de cura)"] } },
    { t: "box", v: "diag", titulo: "Fluxo recomendado (Figura 4)", html: "<p><b>Teste treponêmico reagente + teste não treponêmico reagente = sífilis confirmada</b> (exceto cicatriz sorológica). Recomenda-se iniciar pelo <b>teste rápido</b>, de leitura em até 30 minutos, que permite tratar na mesma consulta.</p>" },
    { t: "lista", titulo: "Como pedir ao laboratório (escreva a finalidade)", itens: [
      "<b>“Diagnóstico de sífilis”</b> — quando não há teste rápido no serviço (o laboratório faz o fluxo completo na mesma amostra)",
      "<b>“Diagnóstico de sífilis após TR reagente”</b> — o laboratório faz direto o VDRL/RPR",
      "<b>“Monitoramento do tratamento de sífilis”</b> — VDRL/RPR seriado após o tratamento"] },
    { t: "box", v: "info", titulo: "Efeito prozona e cicatriz sorológica", html: "<p><b>Prozona:</b> excesso de anticorpos pode dar VDRL falso não reagente na amostra pura — por isso o laboratório testa a amostra pura e diluída.</p><p><b>Cicatriz sorológica:</b> testes reagentes persistentes, com título baixo, após tratamento adequado documentado e com queda prévia de ≥ 2 diluições, afastada reinfecção. Não é falha e não se notifica.</p>" },
    { t: "box", v: "alerta", titulo: "Erro frequente", html: "<p>Não interprete um título isolado como “ativo” ou “inativo”. Títulos baixos ocorrem na infecção recente, na sífilis tardia e na cicatriz sorológica; títulos altos em queda podem ser de pessoa já bem tratada. Pessoa com título baixo, sem tratamento registrado e sem data de infecção conhecida = <b>sífilis latente tardia: tratar</b>.</p>" }
  ]
},
{
  id: "interpretacao-testes", num: "07", titulo: "Interpretação dos resultados e conduta", grupo: "adquirida", pag: 54,
  fonte: "PCDT IST 2022 · Quadro 14 e Figura 6 (lâminas 2 a 5)",
  resumo: "TR reagente + VDRL reagente = sífilis (ou cicatriz). Discordantes: 3º teste treponêmico. Ambos não reagentes: ausência de infecção ou janela — tratar se úlcera ou parceria com sífilis.",
  secoes: [
    { t: "tabela", titulo: "Quadro 14 — Combinações de resultados", head: ["Resultados", "Interpretação", "Conduta"], rows: [
      ["Treponêmico <b>R</b> + não treponêmico <b>R</b>", "Sífilis (estágio pelo tempo de infecção e histórico) ou cicatriz sorológica (tratamento anterior documentado com queda ≥ 2 diluições)", "Sífilis: tratar, monitorar com VDRL/RPR e notificar. Cicatriz: só orientar."],
      ["Treponêmico <b>R</b> + não treponêmico <b>NR</b>", "Fazer 3º teste treponêmico de outra metodologia: R = sífilis ou cicatriz; NR = falso-reagente do 1º teste", "Sem 3º teste: decidir por exposição, sinais e histórico de tratamento."],
      ["Não treponêmico <b>R</b> + treponêmico <b>NR</b>", "Fazer 3º teste treponêmico: R = sífilis ou cicatriz; NR = falso-reagente do VDRL/RPR (investigar outras causas)", "Idem."],
      ["Ambos <b>NR</b> (ou o 1º NR)", "Ausência de infecção ou janela imunológica de sífilis recente", "Com suspeita clínica/epidemiológica: novo teste em 30 dias — sem atrasar o tratamento se a sífilis for provável ou o retorno incerto."]
    ] },
    { t: "fluxo", titulo: "Teste não reagente (lâmina 2)", passos: [
      { pergunta: "Tem úlcera anogenital?", sim: { tipo: "atb", html: "<b>Sífilis recente</b>: tratar (dose única), repetir o teste em 30 dias e tratar parcerias dos últimos 3 meses." } },
      { pergunta: "Teve parceria sexual com sífilis nos últimos 3 meses e não foi tratado(a)?", sim: { tipo: "atb", html: "Tratar como <b>sífilis recente</b> e repetir o teste em 30 dias." }, nao: { tipo: "nao-atb", html: "<b>Teste negativo</b>: repetir conforme a rotina (anual, 6/6 meses, 3/3 meses na PrEP; gestante no 3º trimestre e no parto)." } }
    ] },
    { t: "fluxo", titulo: "Teste rápido reagente (lâminas 3 e 4)", passos: [
      { pergunta: "Úlcera, sinais de secundária, parceria com sífilis, violência sexual, risco de não voltar ou sem diagnóstico prévio?", sim: { tipo: "atb", html: "<b>Tratar já como sífilis recente</b> e notificar; pedir “Diagnóstico de sífilis após TR reagente”." } },
      { pergunta: "É gestante assintomática sem tratamento adequado registrado?", sim: { tipo: "atb", html: "<b>Tratar já como sífilis tardia</b> (3 doses) e notificar." } },
      { pergunta: "VDRL/RPR reagente (ou 3º treponêmico reagente)? Tem tratamento anterior com VDRL de comparação?", itens: ["Sem tratamento anterior: <b>úlcera/sinais de secundária → recente; assintomático → tardia</b>", "Com tratamento anterior: título atual ≥ 2 diluições maior que o último pós-tratamento (ex.: 1:4 → 1:16) = nova infecção"], sim: { tipo: "atb", html: "Tratar conforme o estágio, notificar e tratar parcerias (últimos 3 meses) como sífilis recente. PVHIV: exame neurológico." }, nao: { tipo: "nao-atb", html: "Sem aumento de títulos e sem sinais: <b>cicatriz sorológica</b> — voltar à rotina de testagem." } }
    ], nota: "Fonte: PCDT IST 2022, Figura 6, lâminas 2 a 5. Sem teste rápido, a lâmina 5 segue a mesma lógica a partir do teste treponêmico laboratorial." }
  ]
},
{
  id: "tratamento", num: "08", titulo: "Tratamento: benzilpenicilina benzatina", grupo: "adquirida", pag: 55,
  fonte: "PCDT IST 2022 · seção 5.6, Quadro 15 e Figura 6 (lâmina 6)",
  resumo: "Recente: 2,4 milhões UI IM dose única. Tardia: 2,4 milhões UI IM semanal por 3 semanas. Tratar com um só teste reagente em situações prioritárias. Aplicação segura na APS pela enfermagem.",
  secoes: [
    { t: "box", v: "trat", titulo: "Tratar após UM teste reagente (sem esperar o 2º)", html: "<ul><li>Gestantes</li><li>Vítimas de violência sexual</li><li>Pessoas com chance de perda de seguimento</li><li>Sinais/sintomas de sífilis primária ou secundária</li><li>Pessoas sem diagnóstico prévio de sífilis</li></ul><p>Isso não dispensa o 2º teste, o monitoramento e o tratamento das parcerias. Sintomático sem qualquer teste disponível: tratamento empírico de sífilis recente (e parcerias).</p>" },
    { t: "tabela", titulo: "Quadro 15 — Tratamento e monitoramento", head: ["Estadiamento", "Esquema", "Alternativa (exceto gestantes)", "Seguimento"], rows: [
      ["<b>Recente</b>: primária, secundária, latente recente (≤ 1 ano)", "Benzilpenicilina benzatina <b>2,4 milhões UI, IM, dose única</b> (1,2 milhão em cada glúteo)", "Doxiciclina 100 mg, VO, 12/12 h, 15 dias", "VDRL/RPR trimestral (gestante: mensal)"],
      ["<b>Tardia</b>: latente tardia, duração ignorada, terciária", "Benzatina <b>2,4 milhões UI, IM, 1×/semana por 3 semanas</b> (total 7,2 milhões UI)", "Doxiciclina 100 mg, VO, 12/12 h, 30 dias", "VDRL/RPR trimestral (gestante: mensal)"],
      ["<b>Neurossífilis</b>", "Benzilpenicilina potássica/cristalina 18–24 milhões UI/dia, IV, 3–4 milhões UI 4/4 h ou infusão contínua, 14 dias", "Ceftriaxona 2 g IV 1×/dia, 10–14 dias", "Líquor de 6/6 meses até normalizar"]
    ], nota: "Intervalo entre doses: 7 dias. Não gestante: se passar de 14 dias, reiniciar. Gestante: o PCDT 2022 manda reiniciar após 7 dias; a <b>Nota Técnica nº 14/2023</b> passou a tolerar até <b>9 dias</b> (reiniciar se &gt; 9 dias ou dose perdida). Benzatina é a única opção que conta como tratamento adequado na gestação." },
    { t: "lista", titulo: "Aplicação (enfermagem na APS)", itens: [
      "Exclusivamente <b>IM</b>; região <b>ventroglútea</b> preferencial (alternativas: vasto lateral da coxa, dorsoglútea)",
      "Silicone (prótese ou industrial) nos locais de aplicação pode impedir a via IM → usar alternativa",
      "Segura na APS: anafilaxia ≈ 0,002% (Conitec). Ter adrenalina e protocolo de anafilaxia (CAB nº 28, v. II)",
      "Cofen: Decisão nº 0094/2015 e Nota Técnica Cofen/CTLN nº 03/2017 reforçam a administração pela enfermagem na APS"] },
    { t: "box", v: "info", titulo: "Reação de Jarisch-Herxheimer", html: "<p>Nas 24 h após a 1ª dose (sobretudo primária/secundária): piora das lesões, febre, mal-estar, cefaleia, artralgia; regride em 12–24 h. Analgésico simples (paracetamol ou dipirona 500 mg 6/6 h, se necessário) — <b>não suspender o tratamento</b> e não confundir com alergia. Na gestante pode haver risco de trabalho de parto prematuro, mas o risco de não tratar é maior.</p>" },
    { t: "lista", titulo: "Anamnese de “alergia à penicilina” (perguntas do PCDT)", numerada: true, itens: [
      "Você se lembra dos detalhes da reação?", "Há quantos anos ocorreu?", "Como foi tratada?", "Qual foi o resultado?", "Por que recebeu penicilina?",
      "Fez algum tratamento com antibióticos depois?", "Quais? (ampicilina, amoxicilina e cefalosporinas são derivados)", "Já usou penicilina ou derivados depois desse evento?"] },
    { t: "box", v: "alerta", titulo: "O que NÃO é alergia", html: "<p>Dor e reação local, rash maculopapular, náusea, prurido, mal-estar, cefaleia, evento suspeito há mais de 10 anos ou só história familiar, isoladamente, não configuram alergia. Justificam encaminhamento: <b>anafilaxia prévia</b> e lesões graves (ex.: Stevens-Johnson). Gestante com alergia comprovada: <b>dessensibilização hospitalar</b>.</p>" }
  ]
},
{
  id: "monitoramento", num: "09", titulo: "Monitoramento, resposta e retratamento", grupo: "adquirida", pag: 60,
  fonte: "PCDT IST 2022 · seção 5.7 e Figura 6 (lâmina 6)",
  resumo: "VDRL/RPR aos 3, 6, 9 e 12 meses (gestante mensal). Resposta adequada: queda de 2 diluições em 6 meses (recente) ou 12 meses (tardia). Retratar se não cair, se subir 2 diluições ou se sinais persistirem.",
  secoes: [
    { t: "box", v: "diag", titulo: "Como monitorar", html: "<p>Teste não treponêmico <b>mensal na gestante</b> e <b>a cada 3 meses</b> no restante da população, inclusive PVHIV, até o 12º mês (3, 6, 9 e 12). Use o <b>mesmo método</b> (VDRL com VDRL, RPR com RPR). Colete o título de base no dia do tratamento. Use o <a href=\"#/sifilis/comparador-titulos\"><b>comparador de títulos</b></a>.</p>" },
    { t: "duas", titulo: "Como classificar a resposta", a: { tipo: "nao-atb", rotulo: "Resposta imunológica adequada", passos: ["Teste não treponêmico <b>não reagente</b>, ou", "Queda de <b>≥ 2 diluições em até 6 meses</b> (sífilis recente), ou", "Queda de <b>≥ 2 diluições em até 12 meses</b> (sífilis tardia)", "Títulos baixos persistentes depois disso = cicatriz sorológica"] }, b: { tipo: "atb", rotulo: "Critérios de retratamento", passos: ["Sem queda de 2 diluições em 6 meses (recente) ou 12 meses (tardia) — ex.: 1:32 → &gt; 1:8", "<b>OU</b> aumento de ≥ 2 diluições (ex.: 1:16 → 1:64)", "<b>OU</b> persistência ou recorrência de sinais e sintomas"] } },
    { t: "lista", titulo: "Ao retratar", itens: [
      "Investigar reexposição e tratamento incompleto (da pessoa e da parceria)",
      "Retratar pessoa e parceria(s) como recente ou tardia, conforme o caso",
      "População geral: punção lombar (neurossífilis) quando <b>não</b> houver exposição sexual que explique reinfecção",
      "<b>PVHIV: punção lombar em todo retratamento</b>, mesmo com nova exposição",
      "Sem aumento e assintomático até 12 meses: alta (manter rastreio conforme risco)"] },
    { t: "box", v: "info", titulo: "Variação de 1 diluição", html: "<p>Os testes não treponêmicos não são automatizados: leituras diferentes podem variar 1 diluição (1:2 ↔ 1:4; 1:16 ↔ 1:8). Interprete com cautela. Os controles mensais na gestante e de 3 e 9 meses servem principalmente para <b>descartar aumento</b> de títulos.</p>" }
  ]
},
{
  id: "neurossifilis", num: "10", titulo: "Neurossífilis e sífilis ocular", grupo: "adquirida", pag: 63,
  fonte: "PCDT IST 2022 · seção 5.8, Quadros 16 a 19",
  resumo: "Pode ocorrer em qualquer estágio. Punção lombar se sinais neurológicos/oftalmológicos, terciária ativa ou falha sem reexposição. VDRL no líquor reagente = tratar com penicilina cristalina IV 14 dias.",
  secoes: [
    { t: "lista", titulo: "Quadro 16 — Manifestações", itens: ["Envolvimento ocular (uveíte — posterior e panuveíte são as mais comuns) e paralisia de nervos cranianos", "Envolvimento auditivo", "Meningite sifilítica; lesão meningovascular (AVC isquêmico)", "Paresia geral, déficit cognitivo, demência, alteração de comportamento, depressão, mania, psicose, confusão", "Tabes dorsalis, goma, epilepsia"] },
    { t: "box", v: "alerta", titulo: "Quadro 17 — Quando pedir punção lombar", html: "<ul><li>Sintomas neurológicos ou oftalmológicos</li><li>Sífilis terciária ativa</li><li>Falha de tratamento <b>sem reexposição sexual</b> (PVHIV: falha <b>independentemente</b> da história sexual)</li></ul>" },
    { t: "box", v: "diag", titulo: "Quadro 18 — Quem tratar como neurossífilis", html: "<p><b>VDRL reagente no líquor</b>, com ou sem sintomas; <b>ou</b> VDRL no líquor não reagente com alteração bioquímica do líquor <b>e</b> sinais neurológicos/oculares e/ou imagem característica, sem outra explicação. RPR não é recomendado no líquor.</p>" },
    { t: "tabela", titulo: "Quadro 19 — Tratamento", head: ["", "Esquema"], rows: [
      ["<b>1ª escolha</b>", "Benzilpenicilina potássica/cristalina 3–4 milhões UI, IV, 4/4 h (ou infusão contínua), total 18–24 milhões UI/dia, por 14 dias"],
      ["<b>Alternativa</b>", "Ceftriaxona 2 g, IV, 1×/dia, 10–14 dias"]
    ], nota: "Controle: punção lombar 6 meses após o fim do tratamento e a cada 6 meses até normalizar celularidade e VDRL. Sem acesso à punção, a queda do VDRL sérico (≥ 2 diluições ou não reagente) pode ser usada como parâmetro." }
  ]
},
{
  id: "pvhiv-parcerias", num: "11", titulo: "PVHIV e parcerias sexuais", grupo: "adquirida", pag: 68,
  fonte: "PCDT IST 2022 · seções 5.9.2 e 5.10, Quadro 20",
  resumo: "PVHIV: mesmo diagnóstico e tratamento, exame neurológico minucioso e punção em toda falha. Parcerias dos últimos 90 dias: benzatina 2,4 milhões UI dose única presuntiva e testagem.",
  secoes: [
    { t: "box", v: "info", titulo: "Pessoas vivendo com HIV", html: "<p>Diagnóstico e tratamento iguais aos da população geral, conforme o estágio. Podem ter cancros múltiplos/atípicos, sobreposição de estágios, secundarismo exuberante e mais lesões oculares e neurológicas. <b>Todas as PVHIV com sífilis devem ter exame neurológico minucioso</b>; com sinais oculares/neurológicos, encaminhar sem demora e fazer punção lombar. Testar para sífilis a cada 6 meses. Monitoramento trimestral até 12 meses.</p>" },
    { t: "box", v: "trat", titulo: "Parcerias sexuais", html: "<p>Um terço das parcerias de pessoas com sífilis recente se infecta em até 30 dias. Para quem teve exposição nos <b>últimos 90 dias</b>: tratamento <b>presuntivo</b> com <b>benzilpenicilina benzatina 2,4 milhões UI, IM, dose única</b> (1,2 milhão em cada glúteo), independentemente de estágio ou sintomas. <b>Todas</b> as parcerias devem ser testadas; se reagente, completar o tratamento pelo estágio.</p>" },
    { t: "box", v: "alerta", titulo: "Nunca é só um caso", html: "<p>São sempre pelo menos duas pessoas infectadas, muitas vezes uma rede sexual inteira. Conversar sobre práticas e parcerias faz parte da boa assistência. Ofertar também testes para HIV, hepatites e outras IST e Prevenção Combinada.</p>" }
  ]
},
{
  id: "diagnostico-laboratorial", num: "12", titulo: "Diagnóstico laboratorial: fluxogramas e falsos resultados", grupo: "adquirida", pag: 27,
  fonte: "Manual Técnico para o Diagnóstico da Sífilis (Ministério da Saúde, 2021) · Quadros 2 e 3, Fluxogramas 1 e 2",
  resumo: "Abordagem reversa (começa pelo treponêmico/TR) e clássica (começa pelo VDRL). Com histórico de sífilis, começar pelo não treponêmico. Prozona: amostra pura e 1:8. Causas de VDRL falso-reagente.",
  secoes: [
    { t: "tabela", titulo: "Quadro 3 — O que pedir e qual fluxograma o laboratório usa", head: ["Solicitação", "Quando", "Conduta laboratorial"], rows: [
      ["<b>Diagnóstico de sífilis</b>", "Sem teste rápido no serviço", "Fluxograma 2 (reverso) se o histórico de sífilis é desconhecido; Fluxograma 1 (clássico) se há sífilis passada registrada"],
      ["<b>Diagnóstico de sífilis após TR reagente</b>", "TR feito no serviço, reagente", "Continua o Fluxograma 2 a partir do teste não treponêmico"],
      ["<b>Monitoramento do tratamento de sífilis</b>", "Diagnóstico e tratamento já feitos", "Só teste não treponêmico com título, de preferência com a mesma metodologia do diagnóstico"]
    ], nota: "A coleta deve ser feita no próprio serviço e o resultado deve voltar à unidade, sem a pessoa precisar ir ao laboratório." },
    { t: "duas", titulo: "Os dois fluxogramas laboratoriais", a: { tipo: "nao-atb", rotulo: "Fluxograma 2 — abordagem reversa (preferencial)", passos: ["1º teste: <b>treponêmico</b> (TR ou laboratorial)", "Reagente → VDRL/RPR (puro e 1:8, depois titulado)", "Ambos reagentes = sugestivo de sífilis ativa (ou cicatriz — ver clínica)", "Treponêmico R + VDRL NR → 3º teste treponêmico de outra metodologia: R = sífilis muito recente ou cicatriz; NR = provável falso-reagente do 1º teste"] }, b: { tipo: "talvez", rotulo: "Fluxograma 1 — abordagem clássica", passos: ["1º teste: <b>não treponêmico</b> (VDRL/RPR) — usar quando há <b>histórico de sífilis</b>", "Reagente → titular e fazer treponêmico (pode ser TR)", "Ambos reagentes = sugestivo de sífilis ativa (ou cicatriz)", "VDRL R + treponêmico NR → 3º treponêmico: R = falso-não reagente do 2º; NR = provável falso-reagente do VDRL"] } },
    { t: "lista", titulo: "Recomendações do Manual Técnico", itens: [
      "Caso novo: começar pelo <b>teste treponêmico</b> (fica reagente primeiro)",
      "Pessoa com <b>histórico de sífilis</b>: começar pelo <b>não treponêmico</b> (o treponêmico fica reagente para sempre)",
      "Na maternidade, se a gestante tem tratamento adequado registrado: começar pelo não treponêmico, para comparar com os títulos do pré-natal",
      "Tratou com 1 teste reagente (ex.: TR)? Colher o VDRL/RPR <b>no 1º dia do tratamento</b>: fecha o diagnóstico e vira a referência do monitoramento",
      "Só variações de <b>2 ou mais diluições</b> têm relevância clínica",
      "Teste rápido <b>Duo/Combo HIV/Sífilis</b> vale como teste treponêmico comum",
      "Sífilis curada <b>não</b> dá imunidade: a pessoa pode se reinfectar quantas vezes for exposta",
      "Laudo não reagente com suspeita mantida: nova coleta em 30 dias"] },
    { t: "tabela", titulo: "Quadro 2 — Causas de VDRL/RPR falso-reagente", head: ["Transitórias (até 6 meses)", "Permanentes (mais de 6 meses)"], rows: [
      ["Após imunizações", "Uso de drogas injetáveis"],
      ["Após infarto do miocárdio", "Doenças autoimunes (colagenoses)"],
      ["Doenças infecciosas febris (malária, hepatite, varicela, sarampo)", "Infecção pelo HIV"],
      ["Gravidez", "Hanseníase, hepatite crônica, idade avançada"]
    ], nota: "Falso-reagentes costumam ter títulos baixos (&lt; 1:4), mas <b>qualquer título deve ser investigado como suspeita de sífilis, sem ponto de corte</b>. Falso-não reagente: fenômeno prozona (sobretudo na secundária) — por isso o laboratório testa a amostra pura e diluída 1:8." },
    { t: "box", v: "alerta", titulo: "Diferenças entre o Manual (2021) e o PCDT IST (2022)", html: "<ul><li><b>Exame direto positivo com sorologia negativa:</b> o Manual manda nova coleta de sangue <b>após 15 dias</b>; o PCDT, para teste não reagente com suspeita clínica, fala em <b>30 dias</b>. Em nenhum dos dois casos se deve atrasar o tratamento se a sífilis for provável.</li><li><b>Fim do seguimento laboratorial da criança:</b> o Manual admite interromper após dois testes não reagentes consecutivos <b>ou queda de duas diluições</b>; o PCDT (mais recente) diz interromper após <b>dois testes não reagentes consecutivos</b>. Neste guia segue-se o PCDT.</li></ul>" }
  ]
}
]);
