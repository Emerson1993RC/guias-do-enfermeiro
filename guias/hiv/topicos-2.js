/* HIV — diagnóstico (Manual Técnico 2018) e tratamento de adultos (PCDT Módulo 1 2024, NT 104/2026) */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).hiv = (window.GUIA_TOPICOS.hiv || []).concat([
{
  id: "fluxograma-tr", num: "08", titulo: "Fluxograma 1: dois testes rápidos (TR1 + TR2)", grupo: "diagnostico", pag: 66,
  fonte: "Manual Técnico para o Diagnóstico da Infecção pelo HIV em Adultos e Crianças, 2018 · Fluxograma 1",
  resumo: "Fluxograma usado na APS: TR1 reagente → TR2 de outro fabricante; os dois reagentes = amostra reagente; coletar CV e CD4 na hora.",
  secoes: [
    { t: "fluxo", passos: [
      { pergunta: "TR1 (teste rápido em sangue) é reagente?", nao: { tipo: "nao-atb", html: "<b>Amostra não reagente para HIV.</b> Se a suspeita de infecção recente continuar, repetir com nova amostra em 30 dias." } },
      { pergunta: "TR2 (outro fabricante, nova punção) é reagente?", sim: { tipo: "atb", html: "<b>Amostra reagente para HIV.</b> Coletar imediatamente carga viral e CD4 (médico, enfermeiro ou outro profissional pode solicitar)." }, nao: { tipo: "talvez", html: "<b>Discordante:</b> repetir TR1 e TR2 (mesmos kits, mesma ordem). Persistindo, coletar amostra venosa para fluxograma laboratorial." } },
      { pergunta: "Carga viral ≥ 5.000 cópias/mL?", sim: { tipo: "atb", html: "Resultado compatível com infecção pelo HIV. Seguir com TARV, notificação e exames iniciais." }, nao: { tipo: "talvez", html: "CV &lt; 5.000: pode ser duplo falso reagente ou controlador de elite → fluxograma laboratorial com Western blot/Imunoblot/Imunoblot rápido." } }
    ], nota: "Na repetição por discordância, use conjuntos do mesmo fabricante, de preferência de outro lote. TR inválido: repetir; persistindo, coletar amostra venosa. Fluxograma feito sem a presença da pessoa (amostra venosa): coletar uma 2ª amostra e repetir o TR1 para afastar troca de amostra (Portaria nº 29/2013)." },
    { t: "box", v: "alerta", titulo: "Divergência: dois TR “fecham” o diagnóstico?", html: "<b>Manual Técnico 2018 (Tabela 5):</b> TR1 e TR2 reagentes geram o laudo “Amostra reagente para HIV”, conforme a Portaria nº 29/2013, e permitem iniciar a TARV; a carga viral é pedida na hora e, se &lt; 5.000 cópias/mL, segue-se para Western blot/Imunoblot.<br><b>Webinar PluralMed (dez/2026, infectologista):</b> TR e imunoensaio são “testes de triagem”; dois TR reagentes autorizam a TARV, mas o diagnóstico precisa ser confirmado por teste molecular (carga viral) ou Western blot.<br>Na prática as duas condutas coincidem: <b>colete sempre a carga viral no mesmo atendimento</b> e não atrase a TARV." },
    { t: "box", v: "alerta", titulo: "Quando NÃO usar o Fluxograma 1", html: "Crianças com 18 meses ou menos (usar carga viral/DNA pró-viral) · suspeita de <b>infecção aguda</b> (usar imunoensaio de 4ª geração + teste molecular) · suspeita de <b>HIV-2</b>." },
    { t: "lista", titulo: "Como liberar o resultado", itens: [
      "Laudo com os dois testes, lote e validade dos kits — o diagnóstico segue a Portaria SVS/MS nº 29/2013",
      "Entregar o resultado em consulta, com aconselhamento, sigilo e plano de cuidado imediato",
      "TR reagente: vincular ao cuidado no mesmo dia (APS ou SAE conforme a rede local)"] }
  ]
},
{
  id: "fluxogramas-lab", num: "09", titulo: "Fluxogramas laboratoriais, janela e situações especiais", grupo: "diagnostico", pag: 78,
  fonte: "Manual Técnico para o Diagnóstico da Infecção pelo HIV, 2018 · Fluxogramas 2 a 6 e cap. 10",
  resumo: "Fluido oral + TR em sangue (Fluxograma 2) e imunoensaio de 4ª geração + carga viral (Fluxograma 3), que detecta a infecção mais cedo.",
  secoes: [
    { t: "tabela", head: ["Fluxograma", "Sequência", "Quando usar"], rows: [
      ["1 — TR1 + TR2", "Dois testes rápidos em sangue, de fabricantes diferentes", "APS, maternidades, urgências, campanhas: resultado no mesmo atendimento"],
      ["2 — TR fluido oral + TR sangue", "TR1 em fluido oral; se reagente, TR2 em sangue", "Ações extramuros e populações de difícil acesso"],
      ["3 — IE 4ª geração + teste molecular", "Imunoensaio de 4ª geração; se reagente, carga viral (≥ 5.000 cópias confirma)", "Laboratório; é o que detecta a infecção mais cedo (janela de cerca de 15 dias)"],
      ["4 a 6 — IE + WB/IB/IBR", "Imunoensaio seguido de Western blot, Imunoblot ou Imunoblot rápido", "Laboratório; esclarece discordâncias e CV &lt; 5.000"]
    ], nota: "Manual Técnico 2018. A escolha do fluxograma é do serviço/laboratório; na APS o mais usado é o Fluxograma 1." },
    { t: "box", v: "info", titulo: "Janela diagnóstica", html: "Ordem de positivação: teste molecular (carga viral/NAT, cerca de 10 dias) → imunoensaio de 4ª geração (cerca de 15 dias) → testes rápidos e sorologias de anticorpo (até cerca de 30 dias) → Western blot (semanas depois). Teste rápido não reagente logo após uma exposição não exclui infecção recente: mostra só que a pessoa não tinha HIV antes da exposição. Com suspeita mantida, repetir em 30 dias. Exposição de risco nas últimas 72 h → avaliar <b>PEP</b> agora. Sinais de infecção aguda (febre, faringite, exantema, linfadenopatia 2–4 semanas após exposição) → pedir carga viral." },
    { t: "lista", titulo: "Situações especiais", itens: [
      "≤ 18 meses: anticorpos maternos atravessam a placenta — diagnóstico por carga viral e DNA pró-viral (ver Criança exposta)",
      "Gestante com TR reagente: não aguardar confirmação para iniciar TARV",
      "Resultado discordante persistente: amostra venosa ao laboratório e retorno com o resultado",
      "Controlador de elite (CV indetectável sem TARV): diagnóstico por WB/IB; também deve iniciar TARV"] }
  ]
},
{
  id: "abordagem-inicial", num: "10", titulo: "Abordagem inicial e exames da 1ª consulta", grupo: "tratamento", pag: 23,
  fonte: "PCDT HIV Adultos Módulo 1, 2024 · Quadros 2 e 4",
  resumo: "Exames iniciais que não devem atrasar a TARV, rastreio de TB e criptococo e quem precisa de genotipagem pré-tratamento.",
  secoes: [
    { t: "tabela", head: ["Grupo", "Exames"], rows: [
      ["Imunologia e vírus", "CD4 · carga viral · genotipagem pré-tratamento (só nos casos indicados)"],
      ["Rotina", "Hemograma · glicemia · colesterol total e frações, triglicerídeos · AST, ALT, FA, bilirrubinas · creatinina/TFGe · urina tipo 1"],
      ["Coinfecções", "Sífilis · anti-HAV · HBsAg, anti-HBc, anti-HBs · anti-HCV · toxoplasmose IgG · HTLV · Chagas e leishmaniose conforme epidemiologia"],
      ["Tuberculose", "Rastrear sintomas em toda consulta · LF-LAM se sintomas de TB · RX de tórax · PT ou IGRA se CD4 &gt; 350 e sem TB ativa"],
      ["Criptococo", "LF-CrAg se estágio clínico 3/4 da OMS ou CD4 &lt; 200"]
    ], nota: "Quadro 2 do PCDT Adultos 2024. Coletar e iniciar a TARV sem esperar os resultados, exceto quando houver suspeita de meningite tuberculosa ou criptocócica." },
    { t: "box", v: "diag", titulo: "Genotipagem pré-tratamento (Quadro 4)", html: "Indicada para: <b>gestantes</b> · pessoas cuja parceria está em TARV · crianças e adolescentes · quem já usou PrEP · coinfecção <b>TB-HIV</b>. Coletar antes da 1ª dose, mas <b>não atrasar</b> o início da TARV." },
    { t: "lista", titulo: "Na consulta de enfermagem", itens: [
      "Escuta, acolhimento e sigilo; avaliar rede de apoio, saúde mental, uso de álcool e drogas",
      "Orientar I = I, adesão e retirada na farmácia (SICLOM)",
      "Atualizar vacinas (calendário de PVHIV; vacinas vivas dependem do CD4) · <b>HPV: PVHA de qualquer idade acima de 9 anos, 3 doses (0, 2 e 6 meses)</b> — acima de 45 anos pela NT Conjunta nº 10/2026",
      "Testar parcerias sexuais e filhos; rastrear sífilis e outras IST"] }
  ]
},
{
  id: "inicio-tarv", num: "11", titulo: "Quando iniciar a TARV", grupo: "tratamento", pag: 16,
  fonte: "PCDT HIV Adultos Módulo 1, 2024 · cap. 4 e 5",
  resumo: "TARV para todas as pessoas vivendo com HIV, no mesmo dia ou em até 7 dias do diagnóstico; adiar só em meningite tuberculosa ou criptocócica.",
  secoes: [
    { t: "box", v: "trat", titulo: "Regra", html: "Iniciar TARV em <b>todas</b> as pessoas vivendo com HIV, independentemente do CD4, <b>no mesmo dia ou em até 7 dias</b> do diagnóstico. Pode começar antes dos resultados de CV e CD4. Controladores de elite também iniciam." },
    { t: "tabela", head: ["Situação", "Quando iniciar"], rows: [
      ["Sem infecção oportunista do SNC", "Mesmo dia ou até 7 dias"],
      ["TB (não meníngea)", "Em até 7 dias após iniciar o tratamento da TB, independentemente do CD4 (PCDT Módulo 2 2024, item 3.4) — o Manual de TB 2019 ainda traz 2 semanas (CD4 &lt; 50) ou 8ª semana; ver guia de Tuberculose"],
      ["Meningite tuberculosa", "4 a 6 semanas após iniciar o tratamento da TB (2 semanas possível se CD4 &lt; 50, com especialista; até 8 semanas em locais de difícil acesso) · usar corticoide"],
      ["Meningite criptocócica", "4 a 6 semanas após iniciar o antifúngico"]
    ], nota: "Rastrear sintomas de TB e meningite antes de iniciar. Não confundir “adiar” com “não tratar”: a pessoa fica vinculada e em acompanhamento." },
    { t: "box", v: "info", titulo: "I = I (indetectável = intransmissível)", html: "Pessoa em TARV com carga viral &lt; 200 cópias/mL de forma sustentada <b>não transmite o HIV por via sexual</b> (o PCDT cita evidências de ausência de transmissão até com &lt; 600 cópias). Não vale para amamentação, que continua contraindicada." }
  ]
},
{
  id: "esquema-inicial", num: "12", titulo: "Esquema inicial (Quadro 5) e TB-HIV (Quadro 6)", grupo: "tratamento", pag: 40,
  fonte: "PCDT HIV Adultos Módulo 1, 2024 · Quadros 5 e 6",
  resumo: "Preferencial: TDF/3TC + DTG 1×/dia. Com rifampicina: DTG 50 mg de 12/12 h até 15 dias após o fim da rifampicina.",
  secoes: [
    { t: "tabela", head: ["Situação", "Esquema"], rows: [
      ["<b>Preferencial</b>", "<b>Tenofovir/lamivudina (TDF/3TC 300/300 mg) 1 cp + dolutegravir (DTG) 50 mg 1 cp, 1×/dia</b>"],
      ["Intolerância/contraindicação ao DTG", "Trocar DTG por darunavir/ritonavir 800/100 mg 1×/dia ou efavirenz (de preferência com genotipagem)"],
      ["Intolerância/contraindicação ao TDF", "Trocar TDF por abacavir (se HLA-B*5701 negativo) ou zidovudina · ver também bictegravir/FTC/TAF (NT 104/2026)"],
      ["Hepatite B ativa + contraindicação ao TDF", "Usar outro fármaco ativo contra o HBV (tenofovir alafenamida ou entecavir)"]
    ], nota: "TDF é contraindicado em doença renal, disfunção renal aguda ou TFGe &lt; 60 mL/min; cautela em osteoporose/osteopenia, HAS e DM descompensados. Abacavir + 3TC + EFV é contraindicado com CV &gt; 100.000 cópias/mL." },
    { t: "duas", a: { tipo: "atb", rotulo: "TB-HIV com rifampicina — preferencial", passos: [
      "TDF/3TC 1×/dia + <b>DTG 50 mg de 12/12 h</b>",
      "Manter a dose dobrada de DTG por <b>15 dias após terminar</b> a rifampicina",
      "Genotipagem pré-tratamento indicada" ] },
      b: { tipo: "talvez", rotulo: "TB-HIV — alternativa", passos: [
      "TDF/3TC/EFV em dose fixa (“3 em 1”) quando a genotipagem puder ser feita",
      "Inibidores de protease (incl. darunavir/r) são <b>contraindicados</b> com rifampicina",
      "Não adiar a TARV esperando a genotipagem" ] },
      nota: "Quadro 6 do PCDT Adultos 2024." },
    { t: "box", v: "info", titulo: "Mulher que deseja engravidar", html: "TDF/3TC + DTG é o preferencial; o PCDT 2024 não encontrou associação entre DTG e defeitos de tubo neural. Ácido fólico 2 meses antes e nos 2 primeiros meses de gestação." }
  ]
},
{
  id: "bictegravir", num: "13", titulo: "Bictegravir/entricitabina/tenofovir alafenamida (NT 104/2026)", grupo: "tratamento", pag: 1,
  fonte: "Nota Técnica nº 104/2026-CGHA/DATHI/SVSA/MS (21/08/2026) · NT nº 200/2025",
  resumo: "BIC/FTC/TAF entrou no SUS para PVHA ≥ 6 anos e ≥ 25 kg com contraindicação ao tenofovir (TDF) e para crianças e adolescentes de 6 a 17 anos.",
  secoes: [
    { t: "lista", titulo: "Início de TARV com BIC/FTC/TAF (preferencial nestes casos)", itens: [
      "Adultos (≥ 18 anos) com contraindicação ao TDF por motivo <b>renal</b>: TFGe &lt; 60 · relação albumina/creatinina &gt; 30 mg/g · fosfato &lt; 2,5 · uso de imunossupressor ou quimioterapia nefrotóxica",
      "Ou por motivo <b>ósseo</b>: osteoporose/osteopenia na densitometria · FRAX ≥ 10% · corticoide (ou outro fármaco que reduz massa óssea) por ≥ 3 meses",
      "Crianças e adolescentes de 6 a 17 anos com ≥ 25 kg, independentemente de contraindicação ao TDF"] },
    { t: "lista", titulo: "Substituição para BIC/FTC/TAF", itens: [
      "Em uso de TDF/3TC + DTG que desenvolveu contraindicação ao TDF e não é elegível para 3TC/DTG",
      "Em uso de AZT/3TC + DTG, ABC + 3TC + DTG ou DRV/r + DTG (± 3TC; DRV só se iniciado por contraindicação ao TDF, não como resgate), ou TAF isolado — com CV &lt; 200 há ≥ 6 meses",
      "Falha confirmada em 3TC/DTG sem possibilidade de genotipagem, com contraindicação ao TDF"] },
    { t: "box", v: "alerta", titulo: "Cuidados", html: "<b>Contraindicado com rifampicina e dofetilida.</b> Não partir o comprimido. Para contraindicação ao TDF (e uso iniciado no exterior) é preciso avaliação da Câmara Técnica Estadual pelo Laudoaids (“Módulo de Solicitação de Pareceres”); a 1ª dispensação é automática por 180 dias. Para dano renal ou ósseo, a simplificação para 3TC/DTG continua preferencial quando a pessoa cumpre os critérios." },
    { t: "tabela", head: ["Critério para simplificar para 3TC/DTG (NT 104/2026, Quadro 3)"], rows: [
      ["Adesão regular à TARV"], ["CV ≤ 50 cópias/mL há ≥ 12 meses"], ["Sem falha virológica prévia"], ["Dano renal/ósseo ou alto risco"],
      ["Anti-HBc não reagente e vacinação para hepatite B documentada"], ["Sem TB ativa · não gestante"], ["TFGe &gt; 30 mL/min"], ["Idade ≥ 12 anos e peso ≥ 25 kg"]
    ], nota: "Quadro 3 da NT 104/2026. Atenção à hepatite B: a NT 104/2026 pede “anti-HBc não reagente + vacinação comprovada”; a NT 200/2025 e o PCDT 2024 pedem “HBsAg não reagente e vacinação completa com resposta vacinal documentada”. Cumpra os dois para não errar." },
    { t: "box", v: "info", titulo: "3TC/DTG em comprimido único (NT nº 200/2025)", html: "A terapia dupla <b>não é para início de TARV</b>. A dose fixa combinada 3TC/DTG 300/50 mg é dispensada para quem já faz terapia dupla e tem <b>≥ 35 anos</b>, ou ≥ 12 anos e &gt; 25 kg com TARV iniciada antes dos 18 anos, ou usa 3TC + DTG junto com TAF (hepatite B), inibidor de protease ou ARV de uso restrito, ou iniciou a DFC no exterior. Os demais tomam os monofármacos (3TC 150 mg 2 cp + DTG 50 mg 1 cp/dia). Carbamazepina, oxcarbazepina, fenitoína e fenobarbital <b>não impedem mais</b> a terapia dupla (com DTG 50 mg 12/12 h); <b>tuberculose continua impedindo</b>." }
  ]
},
{
  id: "monitoramento", num: "14", titulo: "Monitoramento: consultas, CD4, carga viral e exames", grupo: "tratamento", pag: 49,
  fonte: "PCDT HIV Adultos Módulo 1, 2024 · Quadros 7 a 10",
  resumo: "Retorno em 7–15 dias após iniciar; CV com 8 semanas e depois a cada 6 meses; CD4 só enquanto necessário.",
  secoes: [
    { t: "tabela", head: ["Situação", "Retorno"], rows: [
      ["Após iniciar ou trocar a TARV", "<b>7 a 15 dias</b> — pode ser consulta de enfermagem ou farmacêutica"],
      ["Até a adaptação à TARV", "Mensal ou bimestral"],
      ["Estável, CV indetectável", "Até a cada 6 meses (intervalo das consultas médicas; adesão trabalhada pela equipe entre elas)"]
    ], nota: "Quadro 7." },
    { t: "tabela", head: ["Carga viral — situação", "Quando pedir"], rows: [
      ["Em supressão viral, estável", "A cada 6 meses"],
      ["Início da TARV ou troca por falha", "8 semanas após o início/novo esquema"],
      ["1ª CV detectável", "Repetir após 4 semanas para confirmar a falha (e pedir genotipagem)"]
    ], nota: "Quadro 9." },
    { t: "tabela", head: ["CD4 — situação", "Quando pedir"], rows: [
      ["Em TARV, assintomático, CV indetectável e CD4 &lt; 350", "A cada 6 meses"],
      ["Idem, CD4 entre 350 e 500", "Anual"],
      ["Idem, CD4 &gt; 500 em 2 exames com 6 meses de intervalo", "<b>Não solicitar</b>"],
      ["Sem TARV, evento clínico ou falha virológica", "A cada 6 meses"],
      ["Em profilaxia ou com infecção oportunista", "A cada 3 meses"]
    ], nota: "Quadro 8." },
    { t: "lista", titulo: "Outros exames (Quadro 10)", itens: [
      "Hemograma: a cada 6–12 meses (3–6 meses se zidovudina; repetir 2–8 semanas após iniciar AZT)",
      "Creatinina/TFGe e urina tipo 1: anual (3–6 meses se tenofovir, TFGe &lt; 60 ou risco renal)",
      "Exames solicitados e resultados de CV/CD4 disponíveis no Laudo (laudo.aids.gov.br)"] }
  ]
},
{
  id: "adesao-falha", num: "15", titulo: "Adesão, abandono e falha virológica", grupo: "tratamento", pag: 60,
  fonte: "PCDT HIV Adultos Módulo 1, 2024 · cap. 8 e 9, Quadro 19",
  resumo: "Falha virológica = CV > 200 cópias/mL confirmada após 6 meses de TARV ou após supressão. Blip isolado não é falha.",
  secoes: [
    { t: "box", v: "alerta", titulo: "Definição de falha virológica", html: "Carga viral detectável <b>&gt; 200 cópias/mL confirmada</b> (2ª CV após 4 semanas): após 6 meses do início da TARV ou após um período de supressão. Um “blip” (CV baixa isolada entre exames indetectáveis) <b>não</b> é falha." },
    { t: "lista", titulo: "Diante de CV detectável", numerada: true, itens: [
      "Investigar adesão sem julgamento: esquecimentos, efeitos adversos, uso de álcool/drogas, estigma, acesso à farmácia",
      "Checar interações do DTG: rifampicina, carbamazepina, oxcarbazepina, fenitoína, fenobarbital (DTG 50 mg 12/12 h) · antiácidos com alumínio/magnésio e polivitamínicos (DTG 2 h antes ou 6 h depois) · metformina (monitorar)",
      "Repetir a CV em 4 semanas; confirmada a falha → genotipagem e encaminhamento ao SAE/médico de referência",
      "Não trocar o esquema por conta própria antes da genotipagem"] },
    { t: "box", v: "info", titulo: "Retomada após interrupção (Quadro 19)", html: "Quem interrompeu esquema com <b>DTG ou DRV/r</b> pode retomar o mesmo esquema. Quem usava <b>efavirenz ou nevirapina</b> não deve reiniciar essa classe → retomar com TDF/3TC + DTG. CV 4 a 6 semanas após retomar (esperada queda ≥ 2 log); &gt; 500 cópias confirmada = conduzir como falha." },
    { t: "lista", titulo: "Busca ativa e vínculo (papel da equipe)", itens: [
      "Monitorar retiradas atrasadas no SICLOM e faltas a consultas",
      "Contato telefônico, visita domiciliar e agendamento flexível, com sigilo",
      "Uso de alarmes, associar a tomada à rotina, dispensação para períodos maiores quando estável"] }
  ]
}
]);
