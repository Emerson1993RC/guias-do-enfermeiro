/* Guia: Profilaxia da Raiva Humana — Nota Técnica nº 8/2022-CGZV/DEIDT/SVS/MS (protocolo vigente),
   Nota Técnica Conjunta nº 35/2026 (soro antirrábico, reforço das indicações) e cartazes do MS (2022).
   `fonte` + `pag` = documento de origem e página. */
const NT8 = "Nota Técnica nº 8/2022-CGZV/DEIDT/SVS/MS";
const NT35 = "Nota Técnica Conjunta nº 35/2026-CGGI/CGICI/DPNI/CGZHA/DEDT/SVSA/MS";
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).raiva = (window.GUIA_TOPICOS.raiva || []).concat([
{
  id: "primeiro-atendimento", num: "01", titulo: "Primeiro atendimento e classificação da exposição", grupo: "exposicao", pag: 2, fonte: NT8,
  resumo: "Lavar com água e sabão em todos os casos. Classificar como contato indireto, exposição leve ou grave e identificar o animal.",
  secoes: [
    { t: "box", v: "trat", titulo: "Sempre, em qualquer exposição", html:
      "<p><b>Lavar o local abundantemente com água e sabão</b>, o mais rápido possível. Depois, definir a conduta pelo <b>tipo de exposição</b>, pelo <b>animal envolvido</b> e pelo <b>histórico de vacinação antirrábica</b> do paciente.</p>" },
    { t: "box", v: "info", titulo: "Contato indireto", html:
      "<ul><li>Tocar ou dar de comer para animais;</li><li>Lambedura em pele íntegra;</li><li>Contato em pele íntegra com secreções ou excreções de animal, ainda que raivoso, ou de caso humano.</li></ul>" +
      "<p>Não há indicação de profilaxia, <b>exceto quando o animal é morcego</b>.</p>" },
    { t: "box", v: "diag", titulo: "Exposição leve", html:
      "<ul><li>Mordedura ou arranhadura <b>superficial</b> no tronco ou nos membros, <b>exceto mãos e pés</b>;</li><li>Lambedura de lesões superficiais.</li></ul>" },
    { t: "box", v: "alerta", titulo: "Exposição grave", html:
      "<ul><li>Mordedura ou arranhadura nas <b>mucosas</b>, no <b>segmento cefálico</b>, nas <b>mãos ou nos pés</b>;</li>" +
      "<li>Mordedura ou arranhadura <b>múltiplas ou extensas</b>, em qualquer região do corpo;</li>" +
      "<li>Mordedura ou arranhadura <b>profunda</b>, mesmo que puntiforme;</li>" +
      "<li>Lambedura de lesões profundas ou de mucosas, mesmo que intactas;</li>" +
      "<li>Mordedura ou arranhadura causada por <b>mamífero silvestre</b>.</li></ul>" +
      "<p>Agressão por <b>morcego ou outro mamífero silvestre</b> (inclusive domiciliado) é <b>sempre classificada como grave</b>.</p>" },
    { t: "texto", titulo: "O que perguntar", html:
      "<ul><li>Data e hora da exposição; local do corpo; ferimento único ou múltiplo; superficial, profundo ou dilacerante;</li>" +
      "<li>Espécie do animal e se ele <b>pode ser observado por 10 dias</b> (cão ou gato); se apresentava sinais sugestivos de raiva; se a agressão foi provocada;</li>" +
      "<li>Antecedente de <b>vacina ou soro antirrábico</b> (pré ou pós-exposição), número de doses, data de conclusão e comprovante;</li>" +
      "<li>Peso do paciente (para o soro), gestação e imunossupressão.</li></ul>" +
      "<p>Use a <a href=\"#/raiva/calc-conduta\"><b>calculadora de conduta</b></a>.</p>" }
  ]
},
{
  id: "animal-agressor", num: "02", titulo: "O animal envolvido", grupo: "exposicao", pag: 2, fonte: NT8,
  resumo: "Cão ou gato observável: observar 10 dias. Silvestres e morcegos: sempre grave. Herbívoros de produção: avaliar o contato.",
  secoes: [
    { t: "box", v: "diag", titulo: "Cão ou gato", html:
      "<p><b>Animal observável:</b> cão ou gato sem sinais sugestivos de raiva, domiciliado ou não, em que seja possível verificar, durante 10 dias, o comportamento normal (alimentar-se e beber água normalmente).</p>" +
      "<p><b>Sinais sugestivos de raiva:</b> dificuldade para ingerir ou recusa de água, engasgos, salivação excessiva, paralisia de cabeça, pescoço ou de qualquer membro, arrastar as pernas, esconder-se, inquietação ou quietude anormal, entre outros.</p>" +
      "<p>Se o animal tem sinais sugestivos de raiva no momento da agressão, indicar a profilaxia. Sem sinais: <b>observar por 10 dias e não iniciar a profilaxia</b>. Ver <a href=\"#/raiva/observacao-10-dias\">observação por 10 dias</a>.</p>" },
    { t: "box", v: "alerta", titulo: "Mamíferos silvestres e morcegos", html:
      "<p>Morcegos de qualquer espécie, micos (sagui ou “soim”), macacos, raposas, guaxinins, quatis, gambás, capivaras, cachorros do mato, felídeos selvagens, javalis, entre outros, são <b>animais de risco mesmo que domiciliados</b>.</p>" +
      "<p>Lavar o local e <b>iniciar imediatamente soro (SAR ou IGHAR) + vacina</b> (4 doses: dias 0, 3, 7 e 14). Com <b>morcego</b>, indicar soro + vacina em <b>qualquer tipo de exposição</b>, inclusive contato indireto.</p>" },
    { t: "box", v: "info", titulo: "Mamíferos domésticos de interesse econômico (produção)", html:
      "<p>Bovinos, bubalinos, equídeos, caprinos, ovinos e suínos também são animais de risco. Verificar se o contato foi direto ou indireto e avaliar criteriosamente a indicação, considerando o risco epidemiológico local.</p>" +
      "<p>Indicada principalmente a trabalhadores rurais em contato com <b>animais positivos</b>, em especial os que tiveram contato com a mucosa da boca do animal (tentaram <b>desengasgar</b> o animal). Considerar que trabalhadores rurais comumente têm lesões de pele.</p>" }
  ]
},
{
  id: "quadro-conduta", num: "03", titulo: "Esquema de profilaxia pós-exposição (quadro do MS)", grupo: "profilaxia", pag: 4, fonte: NT8,
  resumo: "Conduta por tipo de exposição e animal: lavar, observar, vacina (dias 0, 3, 7 e 14) ou soro + vacina.",
  secoes: [
    { t: "tabela", titulo: "Conduta conforme o animal e o tipo de exposição",
      intro: "<p class=\"muted\">Em todos os casos: <b>lavar com água e sabão</b>. Vacina = 4 doses nos dias 0, 3, 7 e 14 (ID ou IM). Soro = SAR ou IGHAR.</p>",
      head: ["Exposição", "Cão ou gato observável, sem sinais de raiva", "Cão ou gato não observável ou com sinais de raiva", "Herbívoro doméstico (produção)", "Silvestre (raposa, macaco, sagui…)", "Morcego"],
      rows: [
        ["<b>Contato indireto</b>", "Não indicar profilaxia", "Não indicar profilaxia", "Não indicar profilaxia", "Não indicar profilaxia", "<b>Soro + vacina</b>"],
        ["<b>Leve</b>", "Não iniciar. Observar 10 dias; se morrer, desaparecer ou tiver sinais de raiva: <b>vacina</b>", "<b>Vacina</b>", "<b>Vacina</b>", "<b>Soro + vacina</b>", "<b>Soro + vacina</b>"],
        ["<b>Grave</b>", "Não iniciar. Observar 10 dias; se morrer, desaparecer ou tiver sinais de raiva: <b>soro + vacina</b>", "<b>Soro + vacina</b>", "<b>Soro + vacina</b>", "<b>Soro + vacina</b>", "<b>Soro + vacina</b>"]
      ],
      nota: "Quadro dos cartazes “Profilaxia da Raiva Humana” do Ministério da Saúde (2022), conforme a NT nº 8/2022. Quem já tem vacinação antirrábica completa segue as regras de <a href=\"#/raiva/reexposicao\">reexposição</a> (sem soro)." }
  ]
},
{
  id: "observacao-10-dias", num: "04", titulo: "Observação do cão ou gato por 10 dias", grupo: "exposicao", pag: 2, fonte: NT8,
  resumo: "Vivo e saudável no 10º dia: encerrar o caso sem profilaxia. Se morrer, desaparecer ou tiver sinais de raiva: iniciar imediatamente.",
  secoes: [
    { t: "texto", titulo: "Por que 10 dias", html:
      "<p>No cão e no gato, a excreção do vírus na saliva começa de 2 a 5 ou mais dias antes dos sinais clínicos e a morte costuma ocorrer até o 5º dia após o início dos sintomas. Se o animal permanecer <b>vivo e saudável durante 10 dias</b>, a raiva é descartada e não há risco de transmissão.</p>" },
    { t: "lista", titulo: "Conduta", itens: [
      "Lavar o ferimento com água e sabão e <b>não iniciar a profilaxia</b>;",
      "Orientar o tutor ou a pessoa agredida a observar o animal e retornar <b>imediatamente</b> se ele adoecer, mudar de comportamento, morrer ou desaparecer;",
      "<b>Vivo e saudável no 10º dia:</b> suspender a observação e encerrar o caso, sem indicar profilaxia (independentemente do tipo de exposição);",
      "<b>Morreu, desapareceu ou apresentou sinais de raiva</b> e o diagnóstico não pode ser afastado: iniciar <b>imediatamente</b> — exposição leve: vacina (dias 0, 3, 7 e 14); exposição grave: soro + vacina;",
      "Registrar a condição final do animal na ficha do Sinan (campo 48)."
    ]},
    { t: "box", v: "info", titulo: "Reforço da NT 35/2026", html:
      "<p>Em acidentes causados por cães de domicílio e comunitários <b>clinicamente saudáveis e passíveis de observação</b>, a pessoa agredida não necessita de soro ou vacina, mesmo sendo acidente grave.</p><p class=\"nota\">Fonte: " + NT35 + ", pág. 4.</p>" }
  ]
},
{
  id: "vacina", num: "05", titulo: "Vacina antirrábica: esquemas, vias e doses", grupo: "profilaxia", pag: 3, fonte: NT8,
  resumo: "Pós-exposição: 4 doses (dias 0, 3, 7 e 14). Pré-exposição: 2 doses (dias 0 e 7). ID 0,2 mL em 2 sítios ou IM com o frasco todo.",
  secoes: [
    { t: "esquemas", titulo: "Esquemas da vacina raiva (inativada)", cols: ["Esquema"], grupos: [
      { nome: "Pós-exposição (PEP)", itens: [
        { f: "4 doses", a: "Dias <b>0, 3, 7 e 14</b>, via intradérmica (ID) ou intramuscular (IM)." }
      ]},
      { nome: "Pré-exposição (PrEP)", itens: [
        { f: "2 doses", a: "Dias <b>0 e 7</b>, ID ou IM. Recomenda-se a via ID, centralizada e agendada em locais com profissionais treinados." }
      ]},
      { nome: "Reexposição (quem já foi vacinado)", itens: [
        { f: "2 doses", a: "Dias <b>0 e 3</b>, ID ou IM, sem soro. Ver <a href=\"#/raiva/reexposicao\">reexposição</a>." }
      ]}
    ]},
    { t: "duas", titulo: "Como aplicar",
      a: { tipo: "atb", rotulo: "Via intradérmica (ID)", passos: [
        "Volume da dose: <b>0,2 mL</b>, dividido em <b>duas aplicações de 0,1 mL</b> em dois sítios distintos, seja a apresentação de 0,5 mL ou 1,0 mL;",
        "Local: inserção do músculo deltoide ou antebraço;",
        "Confirmar a <b>formação da pápula</b>. Se a vacina for aplicada por engano no subcutâneo ou no músculo, repetir garantindo a via ID."
      ]},
      b: { tipo: "nao-atb", rotulo: "Via intramuscular (IM)", passos: [
        "Dose total: 0,5 mL ou 1,0 mL (conforme o laboratório). <b>Administrar todo o volume do frasco</b>;",
        "Local: deltoide; vasto lateral da coxa em menores de 2 anos;",
        "<b>Não aplicar no glúteo.</b>"
      ]},
      nota: "A troca de via (ID ↔ IM) durante o esquema pode ser feita. Pessoas com imunossupressão devem ser avaliadas individualmente." }
  ]
},
{
  id: "soro", num: "06", titulo: "Soro (SAR) e imunoglobulina (IGHAR)", grupo: "profilaxia", pag: 1, fonte: NT8,
  resumo: "SAR 40 UI/kg ou IGHAR 20 UI/kg, no dia 0 ou até o 7º dia após a 1ª dose da vacina. Infiltrar o máximo possível na lesão.",
  secoes: [
    { t: "esquemas", titulo: "Dose", cols: ["Dose"], grupos: [
      { nome: "Imunização passiva", itens: [
        { f: "Soro antirrábico (SAR) — equino", a: "<b>40 UI/kg</b> de peso. Não exceder a dose (o excesso de anticorpos pode interferir na resposta à vacina)." },
        { f: "Imunoglobulina humana antirrábica (IGHAR)", a: "<b>20 UI/kg</b> de peso." }
      ]}
    ], nota: "Calcule a dose e o volume na <a href=\"#/raiva/calc-conduta\"><b>calculadora de conduta</b></a>. Confira sempre a concentração (UI/mL) no frasco." },
    { t: "box", v: "alerta", titulo: "Prazo", html:
      "<p>Administrar <b>no dia 0</b>, junto com a 1ª dose da vacina. Se não estiver disponível, o mais rápido possível, <b>até o 7º dia após a 1ª dose</b> da vacina. <b>Depois desse prazo é contraindicado.</b></p>" },
    { t: "lista", titulo: "Técnica", itens: [
      "Havendo identificação da(s) lesão(ões), recentes ou cicatrizadas, <b>infiltrar o volume total, ou o máximo possível, dentro ou ao redor da(s) lesão(ões)</b>;",
      "O restante vai por via IM, respeitando o volume máximo de cada grupo muscular, de preferência no músculo mais próximo da lesão;",
      "Não aplicar no mesmo grupo muscular nem no mesmo sítio da vacina; nunca misturar soro e vacina na mesma seringa;",
      "O soro pode ser diluído em SF 0,9% para permitir infiltração adequada, sem ultrapassar a dose total calculada (NT 35/2026);",
      "Lesões múltiplas, exposição a morcego ou de mucosas: pode-se aplicar por via IM distante da lesão (NT 35/2026)."
    ]},
    { t: "box", v: "info", titulo: "Regras da NT 35/2026", html:
      "<ul><li>Soro indicado <b>apenas em exposições graves</b> (e em qualquer exposição a morcego); em exposições leves, só a vacina;</li>" +
      "<li><b>O soro é usado uma única vez na vida</b> do indivíduo. <b>Exceção:</b> imunocomprometido recebe, sistematicamente, soro e vacina, e faz <b>sorologia após o 14º dia</b> da última dose, com acompanhamento médico;</li>" +
      "<li>Quem tem PrEP ou PEP completa comprovada <b>não recebe soro</b> na reexposição;</li>" +
      "<li><b>Novo soro na rede:</b> VINRAB 1000 UI (Vins Bioproducts), frasco de 5 mL, via IM, conservar entre 2 °C e 8 °C sem congelar; depois de aberto, usar imediatamente e descartar o que sobrar.</li></ul>" +
      "<p class=\"nota\">Fonte: " + NT35 + ", págs. 2 a 5.</p>" }
  ]
},
{
  id: "escassez-soro", num: "07", titulo: "Uso do soro em período de escassez", grupo: "profilaxia", pag: 4, fonte: NT35,
  resumo: "Infiltrar a maior quantidade possível na ferida e só abrir nova ampola se a anterior não bastar para a região. Não abrir ampola só para a dose IM.",
  secoes: [
    { t: "box", v: "alerta", titulo: "NT 134/2022, item 2.10 (citado na NT 35/2026)", html:
      "<p>Infiltrar na(s) lesão(ões) a maior quantidade possível de SAR ou IGHAR, dentro ou o mais próximo possível da ferida, considerando o volume que a região anatômica permite e a dose calculada, avaliando criteriosamente a necessidade de abrir uma segunda ou terceira ampola.</p>" +
      "<p><b>Exemplo:</b> paciente de 100 kg → 4.000 UI de SAR = 20 mL = 4 ampolas. O profissional abre a 1ª ampola e infiltra no ferimento; <b>só abre a 2ª se o volume da 1ª for insuficiente</b> para infiltrar toda a região, e assim por diante. <b>Não se recomenda abrir uma ampola apenas para aplicar o restante da dose por via IM.</b></p>" },
    { t: "texto", titulo: "NT 8/2022", html: "<p>Em situações excepcionais de escassez de IGHAR ou SAR, fazer <b>somente a infiltração no local da ferida</b>.</p><p class=\"nota\">Fonte: " + NT8 + ", pág. 2. Siga também as notas de contingência da sua Secretaria Estadual de Saúde.</p>" }
  ]
},
{
  id: "reexposicao", num: "08", titulo: "Reexposição: quem já foi vacinado", grupo: "situacoes", pag: 3, fonte: NT8,
  resumo: "Sem soro. PrEP completa: vacina nos dias 0 e 3. PEP completa até 90 dias: nada; após 90 dias: dias 0 e 3. Uma dose só: desconsiderar.",
  secoes: [
    { t: "tabela", titulo: "Conduta na reexposição",
      head: ["Vacinação anterior", "Intervalo", "Conduta"],
      rows: [
        ["<b>PrEP completa</b> (2 doses)", "Qualquer", "Vacina nos dias <b>0 e 3</b>. Sem soro."],
        ["<b>PEP completa</b>", "Até 90 dias", "<b>Não indicar profilaxia.</b>"],
        ["<b>PEP incompleta</b> (2 ou mais doses)", "Até 90 dias", "Administrar as <b>doses faltantes</b>. Sem soro."],
        ["<b>PEP com pelo menos 2 doses</b>", "Após 90 dias", "Vacina nos dias <b>0 e 3</b>. Sem soro."],
        ["<b>Apenas 1 dose</b> (PrEP ou PEP)", "Qualquer", "<b>Desconsiderar</b> e iniciar o esquema indicado para o caso."],
        ["PrEP <b>incompleta ou sem comprovante</b>", "Qualquer", "Tratar como <b>não vacinado</b> (inclusive com soro, se indicado) — NT 35/2026."]
      ],
      nota: "Reexposição: ID 0,2 mL (2 × 0,1 mL) ou IM com o frasco todo, como na vacina. Mesmo em reexposição grave (ex.: morcego), quem tem esquema completo comprovado não recebe soro, ainda que tenha recebido soro antes (NT 35/2026, pág. 5)." },
    { t: "box", v: "alerta", titulo: "Atenção", html:
      "<ul><li><b>Imunocomprometido grave</b> pode não desenvolver anticorpos após PrEP ou PEP e necessitar de soro/imunoglobulina na exposição; avaliação médica (NT 35/2026);</li>" +
      "<li>Profissionais com PrEP que fazem controle sorológico, ou que receberam outras doses, devem ser avaliados individualmente.</li></ul>" }
  ]
},
{
  id: "faltosos", num: "09", titulo: "Paciente faltoso e esquema interrompido", grupo: "situacoes", pag: 4, fonte: NT8,
  resumo: "Não reiniciar. Aplicar a dose no dia em que o paciente voltar e manter os intervalos seguintes do esquema original. Busca ativa.",
  secoes: [
    { t: "lista", titulo: "Conduta", itens: [
      "<b>Não é necessário reiniciar</b> a profilaxia;",
      "Aplicar o(s) imunobiológico(s) prescrito(s) <b>no dia em que o paciente comparecer</b> e continuar o esquema, mantendo os intervalos das doses seguintes conforme o esquema original;",
      "Orientar a importância de completar o esquema e fazer <b>busca ativa imediata</b> de quem não comparecer nas datas agendadas;",
      "Registrar a interrupção e o motivo na ficha do Sinan (campos 49 a 51)."
    ]}
  ]
},
{
  id: "situacoes-especiais", num: "10", titulo: "Situações especiais", grupo: "situacoes", pag: 5, fonte: NT35,
  resumo: "Imunocomprometidos: soro + vacina e sorologia. Crianças e gestantes: avaliar caso a caso. Feridas cicatrizadas: infiltrar mesmo assim.",
  secoes: [
    { t: "lista", titulo: "Pontos da NT 35/2026", itens: [
      "<b>Imunocomprometidos:</b> recebem, sistematicamente, soro e vacina; sorologia após o 14º dia da última dose; acompanhamento médico indispensável;",
      "<b>Crianças, gestantes e imunocomprometidos:</b> o uso do soro deve ser avaliado caso a caso, conforme o tipo de exposição;",
      "<b>Feridas cicatrizadas:</b> indicar a infiltração local sempre que possível;",
      "<b>PrEP incompleta ou não documentada:</b> tratar como não vacinado, indicando o soro;",
      "<b>Animais silvestres:</b> em caso confirmado ou suspeito de espoliação, principalmente por morcego, há indicação de soro."
    ]},
    { t: "box", v: "info", titulo: "Gestação", html: "<p>A gestação não contraindica a profilaxia pós-exposição: a raiva é quase sempre fatal. Registre a gestação na ficha do Sinan (campo 12).</p>" }
  ]
},
{
  id: "notificacao", num: "11", titulo: "Notificação e registro", grupo: "notificacao", pag: 3, fonte: NT35,
  resumo: "Todo atendimento antirrábico é registrado na ficha do Sinan (CID W64) e as doses no SI-PNI e no Sinan. Encerrar após o desfecho.",
  secoes: [
    { t: "lista", titulo: "Como registrar", itens: [
      "Preencher a <b>Ficha de Investigação — Atendimento Antirrábico Humano</b> (Sinan, CID W64) em todo atendimento por exposição a animal potencialmente transmissor da raiva;",
      "Registrar as doses de vacina e de soro no <b>SI-PNI</b> e no <b>Sinan</b>, com data, lote, laboratório e unidade; anotar na caderneta de vacinação;",
      "Ao fim da observação do animal ou do esquema, registrar a <b>condição final do animal</b> (campo 48) e a <b>data de encerramento</b> (campo 60);",
      "A ficha ainda traz espaço para 5 doses de vacina (esquema antigo): preencha as 4 datas do esquema atual (dias 0, 3, 7 e 14)."
    ]},
    { t: "fichas", guia: "raiva", titulo: "Ficha e notas técnicas" }
  ]
},
{
  id: "calc-conduta", num: "12", titulo: "Calculadora de conduta antirrábica", grupo: "utilitarios", pag: 4, fonte: NT8,
  resumo: "Informe o animal, o tipo de exposição e a vacinação anterior: mostra a conduta, as datas das doses e o volume do soro pelo peso.",
  secoes: [
    { t: "raiva", titulo: "Conduta pós-exposição" }
  ]
}
]);
