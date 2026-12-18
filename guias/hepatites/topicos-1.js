/* Hepatites virais — mapas de conduta rápida e calculadoras
   Fontes: PCDT Hepatite C e Coinfecções (Portaria SCTIE/MS nº 39, de 20/07/2026),
   PCDT Hepatite B e Coinfecções (2023), Nota Técnica nº 3/2026-CGIST/DATHI,
   Nota Técnica nº 108/2025-CGICI/DPNI, Nota Informativa nº 55/2019 (definição de caso) */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).hepatites = (window.GUIA_TOPICOS.hepatites || []).concat([
{
  id: "mapa-hcv", num: "01", titulo: "Mapa rápido: hepatite C do teste rápido à cura", grupo: "mapas", pag: 14,
  fonte: "PCDT Hepatite C e Coinfecções 2026 (itens 8, 9 e 10; Quadros 6, 8 e 13)",
  resumo: "TR anti-HCV → notificar se reagente → HCV-RNA → APRI → sofosbuvir + daclatasvir 12 semanas na APS (APRI < 1) ou referência → carga viral 12 semanas após o fim.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — hepatite C na UBS", intro: "Siga as etapas na ordem. Azul = investigar, verde = tratar, laranja = atenção, rosa = notificar, roxo = acompanhar.", etapas: [
      { tag: "Testar", cor: "diag", titulo: "Quem faz o TR anti-HCV", itens: [
        "<b>Toda pessoa a partir de 18 anos, pelo menos uma vez na vida</b> (intensificar a busca a partir dos 40 anos)",
        "<b>Gestante em cada gestação</b>, no pré-natal",
        "<b>Anual</b> (ou antes) se mantém vulnerabilidade: PVHIV, pessoas trans, trabalhadoras(es) do sexo, população em situação de rua, uso de álcool e outras drogas, atividade sexual de risco",
        "Usuário de PrEP: <b>a cada 4 meses</b> (quadrimestral)",
        "Qualquer pessoa que peça o teste ou tenha fator de risco, em qualquer idade"] },
      { tag: "Resultado", cor: "diag", titulo: "Leitura do anti-HCV", ramos: [
        { tipo: "atb", rotulo: "Reagente", html: "TR e teste de laboratório são equivalentes: <b>não precisa confirmar o anticorpo</b>. Pedir <b>HCV-RNA</b> (carga viral) para saber se a infecção está ativa. <b>Notificar</b> já (anti-HCV reagente é caso confirmado para o Sinan)." },
        { tipo: "nao-atb", rotulo: "Não reagente", html: "Orientar prevenção. Se a suspeita continuar (exposição recente), <b>repetir em 30 dias</b>. Vulnerável: repetir anualmente." }] },
      { tag: "Confirmar", cor: "diag", titulo: "HCV-RNA", ramos: [
        { tipo: "atb", rotulo: "Detectável", html: "<b>Infecção ativa — tem indicação de tratamento</b> (aguda ou crônica, toda pessoa com infecção ativa)." },
        { tipo: "nao-atb", rotulo: "Não detectável", html: "Infecção passada ou curada. O anti-HCV fica reagente por toda a vida: nas próximas testagens, pedir <b>HCV-RNA</b>, não anti-HCV." }] },
      { tag: "Avaliar", cor: "alerta", titulo: "Exames e estadiamento (o enfermeiro pode solicitar)", itens: [
        "Hemograma, TP/RNI, AST, ALT, GGT, FA, bilirrubinas, proteínas e frações",
        "TR de HIV, hepatite B e sífilis; anti-HAV; beta-HCG; glicemia, creatinina, TSH e perfil lipídico conforme o caso",
        "Calcular o <b>APRI</b> (use a calculadora): AST, limite superior da AST e plaquetas",
        "Revisar todos os medicamentos em uso (interações) e conversar sobre contracepção — gestação é contraindicada durante o tratamento",
        "Testar contactantes domiciliares e parcerias sexuais (HCV, HBV e HIV) e atualizar vacinas"] },
      { tag: "Tratar", cor: "trat", titulo: "Esquema conforme o estadiamento (prescrição médica)", ramos: [
        { tipo: "atb", rotulo: "APRI &lt; 1 e sem cirrose", html: "<b>Sofosbuvir 400 mg + daclatasvir 60 mg</b>, 1 comprimido de cada, juntos, 1×/dia, <b>12 semanas</b>. Pode ser tratado e acompanhado <b>na APS</b> se não houver condição de encaminhamento." },
        { tipo: "talvez", rotulo: "APRI ≥ 1 ou cirrose Child A", html: "<b>Sofosbuvir/velpatasvir</b> 400/100 mg, 1 cp/dia, <b>12 semanas</b>. APRI ≥ 1 → atenção especializada." },
        { tipo: "talvez", rotulo: "Cirrose descompensada (Child B/C)", html: "<b>Sofosbuvir/velpatasvir</b> 1 cp/dia por <b>24 semanas</b>, na atenção especializada." }] },
      { tag: "Encaminhar", cor: "alerta", titulo: "Vai para a atenção especializada (a APS pede os exames antes)", itens: [
        "Coinfecção HIV ou hepatite B · gestação · menor de 18 anos",
        "Clearance de creatinina &lt; 30 mL/min · quimioterapia · transplante · hepatocarcinoma ou outra neoplasia",
        "Uso de carbamazepina, oxcarbazepina, fenitoína, fenobarbital ou amiodarona",
        "Manifestação extra-hepática grave (vasculite, glomerulopatia) · falha a tratamento prévio com DAA"] },
      { tag: "Acompanhar", cor: "monit", titulo: "Durante e depois", itens: [
        "Não pedir carga viral durante o tratamento. Adesão e efeitos adversos (cefaleia, fadiga — leves)",
        "Dispensação do tratamento completo de uma vez, para evitar interrupções",
        "<b>HCV-RNA 12 semanas após o fim</b> (até 24): não detectável = <b>cura (RVS)</b>; detectável = falha → retratamento",
        "Sem fibrose avançada e sem risco → alta após a cura. F3/F4 → ultrassom + alfafetoproteína a cada 6 meses, sem alta",
        "A cura não protege: risco de reinfecção. Vulnerável → HCV-RNA semestral ou anual"] }
    ], nota: "O MS define por nota técnica quais medicamentos estão disponíveis (custo-minimização). Não é preciso genotipagem. A prescrição dos antivirais é ato privativo do médico (Quadro 6 do PCDT)." },
    { t: "fichas", guia: "hepatites", so: ["mapa-conduta-hepatite-c.pdf", "pcdt-hepatite-c-2026.pdf"] }
  ]
},
{
  id: "mapa-hbv", num: "02", titulo: "Mapa rápido: hepatite B do teste rápido ao seguimento", grupo: "mapas", pag: 25,
  fonte: "PCDT Hepatite B e Coinfecções 2023 (itens 6 a 9; Quadros 2 e 3)",
  resumo: "TR HBsAg → reagente: notificar, confirmar com HBV-DNA, avaliar e testar contatos → não reagente sem vacina: vacinar.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — hepatite B na UBS", intro: "O teste rápido detecta o <b>HBsAg</b>. Não testar HBsAg até 4 semanas depois de uma dose de vacina (falso reagente; 8 semanas em diálise).", etapas: [
      { tag: "Testar", cor: "diag", titulo: "Quem faz o TR de hepatite B", itens: [
        "<b>Toda pessoa acima de 20 anos suscetível</b> (sem vacinação completa comprovada), pelo menos uma vez na vida",
        "Gestante no 1º trimestre ou 1ª consulta; se não testou, na admissão para o parto ou no puerpério (vale também para abortamento)",
        "<b>Semestral</b>: uso de drogas ou álcool, PPL, trabalhadoras(es) do sexo, população de rua, HSH, pessoas trans, múltiplas parcerias, PVHIV e imunossuprimidos",
        "<b>Trimestral</b>: pessoas em PrEP",
        "Vacinação completa comprovada <b>suspende a testagem periódica</b>"] },
      { tag: "Resultado", cor: "diag", titulo: "Leitura do HBsAg", ramos: [
        { tipo: "atb", rotulo: "Reagente", html: "Acolher, aconselhar e <b>notificar</b> (HBsAg reagente já é caso para o Sinan). Confirmar com <b>HBV-DNA</b> (preferencial) ou anti-HBc total / HBeAg." },
        { tipo: "nao-atb", rotulo: "Não reagente", html: "Sem vacina completa comprovada → <b>iniciar ou completar a vacina</b> no mesmo dia. A falta do teste nunca impede vacinar." }] },
      { tag: "Avaliar", cor: "alerta", titulo: "Exames iniciais (enfermeiro pode solicitar — NT nº 369/2020)", itens: [
        "HBV-DNA, HBeAg, anti-HBc, ALT, AST, GGT, bilirrubinas, albumina, proteínas, TP/RNI, hemograma, creatinina",
        "<b>Ultrassom de abdome</b> para todos após a confirmação",
        "TR de HIV, HCV e sífilis; anti-HAV (não reagente ou sem teste → <b>vacina hepatite A</b>)",
        "Anti-HDV se a pessoa (ou os pais) é da Região Amazônica ou tem vínculo com a região",
        "Orientar: álcool zero ou mínimo, peso, não doar sangue ou esperma, não compartilhar lâmina, escova, alicate"] },
      { tag: "Contatos", cor: "diag", titulo: "Parcerias sexuais, domicílio e parentes de 1º grau", itens: [
        "TR de HBsAg e conferência da caderneta de todos",
        "Não reagente e sem esquema completo → vacinar",
        "Parceria sexual de pessoa com HBsAg reagente: anti-HBs 1–2 meses após a última dose"] },
      { tag: "Tratar?", cor: "trat", titulo: "Critério principal (decisão médica, na referência ou APS conforme a rede)", ramos: [
        { tipo: "atb", rotulo: "Trata", html: "<b>HBV-DNA ≥ 2.000 UI/mL</b> E <b>ALT ≥ 52 U/L (homem) ou ≥ 37 U/L (mulher)</b> em 2 dosagens com pelo menos 3 meses de intervalo. Também: HBeAg reagente acima de 30 anos, cirrose, história familiar de CHC, coinfecção HIV/HCV/HDV, entre outros." },
        { tipo: "talvez", rotulo: "Avaliar fibrose", html: "HBV-DNA ≥ 2.000 com ALT normal → elastografia; zona cinzenta → critérios clínicos (homem, &gt; 40 anos com HBeAg não reagente, família com cirrose, álcool, DM, esteatose)." },
        { tipo: "nao-atb", rotulo: "Sem critério", html: "Seguimento periódico com ALT e HBV-DNA. A situação muda com o tempo." }] },
      { tag: "Acompanhar", cor: "monit", titulo: "Tratamento", itens: [
        "<b>TDF 300 mg</b>, 1 cp/dia, com ou sem alimento — preferencial, seguro na gestação",
        "Entecavir 0,5 mg em jejum: 1ª escolha na cirrose; não usar na gestação nem após lamivudina",
        "Tratamento longo, muitas vezes por tempo indefinido: vínculo e adesão"] }
    ], nota: "Hepatite B crônica = HBsAg reagente por 6 meses ou mais. Anti-HBc IgM reagente sugere infecção aguda (ou agudização): procurar sinais de gravidade e encaminhar." },
    { t: "fichas", guia: "hepatites", so: ["mapa-conduta-hepatite-b.pdf", "pcdt-hepatite-b-2023.pdf"] }
  ]
},
{
  id: "mapa-gestante", num: "03", titulo: "Mapa rápido: gestante e recém-nascido (hepatites B e C)", grupo: "mapas", pag: 92,
  fonte: "PCDT Hepatite B 2023 (cap. 17, Figura 7) · PCDT Hepatite C 2026 (itens 11.1 e 11.5) · NT nº 3/2026-CGIST · NT nº 108/2025-CGICI",
  resumo: "Testar HBsAg e anti-HCV no pré-natal → HBsAg reagente: exames, TDF a partir de 24 semanas se critério, vacina + IGHAHB no RN → anti-HCV reagente: notificar, pré-natal de risco, RN com carga viral aos 3–6 meses.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — pré-natal, parto e criança exposta", intro: "As três medidas juntas (TDF quando indicado + vacina ao nascer + IGHAHB) evitam quase toda transmissão vertical da hepatite B.", etapas: [
      { tag: "1ª consulta", cor: "diag", titulo: "Testar no pré-natal", itens: [
        "TR de <b>HBsAg</b> e de <b>anti-HCV</b> (em toda gestação), com HIV e sífilis",
        "Conferir a vacina hepatite B: HBsAg não reagente sem esquema completo → <b>vacinar na gestação</b> (completar após o parto se não der tempo)",
        "Não testada no pré-natal → TR na admissão para o parto; se não, no puerpério"] },
      { tag: "HBsAg R", cor: "notif", titulo: "Gestante com HBsAg reagente", itens: [
        "<b>Notificar</b>, acolher e encaminhar ao pré-natal de alto risco / referência (cuidado compartilhado com a APS)",
        "Pedir já (médico ou enfermeiro): <b>HBV-DNA, HBeAg, ALT</b>, anti-HBc, anti-HAV, AST, bilirrubinas, proteínas, RNI, hemograma, creatinina; anti-HDV se vínculo com a Amazônia",
        "Resultados prontos até a <b>24ª semana</b>",
        "Testar e vacinar parcerias, contatos domiciliares e parentes de 1º grau"] },
      { tag: "24–28 sem", cor: "trat", titulo: "Tenofovir (TDF 300 mg, 1 cp/dia)", ramos: [
        { tipo: "atb", rotulo: "Tratamento", html: "HBV-DNA ≥ 2.000 UI/mL <b>E</b> ALT ≥ 1,5× o limite por mais de 3 meses → <b>TDF</b> (tratamento da hepatite B)." },
        { tipo: "atb", rotulo: "Profilaxia", html: "<b>HBV-DNA ≥ 200.000 UI/mL e/ou HBeAg reagente</b> → TDF a partir da <b>24ª semana</b> até o parto (suspensão no puerpério a critério do especialista). Não iniciou a tempo → pode começar até o fim da gestação." },
        { tipo: "nao-atb", rotulo: "Sem critério", html: "Sem antiviral. Garantir a profilaxia do RN. ALT mensal nos 3 primeiros meses e aos 6 meses após o parto (vale para todas com HBsAg reagente)." }] },
      { tag: "Parto", cor: "alerta", titulo: "Recém-nascido de mãe HBsAg reagente", itens: [
        "<b>Vacina hepatite B</b> monovalente nas <b>primeiras 12 horas</b>, na maternidade (todo RN, qualquer que seja o HBsAg da mãe)",
        "<b>IGHAHB</b> em outro músculo, na sala de parto ou nas <b>primeiras 12 h</b>; se não, até 24 h; no máximo até <b>7 dias</b>",
        "Cesárea não reduz a transmissão — via de parto por indicação obstétrica",
        "<b>Amamentação liberada</b> (sem fissura e sem HIV), com a imunoprofilaxia do bebê garantida"] },
      { tag: "Criança", cor: "monit", titulo: "Seguimento da criança exposta", ramos: [
        { tipo: "talvez", rotulo: "Exposta ao HBV", html: "Pentavalente aos 2, 4 e 6 meses. <b>HBsAg + anti-HBs</b> 1–2 meses após a última dose e <b>a partir dos 9 meses</b> se recebeu IGHAHB. Anti-HBs &lt; 10: revacinar." },
        { tipo: "talvez", rotulo: "Exposta ao HCV", html: "<b>HCV-RNA entre 3 e 6 meses</b>. <b>Anti-HCV aos 18 meses</b>; reagente → HCV-RNA; detectável → notificar e repetir em 6 meses (hepatite C crônica) e encaminhar à referência." }] },
      { tag: "HCV", cor: "notif", titulo: "Gestante com anti-HCV reagente", itens: [
        "<b>Notificar</b> e encaminhar ao pré-natal de risco (acompanhamento conjunto com a APS)",
        "<b>Não tratar na gestação</b>; de preferência aguardar o fim da amamentação para iniciar os antivirais",
        "Amamentação permitida (sem lesão de mamilo e sem HIV). Risco de transmissão 3–5% (19% com HIV)"] }
    ], nota: "NT nº 3/2026 reforça: notificação compulsória da infecção pelo HBV em gestante, parturiente ou puérpera e em criança exposta, com seguimento sorológico da criança." },
    { t: "fichas", guia: "hepatites", so: ["mapa-conduta-hepatites-gestante-rn.pdf", "nt-03-2026-tv-hepatite-b.pdf", "nt-108-2025-vacina-hb-rn.pdf"] }
  ]
},
{
  id: "calc-apri", num: "04", titulo: "Calculadora: APRI e FIB-4", grupo: "mapas", pag: 23,
  fonte: "PCDT Hepatite C 2026 (item 10.3.2, Quadro 8) · PCDT Hepatite B 2023 (cap. 8)",
  resumo: "APRI = (AST ÷ limite superior da AST) × 100 ÷ plaquetas (10⁹/L). FIB-4 = idade × AST ÷ (plaquetas × √ALT). APRI &lt; 1 = baixa probabilidade de cirrose.",
  secoes: [
    { t: "hepapri", titulo: "Estadiamento simplificado", nota: "Plaquetas em mil/mm³ (ex.: 210.000/mm³ → digite 210, que é o mesmo que 210 × 10⁹/L). O limite superior da AST é o valor de referência do laboratório. Na hepatite C, o PCDT usa <b>APRI &lt; 1</b> para excluir doença hepática avançada; APRI ≥ 1 pede avaliação adicional (ultrassom ou elastografia) e atenção especializada. Na hepatite B, FIB-4 ≤ 0,70 (acima de 30 anos) exclui cirrose com boa acurácia e reduz a urgência do estadiamento." },
    { t: "tabela", titulo: "Interpretação (Quadro 8 do PCDT de hepatite C)", head: ["Escore", "Baixa probabilidade", "Zona cinza", "Alta probabilidade"], rows: [
      ["APRI (cirrose F4)", "&lt; 1,0", "1,0 a 1,99", "≥ 2,0"],
      ["FIB-4 (fibrose F3–F4)", "&lt; 1,45", "1,45 a 3,24", "≥ 3,25"]
    ], nota: "O Quadro 8 do PCDT 2026 imprime a zona cinza do APRI como “1,0 – 1,49” e a alta probabilidade como “≥ 2,0”, deixando 1,5–1,99 sem faixa. Aqui 1,0–1,99 foi tratado como zona cinza; para a decisão de tratamento vale o corte do texto: <b>APRI &lt; 1 ou ≥ 1</b>." }
  ]
},
{
  id: "calc-child", num: "05", titulo: "Calculadora: Child-Pugh", grupo: "mapas", pag: 25,
  fonte: "PCDT Hepatite C 2026 (Quadro 10)",
  resumo: "Soma de 5 critérios (5 a 15 pontos): 5–6 = Child A; 7–9 = Child B; ≥ 10 = Child C. Child ≥ 7 = cirrose descompensada (sofosbuvir/velpatasvir 24 semanas, referência).",
  secoes: [
    { t: "hepchild", titulo: "Classificação de Child-Pugh", nota: "Use só em quem tem cirrose ou suspeita. Descompensação = ascite, encefalopatia (West Haven ≥ II) ou sangramento por varizes, ou Child-Pugh ≥ 7. Use o tempo de protrombina <b>ou</b> o RNI, não os dois." }
  ]
},
{
  id: "calc-interrupcao", num: "06", titulo: "Calculadora: interrupção do tratamento da hepatite C", grupo: "mapas", pag: 40,
  fonte: "PCDT Hepatite C 2026 (item 13.3, Figura 7)",
  resumo: "Até 7 dias sem tomar: retomar e completar. Mais tempo: depende de já ter completado 1 mês e do resultado da carga viral.",
  secoes: [
    { t: "hepint", titulo: "O que fazer quando a pessoa parou os antivirais", nota: "O PCDT recomenda dispensar o tratamento completo (12 ou 24 semanas) de uma vez, para evitar interrupções não programadas. Busca ativa de quem atrasou ou abandonou é tarefa de médico, enfermeiro e farmacêutico." }
  ]
},
{
  id: "calc-rn", num: "07", titulo: "Calculadora: prazos do RN exposto à hepatite B", grupo: "mapas", pag: 35,
  fonte: "PCDT Hepatite B 2023 (itens 7.1.1 e 17.3) · NT nº 108/2025-CGICI · NT nº 3/2026-CGIST",
  resumo: "A partir da data e hora do nascimento: prazos da vacina ao nascer e da IGHAHB, datas da pentavalente e da sorologia pós-vacinal.",
  secoes: [
    { t: "hepnasc", titulo: "Prazos e datas", nota: "Vacina ao nascer: preferência nas primeiras 12 h, ainda na maternidade; pode ser feita até 30 dias de vida — depois disso, <b>não aplicar</b> a monovalente e fazer só as 3 doses de pentavalente a partir dos 2 meses. IGHAHB: 12 h ideal, até 24 h, máximo 7 dias. Criança exposta ao HIV: reforço de pentavalente aos 15 meses e anti-HBs 30–60 dias após o fim do esquema." }
  ]
},
{
  id: "imprimir", num: "08", titulo: "Mapas para imprimir", grupo: "mapas", pag: 1,
  fonte: "Guia + Enfermagem · PCDT Hepatite C 2026 · PCDT Hepatite B 2023 · NT nº 3/2026",
  resumo: "Os três mapas de conduta rápida em PDF (A4), para o consultório e a sala de testagem.",
  secoes: [
    { t: "texto", html: "<p>Os infográficos repetem as etapas dos mapas deste guia. Imprima em cores; confira sempre a versão vigente do protocolo oficial.</p>" },
    { t: "fichas", guia: "hepatites", so: ["mapa-conduta-hepatite-c.pdf", "mapa-conduta-hepatite-b.pdf", "mapa-conduta-hepatites-gestante-rn.pdf"] }
  ]
}
]);
