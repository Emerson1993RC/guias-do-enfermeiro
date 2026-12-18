/* Tuberculose — mapas de conduta rápida e calculadoras
   Fontes: Manual de Recomendações para o Controle da Tuberculose no Brasil (2ª ed., 2019),
   Tuberculose na APS: Protocolo de Enfermagem (2022), folders de tratamento do MS,
   Nota Informativa nº 4/2024-CGTM (ILTB pelo enfermeiro), Nota Informativa nº 2/2025-CGTM */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).tuberculose = (window.GUIA_TOPICOS.tuberculose || []).concat([
{
  id: "mapa-sr", num: "01", titulo: "Mapa rápido: sintomático respiratório até o diagnóstico", grupo: "mapas", pag: 54,
  fonte: "Protocolo de Enfermagem TB na APS 2022 (Figura 3 e Quadro 4) · Manual de Recomendações 2019 (Figuras 5 e 6)",
  resumo: "Perguntar sobre tosse em todo atendimento → máscara e classificação de risco → escarro (1 TRM-TB ou 2 baciloscopias) → conduta conforme o resultado.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — pessoa com tosse na UBS", intro: "Siga as etapas na ordem. Azul = investigar, verde = tratar, laranja = atenção/notificar, roxo = acompanhar.", etapas: [
      { tag: "Identificar", cor: "diag", titulo: "É sintomático respiratório (SR)?", itens: [
        "Na UBS (demanda): tosse há <b>2 semanas ou mais</b>",
        "Na comunidade (visita, busca ativa da ESF): tosse há <b>3 semanas ou mais</b>",
        "Pessoa com diabetes: <b>2 semanas</b>",
        "<b>Qualquer tempo de tosse</b>: contato de TB pulmonar/laríngea, pessoa vivendo com HIV, privada de liberdade, em situação de rua ou em instituição de longa permanência, indígena, imigrante, profissional de saúde",
        "Qualquer profissional (recepção, farmácia, laboratório, vigilante) pode identificar o SR e encaminhar"] },
      { tag: "Acolher", cor: "alerta", titulo: "Máscara cirúrgica e classificação de risco", ramos: [
        { tipo: "atb", rotulo: "Atendimento imediato", html: "Dispneia grave, sinais de choque, hemoptise, alteração de consciência, FR &gt; 30 irpm, PAS &lt; 90 ou PAD &lt; 60 mmHg; na criança: tiragem, batimento de asa de nariz, letargia, desidratação. <b>Avaliação médica já</b> → urgência/referência." },
        { tipo: "talvez", rotulo: "Atendimento prioritário", html: "Febre, emagrecimento, sudorese noturna, fatores de risco (DM, álcool, drogas, hepatopatia) ou população vulnerável. <b>Investigar TB agora</b>, acomodar separado, com máscara." },
        { tipo: "nao-atb", rotulo: "Atendimento no dia", html: "Outras queixas, sem sinais de gravidade. Tratar a queixa aguda e <b>investigar TB no mesmo dia</b>." }] },
      { tag: "Coletar", cor: "diag", titulo: "Escarro no mesmo atendimento", itens: [
        "<b>1 amostra para TRM-TB</b> (teste rápido molecular) — ou, onde não houver, <b>2 amostras de baciloscopia</b> (a 2ª ao despertar, no dia seguinte)",
        "Populações vulneráveis (PVHIV, PPL, PSR, indígenas, profissionais de saúde, contatos de TB resistente): TRM-TB <b>+ cultura com teste de sensibilidade</b> desde o início",
        "Retratamento (recidiva ou retorno após interrupção): baciloscopia + TRM-TB + cultura + TS",
        "Orientar coleta: lavar a boca, inspirar fundo, tossir forte, 2 a 3 escarros no pote; pote tampado em saco plástico; geladeira até o dia seguinte",
        "Registrar no <b>Livro de Registro do Sintomático Respiratório</b> e no prontuário. Oferecer teste rápido de HIV"] },
      { tag: "Resultado", cor: "trat", titulo: "Leitura do TRM-TB (caso novo)", ramos: [
        { tipo: "atb", rotulo: "MTB detectado, rifampicina sensível", html: "<b>É TB.</b> Iniciar o <b>Esquema Básico</b> (2RHZE/4RH), notificar e pedir cultura + TS." },
        { tipo: "atb", rotulo: "MTB detectado, resistência à rifampicina", html: "Repetir TRM-TB + cultura + TS e <b>encaminhar já à referência terciária</b> (sem esperar resultados; conduta em até 7 dias)." },
        { tipo: "talvez", rotulo: "Resistência indeterminada / inválido / erro", html: "Repetir o TRM-TB em <b>nova amostra</b>." },
        { tipo: "nao-atb", rotulo: "MTB não detectado", html: "Melhorou → TB excluída. <b>Mantém sintomas</b> → cultura + TS, radiografia e avaliação médica; pensar em micobactéria não tuberculosa e outros diagnósticos." }] },
      { tag: "Seguir", cor: "monit", titulo: "Confirmou? Vá para o mapa de tratamento", itens: [
        "Notificar só o caso <b>confirmado</b> (laboratorial ou clínico) — não se notifica suspeito",
        "Teste de HIV para toda pessoa com TB",
        "Listar os contatos na primeira consulta"] }
    ], nota: "Meta de busca: 1% da população adscrita identificada como SR por ano. A criança raramente tem baciloscopia positiva — use o escore pediátrico." },
    { t: "fichas", guia: "tuberculose", so: ["mapa-conduta-tb-diagnostico.pdf", "protocolo-enfermagem-tb-aps-2022.pdf"] }
  ]
},
{
  id: "mapa-tratamento", num: "02", titulo: "Mapa rápido: tratamento, acompanhamento e encerramento", grupo: "mapas", pag: 125,
  fonte: "Manual de Recomendações 2019 (Quadros 20, 30 e 54; item 4.6.2) · Protocolo de Enfermagem 2022 (cap. 4.2.2)",
  resumo: "Notificar → HIV → Esquema Básico com TDO → contatos → consulta e baciloscopia mensais → encerrar no Sinan.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — pessoa com TB sensível na APS", intro: "Do diagnóstico à alta. O enfermeiro pode solicitar exames e prescrever o esquema padronizado (Parecer Cofen nº 180/2018, citado no Protocolo de Enfermagem).", etapas: [
      { tag: "Notificar", cor: "notif", titulo: "Ficha de notificação/investigação de TB (Sinan)", itens: [
        "Caso confirmado por critério laboratorial (baciloscopia, TRM-TB ou cultura positiva) ou clínico (imagem/histologia + avaliação médica)",
        "Registrar no <b>Livro de Registro de Pessoas com TB e Acompanhamento do Tratamento</b>",
        "Tipo de entrada: caso novo, recidiva, reingresso após interrupção, transferência ou pós-óbito"] },
      { tag: "Testar", cor: "diag", titulo: "Exames no início", itens: [
        "<b>Teste rápido de HIV</b> (se não der no 1º mês, fazer durante o tratamento)",
        "Glicemia, função hepática e renal; radiografia de tórax",
        "Cultura + TS conforme o algoritmo"] },
      { tag: "Tratar", cor: "trat", titulo: "Esquema Básico em dose única diária, em jejum ou 2 h após o café", ramos: [
        { tipo: "atb", rotulo: "≥ 10 anos", html: "<b>2 meses RHZE + 4 meses RH</b> em comprimidos combinados, por faixa de peso (use a calculadora)." },
        { tipo: "atb", rotulo: "&lt; 10 anos", html: "<b>2 meses RHZ + 4 meses RH</b> (sem etambutol), comprimidos dispersíveis pediátricos até 24 kg." },
        { tipo: "talvez", rotulo: "Meningoencefálica / osteoarticular", html: "Manutenção de <b>10 meses</b> (total 12) + corticoide na meningoencefálica. Conduzir com a referência." }] },
      { tag: "TDO", cor: "trat", titulo: "Tratamento diretamente observado", itens: [
        "Idealmente todos os dias úteis; conta como TDO com <b>no mínimo 3 vezes por semana</b>: 24 doses na fase intensiva e 48 na manutenção",
        "Por profissional de saúde ou outro profissional capacitado e supervisionado — família e amigos <b>não contam</b> como TDO no Sinan",
        "Local combinado com a pessoa: UBS, domicílio, trabalho ou TDO compartilhado"] },
      { tag: "Contatos", cor: "alerta", titulo: "Avaliar os contatos logo após o diagnóstico", itens: [
        "Priorizar crianças &lt; 5 anos, PVHIV e imunossuprimidos",
        "Sintomáticos → investigar TB; assintomáticos → PT/IGRA e radiografia → tratar ILTB quando indicado",
        "Meta: 100% dos contatos identificados examinados"] },
      { tag: "Seguir", cor: "monit", titulo: "Todo mês até a alta", itens: [
        "Consulta e avaliação da adesão <b>mensais</b>",
        "<b>Baciloscopia de controle mensal</b> nos casos pulmonares (criança: só se coletar escarro com facilidade)",
        "Radiografia de tórax no 2º mês (se baciloscopia negativa ou sem escarro) e ao final",
        "Atualizar o <b>Boletim de Acompanhamento</b> (Sinan) todo mês",
        "Orientar reações adversas; menores → manejar na APS; maiores → suspender e encaminhar"] },
      { tag: "Encerrar", cor: "notif", titulo: "Situação de encerramento no Sinan", ramos: [
        { tipo: "nao-atb", rotulo: "Cura", html: "Pulmonar com confirmação: <b>2 baciloscopias negativas</b>, uma em qualquer mês e outra no final (5º ou 6º mês)." },
        { tipo: "nao-atb", rotulo: "Tratamento completo", html: "Completou o tempo com alta por critério clínico e radiológico, sem baciloscopia ou cultura." },
        { tipo: "talvez", rotulo: "Interrupção do tratamento", html: "<b>30 dias consecutivos ou mais</b> sem tomar a medicação (antes chamado “abandono”). Buscar a pessoa antes disso." },
        { tipo: "atb", rotulo: "Falência / TB DR / mudança de esquema", html: "Encerrar no Sinan e notificar no <b>Site-TB</b>; acompanhamento na referência." }] }
    ] },
    { t: "linha", titulo: "Linha do tempo do Esquema Básico (6 meses)", marcos: [
      { quando: "Dia 0", oque: "Notificar · teste de HIV · exames · iniciar RHZE · TDO · listar contatos", destaque: true },
      { quando: "1º mês", oque: "Consulta + baciloscopia de controle · adesão · reações adversas" },
      { quando: "2º mês", oque: "Consulta + baciloscopia · radiografia · fim da fase intensiva → passa para RH", destaque: true },
      { quando: "3º e 4º mês", oque: "Consulta + baciloscopia mensal · baciloscopia ++/+++ persistente no 4º mês = suspeitar de falência" },
      { quando: "5º mês", oque: "Consulta + baciloscopia" },
      { quando: "6º mês", oque: "Consulta + baciloscopia final · radiografia · alta e encerramento no Sinan", destaque: true }
    ], nota: "Diabetes com baciloscopia que demora a negativar: considerar prolongar a manutenção por 3 meses (Manual, item 4.4.4)." },
    { t: "fichas", guia: "tuberculose", so: ["mapa-conduta-tb-tratamento.pdf", "folder-tratamento-tb-adultos.pdf", "folder-tratamento-tb-criancas.pdf", "ficha-sinan-tuberculose.pdf", "boletim-acompanhamento-sinan-tb.pdf"] }
  ]
},
{
  id: "mapa-contatos", num: "03", titulo: "Mapa rápido: contatos e infecção latente (ILTB)", grupo: "mapas", pag: 217,
  fonte: "Manual de Recomendações 2019 (Figuras 10, 11 e 12; cap. 8) · Nota Informativa nº 4/2024-CGTM/DATHI/SVSA/MS",
  resumo: "Contato sintomático investiga TB; assintomático faz PT/IGRA e radiografia; PT ≥ 5 mm ou IGRA positivo, sem TB ativa → tratar ILTB (3HP preferencial) e notificar no IL-TB.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — contato de TB pulmonar ou laríngea", intro: "Antes de tratar ILTB, sempre afastar TB ativa (clínica + radiografia).", etapas: [
      { tag: "Listar", cor: "diag", titulo: "Quem é contato", itens: [
        "Convive no mesmo ambiente com o caso índice: casa, trabalho, escola, instituição",
        "Prioridade: <b>crianças &lt; 5 anos</b>, PVHIV, imunossuprimidos, contatos de TB resistente",
        "Também investigar caso fonte quando o índice é criança ou PVHIV com forma não infectante",
        "Oferecer teste de HIV a todos os contatos"] },
      { tag: "Sintomas?", cor: "alerta", titulo: "Consulta: tem sintomas?", ramos: [
        { tipo: "atb", rotulo: "Sintomático", html: "<b>Investigar TB ativa</b>: escarro (TRM-TB/baciloscopia), radiografia; criança → escore pediátrico." },
        { tipo: "nao-atb", rotulo: "Assintomático", html: "Seguir para PT ou IGRA conforme a idade." }] },
      { tag: "≥ 10 anos", cor: "diag", titulo: "Adultos e adolescentes assintomáticos", ramos: [
        { tipo: "atb", rotulo: "PT ≥ 5 mm ou IGRA +", html: "Radiografia: <b>normal → tratar ILTB</b>; alterada → continuar investigação de TB." },
        { tipo: "talvez", rotulo: "PT &lt; 5 mm", html: "<b>Repetir em 8 semanas</b>. Conversão (aumento ≥ 10 mm) → radiografia e ILTB. Sem conversão → alta com orientação." }] },
      { tag: "&lt; 10 anos", cor: "diag", titulo: "Crianças assintomáticas: radiografia + PT", ramos: [
        { tipo: "atb", rotulo: "RX normal e PT ≥ 5 mm", html: "<b>Tratar ILTB</b>, independentemente de BCG. IGRA só de 2 a 10 anos." },
        { tipo: "talvez", rotulo: "RX normal e PT &lt; 5 mm", html: "Repetir PT em 8 semanas; conversão → tratar ILTB." },
        { tipo: "atb", rotulo: "RX alterado", html: "Continuar a investigação de TB (escore pediátrico)." }] },
      { tag: "RN", cor: "alerta", titulo: "Recém-nascido que mora com caso bacilífero", itens: [
        "<b>Não vacinar com BCG</b> ainda; iniciar quimioprofilaxia primária (isoniazida ou rifampicina)",
        "Após 3 meses: PT. <b>PT ≥ 5 mm</b> → manter mais 3 meses (H) ou 1 mês (R), sem BCG",
        "<b>PT &lt; 5 mm</b> → suspender e vacinar com BCG",
        "Amamentação mantida (exceto mastite tuberculosa), com máscara enquanto a mãe for bacilífera"] },
      { tag: "Tratar", cor: "trat", titulo: "Esquema de ILTB", ramos: [
        { tipo: "atb", rotulo: "3HP (o mais usado no país)", html: "Isoniazida + rifapentina <b>1×/semana por 12 semanas</b> (12 doses em até 15 semanas). Adulto: DFC 300/300 mg, 3 comprimidos. Não usar em gestante." },
        { tipo: "nao-atb", rotulo: "4R", html: "Rifampicina diária por 4 meses (120 doses em 4 a 6 meses). Preferencial em &gt; 50 anos, crianças &lt; 10 anos, hepatopatas, contatos de monorresistência à H e intolerância à H." },
        { tipo: "talvez", rotulo: "6H ou 9H", html: "Isoniazida diária: 180 doses em 6–9 meses ou 270 doses em 9–12 meses (9H mais eficaz). Uso em PVHIV com inibidor de protease, quando a rifamicina não serve." }] },
      { tag: "Notificar", cor: "notif", titulo: "Registrar o tratamento preventivo no IL-TB", itens: [
        "Toda pessoa em tratamento de ILTB é notificada no <b>IL-TB</b> e encerrada ao final",
        "Reações adversas → encaminhar à referência (NI 4/2024)"] }
    ] },
    { t: "fichas", guia: "tuberculose", so: ["mapa-conduta-tb-contatos-iltb.pdf", "ni-04-2024-enfermeiros-iltb.pdf", "folder-iltb-3hp.pdf"] }
  ]
},
{
  id: "calc-dose", num: "04", titulo: "Calculadora: Esquema Básico por peso", grupo: "mapas", pag: 107,
  fonte: "Manual de Recomendações 2019 (Quadros 20 a 23) · Folders do MS de tratamento em adultos e em crianças",
  resumo: "Informe idade, peso e forma clínica: mostra os comprimidos de cada fase, a duração e os cuidados.",
  secoes: [
    { t: "tbdose", titulo: "Quantos comprimidos?", nota: "Comprimidos em dose fixa combinada (DFC). Adulto: RHZE 150/75/400/275 mg; manutenção RH 300/150 mg (dose plena) e RH 150/75 mg (meia dose). Criança &lt; 10 anos: RHZ 75/50/150 mg e RH 75/50 mg dispersíveis. Recalcular a dose a cada ganho de peso, sobretudo na criança." },
    { t: "box", v: "alerta", titulo: "Antes de entregar", html: "Conferir a apresentação dispensada (há RH 300/150 e RH 150/75 na rede) · dose única diária, em jejum ou 2 h após o café · urina e suor ficam avermelhados (rifampicina) · rifampicina reduz o efeito de anticoncepcional hormonal, anticoagulante, hipoglicemiante oral e de vários antirretrovirais." }
  ]
},
{
  id: "calc-escore", num: "05", titulo: "Calculadora: escore de TB pulmonar na criança", grupo: "mapas", pag: 78,
  fonte: "Manual de Recomendações 2019 (Quadro 11)",
  resumo: "Para crianças e adolescentes com baciloscopia negativa ou TRM-TB não detectado: soma clínica, radiografia, contato, PT e nutrição.",
  secoes: [
    { t: "tbescore", titulo: "Escore (Quadro 11)", nota: "≥ 40 pontos: diagnóstico muito provável — iniciar o tratamento. 30 a 35: possível — tratamento a critério médico. ≤ 25: pouco provável — prosseguir a investigação. O escore é a ferramenta de apoio para a APS; a decisão de tratar é médica." },
    { t: "box", v: "info", titulo: "Atenção ao preencher", html: "Contato <b>ocasional</b> vale 0 ponto, como o contato negativo. Só o contato <b>próximo nos últimos 2 anos</b> soma 10. PT entre 5 e 9 mm soma 5; PT ≥ 10 mm soma 10." }
  ]
},
{
  id: "calc-3hp", num: "06", titulo: "Calculadora: ILTB com 3HP e 4R", grupo: "mapas", pag: 1,
  fonte: "Folder MS “Tratamento da ILTB com rifapentina + isoniazida (3HP)” · Nota Informativa nº 4/2024 (Quadro 2) · Manual 2019 (cap. 8)",
  resumo: "Doses semanais do 3HP por idade e peso e dose diária de rifampicina (4R), com o calendário de 12 doses.",
  secoes: [
    { t: "tb3hp", titulo: "Dose e calendário", nota: "3HP: 12 doses semanais, sempre no mesmo dia da semana; pode completar em até 15 semanas. Adulto (&gt; 14 anos e ≥ 30 kg): 900 mg de isoniazida + 900 mg de rifapentina por semana = 3 comprimidos da DFC 300/300 mg (NI nº 2/2024). Não usar 3HP em gestante, em contato de monorresistência à H ou à R, nem após efeito adverso grave a um dos fármacos." },
    { t: "box", v: "alerta", titulo: "Isoniazida tem duas concentrações", html: "A isoniazida 300 mg é de uso restrito ao 3HP; a de 100 mg é a usada nos esquemas diários. Atenção redobrada na dispensação." }
  ]
},
{
  id: "imprimir", num: "07", titulo: "Mapas para imprimir", grupo: "mapas", pag: 1,
  fonte: "Guia + Enfermagem · Manual de Recomendações 2019 · Protocolo de Enfermagem 2022 · NI nº 4/2024",
  resumo: "Os três mapas de conduta rápida em PDF (A4), para fixar no consultório ou na sala de TDO.",
  secoes: [
    { t: "texto", html: "<p>Os infográficos repetem as etapas dos mapas deste guia. Imprima em cores; confira sempre a versão vigente do protocolo oficial.</p>" },
    { t: "fichas", guia: "tuberculose", so: ["mapa-conduta-tb-diagnostico.pdf", "mapa-conduta-tb-tratamento.pdf", "mapa-conduta-tb-contatos-iltb.pdf"] }
  ]
}
]);
