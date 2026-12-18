/* Tuberculose — prevenção (contatos, ILTB, BCG) e vigilância
   Fontes: Manual de Recomendações (2019), Nota Informativa nº 4/2024-CGTM, folder 3HP,
   Protocolo de Enfermagem (2022), Boletim Epidemiológico de Tuberculose — número especial, março 2026 */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).tuberculose = (window.GUIA_TOPICOS.tuberculose || []).concat([
{
  id: "contatos", num: "19", titulo: "Avaliação de contatos", grupo: "prevencao", pag: 216,
  fonte: "Manual de Recomendações 2019 (cap. 5 de Vigilância, Figuras 11 e 12)",
  resumo: "Quem investigar, como organizar a lista e o fluxograma para ≥ 10 anos e < 10 anos.",
  secoes: [
    { t: "lista", titulo: "Casos índice que exigem avaliação de contatos", itens: [
      "TB pulmonar ou laríngea com escarro positivo (baciloscopia, TRM-TB ou cultura)",
      "TB pulmonar sem confirmação bacteriológica (critério clínico)",
      "TB extrapulmonar, PVHIV com forma não infectante e crianças: para <b>descobrir o caso fonte</b>"] },
    { t: "lista", titulo: "Organização na UBS", numerada: true, itens: [
      "Entrevistar o caso índice logo no diagnóstico",
      "Listar cada contato: nome, idade, tipo de convívio (casa, trabalho, escola), telefone/endereço, sintomas, HIV, outras doenças",
      "Convidar todos para consulta; ACS faz visita a quem não vier",
      "Sintomático → investigar TB; assintomático → PT/IGRA e radiografia",
      "Ofertar teste de HIV a todos",
      "Registrar contatos identificados e examinados (Livro de Registro, campos da ficha do Sinan e do boletim)"] },
    { t: "duas",
      a: { tipo: "atb", rotulo: "Contato ≥ 10 anos, assintomático (Figura 11)", passos: [
        "PT (ou IGRA)",
        "PT ≥ 5 mm → radiografia: normal → <b>tratar ILTB</b>; alterada → investigar TB",
        "PT &lt; 5 mm → repetir em 8 semanas",
        "Conversão (aumento ≥ 10 mm) → radiografia → ILTB; sem conversão → alta com orientação"] },
      b: { tipo: "atb", rotulo: "Contato &lt; 10 anos, assintomático (Figura 12)", passos: [
        "Radiografia + PT juntas",
        "RX normal + PT ≥ 5 mm (com ou sem BCG) → <b>tratar ILTB</b>",
        "RX normal + PT &lt; 5 mm → repetir PT em 8 semanas; conversão → ILTB",
        "RX alterado → escore pediátrico e investigação de TB"] },
      nota: "Contato assintomático vivendo com HIV: tratar ILTB independentemente da PT (afastada TB ativa)." }
  ]
},
{
  id: "iltb-indicacoes", num: "20", titulo: "ILTB: quem investigar e tratar", grupo: "prevencao", pag: 2,
  fonte: "Nota Informativa nº 4/2024-CGTM/DATHI/SVSA/MS (Quadro 1) · Manual de Recomendações 2019 (cap. 8)",
  resumo: "Indicações por resultado de PT/IGRA, PVHIV, gestante e o que o enfermeiro pode solicitar e prescrever.",
  secoes: [
    { t: "box", v: "trat", titulo: "Enfermeiro na ILTB (NI nº 4/2024 + Parecer Cofen nº 40/2023)", html: "O enfermeiro pode <b>solicitar IGRA, prova tuberculínica e radiografia de tórax</b>, <b>indicar e prescrever o tratamento da ILTB</b> e acompanhar até a alta, seguindo os protocolos do MS e com capacitação. Reações adversas → encaminhar à referência." },
    { t: "tabela", titulo: "Indicações de tratamento (Quadro 1 da NI 4/2024)", head: ["Critério", "Quem"], rows: [
      ["<b>Sem PT e sem IGRA</b>", "RN coabitante de caso confirmado em laboratório · PVHIV contato de TB pulmonar confirmada · PVHIV com CD4 &lt; 350 · PVHIV com registro de PT ≥ 5 mm não tratada · PVHIV com cicatriz radiológica de TB sem tratamento anterior"],
      ["<b>PT ≥ 5 mm ou IGRA +</b>", "Contatos adultos e crianças (independentemente da BCG) · PVHIV com CD4 &gt; 350 ou desconhecido · sequela fibrótica de TB na radiografia · anti-TNF ou corticoide &gt; 15 mg/dia de prednisona por &gt; 1 mês · pré-transplante com imunossupressão"],
      ["<b>PT ≥ 10 mm ou IGRA +</b>", "Silicose · neoplasia de cabeça e pescoço, linfoma e hematológicas · neoplasia em quimioterapia imunossupressora · insuficiência renal em diálise · diabetes · baixo peso (&lt; 85% do ideal) · tabagismo (&gt; 1 maço/dia) · calcificação isolada na radiografia"],
      ["<b>Conversão</b> (2ª PT ≥ 10 mm acima da 1ª)", "Contatos de TB confirmada em laboratório · profissionais de saúde · trabalhadores de instituições de longa permanência e do sistema prisional"]
    ], nota: "Antes de tratar, <b>afastar TB ativa</b> (clínica, radiografia e, se sintomas, escarro)." },
    { t: "tabela", titulo: "Situações especiais", head: ["Situação", "Conduta"], rows: [
      ["Gestante sem HIV", "Tratar a ILTB <b>após o parto</b>"],
      ["Gestante com HIV", "Tratar a partir do <b>3º mês</b> de gestação (não usar 3HP)"],
      ["Criança &lt; 2 anos ou &gt; 10 anos", "Usar PT; IGRA só de 2 a 10 anos (≥ 10% indeterminados abaixo de 5 anos)"],
      ["Profissional de saúde", "PT na admissão e anual; se &lt; 10 mm, repetir em 1 a 3 semanas (booster = aumento ≥ 6 mm → não repetir mais); persistindo &lt; 10 mm, PT a cada 12 meses em locais de alto risco — conversão (≥ 10 mm acima) → ILTB"],
      ["Contato de TB MDR/XDR", "Não tratar ILTB de rotina; acompanhar por 2 anos na referência"]
    ] },
    { t: "box", v: "info", titulo: "Leitura da PT", html: "Leitura em <b>48 a 72 h</b> (até 96 h), medindo o maior diâmetro transverso do endurado em milímetros. Registrar sempre o valor em mm, nunca só “reator/não reator”." }
  ]
},
{
  id: "iltb-esquemas", num: "21", titulo: "ILTB: esquemas, doses e seguimento", grupo: "prevencao", pag: 3,
  fonte: "Nota Informativa nº 4/2024 (Quadro 2) · Folder MS 3HP · Manual de Recomendações 2019 (itens 8.6 e 8.7)",
  resumo: "3HP, 4R, 6H/9H: doses, número de doses para alta, interações e notificação no IL-TB.",
  secoes: [
    { t: "tabela", titulo: "Esquemas (Quadro 2 da NI 4/2024)", head: ["Esquema", "Doses para alta", "Prazo", "Doses"], rows: [
      ["<b>3HP</b> isoniazida + rifapentina, 1×/semana", "12 doses semanais", "12 a 15 semanas", "&gt; 14 anos e ≥ 30 kg: 900 + 900 mg (3 cp DFC 300/300). Criança 2–14 anos: por peso (calculadora)"],
      ["<b>4R</b> rifampicina diária", "120 doses", "4 a 6 meses", "Adulto 10 mg/kg (máx. 600 mg) · criança 15 (10–20) mg/kg (máx. 600 mg)"],
      ["<b>9H</b> isoniazida diária", "270 doses", "9 a 12 meses", "Adulto 5–10 mg/kg (máx. 300 mg) · criança 10 mg/kg (máx. 300 mg)"],
      ["<b>6H</b> isoniazida diária", "180 doses", "6 a 9 meses", "Mesma dose; 9H protege mais"]
    ], nota: "O que vale é o número de doses tomadas. Apresentações: isoniazida 100 mg e 300 mg (uso restrito ao 3HP), rifampicina 300 mg cápsula, DFC rifapentina + isoniazida 300/300 mg (NI nº 2/2024)." },
    { t: "tb3hp", titulo: "Calcular dose e calendário", nota: "Mesmo dia da semana em todas as tomadas (ex.: toda quarta-feira). As 12 doses podem ser completadas em até 15 semanas." },
    { t: "lista", titulo: "Escolha do esquema", itens: [
      "<b>3HP</b>: hoje responde por cerca de 82% dos tratamentos preventivos iniciados no país (Boletim 2026); pode em PVHIV, atentando às interações; não em gestante",
      "<b>4R</b>: preferencial acima de 50 anos, criança &lt; 10 anos, hepatopata, contato de monorresistente à H, intolerância à H",
      "<b>Isoniazida</b>: quando a rifamicina interage (ex.: inibidor de protease) ou contato de monorresistente à R",
      "Contraindicações do 3HP: gestação, contato de monorresistência à H ou à R, efeito adverso grave prévio a um dos fármacos"] },
    { t: "lista", titulo: "Seguimento", itens: [
      "Tomada única, em jejum (1 h antes ou 2 h após o café)",
      "Consultas a cada 30 dias (até 60 dias se boa adesão e baixo risco de hepatotoxicidade)",
      "Função hepática se alto risco: álcool, hepatopatia, uso de outras drogas hepatotóxicas, PVHIV",
      "Orientar urina alaranjada (rifamicinas) e retorno se sintomas de TB durante ou após",
      "Notificar no <b>IL-TB</b> ao iniciar e <b>encerrar após a alta</b>"] }
  ]
},
{
  id: "rn-bcg", num: "22", titulo: "Recém-nascido exposto, amamentação e BCG", grupo: "prevencao", pag: 165,
  fonte: "Manual de Recomendações 2019 (Figura 10; itens 8.2 e 9)",
  resumo: "RN coabitante de bacilífero: quimioprofilaxia primária, PT aos 3 meses e decisão sobre a BCG.",
  secoes: [
    { t: "fluxo", passos: [
      { pergunta: "RN mora com caso de TB pulmonar bacilífero?", sim: { tipo: "atb", html: "<b>Não vacinar com BCG ainda.</b> Iniciar quimioprofilaxia primária com isoniazida ou rifampicina." }, nao: { tipo: "nao-atb", html: "BCG ao nascer, conforme o calendário." } },
      { pergunta: "Após 3 meses, PT ≥ 5 mm?", sim: { tipo: "atb", html: "Infectado: <b>manter</b> mais 3 meses (H, total 6) ou mais 1 mês (R, total 4). <b>Não vacinar</b> com BCG." }, nao: { tipo: "nao-atb", html: "<b>Suspender</b> a quimioprofilaxia e <b>vacinar com BCG</b>." } }
    ], nota: "Mãe com TB na gestação ou no parto: avaliar TB congênita." },
    { t: "box", v: "info", titulo: "Amamentação", html: "Sem contraindicação, exceto mastite tuberculosa. Usar máscara cirúrgica ao amamentar e cuidar do bebê enquanto a baciloscopia da mãe for positiva." },
    { t: "box", v: "diag", titulo: "BCG", html: "Dose única <b>ao nascer ou o mais cedo possível</b>, intradérmica. Criança de até 4 anos, 11 meses e 29 dias não vacinada pode receber, se assintomática e sem imunodepressão. <b>Revacinação não é indicada.</b> Criança vivendo com HIV a partir de 5 anos não deve ser vacinada. Protege contra as formas graves (miliar e meníngea)." }
  ]
},
{
  id: "notificacao", num: "23", titulo: "Notificação: Sinan, IL-TB e Site-TB", grupo: "vigilancia", pag: 129,
  fonte: "Protocolo de Enfermagem 2022 (cap. 4.2.2) · Manual de Recomendações 2019 (cap. de vigilância) · Ficha Sinan NET v5 · NI nº 2/2025",
  resumo: "Qual sistema usar, quando notificar, como preencher datas em transferência e retratamento e os instrumentos de registro da UBS.",
  secoes: [
    { t: "tabela", titulo: "Três sistemas", head: ["Sistema", "O que entra", "Quem"], rows: [
      ["<b>Sinan-TB</b>", "Todo caso de TB <b>confirmado</b> (laboratorial ou clínico) com Esquema Básico; boletim mensal; encerramento", "Unidade que diagnosticou/acompanha"],
      ["<b>Site-TB</b>", "Esquemas especiais, TB drogarresistente e micobactéria não tuberculosa", "Referência secundária/terciária"],
      ["<b>IL-TB</b>", "Toda pessoa em tratamento da ILTB (início e encerramento)", "Unidade que trata a ILTB"]
    ], nota: "TB é doença de notificação compulsória (Portaria de Consolidação nº 4/2017). Não se notifica caso suspeito. Laboratórios também notificam e devem avisar a unidade em até 1 semana." },
    { t: "tabela", titulo: "Instrumentos de registro na UBS", head: ["Instrumento", "Quando"], rows: [
      ["Livro de Registro do Sintomático Respiratório", "Todo SR identificado"],
      ["Ficha de Notificação/Investigação de TB (Sinan)", "Ao confirmar o diagnóstico"],
      ["Livro de Registro de Pessoas com TB e Acompanhamento do Tratamento", "Do início à alta; base do estudo de coorte"],
      ["Boletim de Acompanhamento (Sinan)", "<b>Todo mês</b>: baciloscopias, TDO, contatos, HIV/TARV, situação"],
      ["Prontuário e ficha de TDO", "A cada tomada observada"]
    ] },
    { t: "tabela", titulo: "Datas na ficha", head: ["Situação", "Notificação", "Diagnóstico", "Início do tratamento"], rows: [
      ["Caso novo", "Nova", "Nova", "Nova"],
      ["Transferência (nova notificação pela unidade que recebe)", "Nova", "<b>Mesma</b> da origem", "<b>Mesma</b> da origem"],
      ["Recidiva ou reingresso após interrupção", "Nova", "Nova (com novo exame)", "Nova"]
    ], nota: "Transferência dentro do país não é encerrada como “transferência” — a unidade de destino notifica de novo. Comunicar a SMS de residência quando o caso for acompanhado em outro município." },
    { t: "box", v: "alerta", titulo: "Preenchimento", html: "Evitar campos em branco ou “ignorado”: são eles que calculam testagem de HIV, contatos examinados e TDO. Óbito com menção de TB em residente do território → a equipe da APS avalia os contatos." },
    { t: "box", v: "info", titulo: "Termo novo no Site-TB", html: "A NI nº 2/2025 substituiu “abandono” por <b>“interrupção do tratamento”</b> no Site-TB. Na ficha do Sinan v5 o campo ainda se chama “reingresso após abandono” / “abandono”." }
  ]
},
{
  id: "encerramento", num: "24", titulo: "Encerramento do caso", grupo: "vigilancia", pag: 346,
  fonte: "Manual de Recomendações 2019 (Quadro 54 e cap. de vigilância)",
  resumo: "Critérios de cura, tratamento completo, interrupção, falência, óbito e mudança de esquema.",
  secoes: [
    { t: "tabela", head: ["Encerramento", "Critério"], rows: [
      ["<b>Cura</b>", "Pulmonar inicialmente positiva com <b>2 baciloscopias negativas</b>: uma em qualquer mês do acompanhamento e outra no final (5º ou 6º mês)"],
      ["<b>Tratamento completo</b>", "Completou o tempo previsto, alta por critérios clínicos e radiológicos, sem baciloscopia/cultura de controle"],
      ["<b>Interrupção</b> (“abandono” no Sinan)", "<b>30 dias consecutivos ou mais</b> sem tomar a medicação. Interrupção primária: usou menos de 30 dias e parou por 30 dias ou mais, ou não iniciou o tratamento"],
      ["<b>Falência</b>", "Baciloscopia positiva no final; ++/+++ mantida até o 4º mês; ou negativou e voltou a positivar por 2 meses seguidos a partir do 4º mês"],
      ["<b>Óbito por TB / por outra causa</b>", "Conforme a causa básica registrada no SIM"],
      ["<b>TB DR</b> / <b>mudança de esquema</b>", "Resistência confirmada ou troca de esquema por reação adversa/falência: encerra no Sinan e notifica no Site-TB"],
      ["<b>Transferência</b>", "Só para outro país"]
    ] },
    { t: "box", v: "alerta", titulo: "Antes de encerrar como interrupção", html: "Fazer e registrar a busca ativa (telefone, visita do ACS, contato com a família). Se a pessoa voltar, notificar de novo como <b>reingresso</b>, com novos exames de diagnóstico (baciloscopia, TRM-TB, cultura + TS)." }
  ]
},
{
  id: "indicadores", num: "25", titulo: "Indicadores e situação da TB no Brasil", grupo: "vigilancia", pag: 14,
  fonte: "Boletim Epidemiológico de Tuberculose — número especial, março de 2026 · Protocolo de Enfermagem 2022 (item 4.2.2.6)",
  resumo: "Números nacionais mais recentes e os indicadores que a UBS deve acompanhar.",
  secoes: [
    { t: "tabela", titulo: "Brasil (Boletim 2026)", head: ["Indicador", "Valor"], rows: [
      ["Casos novos em 2025", "<b>84.368</b> (39,5 por 100 mil hab.; −2,1% em relação a 2024)"],
      ["Óbitos por TB em 2024", "<b>6.376</b> (3,0 por 100 mil) — o maior valor da série"],
      ["Cura dos casos novos com confirmação laboratorial", "Caiu de 74,6% (2019) para <b>65,5%</b> (2024)"],
      ["Testagem para HIV nos casos novos (2025)", "<b>86,2%</b> — caiu discretamente"],
      ["Tratamento preventivo (TPT) com 3HP (2025)", "<b>81,7%</b> dos tratamentos iniciados"]
    ], nota: "Fonte: Boletim Epidemiológico especial de TB, SVSA/MS, março de 2026." },
    { t: "tabela", titulo: "Indicadores da UBS", head: ["Indicador", "Cálculo / meta"], rows: [
      ["SR identificados", "SR identificados ÷ população adscrita (esperado ~1%/ano)"],
      ["SR examinados", "Examinados ÷ identificados"],
      ["Positividade", "Confirmados ÷ examinados"],
      ["Contatos examinados", "Examinados ÷ identificados (meta 100%)"],
      ["Cura e interrupção", "Coorte do Livro de Registro (última página do livro)"],
      ["Testagem de HIV", "Casos com resultado de HIV ÷ casos novos"]
    ] }
  ]
},
{
  id: "populacoes", num: "26", titulo: "Populações vulneráveis", grupo: "vigilancia", pag: 56,
  fonte: "Protocolo de Enfermagem 2022 (item 2.3) · Manual de Recomendações 2019 (Quadro 1 e cap. 6 de populações)",
  resumo: "PVHIV, população privada de liberdade, em situação de rua, indígenas, profissionais de saúde: o que muda na abordagem.",
  secoes: [
    { t: "tabela", head: ["População", "O que muda"], rows: [
      ["<b>PVHIV</b>", "Investigar TB em toda consulta, qualquer tempo de tosse; TRM-TB + cultura + TS; LF-LAM; ILTB conforme CD4/PT; TARV em até 7 dias do início do tratamento da TB"],
      ["<b>Privados de liberdade</b>", "Busca ativa na entrada e periódica; qualquer tempo de tosse; TDO na unidade prisional; garantir continuidade na saída (egresso)"],
      ["<b>Situação de rua</b>", "Acolhimento sem julgamento; Consultório na Rua; TDO em local pactuado (abrigo, centro de convivência); redução de danos (Caps-AD); apoio para documentos e benefícios"],
      ["<b>Indígenas</b>", "Articular com DSEI e EMSI; busca ativa nas aldeias; respeito à cultura; qualquer tempo de tosse"],
      ["<b>Profissionais de saúde</b>", "PT admissional e seriada; qualquer tempo de tosse; TRM-TB + cultura + TS"],
      ["<b>Diabetes</b>", "Tosse ≥ 2 semanas; TDO; controle glicêmico"],
      ["<b>Imigrantes</b>", "Qualquer tempo de tosse; protocolo de transferência internacional quando mudar de país"]
    ] },
    { t: "box", v: "info", titulo: "Linguagem e estigma", html: "Tratar pelo nome, evitar “faltoso”, “abandono”, “aidético”, “tuberculoso”. A NI 2/2025 já adotou “interrupção do tratamento”. Sigilo do diagnóstico, inclusive diante de empregador e escola." }
  ]
},
{
  id: "fichas-links", num: "27", titulo: "Fichas, documentos e links", grupo: "vigilancia", pag: 1,
  fonte: "Ministério da Saúde · Portal Sinan",
  resumo: "Ficha do Sinan, boletim de acompanhamento, livro de registro, protocolos e notas para baixar.",
  secoes: [
    { t: "fichas", guia: "tuberculose" },
    { t: "links", itens: [
      { titulo: "Publicações de tuberculose (Ministério da Saúde)", desc: "Manual, protocolo de enfermagem, folders, livro de registro.", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/tuberculose" },
      { titulo: "Portal Sinan — Tuberculose", desc: "Ficha de notificação v5, tela de acompanhamento e instrutivo.", url: "https://portalsinan.saude.gov.br/tuberculose" },
      { titulo: "Boletim Epidemiológico de TB — número especial, março 2026", desc: "Dados de 2025 por UF e capitais (PDF de 3,5 MB).", url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/boletins/epidemiologicos/especiais/2026/boletim-epidemiologico-de-tuberculose-numero-especial-mar-2026.pdf" },
      { titulo: "Site-TB e IL-TB", desc: "Sistemas de tratamentos especiais e de ILTB (acesso com login).", url: "http://sitetb.saude.gov.br/" },
      { titulo: "Receituário Varjota — Tuberculose", desc: "Página de apoio que serviu de referência para este guia.", url: "https://receituariovarjota.vercel.app/tuberculose.html" }
    ] }
  ]
}
]);
