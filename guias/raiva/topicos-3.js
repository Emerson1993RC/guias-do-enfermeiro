/* Profilaxia da raiva humana — situações especiais, pré-exposição e vigilância */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).raiva = (window.GUIA_TOPICOS.raiva || []).concat([
{
  id: "reexposicao", num: "11", titulo: "Reexposição: quem já foi vacinado", grupo: "situacoes", pag: 3,
  fonte: "NT 8/2022 item 2.7 · NT 160/2024 item 7 · NT Conjunta 35/2026 item 4.7",
  resumo: "Esquema anterior completo e comprovado: sem soro. PrEP completa: dias 0 e 3. PEP há menos de 90 dias: completa = nada; incompleta = doses que faltam. PEP com ≥ 2 doses há 90 dias ou mais: dias 0 e 3. Uma dose só = desconsiderar.",
  secoes: [
    { t: "tabela", titulo: "Conduta na reexposição", head: ["Vacinação anterior", "Conduta", "Soro?"], rows: [
      ["<b>PrEP completa</b> (2 doses), em qualquer tempo", "Vacina nos <b>dias 0 e 3</b>", "Não"],
      ["<b>PrEP com 1 dose só</b>", "Desconsiderar a dose: seguir o esquema indicado para o caso, como não vacinado", "Conforme a exposição"],
      ["<b>PEP completa há menos de 90 dias</b>", "<b>Não indicar profilaxia</b>", "Não"],
      ["<b>PEP incompleta há menos de 90 dias</b> (2 ou mais doses)", "Aplicar <b>só as doses que faltam</b>", "Não"],
      ["<b>PEP com 1 dose só</b>", "Desconsiderar: iniciar o esquema indicado para o caso", "Conforme a exposição"],
      ["<b>PEP com pelo menos 2 doses, há 90 dias ou mais</b>", "Vacina nos <b>dias 0 e 3</b>", "Não"]
    ], nota: "Vias para a reexposição: ID 0,2 mL (2 × 0,1 mL) ou IM com o frasco inteiro, nos dias 0 e 3 (NT 8/2022, item 2.7). Cão observável: com PrEP de 2 doses, a vacina é dispensada enquanto o animal é observado (NT 160/2024, item 7.2)." },
    { t: "box", v: "alerta", titulo: "Atenção", html: "<ul><li>Conta o que está <b>comprovado</b> (caderneta, SI-PNI). PrEP incompleta ou sem comprovação = não vacinado (NT 35/2026, item 4.7.6).</li><li>Mesmo em reexposição grave, inclusive por morcego, quem tem esquema completo comprovado <b>não recebe soro</b>, ainda que tenha recebido soro antes (NT 35/2026, item 4.7.1.4).</li><li>Imunocomprometido e quem fez PrEP com controle sorológico ou recebeu outras doses de vacina: avaliar individualmente (NT 8/2022; NT 35/2026).</li></ul>" }
  ]
},
{
  id: "faltosos", num: "12", titulo: "Faltosos e atraso de doses", grupo: "situacoes", pag: 4,
  fonte: "NT 8/2022 item 2.8 · NT 160/2024 item 6",
  resumo: "Não reiniciar o esquema: aplicar a dose no dia em que a pessoa voltar e manter os intervalos seguintes. Fazer busca ativa.",
  secoes: [
    { t: "lista", titulo: "Conduta", numerada: true, itens: [
      "<b>Não reiniciar</b> a profilaxia de quem faltou",
      "Aplicar o imunobiológico prescrito <b>no dia em que a pessoa voltar</b>",
      "Continuar o esquema <b>mantendo os intervalos</b> entre as doses seguintes, como foram propostos no início",
      "Orientar a pessoa sobre a importância de completar o esquema",
      "Fazer <b>busca ativa imediata</b> de quem não vier na data agendada",
      "Soro: o prazo continua sendo até o 7º dia após a 1ª dose da vacina; depois disso, não aplicar"
    ] },
    { t: "box", v: "info", titulo: "Exemplo prático", html: "<p>1ª dose em 02/03 (dia 0) e 2ª em 05/03 (dia 3). A pessoa faltou no dia 09/03 (dia 7) e voltou em 12/03: aplicar a 3ª dose em 12/03 e a 4ª dose 7 dias depois, em 19/03, mantendo o intervalo de 7 dias entre a 3ª e a 4ª doses do esquema original (dia 7 → dia 14).</p><p>Na PrEP da Amazônia (NT 160/2024): se não der para aplicar a 2ª dose no dia 7, aplicá-la na próxima oportunidade.</p>" }
  ]
},
{
  id: "situacoes-especiais", num: "13", titulo: "Gestantes, crianças, imunocomprometidos e cloroquina", grupo: "situacoes", pag: 3,
  fonte: "NT 8/2022 item 2.6 · NT 160/2024 item 8 · NT Conjunta 35/2026 itens 4.2 e 4.7",
  resumo: "Gestação, amamentação e idade não contraindicam a vacina. Imunocomprometidos e usuários de cloroquina: via IM e sorologia. Soro em gestantes, crianças e imunocomprometidos: avaliar caso a caso.",
  secoes: [
    { t: "tabela", titulo: "Particularidades", head: ["Grupo", "Vacina", "Soro"], rows: [
      ["<b>Gestantes e lactantes</b>", "Indicada normalmente, quando houver exposição; sem contraindicação", "Avaliar caso a caso, conforme a exposição (NT 35/2026)"],
      ["<b>Crianças</b>", "Qualquer idade. IM no vasto lateral da coxa se menor de 2 anos", "Avaliar caso a caso; respeitar o volume máximo por músculo (Anexo 1)"],
      ["<b>Imunocomprometidos</b> (doença ou medicamento), PVHIV", "Avaliação individual; preferir a <b>via IM</b>; sorologia (anticorpos neutralizantes) a partir do 14º dia após a última dose", "Exceção à regra “uma vez na vida”: recebe soro e vacina sempre que indicado. Acompanhamento médico indispensável"],
      ["<b>Uso de cloroquina</b> (por exemplo, malária na Amazônia)", "Preferir a <b>via IM</b>; a resposta pode ser menor: indicar sorologia", "Conforme a exposição"]
    ], nota: "NT 160/2024 (item 8): a vacina pode ser usada em crianças de qualquer idade, gestantes, lactantes, doenças intercorrentes e imunocomprometidos, incluindo PVHIV." }
  ]
},
{
  id: "pre-exposicao", num: "14", titulo: "Profilaxia pré-exposição (PrEP)", grupo: "situacoes", pag: 3,
  fonte: "NT 8/2022 item 2.6 · Página “Raiva” do Ministério da Saúde · NT 160/2024",
  resumo: "2 doses (dias 0 e 7), ID ou IM, para quem tem risco permanente (veterinários, biólogos, laboratório, manejo de animais, espeleólogos etc.) e, desde 2024, comunidades de difícil acesso da Amazônia Legal.",
  secoes: [
    { t: "lista", titulo: "Para quem (risco ocupacional permanente)", itens: [
      "Médicos veterinários, biólogos, profissionais de laboratório de virologia e anatomopatologia para raiva",
      "Estudantes de medicina veterinária, zootecnia, biologia, agronomia, agrotécnica e áreas afins",
      "Quem trabalha na captura, contenção, manejo, coleta de amostras, vacinação, pesquisa ou identificação de mamíferos domésticos, de produção ou silvestres (inclusive funcionários de zoológicos)",
      "Espeleólogos, guias de ecoturismo, pescadores e outros profissionais em áreas de risco",
      "Viajantes para áreas de raiva não controlada: avaliação individual, conforme o risco"
    ] },
    { t: "tabela", titulo: "Esquema", head: ["Via", "Doses", "Volume e local"], rows: [
      ["<b>ID</b> (preferida, centralizada e agendada)", "Dias 0 e 7", "0,2 mL dividido em 2 × 0,1 mL; antebraço ou região do deltoide"],
      ["<b>IM</b>", "Dias 0 e 7", "Frasco inteiro (0,5 ou 1,0 mL); deltoide (vasto lateral se menor de 2 anos); nunca no glúteo"]
    ], nota: "Vantagem: numa exposição futura, quem fez PrEP não precisa de soro e recebe menos doses de vacina (só dias 0 e 3). Quem tem risco permanente e faz controle sorológico: se a titulação estiver baixa, uma dose de reforço e novo exame após 14 dias (página oficial do Ministério da Saúde)." },
    { t: "tabela", titulo: "PrEP nas comunidades de difícil acesso da Amazônia Legal (NT 160/2024, Quadro 1)", head: ["Ano", "Público-alvo"], rows: [
      ["2024", "Ribeirinhos e indígenas dos DSEI prioritários, de 1 a 15 anos"],
      ["2025", "+ quilombolas, de 1 a 15 anos"],
      ["2026", "+ comunidades rurais de difícil acesso, de 1 a 15 anos"],
      ["2027", "Todas essas comunidades (indígenas de todos os DSEI) <b>a partir de 1 ano de idade</b>: crianças, adultos, idosos, gestantes, lactantes e imunocomprometidos"]
    ], nota: "Risco: transmissão por morcegos hematófagos. Na estratégia, não há reforço depois da 2ª dose nem sorologia de rotina; via ID priorizada. A NT 160/2024 cita 0,5 mL e 1,0 mL para a dose IM em trechos diferentes: aplique o frasco inteiro, conforme o laboratório." }
  ]
},
{
  id: "notificacao", num: "15", titulo: "Notificação e registro do atendimento", grupo: "vigilancia", pag: 1,
  fonte: "Ficha de Investigação de Atendimento Antirrábico Humano (Sinan) · NT 8/2022 item 2.1 · NT Conjunta 35/2026 item 3.6",
  resumo: "Todo atendimento antirrábico é registrado na Ficha de Investigação de Atendimento Antirrábico Humano (Sinan). As doses vão para o SI-PNI e a caderneta.",
  secoes: [
    { t: "lista", titulo: "O que fazer", numerada: true, itens: [
      "Preencher a <b>Ficha de Investigação de Atendimento Antirrábico Humano</b> (Sinan; CID-10 W64) no primeiro atendimento: dados da pessoa, tipo de exposição, localização e tipo do ferimento, animal agressor, condição do animal, antecedentes vacinais e conduta",
      "Registrar <b>cada dose</b> de vacina e de soro no <b>SI-PNI</b> e na caderneta: nome do imunobiológico (SAR ou IGHAR), data, lote, unidade e vacinador",
      "Atualizar a ficha quando houver mudança: fim da observação do animal, interrupção do tratamento, abandono ou ESAVI",
      "Animal morto ou com sinais de raiva: comunicar a vigilância em saúde/zoonoses do município",
      "Caso suspeito de raiva humana: notificação <b>imediata</b> (em até 24 h) à vigilância"
    ] },
    { t: "tabela", titulo: "Campos da ficha que decidem a conduta", head: ["Campo", "O que marcar"], rows: [
      ["32 · Tipo de exposição", "Contato indireto, arranhadura, lambedura, mordedura, outro (sim/não em cada um)"],
      ["33 · Localização", "Mucosa, cabeça/pescoço, mãos/pés, tronco, membros superiores, membros inferiores"],
      ["34–35 · Ferimento", "Único, múltiplo ou sem ferimento · profundo, superficial, dilacerante"],
      ["37–39 · Antecedentes", "Tratamento anterior (pré ou pós-exposição), se concluído até 90 dias ou após, nº de doses"],
      ["40–42 · Animal", "Espécie (canina, felina, morcego, macaco, raposa, herbívoro doméstico, outra) · condição (sadio, suspeito, raivoso, morto/desaparecido) · passível de observação (só cão/gato)"],
      ["43 · Tratamento indicado", "Pré-exposição · dispensa · observação do animal · observação + vacina · vacina · soro + vacina · esquema de reexposição"],
      ["44–47 · Vacina", "Laboratório, lote, validade e datas de cada dose"],
      ["48–52 · Desfecho", "Condição final do animal após a observação · interrupção e motivo · busca do faltoso · evento adverso"]
    ] },
    { t: "box", v: "info", titulo: "Sobre a ficha disponível neste guia", html: "<p>A ficha anexada é a versão oficial do Sinan de 27/09/2005 (a que você já tinha no Drive). Ela ainda tem espaço para <b>5 doses</b> e lista laboratórios antigos, porque é anterior ao esquema atual de 4 doses (NT 8/2022): preencha só as 4 doses do esquema vigente. Confira com a vigilância do seu município se ela usa uma versão mais nova ou a ficha eletrônica do Sinan.</p>" },
    { t: "fichas", titulo: "Ficha para imprimir", guia: "raiva", so: ["ficha-sinan-atendimento-antirrabico.pdf"] },
    { t: "links", titulo: "Preencher a notificação on-line", itens: [
      { titulo: "Notificações Compulsórias — APS: Atendimento Antirrábico Humano", desc: "Preenche a ficha oficial no navegador e gera o PDF pronto. Os dados do paciente ficam só no seu aparelho.", url: "https://notifica-aps-vjt.vercel.app/anti-rabico/" }
    ] }
  ]
},
{
  id: "fichas-links", num: "16", titulo: "Notas técnicas, cartazes e links oficiais", grupo: "vigilancia", pag: 1,
  fonte: "Ministério da Saúde — página “Raiva” (notas técnicas e publicações)",
  resumo: "Baixe as notas técnicas vigentes, os cartazes oficiais e a ficha do Sinan; acesse as páginas oficiais.",
  secoes: [
    { t: "fichas", titulo: "Documentos salvos no app (funcionam offline)", guia: "raiva" },
    { t: "links", titulo: "Fontes oficiais", itens: [
      { titulo: "Raiva — Ministério da Saúde", desc: "Página oficial: prevenção, pré-exposição, o que fazer após a exposição.", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/r/raiva" },
      { titulo: "Notas técnicas e informativas sobre raiva", desc: "NT 8/2022, 134/2022, 160/2024, NT Conjunta 35/2026 e outras.", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/r/raiva/notas-tecnicas-e-informativas" },
      { titulo: "Publicações sobre raiva", desc: "Cartazes, normas técnicas e protocolo de tratamento da raiva humana.", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/r/raiva/publicacoes" },
      { titulo: "Guia de Vigilância em Saúde — 6ª edição (2024)", desc: "Capítulo de raiva, referência citada pela NT 35/2026.", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/t/tetano-acidental/publicacoes/guia-de-vigilancia-em-saude-6a-edicao.pdf/view" }
    ] }
  ]
}
]);
