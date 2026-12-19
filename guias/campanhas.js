/* Calendário de campanhas de saúde (meses coloridos) — lembrete mensal na tela inicial.
   Base oficial: Calendário da Saúde do Ministério da Saúde (gov.br/saude, atualizado em 02/04/2025).
   tipo: "lei" = instituída por lei federal citada pelo MS · "ms" = consta no Calendário da Saúde do MS
         "popular" = cor usada por sociedades/ONGs, NÃO consta no calendário do MS. */
self.CAMPANHAS_FONTE = {
  oficial: { titulo: "Calendário da Saúde — Ministério da Saúde", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/calendario/saude" },
  populares: [
    { titulo: "Oncocenter — cores das campanhas", url: "https://oncocentermedicos.com.br/conheca-as-cores-de-campanhas-que-ocorrem-durante-o-ano/" },
    { titulo: "Oncologia.com.br — cores da saúde", url: "https://oncologia.com.br/noticias/cores-da-saude-campanhas/" },
    { titulo: "Portos Rio — cores de campanhas durante o ano", url: "https://www.portosrio.gov.br/pt-br/node/4305" }
  ]
};
self.CAMPANHAS = [
  { mes: 1, nome: "Janeiro", itens: [
    { cor: "Janeiro Roxo", hex: "#6b3fa0", def: "Prevenção e combate à hanseníase: busca ativa de manchas com alteração de sensibilidade, exame de contatos e tratamento com PQT-U.", tipo: "lei", base: "MS · último domingo: Dia Mundial e Nacional de Combate à Hanseníase (Lei nº 12.135/2009)", link: "#/hanseniase" },
    { cor: "Janeiro Branco", hex: "#9aa5b1", def: "Conscientização sobre a saúde mental e emocional: acolher sofrimento psíquico, reduzir estigma e organizar o cuidado na APS.", tipo: "ms", base: "Calendário da Saúde do MS" },
    { cor: "Janeiro Verde", hex: "#2e8b57", def: "Combate ao câncer do colo do útero (citada por sociedades de oncologia).", tipo: "popular", base: "Não consta no calendário do MS, que marca o câncer do colo do útero em 26/03 e 17/11", link: "#/colo-mama" }
  ], datas: [
    ["Último domingo", "Dia Mundial e Nacional de Combate à Hanseníase", "#/hanseniase"],
    ["29/01", "Dia Nacional da Visibilidade Trans"],
    ["30/01", "Dia Mundial das Doenças Tropicais Negligenciadas"]
  ], aviso: "Câncer do colo do útero aparece como Janeiro Verde em fontes não oficiais e como Março Lilás em outras; o MS só traz datas (26/03 e 17/11)." },

  { mes: 2, nome: "Fevereiro", itens: [
    { cor: "Fevereiro Roxo", hex: "#7b3fa0", def: "Conscientização sobre lúpus, fibromialgia e doença de Alzheimer (citada por sociedades).", tipo: "popular", base: "Não consta no calendário do MS, que marca lúpus em 10/05, fibromialgia em 12/05 e Alzheimer em setembro" },
    { cor: "Fevereiro Laranja", hex: "#e07b1f", def: "Prevenção e combate à leucemia e incentivo à doação de medula óssea (citada por sociedades).", tipo: "popular", base: "Não consta no calendário do MS (doação de medula: 14 a 21/12, Lei nº 11.930/2009)" }
  ], datas: [
    ["01 a 08/02", "Semana Nacional de Prevenção da Gravidez na Adolescência (Lei nº 13.798/2019)"],
    ["04/02", "Dia Mundial do Câncer"],
    ["13/02", "Dia Internacional do Preservativo", "#/hiv"],
    ["20/02", "Dia Nacional de Combate às Drogas e Alcoolismo"]
  ] },

  { mes: 3, nome: "Março", itens: [
    { cor: "Março Lilás", hex: "#a36bc8", def: "Prevenção e combate ao câncer do colo do útero: rastreamento, vacina HPV e seguimento de exames alterados.", tipo: "popular", base: "Cor não consta no MS; a data oficial é 26/03, Dia Mundial do Câncer de Colo de Útero (MS cita a Lei nº 11.664/2008)", link: "#/colo-mama" },
    { cor: "Março Azul-Marinho", hex: "#1f3a68", def: "Prevenção do câncer colorretal (intestino): sinais de alerta e rastreamento.", tipo: "popular", base: "Cor não consta no MS; a data oficial é 27/03, Dia Nacional de Combate ao Câncer Colorretal" },
    { cor: "Março Amarelo", hex: "#d4a21c", def: "Conscientização sobre a endometriose: dor pélvica e cólica incapacitante não são normais.", tipo: "popular", base: "Cor não consta no MS; a data oficial é 13/03, Dia Nacional de Luta contra a Endometriose (Lei nº 14.324/2022)" }
  ], datas: [
    ["04/03", "Dia Internacional de Conscientização sobre o HPV", "#/colo-mama/hpv-vacina"],
    ["13/03", "Dia Nacional de Luta contra a Endometriose (Lei nº 14.324/2022)"],
    ["20/03", "Dia Mundial da Saúde Bucal"],
    ["24/03", "Dia Mundial de Combate à Tuberculose (24 a 31/03: semana nacional)", "#/tuberculose"],
    ["26/03", "Dia Mundial do Câncer de Colo de Útero", "#/colo-mama/mapa-colo"],
    ["27/03", "Dia Nacional de Combate ao Câncer Colorretal"]
  ] },

  { mes: 4, nome: "Abril", itens: [
    { cor: "Abril pela Segurança do Paciente", hex: "#1d6fd8", def: "Mês de práticas seguras: identificação do paciente, higiene das mãos, medicação segura e prevenção de quedas.", tipo: "ms", base: "Calendário da Saúde do MS" },
    { cor: "Abril Azul", hex: "#2f80c8", def: "Conscientização sobre o autismo (TEA): sinais precoces e acompanhamento do desenvolvimento.", tipo: "ms", base: "MS: 02/04, Dia Mundial da Conscientização sobre o Autismo (a cor é usada por entidades)" },
    { cor: "Abril Verde", hex: "#3c9b4a", def: "Segurança e saúde no trabalho: prevenção de acidentes e doenças ocupacionais.", tipo: "popular", base: "Não consta no calendário do MS" },
    { cor: "Abril Marrom", hex: "#8a5a2b", def: "Prevenção e combate às diversas formas de cegueira.", tipo: "popular", base: "Não consta no calendário do MS" }
  ], datas: [
    ["07/04", "Dia Mundial da Saúde"],
    ["24 a 30/04", "Semana Mundial da Imunização"],
    ["26/04", "Dia Nacional de Prevenção e Combate à Hipertensão Arterial (Lei nº 10.439/2002)", "#/hipertensao-diabetes"]
  ] },

  { mes: 5, nome: "Maio", itens: [
    { cor: "Maio Amarelo", hex: "#e0b000", def: "Prevenção de acidentes e segurança no trânsito.", tipo: "popular", base: "Movimento de trânsito; não consta no calendário do MS" },
    { cor: "Maio Vermelho", hex: "#c0392b", def: "Prevenção do câncer bucal (e, em algumas fontes, das hepatites virais).", tipo: "popular", base: "Não consta no MS: hepatites virais são Julho Amarelo (Lei nº 13.802/2019) e câncer bucal tem semana em 01 a 07/11 (Lei nº 13.230/2015)" },
    { cor: "Maio Roxo", hex: "#7b3fa0", def: "Conscientização sobre doenças inflamatórias intestinais (Crohn e retocolite).", tipo: "popular", base: "Não consta no calendário do MS" }
  ], datas: [
    ["10/05", "Dia Mundial do Lúpus"],
    ["12/05", "Dia da Conscientização da Fibromialgia e Fadiga Crônica"],
    ["17/05", "Dia Mundial da Hipertensão Arterial", "#/hipertensao-diabetes"],
    ["19/05", "Dia Nacional de Doação de Leite Humano (Lei nº 13.227/2015)"],
    ["28/05", "Dia Nacional de Redução da Mortalidade Materna", "#/prenatal/rede-alyne"],
    ["31/05", "Dia Mundial Sem Tabaco", "#/tabagismo"]
  ], aviso: "“Maio Vermelho” para hepatites diverge do calendário oficial: o mês das hepatites virais é julho (Julho Amarelo, Lei nº 13.802/2019)." },

  { mes: 6, nome: "Junho", itens: [
    { cor: "Junho Vermelho", hex: "#b3261e", def: "Incentivo à doação de sangue.", tipo: "ms", base: "Calendário da Saúde do MS · 14/06, Dia Mundial do Doador de Sangue" },
    { cor: "Junho Verde", hex: "#2e7d32", def: "Proteção do meio ambiente e saúde.", tipo: "ms", base: "Calendário da Saúde do MS" },
    { cor: "Junho Laranja", hex: "#e07b1f", def: "Alerta sobre anemia e leucemia (citada por sociedades).", tipo: "popular", base: "Não consta no calendário do MS" }
  ], datas: [
    ["06/06", "Dia Nacional do Teste do Pezinho (Lei nº 11.605/2007)"],
    ["09/06", "Dia da Imunização"],
    ["14/06", "Dia Mundial do Doador de Sangue"],
    ["26/06", "Dia Nacional do Diabetes", "#/hipertensao-diabetes"]
  ] },

  { mes: 7, nome: "Julho", itens: [
    { cor: "Julho Amarelo", hex: "#e0b000", def: "Luta contra as hepatites virais: testagem rápida de hepatite B e C, vacina contra hepatite B e tratamento.", tipo: "lei", base: "Lei nº 13.802/2019 · 28/07, Dia Mundial de Luta contra as Hepatites Virais", link: "#/hepatites" },
    { cor: "Julho Verde", hex: "#2e8b57", def: "Combate ao câncer de cabeça e pescoço (boca, garganta, laringe): lesão na boca que não cicatriza em 15 dias deve ser avaliada.", tipo: "lei", base: "MS: Mês Nacional do Combate ao Câncer de Cabeça e Pescoço (Lei nº 14.328/2022); a cor verde é usada por entidades" }
  ], datas: [
    ["01/07", "Dia da vacina BCG"],
    ["27/07", "Dia Mundial do Câncer de Cabeça e Pescoço"],
    ["28/07", "Dia Mundial de Luta contra as Hepatites Virais", "#/hepatites"]
  ] },

  { mes: 8, nome: "Agosto", itens: [
    { cor: "Agosto Dourado", hex: "#c9a227", def: "Promoção do aleitamento materno: exclusivo até 6 meses e continuado até 2 anos ou mais.", tipo: "lei", base: "Mês do Aleitamento Materno (Lei nº 13.435/2017) · 01 a 07/08, Semana Mundial da Amamentação" },
    { cor: "Agosto Lilás", hex: "#a36bc8", def: "Enfrentamento da violência contra a mulher: acolher, notificar e acionar a rede de proteção.", tipo: "popular", base: "Não consta no calendário de saúde do MS (campanha da área de políticas para mulheres)" },
    { cor: "Agosto Branco", hex: "#9aa5b1", def: "Prevenção do câncer de pulmão e combate ao tabagismo.", tipo: "popular", base: "Cor não consta no MS; datas oficiais: 01/08 (câncer de pulmão) e 29/08, Dia Nacional de Combate ao Fumo (Lei nº 7.488/1986)", link: "#/tabagismo" }
  ], datas: [
    ["01/08", "Dia Mundial de Combate ao Câncer de Pulmão"],
    ["05/08", "Dia Nacional da Saúde"],
    ["08/08", "Dia Nacional de Prevenção e Controle do Colesterol", "#/hipertensao-diabetes"],
    ["Semana do dia 10", "Semana Nacional de Controle e Combate à Leishmaniose (Lei nº 12.604/2012)"],
    ["29/08", "Dia Nacional de Combate ao Fumo (Lei nº 7.488/1986)", "#/tabagismo"]
  ] },

  { mes: 9, nome: "Setembro", itens: [
    { cor: "Setembro Amarelo", hex: "#e0b000", def: "Prevenção do suicídio: perguntar sobre ideação não induz o ato; acolher e encaminhar. CVV 188.", tipo: "popular", base: "Cor criada por entidades (CVV/ABP); o MS registra 10/09, Dia Mundial de Prevenção ao Suicídio" },
    { cor: "Setembro Verde", hex: "#2e7d32", def: "Incentivo à doação de órgãos: conversar com a família sobre o desejo de ser doador.", tipo: "lei", base: "Calendário da Saúde do MS · 27/09, Dia Nacional de Doação de Órgãos (Lei nº 11.584/2007)" },
    { cor: "Setembro Dourado", hex: "#c9a227", def: "Câncer infantojuvenil: sinais de alerta e diagnóstico precoce.", tipo: "ms", base: "Calendário da Saúde do MS" }
  ], datas: [
    ["Mês todo", "Mês Mundial do Alzheimer · 21/09, Dia Nacional (Lei nº 11.736/2008)"],
    ["10/09", "Dia Mundial de Prevenção ao Suicídio"],
    ["17/09", "Dia Mundial da Segurança do Paciente"],
    ["19/09", "Aniversário do SUS"]
  ] },

  { mes: 10, nome: "Outubro", itens: [
    { cor: "Outubro Rosa", hex: "#d63f8c", def: "Conscientização sobre o câncer de mama: mamografia de rastreamento conforme a faixa etária e investigação de nódulo ou alteração.", tipo: "lei", base: "Lei nº 13.733/2018 · 19/10, Dia Mundial de Combate ao Câncer de Mama", link: "#/colo-mama" },
    { cor: "Outubro Verde", hex: "#2e8b57", def: "Combate à sífilis e à sífilis congênita: testagem rápida, tratamento com penicilina benzatina e parcerias.", tipo: "lei", base: "Data oficial: 3º sábado de outubro, Dia Nacional de Combate à Sífilis e à Sífilis Congênita (Lei nº 13.430/2017); a cor verde é usada pelo movimento", link: "#/sifilis" }
  ], datas: [
    ["3º sábado", "Dia Nacional de Combate à Sífilis e à Sífilis Congênita", "#/sifilis"],
    ["10/10", "Dia Mundial da Saúde Mental"],
    ["17/10", "Dia Nacional da Vacinação"],
    ["25/10", "Dia Nacional da Saúde Bucal (Lei nº 10.465/2002)"],
    ["27/10", "Dia Nacional de Mobilização Pró-Saúde da População Negra"],
    ["29/10", "Dia Mundial e Nacional de Prevenção ao AVC (Lei nº 14.885/2024)", "#/hipertensao-diabetes"]
  ] },

  { mes: 11, nome: "Novembro", itens: [
    { cor: "Novembro Azul", hex: "#1d6fd8", def: "Saúde do homem e câncer de próstata. Atenção: o MS/INCA não recomenda rastrear homens sem sintomas com PSA ou toque retal; quem tem sintoma deve ser investigado.", tipo: "ms", base: "Calendário da Saúde do MS · 17/11, Dia Nacional de Combate ao Câncer de Próstata" },
    { cor: "Novembro Roxo", hex: "#7b3fa0", def: "Prevenção da prematuridade: pré-natal de qualidade e cuidado ao recém-nascido prematuro.", tipo: "popular", base: "Cor usada por entidades; o MS registra 17/11, Dia Mundial da Prematuridade", link: "#/prenatal" },
    { cor: "Novembro Dourado", hex: "#c9a227", def: "Diagnóstico precoce do câncer infantojuvenil.", tipo: "popular", base: "Cor usada por entidades; o MS registra 23/11, Dia Nacional de Combate ao Câncer Infantil (Lei nº 11.650/2008)" }
  ], datas: [
    ["01 a 07/11", "Semana Nacional de Prevenção do Câncer Bucal (Lei nº 13.230/2015)"],
    ["14/11", "Dia Mundial do Diabetes (OMS/IDF; não consta na lista do MS)", "#/hipertensao-diabetes"],
    ["17/11", "Dia Nacional de Combate à Tuberculose · Dia de Ação para a Eliminação do Câncer do Colo do Útero", "#/tuberculose"],
    ["18 a 24/11", "Semana Mundial de Conscientização sobre Resistência aos Antimicrobianos", "#/antimicrobianos"],
    ["Penúltimo sábado", "Dia Nacional de Combate à Dengue (Lei nº 12.235/2010)", "#/dengue"]
  ], aviso: "Novembro Azul: o MS/INCA (Nota Técnica de 2023) não recomenda campanhas que convoquem homens sem sintomas para PSA; sociedades de urologia recomendam em alguns grupos. Ponto comum: decisão compartilhada." },

  { mes: 12, nome: "Dezembro", itens: [
    { cor: "Dezembro Vermelho", hex: "#c0392b", def: "Prevenção ao HIV/aids e outras ISTs: testagem, preservativo, PrEP, PEP e tratamento (indetectável = intransmissível).", tipo: "lei", base: "Lei nº 13.504/2017 · 01/12, Dia Mundial de Luta contra a Aids", link: "#/hiv" },
    { cor: "Dezembro Laranja", hex: "#e07b1f", def: "Prevenção do câncer de pele: proteção solar e avaliação de manchas e pintas que mudam.", tipo: "ms", base: "Calendário da Saúde do MS" }
  ], datas: [
    ["01/12", "Dia Mundial de Luta contra a Aids", "#/hiv"],
    ["06/12", "Dia Nacional de Mobilização dos Homens pelo Fim da Violência contra Mulheres (Lei nº 11.489/2007)"],
    ["14 a 21/12", "Semana de Mobilização Nacional para Doação de Medula Óssea (Lei nº 11.930/2009)"]
  ] }
];
