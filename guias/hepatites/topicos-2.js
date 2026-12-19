/* Hepatites virais — rastreamento, diagnóstico e tratamento
   Fontes: PCDT Hepatite C e Coinfecções 2026 (Portaria SCTIE/MS nº 39/2026),
   PCDT Hepatite B e Coinfecções 2023, Nota Informativa nº 55/2019-CGAE/DIAHV */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).hepatites = (window.GUIA_TOPICOS.hepatites || []).concat([
{
  id: "quem-testar", num: "09", titulo: "Quem testar e com que frequência", grupo: "diagnostico", pag: 13,
  fonte: "PCDT Hepatite C 2026 (item 8) · PCDT Hepatite B 2023 (item 6.1, Quadro 2)",
  resumo: "Hepatite C: todos a partir de 18 anos ao menos uma vez e gestante em cada gestação. Hepatite B: todos acima de 20 anos sem vacina completa; periodicidade maior para populações vulneráveis.",
  secoes: [
    { t: "box", v: "info", titulo: "Não perca a oportunidade", html: "Consulta, vacinação, coleta de preventivo, pré-natal: ofereça <b>TR de hepatite B, hepatite C, HIV e sífilis</b> juntos. A falta do teste <b>nunca</b> impede vacinar contra a hepatite B." },
    { t: "tabela", titulo: "Hepatite C (TR anti-HCV)", head: ["Quem", "Quando"], rows: [
      ["Toda pessoa a partir de 18 anos", "Pelo menos uma vez na vida (intensificar a partir dos 40 anos)"],
      ["Gestante", "Em cada gestação, no pré-natal"],
      ["PVHIV, pessoas trans, trabalhadoras(es) do sexo, população em situação de rua, uso de álcool e outras drogas, atividade sexual de risco", "Pelo menos 1 vez ao ano (ou menos, se indicado)"],
      ["Usuário de PrEP", "Quadrimestral (a cada 4 meses), segundo o PCDT de hepatite C"],
      ["Profissional de saúde exposto a material biológico", "Em todo acidente"],
      ["Quem já foi curado ou eliminou o vírus e segue vulnerável", "HCV-RNA (não anti-HCV)"],
      ["Fatores de risco: drogas injetáveis/inaladas/crack, HSH, sexo químico, hemodiálise, filho de mãe com HCV, PPL, transfusão antes de 1992, tatuagem/piercing, outras hepatopatias, diabetes e outras doenças crônicas, manifestações extra-hepáticas", "Ofertar sempre, em qualquer idade"]
    ], nota: "Em 2024, a via sexual respondeu por 41,5% das fontes de transmissão notificadas — mudança no perfil da hepatite C." },
    { t: "tabela", titulo: "Hepatite B (TR HBsAg) — Quadro 2", head: ["Quem", "Quando"], rows: [
      ["Toda pessoa acima de 20 anos suscetível", "Pelo menos uma vez na vida"],
      ["Gestante ou mulher em planejamento reprodutivo; filhos de mãe HBsAg reagente; contatos sexuais, domiciliares e parentes de 1º grau de pessoa com HBsAg reagente; profissionais de saúde e segurança pública; nascidos (ou filhos de nascidos) na Amazônia ou imigrantes de alta endemicidade; exposição a material sem controle sanitário; sinais de doença hepática; hepatopatias e nefropatias; diabetes; indígenas, ribeirinhos, quilombolas; ex-PPL; quem procura atendimento por IST", "Pelo menos uma vez na vida"],
      ["Uso de drogas ou de álcool, PPL ou em restrição, trabalhadoras(es) do sexo, população de rua, gays e HSH, pessoas trans, múltiplas parcerias ou preservativo irregular, PVHIV e imunossuprimidos", "Semestral"],
      ["Pessoa em PrEP", "Trimestral"]
    ], nota: "Suscetível = sem esquema vacinal completo comprovado, ou vacinado sem anti-HBs protetor. A vacinação completa comprovada suspende a testagem periódica." },
    { t: "box", v: "alerta", titulo: "Dois marcadores (HBsAg + anti-HBc total)", html: "Rastrear com HBsAg <b>e</b> anti-HBc total: PVHIV, pessoa com HCV que vai tratar com DAA, diálise, hepatopatia ou CHC sem causa, usuários de drogas injetáveis, imunossuprimidos ou quem vai iniciar quimio/imunossupressão, doadores de sangue, tecidos, órgãos ou sêmen." },
    { t: "box", v: "alerta", titulo: "Divergência entre documentos: PrEP", html: "Para usuários de PrEP, o <b>PCDT de hepatite C 2026</b> fala em anti-HCV <b>quadrimestral</b>; o guia de HIV deste app (PCDT de PrEP) traz anti-HCV <b>a cada 3 meses</b>; o <b>PCDT de hepatite B 2023</b> pede HBsAg <b>trimestral</b>. Na prática, siga o fluxo de PrEP do seu serviço e confira a versão vigente do PCDT de PrEP." }
  ]
},
{
  id: "diag-hcv", num: "10", titulo: "Diagnóstico da hepatite C", grupo: "diagnostico", pag: 14,
  fonte: "PCDT Hepatite C 2026 (item 9, Quadros 4 e 5)",
  resumo: "Anti-HCV (TR ou laboratório) reagente → HCV-RNA ou HCV-Ag. Detectável = infecção ativa. Crônica = anti-HCV reagente e RNA detectável por mais de 6 meses.",
  secoes: [
    { t: "fluxo", titulo: "Do teste à infecção ativa", passos: [
      { pergunta: "Anti-HCV (TR ou imunoensaio) reagente?",
        sim: { tipo: "atb", html: "<ul><li><b>Não repetir</b> o anticorpo: TR e laboratório são equivalentes</li><li>Notificar no Sinan</li><li>Pedir <b>HCV-RNA</b> (ou HCV-Ag, antígeno do core)</li></ul>" },
        nao: { tipo: "nao-atb", html: "<ul><li>Sem infecção — orientar prevenção</li><li>Se a suspeita persistir (exposição recente, janela de 1 a 3 meses): <b>nova amostra em 30 dias</b></li></ul>" } },
      { pergunta: "HCV-RNA detectável (ou HCV-Ag reagente)?",
        sim: { tipo: "atb", html: "<b>Infecção ativa</b> — indicação de tratamento. Seguir para a avaliação pré-tratamento." },
        nao: { tipo: "nao-atb", html: "<b>Contato prévio / infecção passada ou curada.</b> O anti-HCV permanece reagente por toda a vida." } }
    ], nota: "O HCV-RNA aparece 1 a 2 semanas após a exposição; o anti-HCV, em média 1 a 3 meses. Na suspeita de hepatite aguda, prefira o teste molecular." },
    { t: "tabela", titulo: "Hepatite C aguda × crônica", head: ["Forma", "Critério"], rows: [
      ["Aguda — imunológico", "Anti-HCV prévio comprovadamente negativo há menos de 6 meses E anti-HCV reagente no início dos sintomas, no momento da exposição ou num 2º teste com 90 dias (concluir com teste molecular)"],
      ["Aguda — virológico", "HCV-RNA detectável com anti-HCV prévio documentado não reagente (diagnóstico concluído após a soroconversão)"],
      ["Crônica", "Anti-HCV reagente <b>e</b> HCV-RNA detectável por <b>mais de 6 meses</b>"]
    ], nota: "Suspeita de hepatite aguda: ALT elevada com ou sem febre, náusea, vômito, dor abdominal, fadiga, icterícia, colúria, acolia. Excluir causas não virais (autoimune, álcool, medicamentos, obstrução biliar)." },
    { t: "box", v: "trat", titulo: "Todo infectado tem indicação de tratar", html: "Toda pessoa com infecção ativa pelo HCV, aguda ou crônica, tem indicação de tratamento com antivirais de ação direta. Exceções temporárias: gestação e amamentação (ver Gestação)." }
  ]
},
{
  id: "diag-hbv", num: "11", titulo: "Diagnóstico da hepatite B e leitura dos marcadores", grupo: "diagnostico", pag: 29,
  fonte: "PCDT Hepatite B 2023 (itens 6.2 e 6.3, Quadro 3, Figura 2)",
  resumo: "HBsAg reagente + HBV-DNA detectável (preferencial) ou + anti-HBc total / HBeAg. Crônica = HBsAg reagente por 6 meses ou mais.",
  secoes: [
    { t: "lista", titulo: "Confirmação (pelo menos dois testes)", itens: [
      "<b>Preferencial:</b> HBsAg (TR ou laboratório) reagente <b>e</b> HBV-DNA detectável",
      "<b>Alternativo:</b> HBsAg reagente <b>e</b> anti-HBc total reagente ou HBeAg reagente",
      "HBsAg reagente sozinho já é critério de <b>notificação</b>",
      "Crônica: HBsAg reagente por <b>6 meses ou mais</b>; anti-HBc IgM não reagente com HBsAg reagente sugere infecção crônica"] },
    { t: "tabela", titulo: "Interpretação dos marcadores (Quadro 3)", head: ["Situação", "HBsAg", "Anti-HBc total", "Anti-HBc IgM", "HBeAg", "Anti-HBe", "Anti-HBs"], rows: [
      ["Suscetível", "−", "−", "−", "−", "−", "−"],
      ["Hepatite B aguda", "+", "+", "+", "+/−", "+/−", "−"],
      ["Hepatite B crônica", "+", "+", "−", "+/−", "+/−", "−"],
      ["Cura funcional", "−", "+", "−", "−", "+/−", "+*"],
      ["Imunizado por vacina", "−", "−", "−", "−", "−", "+"]
    ], nota: "*Na cura funcional o anti-HBs pode não ser detectado (títulos baixos) e não é preciso vacinar." },
    { t: "fluxo", titulo: "HBsAg não reagente com anti-HBc reagente (rastreio com dois marcadores)", passos: [
      { pergunta: "Pedir anti-HBs e ALT. Anti-HBs ≥ 10 UI/L?",
        sim: { tipo: "nao-atb", html: "Contato prévio com imunidade. Manter acompanhamento e avaliar profilaxia de reativação se for usar imunossupressor, quimioterapia ou DAA para hepatite C." } },
      { pergunta: "Anti-HBs &lt; 10 UI/L e ALT normal?",
        sim: { tipo: "talvez", html: "<b>Uma dose de vacina</b> e repetir anti-HBs em 1–2 meses. Subiu (≥ 10) → acompanhar. Continua &lt; 10 → pedir HBV-DNA: não detectável → completar o esquema; detectável → avaliar tratamento." },
        nao: { tipo: "atb", html: "Anti-HBs &lt; 10 com <b>ALT alterada</b> → pedir <b>HBV-DNA</b> (infecção oculta?). Detectável → avaliar tratamento. Não detectável → (re)vacinar e investigar outras causas da ALT." } }
    ], nota: "Anti-HBc isolado pode ser: janela da infecção aguda (anti-HBc IgM positivo), contato antigo, infecção oculta, falso-positivo (raro) ou mutação do HBsAg." },
    { t: "box", v: "alerta", titulo: "Anti-HBc IgM reagente", html: "Indica infecção aguda — ou agudização da crônica. Procurar sinais de descompensação (icterícia prolongada, RNI &gt; 1,5, encefalopatia, ascite) e <b>encaminhar com urgência</b> se presentes." }
  ]
},
{
  id: "hepatites-ade", num: "12", titulo: "Hepatites A, D e E", grupo: "diagnostico", pag: 35,
  fonte: "PCDT Hepatite C 2026 (item 11.4) · PCDT Hepatite B 2023 (caps. 8 e 24) · NT Conjunta nº 184/2025 · Ficha Sinan / NI nº 55/2019",
  resumo: "A: fecal-oral e sexual oro-anal, não cronifica, vacina. D: só em quem tem hepatite B, pesquisar anti-HDV com vínculo amazônico. E: anti-HEV IgM e IgG ou HEV-RNA.",
  secoes: [
    { t: "tabela", titulo: "Resumo", head: ["Vírus", "Transmissão", "Diagnóstico (caso confirmado)", "Na APS"], rows: [
      ["Hepatite A", "Água/alimento contaminados, contato pessoa a pessoa, sexo oro-anal (surtos em HSH)", "Anti-HAV IgM reagente; ou suspeito com vínculo com caso confirmado", "Notificar; suporte clínico; vacina para suscetíveis com indicação; PEP com vacina em até 14 dias para pessoa com hepatite C sem imunidade exposta a caso"],
      ["Hepatite D (delta)", "Só infecta quem tem hepatite B (co ou superinfecção)", "Caso de hepatite B + anti-HDV total reagente ou HDV-RNA detectável", "Pedir anti-HDV para pessoa com HBsAg reagente nascida (ou filha de quem nasceu) na Região Amazônica, com vínculo com a região, ou com piora hepática e HBV-DNA &lt; 2.000"],
      ["Hepatite E", "Fecal-oral", "Anti-HEV IgM e anti-HEV IgG reagentes, ou HEV-RNA detectável", "Notificar; avaliar gravidade"]
    ], nota: "A vacina contra hepatite B também protege contra a hepatite D." },
    { t: "box", v: "info", titulo: "Vacina hepatite A — quem recebe além da rotina infantil", html: "<ul><li><b>Toda pessoa com hepatopatia crônica</b>, incluindo hepatite C e B (de preferência antes de fibrose avançada)</li><li>Pessoa com hepatite B com anti-HAV não reagente ou sem teste</li><li><b>Usuários de PrEP</b> (NT Conjunta nº 184/2025): sem comprovação → 2 doses com intervalo mínimo de 6 meses; 1 dose comprovada → mais 1; 2 doses ou anti-HAV reagente → não vacinar. 15–17 anos: vacina pediátrica 0,5 mL; ≥ 18 anos: adulto 1,0 mL. A falta de sorologia não impede vacinar</li></ul>" },
    { t: "lista", titulo: "Prevenção da hepatite A", itens: [
      "Água potável, lavar as mãos, manipulação segura de alimentos, saneamento",
      "Preservativo e higiene íntima antes e depois das relações, em especial com exposição oro-anal",
      "Em surto: intensificar vigilância, vacina e educação em saúde"] }
  ]
},
{
  id: "hcv-avaliacao", num: "13", titulo: "Hepatite C: avaliação pré-tratamento e papel de cada profissional", grupo: "tratamento", pag: 19,
  fonte: "PCDT Hepatite C 2026 (item 10.3, Quadros 6 e 7)",
  resumo: "Confirmar RNA, estadiar com APRI, testar coinfecções, revisar interações, planejar contracepção. O enfermeiro testa, solicita exames, calcula APRI/FIB-4 e acompanha; a prescrição dos DAA é do médico.",
  secoes: [
    { t: "tabela", titulo: "Quem faz o quê (Quadro 6)", head: ["Atividade", "Médico", "Enfermeiro", "Farmacêutico"], rows: [
      ["Educação em saúde, busca ativa, teste rápido (paciente e contatos)", "✓", "✓", "✓ (coleta para TR quando capacitado)"],
      ["Solicitar exames (HCV-RNA, bioquímica, sorologias, hemograma, imagem)", "✓", "✓ exames previstos em notas técnicas complementares", "Bioquímica e hemograma (acompanhamento farmacoterapêutico)"],
      ["Coleta venosa", "✓ quando ato diagnóstico", "✓", "✓ se habilitado em análises clínicas"],
      ["Calcular e registrar APRI/FIB-4", "✓ (interpretação clínica)", "✓ conforme notas técnicas complementares", "✓ (acompanhamento)"],
      ["Classificar a fibrose e decidir o tratamento", "✓ privativo", "Apoio (registro, encaminhamento)", "Apoio (elegibilidade para dispensação)"],
      ["Prescrever o antiviral", "✓ privativo", "—", "—"],
      ["Interações medicamentosas", "✓", "Apoio clínico", "✓"],
      ["Adesão, orientação de uso e eventos adversos, farmacovigilância", "✓", "✓", "✓"],
      ["Dispensação no SICLOM-HV", "—", "Apoio administrativo", "✓ responsável técnico"],
      ["Seguimento pós-cura (exames)", "✓", "✓ exames simples, sob protocolo da APS", "Bioquímica e hemograma"],
      ["Busca ativa de atraso, abandono ou falha de adesão", "✓", "✓", "✓"]
    ], nota: "Base legal citada no PCDT: Lei 7.498/1986, Resoluções Cofen 195/1997 e 564/2017, NT nº 369/2020 (MS/Cofen) e NT nº 5/2025-CGHV." },
    { t: "tabela", titulo: "Exames antes do tratamento (Quadro 7)", head: ["Objetivo", "Exames"], rows: [
      ["Confirmar infecção ativa", "HCV-RNA (carga viral) — obrigatório para tratar"],
      ["Função hepática e estadiamento", "Hemograma, TP/RNI, ALT, AST, GGT, FA, bilirrubinas, proteínas e frações. Imagem (elastografia, ultrassom) só em casos específicos — não é necessária para prescrever na maioria"],
      ["Outras condições", "TR de HIV, HBV (HBsAg e anti-HBc) e sífilis; anti-HAV; beta-HCG; alfafetoproteína se cirrose; glicemia, creatinina, TSH, perfil lipídico individualizados (função renal importante em PVHIV com TDF que vão usar velpatasvir)"]
    ] },
    { t: "lista", titulo: "Antes de começar", itens: [
      "<b>Teste de gravidez</b> e método contraceptivo seguro — gestação é contraindicada com DAA; evitar estrogênio na cirrose avançada",
      "Barreiras: transporte, vulnerabilidade social, álcool e drogas, falta de apoio — articular com assistência social e a rede",
      "Atividade física, alimentação, controle de peso, reduzir ou parar álcool",
      "Testar contactantes domiciliares (lâmina, alicate, escova de dente) e parcerias sexuais estáveis para HCV, HBV e HIV; atualizar vacinas",
      "Plano de cuidado registrado no prontuário: consultas, exames, responsáveis"] },
    { t: "box", v: "alerta", titulo: "Encaminhar para a atenção especializada", html: "APRI ≥ 1 · coinfecção HIV ou HBV · gestação · &lt; 18 anos · ClCr &lt; 30 · quimioterapia · transplante · CHC ou outra neoplasia · carbamazepina, oxcarbazepina, fenitoína, fenobarbital ou amiodarona · vasculite sistêmica ou glomerulopatia · falha prévia a DAA. A APS solicita os exames antes de encaminhar." }
  ]
},
{
  id: "hcv-esquemas", num: "14", titulo: "Hepatite C: esquemas de tratamento e interações", grupo: "tratamento", pag: 27,
  fonte: "PCDT Hepatite C 2026 (itens 10.4 e 10.5; Quadros 11 a 15)",
  resumo: "APRI &lt; 1: sofosbuvir + daclatasvir 12 semanas. APRI ≥ 1 ou Child A: sofosbuvir/velpatasvir 12 semanas. Child B/C: sofosbuvir/velpatasvir 24 semanas. Retratamento: SOF/VEL/VOX.",
  secoes: [
    { t: "tabela", titulo: "Tratamento inicial ou reinfecção — ≥ 12 anos ou ≥ 30 kg (Quadro 13)", head: ["Estadiamento", "Esquema", "Posologia", "Duração"], rows: [
      ["APRI &lt; 1 e sem cirrose", "Sofosbuvir 400 mg + daclatasvir 60 mg", "1 cp de cada, juntos, 1×/dia", "12 semanas"],
      ["APRI ≥ 1 ou cirrose compensada (Child A)", "Sofosbuvir/velpatasvir 400/100 mg", "1 cp 1×/dia", "12 semanas"],
      ["Cirrose descompensada (Child B ou C)", "Sofosbuvir/velpatasvir 400/100 mg", "1 cp 1×/dia", "24 semanas"]
    ], nota: "Medicamentos pangenotípicos: <b>não precisa genotipagem</b>, nem no retratamento. A disponibilidade de cada esquema na rede é definida pelo MS por nota técnica (custo-minimização). O Quadro 11 lista também daclatasvir 30 mg (2 cp), mas o próprio PCDT informa que essa apresentação não está disponível (por isso quem usa atazanavir/r troca a TARV)." },
    { t: "tabela", titulo: "Retratamento após falha a DAA — ≥ 12 anos ou ≥ 30 kg (Quadro 14)", head: ["Estadiamento", "Esquema", "Duração"], rows: [
      ["APRI &lt; 1 ou sem cirrose", "Sofosbuvir/velpatasvir/voxilaprevir 1 cp/dia", "12 semanas"],
      ["APRI ≥ 1 ou Child A", "Sofosbuvir/velpatasvir/voxilaprevir 1 cp/dia", "12 semanas"],
      ["Child B ou C", "Sofosbuvir/velpatasvir 1 cp/dia (evitar inibidores de protease)", "24 semanas"]
    ], nota: "Múltiplas falhas (sem RVS após SOF/VEL/VOX ou SOF + glecaprevir/pibrentasvir): pode estender para 24 semanas. Retratamento é na atenção especializada." },
    { t: "tabela", titulo: "Crianças de 3 a 11 anos, 17 a 29,99 kg (Quadro 15)", head: ["Peso", "Medicamento", "Dose", "Duração"], rows: [
      ["≥ 17 a &lt; 30 kg", "Sofosbuvir 200 mg/velpatasvir 50 mg granulado", "1 sachê 1×/dia", "12 semanas"]
    ], nota: "Menores de 3 anos não tratam (acompanhar na referência). Grânulos engolidos inteiros, sem mastigar; &lt; 6 anos com colheradas de alimento macio, não ácido e não quente, em até 15 minutos. <b>Não usar dipirona</b> durante o tratamento." },
    { t: "lista", titulo: "Interações que mais aparecem", itens: [
      "<b>Nenhum DAA</b> com rifampicina, rifabutina, rifapentina, carbamazepina, oxcarbazepina, fenitoína ou fenobarbital → especialista decide trocar ou suspender",
      "<b>Amiodarona</b>: risco de arritmia grave — evitar, trocar o antiarrítmico",
      "<b>Estatinas</b> e <b>etinilestradiol</b> (anticoncepcional combinado) não com glecaprevir ou voxilaprevir; fibratos podem com todos",
      "PVHIV: efavirenz, nevirapina e etravirina reduzem os DAA; atazanavir/r e darunavir/r não com glecaprevir/voxilaprevir; velpatasvir + TDF exige atenção à função renal (evitar se TFG &lt; 60)",
      "Revisar todos os medicamentos, com e sem receita, antes e durante (www.hep-druginteractions.org)"] }
  ]
},
{
  id: "hcv-seguimento", num: "15", titulo: "Hepatite C: acompanhamento, cura e pós-cura", grupo: "tratamento", pag: 39,
  fonte: "PCDT Hepatite C 2026 (itens 10.4.4, 13 e 15)",
  resumo: "Sem carga viral durante o tratamento. HCV-RNA 12 a 24 semanas após o fim: indetectável = cura. Alta para quem não tem fibrose avançada nem risco; F3/F4 seguem com ultrassom + AFP semestral.",
  secoes: [
    { t: "linha", titulo: "Linha do tempo — tratamento de 12 semanas", marcos: [
      { quando: "Início", oque: "Dispensação do tratamento completo · orientação de uso, interações e eventos adversos · contracepção", destaque: true },
      { quando: "Durante", oque: "Consultas conforme a necessidade (sem número fixo) · adesão · efeitos leves (cefaleia, fadiga) · não pedir carga viral" },
      { quando: "Semana 12", oque: "Fim do tratamento (24 semanas na cirrose descompensada)" },
      { quando: "12 semanas após o fim", oque: "<b>HCV-RNA</b> (até 24 semanas após): não detectável = <b>RVS = cura</b>; detectável = falha → retratamento", destaque: true },
      { quando: "Depois", oque: "Alta ou seguimento conforme a fibrose · prevenção de reinfecção" }
    ], nota: "HCV-RNA detectável depois de uma RVS documentada = <b>reinfecção</b> → tratar de novo com o esquema inicial." },
    { t: "tabela", titulo: "Depois da cura", head: ["Situação", "Conduta"], rows: [
      ["Sem fibrose significativa (APRI &lt; 1 e FIB-4 &lt; 1,45) e sem fatores de risco", "Alta, com orientação sobre reinfecção e cuidados com o fígado"],
      ["F2 com álcool, HIV/HBV, obesidade, diabetes etc.", "Acompanhamento ambulatorial a critério médico"],
      ["F3 ou F4 (fibrose avançada ou cirrose)", "<b>Sem alta</b>: ultrassom de abdome + alfafetoproteína a cada 6 meses, por tempo indefinido, em serviço especializado"],
      ["Mantém vulnerabilidade (drogas, sexo de risco etc.)", "HCV-RNA semestral ou anual"]
    ] },
    { t: "box", v: "info", titulo: "Papel da APS e do ACS", html: "Manter o vínculo depois da cura, identificar sinais de reinfecção, reforçar prevenção e evitar medicamentos hepatotóxicos. O ACS identifica, orienta e encaminha quem está em atraso ou vulnerável." },
    { t: "box", v: "alerta", titulo: "Interrupção", html: "Use a <a href=\"#/hepatites/calc-interrupcao\">calculadora de interrupção</a>: até 7 dias → retomar e completar; mais tempo → depende de 1 mês completo e da carga viral." }
  ]
},
{
  id: "hbv-tratamento", num: "16", titulo: "Hepatite B: quando tratar e com quê", grupo: "tratamento", pag: 47,
  fonte: "PCDT Hepatite B 2023 (caps. 8 a 11 e 18)",
  resumo: "HBV-DNA ≥ 2.000 UI/mL + ALT ≥ 52 (homem) / ≥ 37 (mulher) em 2 dosagens com 3 meses de intervalo. TDF 300 mg preferencial; entecavir na cirrose; TAF quando os dois não puderem.",
  secoes: [
    { t: "box", v: "trat", titulo: "Critério principal", html: "<b>HBV-DNA ≥ 2.000 UI/mL</b> (qualquer HBeAg) <b>E ALT ≥ 1,5× o limite</b> — ≥ 52 U/L em homens e ≥ 37 U/L em mulheres (limite adotado: 35 e 25 U/L) — em <b>duas dosagens consecutivas com pelo menos 3 meses</b> de intervalo." },
    { t: "lista", titulo: "Outros critérios de tratamento ou profilaxia", itens: [
      "HBeAg reagente acima de 30 anos, qualquer ALT",
      "História familiar de carcinoma hepatocelular",
      "Coinfecção HBV-HIV, HBV-HCV ou HBV-HDV",
      "Manifestações extra-hepáticas (artrite, vasculite, nefropatia, poliarterite nodosa, neuropatia)",
      "Hepatite B aguda grave: RNI &gt; 1,5, ou bilirrubina total &gt; 3 / direta &gt; 1,5 mg/dL por mais de 4 semanas, ou encefalopatia, ou ascite",
      "Biópsia ≥ A2 e/ou F2; elastografia transitória &gt; 9 kPa (ALT normal) ou &gt; 12 kPa (ALT 1–5× o limite); sinais de doença avançada no ultrassom",
      "Profissional de saúde que faz procedimento de alto risco de exposição",
      "Gestante com carga viral elevada (prevenção da transmissão vertical)",
      "Imunossupressão, quimioterapia ou transplante (profilaxia/preemptiva)"] },
    { t: "tabela", titulo: "Medicamentos", head: ["Fármaco", "Dose", "Observações"], rows: [
      ["Tenofovir desoproxila (TDF)", "300 mg 1×/dia, com ou sem alimento", "<b>Preferencial</b>, inclusive na gestação. Ajustar se ClCr &lt; 50"],
      ["Entecavir (ETV)", "0,5 mg 1×/dia em jejum (1 mg na cirrose descompensada)", "1ª escolha na cirrose. <b>Contraindicado na gestação e amamentação</b>; não usar após lamivudina ou PrEP com TDF/FTC"],
      ["Tenofovir alafenamida (TAF)", "25 mg 1×/dia com alimento", "Alternativa quando TDF e ETV não forem possíveis. Não recomendado na gestação, na amamentação, na cirrose descompensada (Child B/C), com ClCr &lt; 15 fora de hemodiálise e em menores de 18 anos"],
      ["Alfapeginterferona 2a", "180 mcg injetável", "Situações selecionadas, na referência"]
    ] },
    { t: "box", v: "info", titulo: "Crianças e adolescentes (&lt; 18 anos)", html: "Tratar sem biópsia se HBV-DNA ≥ 2.000 UI/mL e ALT ≥ 1,3× o limite do laboratório por ≥ 6 meses (2 dosagens de cada, com 6 meses entre a primeira e a última). ALT entre 1 e 1,3× → biópsia. Acompanhamento em serviço de referência." },
    { t: "box", v: "alerta", titulo: "PCDT de hepatite B em revisão", html: "Este tópico segue o <b>PCDT de 2023</b>, vigente. Em 2026 a Conitec abriu consulta pública (CP nº 98) de um novo PCDT de hepatite B — ainda <b>não publicado como versão final</b>. Quando sair, os critérios podem mudar." }
  ]
},
{
  id: "coinfeccoes", num: "17", titulo: "Coinfecções: HIV, hepatite B e hepatite C", grupo: "tratamento", pag: 34,
  fonte: "PCDT Hepatite C 2026 (itens 11.2 e 11.3) · PCDT Hepatite B 2023 (caps. 22 e 23)",
  resumo: "Diagnosticou uma, teste as outras. HBV-HIV: TARV com tenofovir para os dois vírus, sem retirar o tenofovir. HCV-HBV: risco de reativação do HBV durante os DAA.",
  secoes: [
    { t: "tabela", titulo: "O que muda em cada coinfecção", head: ["Coinfecção", "Conduta"], rows: [
      ["HCV + HIV", "Tratar o HCV em todos, qualquer CD4 ou fibrose, com as mesmas indicações. Revisar interações TARV × DAA (efavirenz, nevirapina, etravirina; IP/r com glecaprevir/voxilaprevir; TDF + velpatasvir). Dolutegravir não interage. Voltar à TARV original só 2 semanas após o fim dos DAA. Atenção especializada"],
      ["HBV + HIV", "Tratar os dois <b>já</b>, com TARV contendo <b>TDF ou TAF</b>, independente de CD4, carga viral do HBV ou ALT. Lamivudina/entricitabina sozinhas não bastam para o HBV. <b>Nunca retirar o tenofovir</b> nem interromper a TARV (risco de exacerbação grave). Rastreamento semestral de CHC"],
      ["HCV + HBV", "Testar HBsAg e anti-HBc em toda pessoa com HCV. HBsAg reagente sem critério de tratar → <b>profilaxia antiviral</b> durante os DAA até 12 semanas após o fim. HBsAg não reagente + anti-HBc reagente → <b>ALT mensal</b> durante os DAA. Acompanhar com especialista"],
      ["HBV + PrEP", "Testar HBsAg antes da PrEP e vacinar suscetíveis. Pessoa com HBsAg reagente: avaliar critério de tratamento antes de iniciar; ao parar a PrEP, não suspender o tenofovir sem avaliação (risco de exacerbação)"]
    ] },
    { t: "box", v: "alerta", titulo: "Divergência já sinalizada no guia de HIV", html: "Para a terapia dupla 3TC/DTG, a NT 104/2026 pede “anti-HBc não reagente + vacinação comprovada”, enquanto a NT 200/2025 e o PCDT de HIV 2024 pedem “HBsAg não reagente e vacinação completa com resposta”. Ver o tópico de TARV no guia de HIV." }
  ]
}
]);
