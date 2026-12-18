/* HIV — mapas de conduta rápida e ferramentas
   Fontes: Manual Técnico para o Diagnóstico da Infecção pelo HIV (2018), PCDT HIV Adultos Módulo 1 (2024),
   PCDT Transmissão Vertical (2020), PCDT Criança Exposta ao HIV (2024), PCDT PEP (2024), NT 104/2026 */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).hiv = (window.GUIA_TOPICOS.hiv || []).concat([
{
  id: "mapa-diagnostico", num: "01", titulo: "Mapa rápido: diagnóstico e início do cuidado", grupo: "mapas", pag: 66,
  fonte: "Manual Técnico de Diagnóstico do HIV 2018 (Fluxograma 1) · PCDT HIV Adultos Módulo 1 2024 (cap. 3 a 5)",
  resumo: "TR1 → TR2 → carga viral e CD4 na hora → TARV no mesmo dia ou em até 7 dias → notificar → retorno em 7 a 15 dias.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — adulto com teste rápido para HIV", intro: "Siga as etapas na ordem. Azul = testar, verde = tratar, laranja = atenção/notificar, roxo = acompanhar.", etapas: [
      { tag: "Testar", cor: "diag", titulo: "Ofereça o teste rápido (TR1) com consentimento e sigilo", itens: [
        "Toda pessoa sexualmente ativa, sem “cara de risco”: inclusive idosos e pessoas em relação monogâmica",
        "Sempre: exposição de risco, outra IST, TB, hepatite viral, gestação/parceria gestante",
        "Sinais de imunossupressão: candidíase oral/esofágica, herpes-zóster, furunculose ou pneumonia de repetição, TB pulmonar",
        "Febre + faringite + exantema + linfonodos 2–4 semanas após exposição (infecção aguda) → pedir carga viral, não só TR",
        "Pessoa ≤ 18 meses, suspeita de infecção aguda ou de HIV-2: não use este fluxograma (ver “Fluxogramas laboratoriais”)",
        "Janela: um TR não reagente com suspeita mantida → repetir com nova amostra em 30 dias"] },
      { tag: "TR1", cor: "diag", titulo: "Resultado do TR1", ramos: [
        { tipo: "nao-atb", rotulo: "TR1 não reagente", html: "Laudo: <b>amostra não reagente para HIV</b>. Oferecer prevenção combinada (PrEP, preservativo). Se exposição nas últimas 72 h → avaliar <b>PEP</b>." },
        { tipo: "atb", rotulo: "TR1 reagente", html: "Fazer o <b>TR2</b> (outro fabricante) com nova punção, na mesma consulta." }] },
      { tag: "TR2", cor: "diag", titulo: "Resultado do TR2", ramos: [
        { tipo: "atb", rotulo: "TR1 e TR2 reagentes", html: "<b>Amostra reagente para HIV.</b> Coletar na hora <b>carga viral</b> (antes de iniciar TARV) e <b>CD4</b> — enfermeiro(a) pode solicitar." },
        { tipo: "talvez", rotulo: "Discordante (TR1 R / TR2 NR)", html: "Repetir os dois testes, mesmos kits e mesma ordem. Nova discordância → <b>amostra venosa</b> para fluxograma laboratorial." },
        { tipo: "talvez", rotulo: "Inválido", html: "Repetir o teste. Persistindo inválido → coleta venosa para o laboratório." }] },
      { tag: "Confirmar", cor: "alerta", titulo: "Carga viral imediata complementa o laudo", itens: [
        "TR1 + TR2 reagentes = laudo “Amostra reagente para HIV” (Portaria nº 29/2013) — já autoriza iniciar a TARV",
        "CV ≥ 5.000 cópias/mL: resultado compatível, segue o cuidado",
        "CV < 5.000 cópias/mL: considerar duplo falso reagente ou controlador de elite → fluxograma laboratorial com Western blot/Imunoblot",
        "Não espere o resultado da CV/CD4 para vincular a pessoa ao cuidado"] },
      { tag: "Tratar", cor: "trat", titulo: "TARV no mesmo dia ou em até 7 dias (pode começar antes do resultado da CV e do CD4)", ramos: [
        { tipo: "atb", rotulo: "Esquema preferencial", html: "<b>TDF/3TC 300/300 mg 1 cp + DTG 50 mg 1 cp, 1×/dia</b>. Bictegravir/FTC/TAF só nas situações da NT 104/2026 (contraindicação ao tenofovir)." },
        { tipo: "talvez", rotulo: "Adiar o início", html: "Suspeita de <b>meningite tuberculosa</b> (TARV 4–6 semanas após iniciar o tratamento da TB) ou <b>meningite criptocócica</b> (4–6 semanas após o antifúngico). Sintomas de TB: investigar (LF-LAM) antes." }] },
      { tag: "Notificar", cor: "notif", titulo: "Notificação compulsória no Sinan", itens: [
        "Infecção pelo HIV/aids: ficha de investigação do Sinan (adulto ou criança)",
        "Gestante: também a ficha de gestante/parturiente/puérpera com HIV",
        "Diagnóstico durante PEP ou violência sexual: notificar também os demais agravos"] },
      { tag: "Seguir", cor: "monit", titulo: "Retorno e monitoramento", itens: [
        "Retorno em 7 a 15 dias após iniciar ou trocar a TARV (pode ser consulta de enfermagem ou farmacêutica)",
        "CV 8 semanas após iniciar; depois a cada 6 meses quando suprimida",
        "Testar parcerias sexuais e filhos; oferecer PEP/PrEP às parcerias não reagentes",
        "I = I: CV < 200 cópias/mL de forma sustentada = não transmite por via sexual"] }
    ], nota: "Manual Técnico para o Diagnóstico da Infecção pelo HIV em Adultos e Crianças (MS, 2018 — Fluxograma 1) e PCDT HIV Adultos Módulo 1 (MS, 2024)." },
    { t: "linha", titulo: "Linha do tempo dos primeiros 6 meses", marcos: [
      { quando: "Dia 0", oque: "TR1 + TR2 reagentes · coleta de CV e CD4 · exames iniciais (Quadro 2) · notificação · início da TARV (se não houver motivo para adiar)", destaque: true },
      { quando: "Até 7 dias", oque: "Início da TARV, se não feito no dia 0" },
      { quando: "7–15 dias", oque: "Retorno após iniciar a TARV: tolerância, efeitos adversos, adesão, resultados" },
      { quando: "8 semanas", oque: "Carga viral de controle (espera-se queda importante; meta: indetectável até 6 meses)", destaque: true },
      { quando: "Mensal/bimestral", oque: "Consultas até a pessoa estar adaptada à TARV" },
      { quando: "6 meses", oque: "CV indetectável = sucesso; CV > 200 confirmada = falha virológica (genotipagem)", destaque: true }
    ], nota: "PCDT HIV Adultos Módulo 1 (2024), Quadros 7 e 9." },
    { t: "fichas", guia: "hiv", so: ["mapa-conduta-hiv-diagnostico.pdf"] }
  ]
},
{
  id: "mapa-gestante", num: "02", titulo: "Mapa rápido: gestante vivendo com HIV", grupo: "mapas", pag: 98,
  fonte: "PCDT Transmissão Vertical 2020 (cap. 3) · PCDT HIV Adultos Módulo 1 2024 · PCDT Criança Exposta 2024",
  resumo: "Testar no 1º e 3º trimestres e no parto → TARV imediata → CV na 1ª consulta, 2–4 semanas após iniciar e na 34ª semana → via de parto pela CV → AZT IV quando indicado → não amamentar.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — gestante com HIV", intro: "Atenção: o PCDT de TV (2020) e o PCDT de Adultos (2024) divergem sobre o dolutegravir no 1º trimestre — veja o alerta na etapa “Tratar”.", etapas: [
      { tag: "Testar", cor: "diag", titulo: "TR para HIV na 1ª consulta (idealmente 1º trimestre), no 3º trimestre e no parto", itens: [
        "Também em qualquer exposição de risco ou violência sexual durante a gestação",
        "Oferecer teste à(s) parceria(s)",
        "TR reagente no parto: tratar como alto risco para o RN e suspender amamentação até definir o diagnóstico"] },
      { tag: "Tratar", cor: "trat", titulo: "TARV o mais cedo possível, inclusive no 1º trimestre", ramos: [
        { tipo: "atb", rotulo: "Preferencial", html: "<b>TDF/3TC + DTG</b> 1×/dia. O PCDT Adultos 2024 e o PCDT PEP 2024 afirmam que o DTG no período periconcepcional e no 1º trimestre <b>não aumenta</b> defeitos de tubo neural." },
        { tipo: "talvez", rotulo: "Conflito entre documentos", html: "O PCDT de TV 2020 (Quadro 13) ainda diz “iniciar DTG após 12 semanas”. O PCDT 2024 e a NT 167/2024 indicam DTG + TDF/3TC como preferencial na gestante: siga os documentos mais recentes." }] },
      { tag: "Exames", cor: "monit", titulo: "Carga viral e CD4 na gestação", itens: [
        "CV: 1ª consulta · 2 a 4 semanas após iniciar ou trocar a TARV · <b>34ª semana</b> (define a via de parto)",
        "CD4: 1ª consulta (e trimestral se iniciando TARV; se já suprimida, 1º trimestre e 34ª semana)",
        "Genotipagem pré-tratamento em toda gestante (não atrasa o início da TARV)",
        "Mínimo de 6 consultas de pré-natal; ácido fólico conforme rotina"] },
      { tag: "Parto", cor: "alerta", titulo: "Via de parto pela CV a partir da 34ª semana", ramos: [
        { tipo: "nao-atb", rotulo: "CV indetectável", html: "Via por indicação obstétrica (preferir vaginal). Manter TARV oral; AZT IV não é necessário." },
        { tipo: "talvez", rotulo: "CV detectável < 1.000", html: "Parto vaginal possível. <b>AZT IV</b> desde o início do trabalho de parto até o clampeamento." },
        { tipo: "atb", rotulo: "CV ≥ 1.000 ou desconhecida", html: "<b>Cesárea eletiva a partir de 38 semanas</b> + AZT IV iniciado 3 h antes." }] },
      { tag: "Notificar", cor: "notif", titulo: "Ficha de gestante/parturiente/puérpera com HIV (Sinan)", itens: [
        "Notificar em qualquer momento da gestação, no parto ou no puerpério",
        "Notificar também a criança exposta (ficha própria) antes da alta"] },
      { tag: "Puerpério", cor: "trat", titulo: "Após o parto", itens: [
        "Manter a TARV da mãe",
        "<b>Não amamentar</b> (mesmo com CV indetectável) · cabergolina 1 mg VO dose única para inibir a lactação · fórmula para o bebê",
        "Planejamento reprodutivo e consulta no SAE"] }
    ], nota: "PCDT TV 2020 (seções 3.8 a 3.18), PCDT HIV Adultos Módulo 1 2024 (gestação) e PCDT Criança Exposta 2024." },
    { t: "linha", titulo: "Linha do tempo da gestação", marcos: [
      { quando: "1ª consulta", oque: "TR HIV · CV, CD4, genotipagem · TARV no mesmo dia · notificação de gestante HIV", destaque: true },
      { quando: "2–4 semanas", oque: "CV após iniciar ou trocar a TARV" },
      { quando: "3º trimestre", oque: "Repetir TR nas gestantes não reagentes; reforçar adesão" },
      { quando: "34ª semana", oque: "CV para decidir a via de parto e o AZT IV", destaque: true },
      { quando: "38ª semana", oque: "Cesárea eletiva se CV ≥ 1.000 ou desconhecida" },
      { quando: "Parto", oque: "AZT IV quando indicado · profilaxia do RN em até 4 h · cabergolina", destaque: true }
    ], nota: "Os cortes de CV são diferentes: 1.000 cópias/mL decide parto/AZT IV (PCDT TV 2020); 50 cópias/mL classifica o risco do RN (PCDT Criança Exposta 2024)." },
    { t: "fichas", guia: "hiv", so: ["mapa-conduta-hiv-gestante.pdf"] }
  ]
},
{
  id: "mapa-crianca", num: "03", titulo: "Mapa rápido: criança exposta ao HIV", grupo: "mapas", pag: 26,
  fonte: "PCDT HIV Crianças e Adolescentes Módulo 1 — Criança Exposta (2024), Quadros 3 a 9",
  resumo: "Sala de parto → classificar risco → profilaxia em até 4 h por 4 semanas → CV ao nascer, 14 dias, 6 e 12 semanas → SMX-TMP a partir de 4 semanas → sem leite materno → notificar.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — recém-nascido exposto ao HIV", intro: "Use a calculadora “Profilaxia do RN” para as doses por peso.", etapas: [
      { tag: "Sala de parto", cor: "trat", titulo: "Cuidados imediatos", itens: [
        "Parto empelicado quando possível · clampeamento imediato do cordão",
        "Banho logo após o nascimento · evitar aspiração desnecessária",
        "Alojamento conjunto · <b>não amamentar</b> (nem aleitamento cruzado ou misto) · fórmula até ≥ 6 meses",
        "Cabergolina para a mãe"] },
      { tag: "Risco", cor: "diag", titulo: "Classificar o risco de transmissão vertical", ramos: [
        { tipo: "nao-atb", rotulo: "Baixo risco", html: "TARV na gestação <b>E</b> CV &lt; 50 cópias/mL a partir da 28ª semana <b>E</b> sem falha de adesão → <b>AZT</b> VO por 4 semanas." },
        { tipo: "atb", rotulo: "Alto risco (qualquer item)", html: "Sem pré-natal · sem TARV · TARV iniciada na 2ª metade · ARV só no parto · profilaxia do parto indicada e não feita · infecção aguda na gestação/amamentação · CV ≥ 50 no 3º trimestre · CV desconhecida · diagnóstico no parto." }] },
      { tag: "Profilaxia", cor: "trat", titulo: "Iniciar em até 4 horas (idealmente na sala de parto), por 4 semanas", ramos: [
        { tipo: "atb", rotulo: "Alto risco ≥ 37 semanas", html: "<b>AZT + 3TC + RAL</b> (preferencial) · alternativa: AZT + 3TC + NVP. RAL só com ≥ 2 kg (&lt; 2 kg → AZT + 3TC + NVP)." },
        { tipo: "talvez", rotulo: "Alto risco 34–37 semanas", html: "<b>AZT + 3TC + NVP</b>." },
        { tipo: "talvez", rotulo: "Alto risco &lt; 34 semanas", html: "<b>AZT</b> isolado (dose por idade gestacional)." }] },
      { tag: "Notificar", cor: "notif", titulo: "Antes da alta da maternidade", itens: [
        "Preencher a ficha de <b>criança exposta ao HIV</b> e enviar à vigilância",
        "1ª consulta no SAE/APS em até 15 dias (ideal na 1ª semana) com CV de 14 dias",
        "Sigilo: não registrar o diagnóstico materno na Caderneta da Criança"] },
      { tag: "Seguir", cor: "monit", titulo: "Diagnóstico e seguimento", itens: [
        "CV: ao nascer (sangue periférico, nunca do cordão) · 14 dias · 6 semanas · 12 semanas",
        "Qualquer CV detectável → DNA pró-viral (ou nova CV) imediatamente + tratamento preemptivo",
        "SMX-TMP a partir de 4 semanas até excluir a infecção",
        "Sorologia anti-HIV aos 12 meses (sororreversão; se reagente, repetir aos 18 e 24 meses)"] }
    ], nota: "PCDT Criança Exposta ao HIV (MS, 2024): Quadros 3 (sala de parto), 4 (antes da alta), 5 e 6 (profilaxia), 8 (SMX-TMP) e 9 (seguimento)." },
    { t: "linha", titulo: "Linha do tempo da criança exposta", marcos: [
      { quando: "Nascimento", oque: "Profilaxia em até 4 h · CV (antes da 1ª dose, sem atrasá-la) · hemograma, função hepática, glicemia · VDRL e TORCH", destaque: true },
      { quando: "14 dias", oque: "CV · 1ª consulta (até 15 dias)" },
      { quando: "4 semanas", oque: "Fim da profilaxia ARV · início do SMX-TMP" },
      { quando: "6 semanas", oque: "CV (2 semanas após a profilaxia) · hemograma, glicemia, função hepática", destaque: true },
      { quando: "12 semanas", oque: "CV (8 semanas após a profilaxia) · hemograma, glicemia", destaque: true },
      { quando: "12 meses", oque: "Anti-HIV: não reagente + 2 CVs indetectáveis = infecção excluída", destaque: true },
      { quando: "18–24 meses", oque: "Repetir anti-HIV se ainda reagente aos 12 meses" }
    ], nota: "PCDT Criança Exposta ao HIV (MS, 2024), Quadro 9." },
    { t: "fichas", guia: "hiv", so: ["mapa-conduta-hiv-crianca-exposta.pdf"] }
  ]
},
{
  id: "mapa-pep", num: "04", titulo: "Mapa rápido: profilaxia pós-exposição (PEP)", grupo: "mapas", pag: 17,
  fonte: "PCDT PEP 2024 · Quadros 1 a 5 e 12, Figura 2",
  resumo: "Urgência: até 72 h. Material e exposição de risco + pessoa exposta não reagente = TDF/3TC + DTG por 28 dias; teste anti-HIV na 4ª e 12ª semanas.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — exposição de risco ao HIV", intro: "A PEP é atendimento de urgência. A falta de infectologista não deve atrasar a prescrição.", etapas: [
      { tag: "Passo 1", cor: "diag", titulo: "O material biológico é de risco?", ramos: [
        { tipo: "atb", rotulo: "Com risco", html: "Sangue, sêmen, fluidos vaginais, líquidos de serosas, líquido amniótico, líquor." },
        { tipo: "nao-atb", rotulo: "Sem risco", html: "Suor, lágrima, fezes, urina, vômito, saliva, secreção nasal — <b>salvo se houver sangue</b>." }] },
      { tag: "Passo 2", cor: "diag", titulo: "O tipo de exposição é de risco?", ramos: [
        { tipo: "atb", rotulo: "Com risco", html: "Percutânea, mucosa, sexual desprotegida, pele não íntegra, mordedura com sangue." },
        { tipo: "nao-atb", rotulo: "Sem risco", html: "Pele íntegra · mordedura sem sangue." }] },
      { tag: "Passo 3", cor: "alerta", titulo: "Faz menos de 72 horas?", ramos: [
        { tipo: "atb", rotulo: "Até 72 h", html: "Iniciar o mais cedo possível — idealmente nas primeiras 2 horas." },
        { tipo: "nao-atb", rotulo: "Mais de 72 h", html: "PEP não indicada. Fazer TR, acompanhamento sorológico e oferecer PrEP/prevenção." }] },
      { tag: "Passo 4", cor: "diag", titulo: "TR da pessoa exposta", ramos: [
        { tipo: "atb", rotulo: "Não reagente", html: "PEP indicada." },
        { tipo: "talvez", rotulo: "Reagente (TR1 e TR2)", html: "Não é PEP: infecção anterior → vincular ao cuidado e iniciar TARV." }] },
      { tag: "Prescrever", cor: "trat", titulo: "TDF/3TC 300/300 mg 1 cp + DTG 50 mg 1 cp, 1×/dia, por 28 dias", itens: [
        "Mesmo esquema para gestantes (DTG preferencial em qualquer idade gestacional)",
        "Pessoa-fonte com teste não reagente (e sem exposição de risco nos últimos 30 dias): PEP não indicada",
        "Avaliar também sífilis, hepatites B e C, outras IST, contracepção de emergência e vacina hepatite B"] },
      { tag: "Notificar", cor: "notif", titulo: "Quando notificar", itens: [
        "Acidente de trabalho com material biológico: ficha do Sinan própria",
        "Violência sexual: ficha de violência interpessoal/autoprovocada; criança/adolescente → Conselho Tutelar",
        "HIV, sífilis ou hepatite diagnosticados no atendimento: ficha do agravo"] },
      { tag: "Seguir", cor: "monit", titulo: "Seguimento", itens: [
        "Teste anti-HIV: 1º atendimento, <b>4ª semana</b> e <b>12ª semana</b> (não usar fluido oral)",
        "Ao terminar os 28 dias: avaliar PrEP e iniciá-la logo em seguida se indicada — PEP repetida indica PrEP"] }
    ], nota: "PCDT PEP (MS, 2024)." },
    { t: "fichas", guia: "hiv", so: ["mapa-conduta-hiv-pep.pdf"] }
  ]
},
{
  id: "calc-rn", num: "05", titulo: "Calculadora: profilaxia do recém-nascido exposto", grupo: "mapas", pag: 30,
  fonte: "PCDT Criança Exposta ao HIV 2024 · Quadros 5, 6 e 7",
  resumo: "Marque os critérios de risco, informe idade gestacional e peso: a ferramenta mostra o esquema e a dose de cada ARV por 4 semanas.",
  secoes: [
    { t: "hivrn", titulo: "Profilaxia antirretroviral do RN (iniciar em até 4 horas)", nota: "Doses do Quadro 5 do PCDT Criança Exposta (2024). Volumes calculados para soluções de 10 mg/mL — confira a concentração do frasco disponível. AZT IV (se não puder usar VO) = 75% da dose oral. Profilaxia após 48 h de vida: discutir caso a caso com especialista." },
    { t: "box", v: "alerta", titulo: "Antes de prescrever", html: "Coletar a CV do RN antes da 1ª dose, <b>sem atrasar</b> a profilaxia. Se a mãe usou raltegravir entre 2 e 24 h antes do parto, adiar a 1ª dose de RAL do RN para 24–48 h após o nascimento. O raltegravir não deve ser usado com IG &lt; 37 semanas ou peso &lt; 2 kg." }
  ]
},
{
  id: "calc-azt-iv", num: "06", titulo: "Calculadora: AZT intravenoso no parto", grupo: "mapas", pag: 103,
  fonte: "PCDT Transmissão Vertical 2020 · Quadro 18",
  resumo: "Ataque 2 mg/kg na 1ª hora e manutenção 1 mg/kg/h em SG 5% 100 mL, do início do trabalho de parto (ou 3 h antes da cesárea) até o clampeamento.",
  secoes: [
    { t: "hivazt", titulo: "AZT IV na parturiente (frasco-ampola 10 mg/mL)", nota: "Gotejamento em macrogotas (20 gotas/mL): (100 mL de SG 5% + volume de AZT) ÷ 3 — os mesmos valores do Quadro 18 do PCDT TV. A concentração não deve passar de 4 mg/mL. Não substituir o AZT IV por AZT oral no parto." },
    { t: "box", v: "info", titulo: "Quando usar", html: "CV ≥ 1.000 cópias/mL ou desconhecida após a 34ª semana (cesárea eletiva com 38 semanas + AZT IV 3 h antes) · CV detectável &lt; 1.000 (parto vaginal possível + AZT IV) · <b>CV indetectável: AZT IV não é necessário</b>, manter TARV oral." }
  ]
},
{
  id: "imprimir", num: "07", titulo: "Versão para imprimir (mapas em PDF)", grupo: "mapas", pag: 1,
  fonte: "Guia + Enfermagem — infográficos A4 a partir dos PCDTs do Ministério da Saúde",
  resumo: "Os quatro mapas de conduta rápida em PDF A4 para imprimir e fixar no consultório.",
  secoes: [
    { t: "fichas", guia: "hiv", so: ["mapa-conduta-hiv-diagnostico.pdf", "mapa-conduta-hiv-gestante.pdf", "mapa-conduta-hiv-crianca-exposta.pdf", "mapa-conduta-hiv-pep.pdf"] }
  ]
}
]);
