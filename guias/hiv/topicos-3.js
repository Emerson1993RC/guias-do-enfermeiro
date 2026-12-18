/* HIV — gestante (PCDT TV 2020 + PCDT Adultos 2024), criança exposta (PCDT 2024), PEP (2024), PrEP (2025) e vigilância */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).hiv = (window.GUIA_TOPICOS.hiv || []).concat([
{
  id: "gestante-tarv", num: "16", titulo: "Gestante: testagem, TARV e exames", grupo: "gestante", pag: 67,
  fonte: "PCDT Transmissão Vertical 2020 (cap. 3, Quadro 13) · PCDT HIV Adultos Módulo 1, 2024 · NT nº 167/2024",
  resumo: "TR na 1ª consulta, no 3º trimestre e no parto; TARV imediata com TDF/3TC + DTG; CV na 1ª consulta, 2–4 semanas após iniciar e na 34ª semana.",
  secoes: [
    { t: "box", v: "alerta", titulo: "Conflito entre documentos oficiais: dolutegravir no 1º trimestre", html: "<b>PCDT TV 2020 (Quadro 13):</b> “iniciar DTG após 12 semanas; contraindicado no 1º trimestre”.<br><b>PCDT Adultos 2024 e PCDT PEP 2024:</b> o uso de DTG no período periconcepcional e no 1º trimestre <b>não aumenta</b> defeitos de tubo neural; TDF/3TC + DTG é o preferencial, inclusive para quem deseja engravidar.<br><b>NT nº 167/2024:</b> “para gestantes que vivem com HIV ou aids, o esquema preferencial é composto por dolutegravir 50 mg associado ao comprimido de tenofovir/lamivudina”.<br>O guia segue os documentos mais recentes (2024). Na dúvida, discuta com o SAE/infectologista de referência." },
    { t: "tabela", head: ["Situação", "Esquema (PCDT TV 2020, Quadro 13, atualizado pelo PCDT 2024)"], rows: [
      ["<b>Preferencial</b>", "<b>TDF/3TC + DTG</b> 1×/dia"],
      ["Contraindicação ao DTG", "Atazanavir/ritonavir ou darunavir/ritonavir · efavirenz só com genotipagem"],
      ["Início tardio da TARV", "O PCDT TV 2020 indicava raltegravir; a <b>NT 167/2024 retirou o RAL 400 mg</b> da rede e mantém DTG + TDF/3TC como preferencial para gestantes (o RAL granulado ficou só para a profilaxia do RN)"],
      ["Já em TARV eficaz antes de engravidar", "Manter o esquema; checar CV"]
    ], nota: "Genotipagem pré-tratamento é indicada em toda gestante, sem atrasar o início." },
    { t: "tabela", head: ["Exame", "Quando"], rows: [
      ["Teste rápido para HIV", "1ª consulta (idealmente no 1º trimestre) · início do 3º trimestre · parto · exposição de risco ou violência"],
      ["Carga viral", "1ª consulta · 2 a 4 semanas após iniciar ou trocar a TARV · <b>34ª semana</b>"],
      ["CD4", "1ª consulta; trimestral se iniciando TARV; se já suprimida: 1º trimestre e 34ª semana"],
      ["Genotipagem", "Antes de iniciar a TARV (sem esperar o resultado)"],
      ["Demais", "Rotina do pré-natal + exames iniciais da PVHIV (sífilis, hepatites, toxoplasmose, urina, função renal e hepática)"]
    ], nota: "PCDT TV 2020. Mínimo de 6 consultas de pré-natal; acompanhamento compartilhado APS + SAE." }
  ]
},
{
  id: "via-parto", num: "17", titulo: "Via de parto e AZT intravenoso", grupo: "gestante", pag: 98,
  fonte: "PCDT Transmissão Vertical 2020 · seções 3.15 a 3.17, Quadro 18",
  resumo: "A CV a partir da 34ª semana decide: indetectável → indicação obstétrica; < 1.000 → vaginal possível + AZT IV; ≥ 1.000 ou desconhecida → cesárea eletiva com 38 semanas + AZT IV.",
  secoes: [
    { t: "tabela", head: ["CV após a 34ª semana", "Via de parto", "AZT IV"], rows: [
      ["Indetectável", "Indicação obstétrica (preferir vaginal)", "Não necessário — manter TARV oral"],
      ["Detectável &lt; 1.000 cópias/mL", "Vaginal possível", "<b>Sim</b>, do início do trabalho de parto até o clampeamento"],
      ["≥ 1.000 cópias/mL ou desconhecida", "<b>Cesárea eletiva a partir de 38 semanas</b>", "<b>Sim</b>, iniciado 3 h antes da cesárea"]
    ], nota: "Use a calculadora “AZT intravenoso no parto” para o volume e o gotejamento." },
    { t: "box", v: "trat", titulo: "AZT IV (frasco 10 mg/mL)", html: "Ataque <b>2 mg/kg na 1ª hora</b>, depois <b>1 mg/kg/h</b> em infusão contínua, diluído em 100 mL de SG 5%, até o clampeamento do cordão. Concentração ≤ 4 mg/mL. <b>Não substituir</b> por AZT oral (absorção errática)." },
    { t: "lista", titulo: "Cuidados no trabalho de parto", itens: [
      "Manter a TARV oral nos horários habituais, inclusive no dia do parto",
      "Evitar procedimentos invasivos (amniocentese, cordocentese, amniotomia precoce) e parto instrumentalizado (se indicado, fórceps em vez de vácuo-extrator); episiotomia só após avaliação cautelosa",
      "Clampeamento imediato do cordão e banho do RN na sala de parto",
      "TR reagente no parto (sem diagnóstico prévio): AZT IV, coletar CV/CD4, iniciar TARV e tratar o RN como alto risco"] }
  ]
},
{
  id: "puerperio", num: "18", titulo: "Puerpério e não amamentação", grupo: "gestante", pag: 106,
  fonte: "PCDT Transmissão Vertical 2020 (3.18) · PCDT Criança Exposta 2024 (Quadros 3 e 4)",
  resumo: "Manter a TARV; cabergolina 1 mg VO dose única antes da alta; fórmula infantil até pelo menos 6 meses; nunca aleitamento misto ou cruzado.",
  secoes: [
    { t: "box", v: "alerta", titulo: "Amamentação é contraindicada — mesmo com CV indetectável", html: "Se em qualquer momento for identificada amamentação: <b>suspender</b>, coletar CV da criança e <b>iniciar PEP</b> simultaneamente à investigação (CV 2 e 8 semanas após a PEP). Também são contraindicados o aleitamento cruzado e o leite humano pasteurizado em casa." },
    { t: "lista", titulo: "Antes da alta", itens: [
      "<b>Cabergolina 1 mg VO, dose única</b> (2 cp de 0,5 mg), imediatamente após o parto",
      "Fórmula láctea infantil até pelo menos 6 meses (NT nº 4/2021); leite humano de banco credenciado se necessário",
      "Manter a TARV da mãe e agendar retorno no SAE/APS",
      "Planejamento reprodutivo; DTG é compatível com os contraceptivos hormonais",
      "Notificar a criança exposta antes da alta"] }
  ]
},
{
  id: "crianca-profilaxia", num: "19", titulo: "Criança exposta: risco e profilaxia antirretroviral", grupo: "crianca", pag: 30,
  fonte: "PCDT Criança Exposta ao HIV 2024 · Quadros 5, 6 e 7",
  resumo: "Baixo risco: AZT 4 semanas. Alto risco: AZT + 3TC + RAL (≥ 37 sem), AZT + 3TC + NVP (34–37 sem) ou AZT (< 34 sem), por 4 semanas.",
  secoes: [
    { t: "tabela", head: ["Medicamento", "IG ao nascer", "Dose (VO)"], rows: [
      ["Zidovudina (AZT)", "≥ 35 semanas", "4 mg/kg/dose 12/12 h"],
      ["", "30 a 35 semanas", "2 mg/kg/dose 12/12 h por 14 dias → 3 mg/kg/dose 12/12 h a partir do 15º dia"],
      ["", "&lt; 30 semanas", "2 mg/kg/dose 12/12 h"],
      ["Lamivudina (3TC) — só alto risco", "≥ 34 semanas", "2 mg/kg/dose 12/12 h"],
      ["Raltegravir (RAL) — alto risco, preferencial", "≥ 37 semanas e ≥ 2 kg", "1ª semana: 1,5 mg/kg 1×/dia · 2ª a 4ª semana: 3 mg/kg/dose 12/12 h"],
      ["Nevirapina (NVP) — alto risco", "34 a 37 semanas (ou ≥ 37 com &lt; 2 kg)", "1ª semana: 4 mg/kg/dose 12/12 h · 2ª a 4ª semana: 6 mg/kg/dose 12/12 h"],
      ["", "≥ 37 semanas (alternativa ao RAL)", "6 mg/kg/dose 12/12 h"]
    ], nota: "Duração total: 4 semanas. AZT IV = 75% da dose VO. CV indetectável = &lt; 50 cópias/mL; detectável = ≥ 50. Mãe usou RAL entre 2 e 24 h antes do parto → 1ª dose de RAL do RN em 24–48 h." },
    { t: "duas", a: { tipo: "nao-atb", rotulo: "Baixo risco — todos os critérios", passos: [
      "Uso de TARV na gestação", "CV &lt; 50 cópias/mL a partir da 28ª semana", "Sem falha de adesão", "→ <b>AZT</b> por 4 semanas"] },
      b: { tipo: "atb", rotulo: "Alto risco — qualquer critério", passos: [
      "Sem pré-natal · sem TARV na gestação", "TARV iniciada na 2ª metade da gestação · ARV só no parto", "Profilaxia do parto indicada e não feita", "Infecção aguda na gestação ou amamentação", "CV ≥ 50 no 3º trimestre · CV desconhecida", "Diagnóstico materno no parto"] },
      nota: "Quadro 5 do PCDT Criança Exposta 2024." },
    { t: "box", v: "info", titulo: "Ferramenta", html: "A calculadora <b>“Profilaxia do recém-nascido exposto”</b> (grupo Mapas) aplica estes critérios e calcula a dose em mg e mL pelo peso." }
  ]
},
{
  id: "crianca-seguimento", num: "20", titulo: "Criança exposta: diagnóstico, SMX-TMP e seguimento", grupo: "crianca", pag: 17,
  fonte: "PCDT Criança Exposta ao HIV 2024 · cap. 3 e 4, Quadros 8 e 9",
  resumo: "CV ao nascer, 14 dias, 6 e 12 semanas; SMX-TMP a partir de 4 semanas; exclusão com 2 CVs indetectáveis após a profilaxia e sororreversão.",
  secoes: [
    { t: "fluxo", passos: [
      { pergunta: "Alguma CV detectável (nascimento, 14 dias, 6 ou 12 semanas)?", nao: { tipo: "nao-atb", html: "Seguir o calendário. Duas CVs indetectáveis após a profilaxia + criança bem + sem amamentação = <b>exclusão presuntiva</b> (pode suspender SMX-TMP)." } },
      { pergunta: "DNA pró-viral (ou nova CV ≥ 100 cópias) também detectável?", sim: { tipo: "atb", html: "<b>Infecção confirmada</b>: TARV, notificação de HIV/aids na criança, coletar genotipagem e HLA-B*5701." }, nao: { tipo: "talvez", html: "Manter <b>tratamento preemptivo</b> e a investigação conforme a idade, com especialista." } }
    ], nota: "Coletar CV no sangue periférico — nunca do cordão. Qualquer CV detectável: iniciar tratamento preemptivo enquanto se confirma." },
    { t: "tabela", head: ["Exame", "Nascer", "2 sem", "6 sem", "12 sem", "6–12 m", "12–18 m"], rows: [
      ["Carga viral", "✓", "✓", "✓", "✓", "", ""],
      ["Hemograma", "✓", "", "✓", "✓", "✓", "✓"],
      ["AST, ALT, GGT, FA, bilirrubinas", "✓", "", "✓", "", "", "✓"],
      ["Glicemia", "✓", "", "✓", "✓", "", "✓"],
      ["Sorologia anti-HIV", "", "", "", "", "", "✓"],
      ["TORCH · VDRL/RPR", "✓", "", "", "", "", ""],
      ["Anti-HBs · anti-HTLV · anti-HCV · Chagas", "", "", "", "", "", "✓ (conforme indicação)"]
    ], nota: "Quadro 9. Criança &lt; 18 meses sintomática: CV imediata." },
    { t: "box", v: "trat", titulo: "Profilaxia de Pneumocystis (SMX-TMP)", html: "A partir de <b>4 semanas</b> de vida, até pelo menos 2 CVs indetectáveis (6 e 12 semanas). Dose: SMX 750 mg/m²/dia + TMP 150 mg/m²/dia, 3×/semana (pode dividir em 2 tomadas/dia). Do nascimento a 4 semanas: não indicar. Criança infectada ou indeterminada: manter até 12 meses." },
    { t: "lista", titulo: "Exclusão definitiva (todos)", numerada: true, itens: [
      "Pelo menos 2 CVs indetectáveis após a suspensão da profilaxia",
      "Boas condições clínicas e bom desenvolvimento neuropsicomotor",
      "Sororreversão anti-HIV documentada aos 12 meses; se ainda reagente, repetir aos 18 e, se preciso, aos 24 meses"] },
    { t: "lista", titulo: "Na puericultura (APS)", itens: [
      "Vacinação conforme calendário (vacinas vivas: avaliar com o SAE se houver suspeita de infecção)",
      "Conferir uso correto da fórmula e oferta de alimentação complementar a partir dos 6 meses",
      "Sigilo: o diagnóstico materno não vai na Caderneta da Criança"] }
  ]
},
{
  id: "pep", num: "21", titulo: "PEP: profilaxia pós-exposição ao HIV", grupo: "prevencao", pag: 17,
  fonte: "PCDT PEP 2024 · Quadros 1 a 5, 8 e 12",
  resumo: "Até 72 h; TDF/3TC + DTG por 28 dias; teste anti-HIV no 1º atendimento, 4ª e 12ª semanas.",
  secoes: [
    { t: "lista", titulo: "Os quatro passos (Quadro 1) — todos SIM = PEP indicada", numerada: true, itens: [
      "O material biológico é de risco? (sangue, sêmen, fluidos vaginais, serosas, amniótico, líquor)",
      "O tipo de exposição é de risco? (percutânea, mucosa, sexual desprotegida, pele não íntegra, mordedura com sangue)",
      "O atendimento ocorre em até 72 horas?",
      "A pessoa exposta é não reagente para HIV no TR?"] },
    { t: "tabela", head: ["Medicamento", "Posologia (28 dias)"], rows: [
      ["TDF/3TC 300/300 mg", "1 cp VO 1×/dia (ou TDF 300 mg 1 cp + 3TC 150 mg 2 cp)"],
      ["Dolutegravir 50 mg", "1 cp VO 1×/dia"]
    ], nota: "Quadros 4 e 5. TDF não indicado com insuficiência renal aguda. Gestantes: DTG preferencial em qualquer idade gestacional (Quadro 8). Crianças: esquema por idade no PCDT PEP." },
    { t: "tabela", head: ["Exame", "1º atendimento", "Se efeitos adversos", "4ª semana", "12ª semana"], rows: [
      ["Teste para HIV (não usar fluido oral)", "✓", "", "✓", "✓"],
      ["Creatinina", "Alto risco ou doença renal prévia", "✓", "", ""],
      ["ALT, AST, amilase", "", "✓", "", ""],
      ["Glicemia", "Se diabetes", "✓", "", ""],
      ["Hemograma", "Se PEP com zidovudina", "✓", "", ""]
    ], nota: "Quadro 12 do PCDT PEP 2024. Investigar também sífilis, hepatites B e C e outras IST; contracepção de emergência quando indicada." },
    { t: "box", v: "info", titulo: "Depois da PEP", html: "Ao completar os 28 dias, quem tem exposições repetidas deve ser avaliado para <b>PrEP</b>, iniciada logo após o término da PEP. “Excesso de PEP é falta de PrEP”: a PEP é urgência e pode não estar acessível a tempo; a PrEP é programada." },
    { t: "box", v: "diag", titulo: "Por que testar até a 12ª semana (≈ 90 dias)?", html: "Se a PEP falhar, o antirretroviral mantém a carga viral muito baixa e pode atrasar a produção de anticorpos, alongando a janela. Por isso o seguimento vai além dos 30 dias usuais (4ª e 12ª semanas no PCDT; “30 e 90 dias” na prática dos serviços)." }
  ]
},
{
  id: "prep", num: "22", titulo: "PrEP oral: indicação, esquemas e seguimento", grupo: "prevencao", pag: 36,
  fonte: "PCDT PrEP Oral 2025 · cap. 7 e 9, Quadros 4 a 6",
  resumo: "TDF/FTC para pessoas ≥ 15 anos e ≥ 35 kg em contexto de vulnerabilidade; diária ou sob demanda (2+1+1); teste de HIV a cada consulta.",
  secoes: [
    { t: "box", v: "diag", titulo: "Quem pode usar e quem prescreve", html: "Pessoas a partir de <b>15 anos</b>, com <b>≥ 35 kg</b>, sexualmente ativas e em contexto de vulnerabilidade ao HIV (não é restrita às populações-chave). Excluir infecção pelo HIV antes de iniciar (TR no mesmo dia; início até 7 dias após o teste). <b>No SUS, todos os profissionais legalmente habilitados a prescrever medicamentos podem prescrever PrEP</b> (no setor privado, só médicos)." },
    { t: "duas", a: { tipo: "nao-atb", rotulo: "PrEP diária", passos: [
      "TDF/FTC 300/200 mg: <b>2 cp no 1º dia</b>, depois 1 cp/dia",
      "Para todas as pessoas com indicação",
      "Obrigatória para quem tem hepatite B crônica",
      "Proteção: 7 dias (mulheres cis, homens trans, uso de estradiol) ou 2 h (demais)"] },
      b: { tipo: "talvez", rotulo: "PrEP sob demanda (2+1+1)", passos: [
      "2 cp de 2 a 24 h antes da relação + 1 cp 24 h depois + 1 cp 24 h após a 2ª dose",
      "Só homens cis, pessoas não binárias designadas homem ao nascer, travestis e mulheres trans <b>sem estradiol</b>",
      "Relações &lt; 2×/semana e planejáveis com ≥ 2 h de antecedência",
      "Não protege relação neovaginal receptiva"] },
      nota: "Quadro 4 do PCDT PrEP 2025. Novas relações nos dias seguintes: 1 cp/dia até 48 h após o último ato; intervalo &gt; 1 dia: recomeçar com 2 cp." },
    { t: "tabela", head: ["Seguimento (Quadro 5)", "Periodicidade"], rows: [
      ["Consulta: sinais de infecção aguda, peso, efeitos adversos, adesão, exposições", "Quadrimestral (pode passar a semestral após 1 ano sem descontinuidade)"],
      ["Teste para HIV (TR, sorologia ou autoteste)", "30 dias após o início e depois a cada consulta"],
      ["Sífilis", "Quadrimestral"],
      ["Clamídia e gonococo (biologia molecular)", "Semestral (ou se sintomas)"],
      ["Hepatite B (HBsAg, anti-HBs)", "Anual se não imune"],
      ["Hepatite C (anti-HCV)", "Conforme avaliação inicial (PCDT de PrEP: repetir a cada 3 meses se não reagente; o PCDT de hepatite C 2026 fala em a cada 4 meses)"],
      ["Creatinina/clearance", "12 meses (&lt; 50 anos, sem comorbidade, ClCr ≥ 90) ou 6 meses (demais)"],
      ["Teste de gravidez", "Quadrimestral ou quando necessário"]
    ], nota: "Dispensação: 30 dias na 1ª vez, depois a cada 90 ou 120 dias. Adesão mínima: 6 cp/semana (mulheres cis e uso de estradiol) ou 4 cp/semana (demais) — Quadro 6." },
    { t: "box", v: "trat", titulo: "Vacina HPV para quem usa PrEP (NT Conjunta nº 10/2026)", html: "Usuários de PrEP (a partir de 15 anos) e PVHA (a partir de 9 anos) <b>não vacinados ou com esquema incompleto</b> recebem a vacina quadrivalente, agora <b>também acima de 45 anos</b>. Esquema de adulto imunossuprimido/PrEP: <b>3 doses — 0, 2 e 6 meses</b> (não é a dose única do adolescente). Na UBS basta indicação de profissional ou comprovante de PrEP (receita, cartão de seguimento, frasco). Registrar D1, D2 e D3 na estratégia especial (e-SUS APS ou SI-PNI)." },
    { t: "box", v: "info", titulo: "PrEP injetável", html: "Cabotegravir injetável (a cada 2 meses) e lenacapavir (semestral) têm registro na Anvisa, mas <b>não estão no SUS</b>. No SUS, a PrEP é só oral (TDF/FTC). Segundo o webinar PluralMed, a Conitec deu parecer final desfavorável ao cabotegravir em nov/2026 — não conferi o relatório." },
    { t: "lista", titulo: "Interromper a PrEP se", itens: [
      "Diagnóstico de HIV (vincular e iniciar TARV)", "Desejo da pessoa", "Efeitos adversos relevantes persistentes", "Adesão inadequada mesmo após abordagem individual",
      "Parar com segurança: 1 cp/dia por 7 dias (mulheres cis/estradiol) ou 2 dias (demais) após a última relação"] }
  ]
},
{
  id: "notificacao", num: "23", titulo: "Notificação compulsória e vigilância", grupo: "vigilancia", pag: 11,
  fonte: "PCDT Criança Exposta 2024 (1.1) · PCDT PEP 2024 (cap. 10) · Portaria GM/MS nº 10.175/2026",
  resumo: "HIV, aids, gestante/parturiente/puérpera com HIV e criança exposta são de notificação compulsória no Sinan, por qualquer profissional de saúde.",
  secoes: [
    { t: "tabela", head: ["O que notificar", "Ficha (Sinan)", "Quando"], rows: [
      ["Infecção pelo HIV e aids (13 anos ou mais)", "Ficha de notificação/investigação Aids — adulto (Sinan v5)", "No diagnóstico da infecção e, de novo, quando preencher critério de aids"],
      ["HIV/aids em criança (&lt; 13 anos)", "Ficha de notificação/investigação Aids — criança (Sinan v5)", "No diagnóstico e ao preencher critério de aids, mesmo retroativamente"],
      ["Gestante, parturiente ou puérpera com HIV", "Ficha de investigação Gestante HIV (inclui dados do parto e início da profilaxia do RN)", "Em cada gestação, assim que detectada a infecção — <b>não espera teste confirmatório</b>"],
      ["Criança exposta ao HIV", "Ficha de “Criança exposta ao HIV” citada no PCDT 2024 (não está publicada no Portal Sinan — pedir à vigilância municipal/estadual)", "Antes da alta da maternidade; encerrar com o desfecho (infectada/não infectada)"],
      ["Acidente de trabalho com material biológico", "Ficha específica do Sinan", "No atendimento"],
      ["Violência sexual", "Ficha de violência interpessoal/autoprovocada (+ Conselho Tutelar se criança/adolescente)", "No atendimento"]
    ], nota: "A notificação de gestante HIV não substitui a de HIV/aids da mulher (se ainda não notificada). A falta de notificação gera alerta no SICLOM, mas não impede a entrega dos ARV." },
    { t: "box", v: "info", titulo: "Lista nacional", html: "HIV/aids, HIV em gestante/parturiente/puérpera e criança exposta são de notificação compulsória <b>semanal</b> (HIV desde 2014; gestante e criança exposta desde 2000). A lista foi atualizada em 2026 pela <b>Portaria GM/MS nº 10.175 (23/01/2026)</b> e pela <b>Portaria GM/MS nº 12.508 (16/11/2026)</b>, que inclui a brucelose humana e vale 45 dias após a publicação (início de 2027) — os agravos de HIV não mudaram. Confira o fluxo do seu município." },
    { t: "lista", titulo: "Boas práticas", itens: [
      "Preencher todos os campos — escolaridade, raça/cor e categoria de exposição só existem no Sinan",
      "Enviar a ficha à vigilância epidemiológica do município no prazo",
      "Sigilo absoluto: fichas e prontuário guardados com acesso restrito",
      "Óbitos por HIV/aids: CID-10 B20 a B24"] },
    { t: "fichas", guia: "hiv" }
  ]
},
{
  id: "indicadores", num: "24", titulo: "Vigilância: indicadores, sistemas e rede no município", grupo: "vigilancia", pag: 30,
  fonte: "Boletim Epidemiológico HIV e Aids 2026 · PCDT Criança Exposta 2024 (1.1) · Webinar PluralMed dez/2026 (vigilância)",
  resumo: "Diagnóstico tardio, perda de seguimento e supressão viral são os indicadores que mostram onde a rede falha; a notificação é a base deles.",
  secoes: [
    { t: "tabela", head: ["Indicador", "O que mostra", "Dado nacional"], rows: [
      ["1º CD4 &lt; 200 células/mm³ (doença avançada)", "Oportunidades de testagem perdidas", "27,0% dos casos novos de aids (Boletim 2026)"],
      ["1º CD4 &lt; 350 células/mm³ (diagnóstico tardio)", "Acesso tardio ao diagnóstico", "Cerca de 1 em cada 4 diagnósticos de 2025 já em estágio de aids"],
      ["Perda de seguimento", "Vínculo e retenção no cuidado", "13,0% das pessoas vinculadas (2026); 17% entre pretos e indígenas"],
      ["Supressão viral", "Efetividade da TARV", "Meta 95-95-95: diagnosticados → em tratamento → indetectáveis"],
      ["Testagem de HIV em pessoas com TB", "Integração TB-HIV", "Indicador obrigatório, muitas vezes perdido"],
      ["Transmissão vertical", "Pré-natal, parto e seguimento da criança exposta", "Brasil certificado pela eliminação em 2025 — precisa ser mantida"]
    ], nota: "Fonte dos dados: Boletim Epidemiológico HIV e Aids 2026 (Painel Pimc). Os cortes de CD4 &lt; 350 (tardio) e &lt; 200 (avançado) e a meta do PQA-VS (reduzir 1 ponto percentual por ano a proporção de diagnóstico tardio) foram apresentados no webinar PluralMed citando a “NT nº 11/2026”, que não encontrei publicada — confira com a vigilância estadual." },
    { t: "tabela", head: ["Sistema", "Para que serve"], rows: [
      ["Sinan", "Notificação dos casos (única fonte de escolaridade, raça/cor e categoria de exposição)"],
      ["SIM", "Óbitos por HIV/aids (CID-10 B20–B24)"],
      ["Siscel", "Exames de CD4 e carga viral"],
      ["Siclom", "Dispensação de ARV e PrEP; alerta de pessoas sem notificação no Sinan"],
      ["SIMC", "Monitoramento clínico individual (acesso só para profissionais autorizados)"],
      ["Pimc", "Painel integrado do cuidado: indicadores por UF, município e serviço"]
    ], nota: "PCDT Criança Exposta 2024 (1.1) e Boletim 2026." },
    { t: "lista", titulo: "Agenda da vigilância e da APS", itens: [
      "Semanal: revisar notificações novas (HIV, gestante HIV, criança exposta) e casos prioritários",
      "Mensal: indicadores (diagnóstico tardio, abandono, crianças expostas sem encerramento), discutidos junto com a APS",
      "Quadrimestral: relatório de gestão com os indicadores",
      "Cada diagnóstico com CD4 &lt; 200: investigar quais oportunidades de teste foram perdidas"] },
    { t: "lista", titulo: "O que a equipe pode fazer no território", itens: [
      "Oferecer teste rápido como rotina anual para toda pessoa sexualmente ativa — prevenção é para todos, não só para “grupos de risco”",
      "Campanhas também nos bairros periféricos, não só no centro",
      "Garantir sigilo: a quebra de sigilo afasta as pessoas da testagem e do acompanhamento perto de casa (Lei nº 14.289/2022)",
      "Conhecer o fluxo da rede: encaminhar ao SAE com agendamento; paciente grave vai para hospital, não para o ambulatório",
      "Garantir transporte às consultas e busca ativa de faltosos e retiradas atrasadas",
      "Fazer educação em saúde (sala de espera, rodas de conversa) o ano todo, não só no Dezembro Vermelho"] }
  ]
},
{
  id: "fichas-links", num: "25", titulo: "Documentos oficiais e links", grupo: "vigilancia", pag: 1,
  fonte: "Ministério da Saúde — PCDTs e notas técnicas do DATHI",
  resumo: "PCDTs de HIV (adultos, criança exposta, PEP, PrEP), NT 104/2026, Manual de Diagnóstico e portal do Sinan.",
  secoes: [
    { t: "fichas", guia: "hiv" },
    { t: "links", itens: [
      { titulo: "PCDTs de HIV, IST e hepatites — Ministério da Saúde", desc: "Página oficial com todos os protocolos vigentes.", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/pcdts" },
      { titulo: "Manual Técnico para o Diagnóstico da Infecção pelo HIV (2018)", desc: "Fluxogramas 1 a 6 (PDF de 6 MB).", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/publicacoes/2018/manual_tecnico_hiv_27_11_2018_web.pdf" },
      { titulo: "PCDT de Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais", desc: "Gestante, parto e puerpério.", url: "https://www.gov.br/saude/pt-br/assuntos/pcdt/p/prevencao-da-transmissao-vertical-do-hiv-sifilis-e-hepatites-virais/view" },
      { titulo: "Notas técnicas do DATHI", desc: "Inclui a NT 104/2026 (bictegravir) e notas sobre esquemas.", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/notas-tecnicas" },
      { titulo: "Notificação compulsória — Ministério da Saúde", desc: "Lista nacional atualizada pela Portaria GM/MS nº 10.175/2026.", url: "https://www.gov.br/saude/pt-br/composicao/svsa/notificacao-compulsoria" },
      { titulo: "Portal Sinan — fichas por agravo", desc: "Fichas de HIV/aids adulto e criança, gestante HIV e criança exposta.", url: "https://portalsinan.saude.gov.br/doencas-e-agravos" },
      { titulo: "Laudo — exames de CD4, carga viral e genotipagem", desc: "Sistema do MS para consulta de laudos e solicitação de pareceres.", url: "https://laudo.aids.gov.br" },
      { titulo: "Boletim Epidemiológico HIV e Aids 2026", desc: "Dados de 2025: diagnóstico tardio, perda de seguimento, índice composto por município.", url: "https://www.gov.br/aids/pt-br/central-de-conteudo/boletins-epidemiologicos/2026/boletim_epidemiologico_hiv_aids_2026.pdf/@@display-file/file" },
      { titulo: "Webinar PluralMed — HIV: prevenção, diagnóstico, tratamento e vigilância (dez/2026)", desc: "Live com infectologista e enfermeira da vigilância; o conteúdo foi conferido com os documentos oficiais.", url: "https://www.youtube.com/live/FjQUU6x-iYc" }
    ] }
  ]
}
]);
