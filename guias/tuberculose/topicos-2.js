/* Tuberculose — diagnóstico e tratamento
   Fontes: Manual de Recomendações para o Controle da Tuberculose no Brasil (2019), Protocolo de Enfermagem (2022),
   PCDT HIV Adultos Módulo 2 — Coinfecções (2024), folders de tratamento do MS */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).tuberculose = (window.GUIA_TOPICOS.tuberculose || []).concat([
{
  id: "sintomatico-respiratorio", num: "08", titulo: "Sintomático respiratório e busca ativa", grupo: "diagnostico", pag: 128,
  fonte: "Protocolo de Enfermagem TB na APS 2022 (Quadro 4, Figura 3) · Manual 2019 (Quadros 8 e 51)",
  resumo: "Tempo de tosse por população, onde buscar, como orientar a coleta de escarro e o que registrar.",
  secoes: [
    { t: "tabela", titulo: "Tempo de tosse para investigar TB", head: ["População", "Tosse", "Onde buscar"], rows: [
      ["População geral do território da ESF", "≥ 3 semanas", "Visitas domiciliares e atividades comunitárias"],
      ["População geral que procura a UBS", "≥ 2 semanas", "Sala de espera, acolhimento, farmácia, laboratório"],
      ["Pessoas com diabetes", "≥ 2 semanas", "Consultas de rotina, visitas e atividades no território"],
      ["Contato de TB pulmonar/laríngea · PVHIV · privados de liberdade · instituições de longa permanência · imigrantes · profissionais de saúde · indígenas · pessoas em situação de rua", "<b>Qualquer tempo</b>", "UBS, visitas domiciliares, busca ativa"]
    ], nota: "Espera-se que cerca de 1% da população adscrita seja SR por ano: use esse número como meta de busca da equipe." },
    { t: "lista", titulo: "Orientação de coleta de escarro (Quadro 8)", numerada: true, itens: [
      "Entregar o pote identificado (nome e data no corpo do pote, não na tampa) e conferir se fecha bem",
      "Ao despertar: lavar a boca, inspirar fundo, prender o ar um instante e escarrar após forçar a tosse; repetir até 3 eliminações",
      "Não deixar escorrer pela parte externa; tampar e levar em saco plástico com a tampa para cima",
      "Lavar as mãos depois",
      "Sem envio imediato: geladeira comum até o dia seguinte. A unidade conserva refrigerada por até 7 dias; em temperatura ambiente, no máximo 24 h"] },
    { t: "box", v: "info", titulo: "O que registrar", html: "Todo SR no <b>Livro de Registro do Sintomático Respiratório</b> (ou planilha equivalente) e no prontuário. CIAP-2: R05 (tosse) na triagem; A70 quando confirmada a TB. Ofereça teste rápido de HIV já na investigação." },
    { t: "box", v: "alerta", titulo: "Tosse + sinais de gravidade", html: "Dispneia grave, hemoptise, sinais de choque, FR &gt; 30 irpm ou alteração de consciência = atendimento imediato com médico e encaminhamento à urgência. Ofereça máscara cirúrgica a todo SR desde a recepção." }
  ]
},
{
  id: "trm-tb", num: "09", titulo: "TRM-TB, baciloscopia e cultura: qual pedir e como ler", grupo: "diagnostico", pag: 58,
  fonte: "Manual de Recomendações 2019 (Quadros 5 a 7; Figuras 5, 6 e 7)",
  resumo: "TRM-TB é o exame inicial; vulneráveis e retratamento sempre com cultura e teste de sensibilidade; resistência à rifampicina vai já para a referência terciária.",
  secoes: [
    { t: "tabela", titulo: "Resultados do TRM-TB (caso novo)", head: ["Resultado", "Interpretação", "Conduta"], rows: [
      ["MTB não detectado", "Negativo", "Mantém sintomas → cultura + TS e seguir investigação (MNT, outros diagnósticos)"],
      ["MTB detectado, rifampicina <b>não detectada</b>", "TB sem resistência à rifampicina", "Iniciar Esquema Básico; cultura + TS"],
      ["MTB detectado, rifampicina <b>detectada</b>", "TB com resistência à rifampicina", "Repetir TRM-TB + cultura + TS e <b>encaminhar imediatamente</b> à referência terciária"],
      ["MTB detectado, rifampicina indeterminada", "Inconclusivo para resistência", "Repetir em nova amostra"],
      ["Sem resultado / inválido / erro", "Inconclusivo", "Repetir em nova amostra"]
    ], nota: "Quadro 7. A referência terciária deve avaliar em até 7 dias; o paciente vai sem esperar os novos exames." },
    { t: "duas",
      a: { tipo: "nao-atb", rotulo: "População geral, caso novo (Figura 5)", passos: [
        "TRM-TB em 1 amostra",
        "Detectado e sensível → Esquema Básico + cultura/TS",
        "Não detectado e sintomático → cultura + TS"] },
      b: { tipo: "talvez", rotulo: "Vulneráveis e retratamento (Figuras 6 e 7)", passos: [
        "Vulneráveis: TRM-TB <b>+ cultura + TS</b> já na 1ª coleta (PVHIV, PPL, PSR, indígenas, profissionais de saúde, contatos de TB resistente)",
        "Retratamento: <b>baciloscopia + TRM-TB + cultura + TS</b>",
        "No retratamento, baciloscopia positiva com TRM não detectado → iniciar EB e aguardar cultura para afastar MNT"] },
      nota: "Sem TRM-TB disponível: 2 baciloscopias (Quadro 5: negativa, 1 a 9 BAAR em 100 campos, +, ++, +++)." },
    { t: "box", v: "info", titulo: "Por que o TRM-TB não serve para controle", html: "O TRM-TB detecta DNA, inclusive de bacilos mortos. Para acompanhar o tratamento usa-se a <b>baciloscopia mensal</b>. No retratamento, um TRM-TB positivo não confirma doença ativa sozinho, por isso a cultura." },
    { t: "box", v: "diag", titulo: "Pessoa vivendo com HIV: LF-LAM na urina", html: "Teste rápido de urina (25 min). Ambulatório: PVHIV com sintomas de TB, gravemente doente, ou assintomática com CD4 ≤ 100. Internação: assintomática com CD4 ≤ 200. <b>Reagente → tratar TB</b> e complementar com TRM-TB/baciloscopia (PCDT HIV Módulo 2, 2024)." }
  ]
},
{
  id: "crianca-diagnostico", num: "10", titulo: "TB na criança: suspeita e diagnóstico", grupo: "diagnostico", pag: 78,
  fonte: "Manual de Recomendações 2019 (cap. 3.3 e Quadro 11) · Folder MS Tratamento da TB em crianças",
  resumo: "A criança é paucibacilar: suspeitar com perda de apetite, perda de peso e tosse persistente; buscar o caso fonte e usar o escore.",
  secoes: [
    { t: "lista", titulo: "Quando suspeitar", itens: [
      "Redução do apetite, <b>perda de peso</b> ou parada de ganho, tosse persistente, febre, adinamia",
      "Pneumonia que <b>não melhora</b> com antibiótico para germes comuns",
      "Contato com adulto com TB (procurar o caso fonte em casa)",
      "Adenomegalia cervical, sinais meníngeos ou osteoarticulares → formas extrapulmonares"] },
    { t: "lista", titulo: "Investigação", itens: [
      "TRM-TB quando der para coletar escarro (ou lavado gástrico/escarro induzido na referência); toda amostra vai para cultura",
      "Baciloscopia/TRM negativos com sintomas → <b>escore</b> (Quadro 11)",
      "Radiografia de tórax e prova tuberculínica; IGRA só de 2 a 10 anos",
      "Pelo menos um teste de HIV durante o tratamento (conversar com o responsável)"] },
    { t: "tbescore", titulo: "Escore (Quadro 11)", nota: "≥ 40: muito provável — tratar. 30–35: possível — tratar a critério médico. ≤ 25: pouco provável — continuar investigando." },
    { t: "box", v: "alerta", titulo: "Menores de 5 anos", html: "Crianças contato com até 5 anos têm investigação e tratamento da ILTB <b>priorizados</b>, com avaliação clínica imediata: quanto menor, maior o risco de formas graves (miliar e meningoencefálica)." }
  ]
},
{
  id: "esquema-adulto", num: "11", titulo: "Esquema Básico em adultos e adolescentes (≥ 10 anos)", grupo: "tratamento", pag: 107,
  fonte: "Manual de Recomendações 2019 (Quadros 20 e 21) · Folder MS Tratamento da TB em adolescentes e adultos",
  resumo: "2RHZE/4RH em comprimidos combinados por faixa de peso; meningoencefálica e osteoarticular com 10 meses de manutenção.",
  secoes: [
    { t: "tabela", titulo: "Comprimidos por dia (dose única)", head: ["Peso", "Fase intensiva — 2 meses RHZE 150/75/400/275", "Manutenção — 4 meses RH"], rows: [
      ["20 a 35 kg", "<b>2</b> comprimidos", "1 RH 300/150"],
      ["36 a 50 kg", "<b>3</b> comprimidos", "1 RH 300/150 + 1 RH 150/75"],
      ["51 a 70 kg", "<b>4</b> comprimidos", "2 RH 300/150"],
      ["Acima de 70 kg", "<b>5</b> comprimidos", "2 RH 300/150 + 1 RH 150/75"]
    ], nota: "Com RH 150/75 apenas, a manutenção é 2, 3, 4 ou 5 comprimidos (o mesmo número da fase intensiva). Folder MS: RH 300/150 disponível desde 2021 para reduzir o número de comprimidos." },
    { t: "box", v: "trat", titulo: "Meningoencefálica e osteoarticular", html: "Mesmas doses, mas <b>2 meses RHZE + 10 meses RH</b> (total 12 meses). Na meningoencefálica, associar corticoide: prednisona 1–2 mg/kg/dia por 4 semanas, ou dexametasona IV 0,3–0,4 mg/kg/dia por 4–8 semanas nos casos graves, com redução gradual nas 4 semanas seguintes. Manejo pela referência." },
    { t: "lista", titulo: "Orientações na entrega", itens: [
      "Tomar todos os comprimidos juntos, 1×/dia, em jejum ou 2 h após o café da manhã",
      "Urina, suor e lágrima avermelhados são esperados (rifampicina)",
      "Melhora em 2–3 semanas <b>não é cura</b>: completar os 6 meses",
      "Evitar álcool; avisar se náusea persistente, pele/olhos amarelos, manchas na pele, visão alterada",
      "Rifampicina reduz anticoncepcional hormonal → usar método de barreira ou DIU"] },
    { t: "box", v: "alerta", titulo: "Situações que mudam o esquema", html: "Resistência à rifampicina, hepatopatia grave, reação adversa maior, uso de antirretrovirais incompatíveis, falência ou retratamento: são casos de <b>esquema especial</b>, conduzidos pela referência secundária/terciária e notificados no Site-TB." }
  ]
},
{
  id: "esquema-crianca", num: "12", titulo: "Esquema Básico em crianças (< 10 anos)", grupo: "tratamento", pag: 109,
  fonte: "Manual de Recomendações 2019 (Quadros 22 e 23) · Folder MS Tratamento da TB em crianças (DFC pediátricas, Portaria SCTIE nº 43/2019)",
  resumo: "2RHZ/4RH sem etambutol; DFC dispersíveis de 4 a 24 kg; ≥ 25 kg com fármacos individualizados; < 4 kg em solução/dispersível por mg/kg.",
  secoes: [
    { t: "tabela", titulo: "Até 24 kg — comprimidos dispersíveis", head: ["Peso", "Fase intensiva — 2 meses RHZ 75/50/150", "Manutenção — 4 meses RH 75/50"], rows: [
      ["4 a 7 kg", "1 comprimido", "1 comprimido"],
      ["8 a 11 kg", "2 comprimidos", "2 comprimidos"],
      ["12 a 15 kg", "3 comprimidos", "3 comprimidos"],
      ["16 a 24 kg", "4 comprimidos", "4 comprimidos"]
    ], nota: "Dispersar em pouca água e dar logo. Meningoencefálica/osteoarticular: mesma dose, manutenção de 10 meses." },
    { t: "tabela", titulo: "25 kg ou mais (ainda &lt; 10 anos) — mg por dia", head: ["Peso", "Rifampicina", "Isoniazida", "Pirazinamida (só fase intensiva)"], rows: [
      ["25 a 30 kg", "450 mg", "300 mg", "900 mg"],
      ["31 a 35 kg", "500 mg", "300 mg", "1.000 mg"],
      ["36 a 39 kg", "600 mg", "300 mg", "1.500 mg"],
      ["40 a 44 kg", "600 mg", "300 mg", "1.500 mg"],
      ["45 kg ou mais", "600 mg", "300 mg", "2.000 mg"]
    ], nota: "Pirazinamida: comprimido dispersível de 150 mg até 35 kg; a partir de 36 kg, comprimido de 500 mg. Quadros 3 e 4 do folder." },
    { t: "box", v: "info", titulo: "Bebê com menos de 4 kg", html: "DFC não indicada. Fármacos individualizados: <b>rifampicina suspensão 20 mg/mL 15 (10–20) mg/kg/dia</b>, <b>isoniazida 10 (7–15) mg/kg/dia</b>, <b>pirazinamida dispersível 35 (30–40) mg/kg/dia</b>. Piridoxina 5–10 mg/dia para crianças com HIV ou desnutridas." },
    { t: "box", v: "alerta", titulo: "Esquema de 4 meses para TB não grave — conferir antes de usar", html: "Materiais de estados e municípios citam a <b>Nota Informativa nº 5/2024-CGTM</b>, que adotaria o esquema de <b>4 meses (2RHZ(E)/2RH)</b> para crianças e adolescentes de 3 meses a 16 anos com TB sensível <b>não grave</b> (ganglionar periférica, intratorácica sem obstrução de via aérea, pleural não complicada), com base no estudo SHINE. <b>Não consegui abrir a nota oficial</b>; este guia mantém o esquema de 6 meses do Manual. Confirme com a referência de TB do município." },
    { t: "lista", titulo: "Particularidades", itens: [
      "Ajustar a dose <b>a cada ganho de peso</b> (pesar em toda consulta)",
      "A criança melhora da febre em cerca de 1 semana; ganho de peso e menos tosse no 1º mês",
      "Exames bioquímicos não são de rotina; família orientada sobre efeitos adversos",
      "TDO para toda criança; adesão centrada na família (o adulto que transmitiu também é acompanhado)"] }
  ]
},
{
  id: "seguimento", num: "13", titulo: "Seguimento mensal: consultas e exames", grupo: "tratamento", pag: 125,
  fonte: "Manual de Recomendações 2019 (Quadros 30 e 31; Quadro 54)",
  resumo: "Consulta, adesão e baciloscopia todo mês; radiografia no 2º mês e no final; HIV no 1º mês; bioquímica no início.",
  secoes: [
    { t: "tabela", titulo: "Adultos (Quadro 30)", head: ["Procedimento", "1º", "2º", "3º", "4º", "5º", "6º", "Observação"], rows: [
      ["Consulta", "✓", "✓", "✓", "✓", "✓", "✓", "Mais vezes a critério clínico"],
      ["Avaliação da adesão", "✓", "✓", "✓", "✓", "✓", "✓", "TDO, busca de quem falta"],
      ["Baciloscopia de controle", "✓", "✓", "✓", "✓", "✓", "✓", "Casos pulmonares"],
      ["Teste de HIV", "✓", "", "", "", "", "", "Se não deu no 1º mês, fazer depois"],
      ["Radiografia de tórax", "", "✓", "", "", "", "✓", "Sobretudo se baciloscopia negativa ou sem escarro"],
      ["Glicemia, função hepática e renal", "✓", "", "", "", "", "", "Repetir a critério clínico"]
    ], nota: "Criança (Quadro 31): mesma rotina, baciloscopia só quando há facilidade de coletar escarro; a melhora clínica e radiológica é o principal critério." },
    { t: "box", v: "alerta", titulo: "Sinais de falência (Quadro 54)", html: "Baciloscopia positiva <b>ao final</b> do tratamento; baciloscopia ++ ou +++ no início que <b>se mantém até o 4º mês</b>; ou negativação seguida de positividade por <b>2 meses consecutivos</b> a partir do 4º mês. Poucos bacilos isolados perto do 5º/6º mês não significam falência: pedir cultura + TS." },
    { t: "box", v: "info", titulo: "Monitoramento laboratorial", html: "Hemograma e bioquímica (função hepática e renal) <b>mensalmente ou antes</b> nas pessoas com sintomas ou maior risco: idade a partir dos 40 anos, uso de álcool, desnutrição, doença hepática prévia, HIV avançado." }
  ]
},
{
  id: "tdo-adesao", num: "14", titulo: "TDO e adesão", grupo: "tratamento", pag: 204,
  fonte: "Manual de Recomendações 2019 (item 4.6) · Protocolo de Enfermagem 2022 (cap. 3 e 4.2.2.5) · NI nº 2/2025-CGTM",
  resumo: "O que conta como TDO, quem pode fazer, onde e como agir diante de faltas antes de 30 dias.",
  secoes: [
    { t: "box", v: "trat", titulo: "Definição de TDO", html: "Observação da tomada idealmente <b>todos os dias úteis</b>. Para o Sinan, é TDO quando a tomada é observada <b>no mínimo 3 vezes por semana</b> durante todo o tratamento: <b>24 doses</b> na fase intensiva e <b>48 doses</b> na manutenção (esquema de 6 meses). Feito por profissional de saúde ou outro profissional capacitado e supervisionado; familiares e amigos não contam." },
    { t: "lista", titulo: "Onde fazer", itens: [
      "Na UBS mais próxima de casa ou do trabalho",
      "No domicílio (ACS ou outro profissional)",
      "Em local combinado com a pessoa (trabalho, escola, abrigo, Consultório na Rua)",
      "Compartilhado com SAE ou referência, mantendo a coordenação pela UBS"] },
    { t: "lista", titulo: "Estratégias de adesão", itens: [
      "Acolher e escutar a cada encontro; tratar pela pessoa pelo nome, sem rótulos",
      "Projeto Terapêutico Singular quando houver álcool, drogas, situação de rua ou sofrimento mental (Caps, Caps-AD, CnR)",
      "Proteção social: vale-transporte, cesta básica, benefícios (articular com o CRAS/serviço social)",
      "Ligar ou visitar <b>no dia seguinte à falta</b>; não esperar acumular",
      "Reforçar todo mês que melhorar não é estar curado",
      "Lembretes no celular, porta-comprimidos, videochamada para supervisão quando pactuado"] },
    { t: "box", v: "info", titulo: "“Interrupção do tratamento”, não “abandono”", html: "A <b>Nota Informativa nº 2/2025-CGTM</b> trocou o termo “abandono” por <b>“interrupção do tratamento”</b> nos campos de tipo de entrada e encerramento do <b>Site-TB</b>, por ser estigmatizante. O critério é o mesmo: 30 dias consecutivos ou mais sem a medicação. A ficha do Sinan (v5) e o Manual 2019 ainda usam “abandono”." }
  ]
},
{
  id: "reacoes-adversas", num: "15", titulo: "Reações adversas ao Esquema Básico", grupo: "tratamento", pag: 129,
  fonte: "Manual de Recomendações 2019 (Quadros 24, 32 e 33)",
  resumo: "Menores: manejar na APS sem trocar o esquema. Maiores: suspender e encaminhar. Hepatotoxicidade com critérios de suspensão e reintrodução.",
  secoes: [
    { t: "tabela", titulo: "Menores — manejar na APS, sem trocar o esquema", head: ["Efeito", "Provável fármaco", "Conduta"], rows: [
      ["Náusea, vômito, epigastralgia", "R, H, Z, E", "Tomar 2 h após o café; sintomático; avaliar função hepática"],
      ["Suor/urina avermelhados", "R", "Orientar (esperado)"],
      ["Prurido, exantema leve", "H, R", "Anti-histamínico"],
      ["Dor articular", "H, Z", "Analgésico ou anti-inflamatório não hormonal"],
      ["Neuropatia periférica", "H (comum), E (incomum)", "Piridoxina 50 mg/dia e avaliar"],
      ["Hiperuricemia", "Z, E", "Dieta hipopurínica; alopurinol ou colchicina se necessário"],
      ["Cefaleia, insônia, euforia, ansiedade, depressão leve", "H", "Orientar"],
      ["Febre", "H, R", "Orientar e antitérmico"]
    ], nota: "Quadro 32. Notificar reações à Anvisa pelo VigiMed." },
    { t: "tabela", titulo: "Maiores — suspender e encaminhar à referência", head: ["Efeito", "Fármaco", "Conduta"], rows: [
      ["Exantema/hipersensibilidade moderada a grave", "R, H, E", "Suspender; reintroduzir um a um após resolução (moderados); graves → esquema especial"],
      ["Psicose, convulsão, encefalopatia, coma", "H", "Suspender H → esquema especial sem H"],
      ["Neurite óptica", "E", "Suspender E → esquema especial (reversível se precoce)"],
      ["Hepatotoxicidade", "H, Z, R", "Suspender até normalizar; reintroduzir RE → +H → +Z"],
      ["Trombocitopenia, leucopenia, anemia hemolítica, vasculite", "R", "Suspender R e <b>não reintroduzir</b>"],
      ["Nefrite intersticial", "R", "Suspender R → esquema especial"],
      ["Rabdomiólise com insuficiência renal", "Z", "Suspender Z → esquema especial"]
    ], nota: "Quadro 33. Avaliar necessidade de internação. Fatores de risco: idade a partir dos 40 anos, álcool (&gt; 80 g/dia), desnutrição (perda &gt; 15% do peso), hepatopatia prévia, HIV avançado." },
    { t: "box", v: "alerta", titulo: "Quando suspender por hepatotoxicidade (Quadro 24)", html: "TGO/TGP <b>≥ 5× o limite superior</b> sem sintomas, ou <b>≥ 3×</b> com sintomas (incluindo icterícia): interromper, dosar função hepática a cada 3–7 dias até normalizar e reintroduzir <b>RE → RE + H → RHZE</b>. Persistindo ≥ 3× após 4 semanas ou caso grave → esquema especial na referência." }
  ]
},
{
  id: "situacoes-especiais", num: "16", titulo: "Gestação, diabetes, hepatopatia e doença renal", grupo: "tratamento", pag: 112,
  fonte: "Manual de Recomendações 2019 (itens 4.4.1 a 4.4.4; 8.5.1; Anexo I)",
  resumo: "Gestante usa o Esquema Básico com piridoxina; diabetes exige TDO e controle glicêmico; hepatopatia e ClCr < 30 mudam o esquema.",
  secoes: [
    { t: "tabela", head: ["Situação", "Conduta"], rows: [
      ["<b>Gestante</b>", "Esquema Básico nas doses habituais + <b>piridoxina 50 mg/dia</b>. Amamentação mantida (fármacos passam pouco ao leite); máscara enquanto bacilífera. ILTB: tratar <b>após o parto</b> (com HIV, a partir do 3º mês de gestação). 3HP não é recomendado na gestação."],
      ["<b>Diabetes</b>", "TDO e baciloscopia mensal. Rifampicina reduz o efeito de sulfonilureias e metformina; sem controle → insulina. Metas: HbA1c ≤ 7%, jejum 70–130 mg/dL. Piridoxina 50 mg/dia. Baciloscopia que demora a negativar → considerar manutenção + 3 meses."],
      ["<b>Hepatopatia prévia</b>", "Sem cirrose e TGO/TGP &lt; 5× LSN → Esquema Básico. TGO/TGP &gt; 5× LSN ou cirrose → esquema especial com levofloxacino na referência."],
      ["<b>Doença renal (ClCr &lt; 30 mL/min)</b>", "Fase intensiva: <b>RHZE às 2ª, 4ª e 6ª</b> e <b>RH às 3ª, 5ª, sábado e domingo</b> por 2 meses; depois RH diário por 4 meses. Hemodiálise: tomar <b>após</b> a sessão. TDO sempre."],
      ["<b>Álcool e outras drogas</b>", "Manter o tratamento, redução de danos, Caps-AD; risco maior de hepatotoxicidade e de interrupção."]
    ], nota: "Clearance (Cockcroft-Gault): (140 − idade) × peso / (72 × creatinina); × 0,85 na mulher." },
    { t: "box", v: "alerta", titulo: "Anticoncepção", html: "A rifampicina reduz a eficácia dos anticoncepcionais hormonais. Orientar outro método (preservativo, DIU de cobre) durante o tratamento (Manual, Quadro 37)." }
  ]
},
{
  id: "tb-hiv", num: "17", titulo: "Coinfecção TB-HIV", grupo: "tratamento", pag: 119,
  fonte: "PCDT HIV Adultos Módulo 2 — Coinfecções (2024), item 3.4 · Manual de Recomendações 2019 (Quadros 27 a 29)",
  resumo: "Testar HIV em toda TB e investigar TB em toda PVHIV; TARV em até 7 dias do início do tratamento da TB; DTG 50 mg de 12/12 h com rifampicina.",
  secoes: [
    { t: "box", v: "alerta", titulo: "Divergência: quando iniciar a TARV", html: "<b>Manual de TB 2019 (Quadro 27):</b> CD4 &lt; 50 ou imunodeficiência avançada → TARV em até 2 semanas; CD4 ≥ 50 → na 8ª semana; meningoencefálica → após 2 meses.<br><b>PCDT HIV Módulo 2 (2024), mais recente:</b> TARV em <b>até 7 dias</b> após iniciar o tratamento da TB, <b>independentemente do CD4</b>; meningite tuberculosa → entre a 4ª e a 6ª semana.<br>Siga o PCDT de 2024 e alinhe com o SAE/infectologista. O receio da síndrome inflamatória da reconstituição imune não deve atrasar a TARV." },
    { t: "tabela", head: ["Situação", "Conduta"], rows: [
      ["TB e HIV diagnosticados juntos", "Tratar a TB já; TARV em até 1 semana (exceto meningite tuberculosa)"],
      ["HIV descoberto durante o tratamento da TB", "Iniciar TARV imediatamente"],
      ["Já em TARV e adoece de TB", "Tratar a TB já; revisar interações e trocar ARV se preciso"],
      ["Esquema ARV com rifampicina", "<b>TDF/3TC + DTG 50 mg de 12/12 h</b>; voltar ao DTG 1×/dia só 2 semanas após terminar a rifampicina"],
      ["Inibidor de protease necessário", "Rifabutina no lugar da rifampicina (esquema da referência)"],
      ["Terapia dupla 3TC/DTG", "<b>Não usar</b> com TB ativa"]
    ], nota: "Genotipagem pré-tratamento indicada na coinfecção (não atrasar a TARV). Piridoxina 50 mg/dia para PVHIV em uso de isoniazida." },
    { t: "lista", titulo: "Na APS", itens: [
      "Teste rápido de HIV no diagnóstico da TB; se recusar, reoferecer durante o tratamento",
      "PVHIV: rastrear tosse, febre, emagrecimento e sudorese em <b>toda consulta</b>; qualquer tempo de tosse",
      "LF-LAM na urina conforme CD4 e gravidade (ver tópico TRM-TB)",
      "PVHIV sem TB ativa: ILTB conforme CD4 e PT/IGRA (ver tópico ILTB)",
      "Atualizar o início da TARV no Boletim de Acompanhamento do Sinan"] }
  ]
},
{
  id: "tb-dr", num: "18", titulo: "TB drogarresistente: reconhecer e encaminhar", grupo: "tratamento", pag: 344,
  fonte: "Manual de Recomendações 2019 (cap. 7; Quadros 40, 41 e 53) · Nota Informativa nº 2/2025 (Site-TB)",
  resumo: "Classificação, quem suspeitar e o fluxo: a APS identifica, encaminha já e mantém o TDO compartilhado; o tratamento é da referência terciária.",
  secoes: [
    { t: "tabela", titulo: "Classificação (Quadro 53, Manual 2019)", head: ["Tipo", "Definição"], rows: [
      ["Monorresistência", "Resistência a 1 fármaco (vigilância de R e H)"],
      ["Polirresistência", "2 ou mais fármacos, exceto R + H juntas"],
      ["TB RR", "Resistência à rifampicina pelo TRM-TB, sem TS completo"],
      ["TB MDR", "Resistência a pelo menos R + H"],
      ["TB XDR", "MDR + fluoroquinolona + injetável de 2ª linha (definição do Manual 2019)"]
    ], nota: "A OMS revisou as definições em 2021 (pré-XDR = MDR/RR + fluoroquinolona; XDR = pré-XDR + bedaquilina ou linezolida). Confira a classificação usada no Site-TB." },
    { t: "lista", titulo: "Suspeitar de resistência", itens: [
      "TRM-TB com rifampicina detectada",
      "Retratamento (recidiva, retorno após interrupção) ou falência",
      "Contato de caso de TB resistente",
      "Baciloscopia que não negativa até o 4º mês",
      "Populações vulneráveis (PPL, PSR, PVHIV)"] },
    { t: "box", v: "alerta", titulo: "Conduta da APS", html: "Encaminhar <b>imediatamente</b> à referência terciária, sem esperar novos exames (avaliação em até 7 dias). Encerrar o caso no Sinan como TB DR/mudança de esquema; a referência notifica no <b>Site-TB</b>. A UBS segue com TDO compartilhado, busca de contatos e apoio social." },
    { t: "box", v: "info", titulo: "Esquemas encurtados", html: "Os esquemas para TB DR mudaram depois de 2019 (bedaquilina, delamanida e, segundo a OMS, o esquema de 6 meses BPaLM). Não reproduzo doses aqui: a prescrição é exclusiva da referência terciária." },
    { t: "box", v: "info", titulo: "Contatos de TB MDR/XDR", html: "Não há evidência suficiente para tratar ILTB nesses contatos: avaliar para TB ativa e, se ILTB, <b>acompanhar por pelo menos 2 anos</b>, de preferência na referência (Manual, 8.5.3)." }
  ]
}
]);
