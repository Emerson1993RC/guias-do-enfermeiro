/* Profilaxia da raiva humana — avaliação do acidente e imunobiológicos */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).raiva = (window.GUIA_TOPICOS.raiva || []).concat([
{
  id: "primeiro-atendimento", num: "04", titulo: "Tipos de exposição: contato indireto, leve e grave", grupo: "exposicao", pag: 5,
  fonte: "Cartaz quadro MS 2022 · NT 8/2022 Quadro 3 · NT Conjunta 35/2026 item 4.2",
  resumo: "Contato indireto não tem indicação de profilaxia (exceto morcego). Leve = superficial no tronco ou membros. Grave = mucosa, cabeça, mãos, pés, profunda, múltipla/extensa ou por silvestre.",
  secoes: [
    { t: "tabela", titulo: "Classificação da exposição", head: ["Tipo", "Situações"], rows: [
      ["<b>Contato indireto</b>", "Tocar ou dar de comer ao animal · lambedura em pele íntegra · contato de pele íntegra com secreções ou excreções do animal, ainda que raivoso, ou de caso humano"],
      ["<b>Leve</b>", "Mordedura ou arranhadura <b>superficial</b> no tronco ou nos membros, <b>exceto mãos e pés</b> · lambedura de lesões superficiais"],
      ["<b>Grave</b>", "Mordedura ou arranhadura nas <b>mucosas</b>, no <b>segmento cefálico</b>, nas <b>mãos</b> ou nos <b>pés</b> · múltiplas ou extensas, em qualquer região · <b>profunda</b>, mesmo que puntiforme · lambedura de lesões profundas ou de mucosas, mesmo que intactas · mordedura ou arranhadura causada por <b>mamífero silvestre</b>"]
    ], nota: "Fonte: cartaz quadro do Ministério da Saúde (2022), igual ao Quadro 3 da NT 8/2022." },
    { t: "lista", titulo: "O que perguntar no acolhimento", itens: [
      "Data e hora da exposição; local do corpo; ferimento único ou múltiplo; superficial, profundo ou dilacerante",
      "Espécie do animal e se ele <b>pode ser observado por 10 dias</b> (cão ou gato); se tinha sinais sugestivos de raiva; se a agressão foi provocada",
      "Antecedente de <b>vacina ou soro antirrábico</b> (pré ou pós-exposição), número de doses, data de conclusão e comprovante",
      "Peso (para o soro), gestação e imunossupressão",
      "Depois, use a <a href=\"#/raiva/calc-conduta\"><b>calculadora de conduta</b></a>"
    ] },
    { t: "box", v: "info", titulo: "Por que mãos, pés, cabeça e mucosas são graves?", html: "<p>São regiões muito inervadas ou próximas do sistema nervoso central: o vírus chega mais rápido ao cérebro. Por isso, mesmo uma lesão pequena nessas áreas é grave.</p>" },
    { t: "box", v: "alerta", titulo: "Divergências entre as fontes (confira com a referência local)", html: "<ul><li><b>Contato indireto com morcego:</b> o <b>cartaz MS (jul/2022)</b> indica <b>vacina + soro</b>; o <b>Quadro 3 da NT 8/2022 (fev/2022)</b> indica só lavar e não fazer profilaxia. A NT 35/2026 reforça o soro em “exposição a morcegos, <b>independentemente do tipo de lesão</b>”. Este guia segue o cartaz e a NT 35/2026, que são mais recentes.</li><li><b>Critérios de gravidade da NT 35/2026:</b> a nota lista “mordeduras, arranhaduras ou <b>lambeduras em pele não íntegra</b>” e lesões em “cabeça, face, pescoço, mãos, pés ou <b>genitais</b>” como graves. O cartaz classifica a lambedura de lesões <b>superficiais</b> como <b>leve</b> e não cita genitais. Diante de lambedura de ferida, avalie a profundidade; para genitais, trate como mucosa (grave).</li><li><b>Cão/gato observável em acidente grave:</b> todas as fontes concordam: não iniciar a profilaxia e observar por 10 dias (NT 35/2026: não precisa de soro nem de vacina, “mesmo sendo acidente grave”).</li></ul>" }
  ]
},
{
  id: "animal-agressor", num: "05", titulo: "Animal agressor: observável, produção, silvestre e baixo risco", grupo: "exposicao", pag: 2,
  fonte: "NT 8/2022 itens 2.3–2.5 · NT 134/2022 itens 1.4–1.5 · Cartaz MS 2022",
  resumo: "Cão/gato observável e sem sinais: observar 10 dias. Silvestres (inclusive domiciliados) e morcegos: sempre grave. Animais de produção: avaliar o contato. Roedores urbanos e coelhos: baixo risco, sem profilaxia.",
  secoes: [
    { t: "tabela", titulo: "Como classificar o animal", head: ["Animal", "Conduta-chave"], rows: [
      ["<b>Cão ou gato observável</b> e sem sinais de raiva", "Não iniciar profilaxia; observar por 10 dias. Vivo e saudável no 10º dia → encerrar. Morreu, desapareceu ou apresentou sinais → iniciar conforme a exposição."],
      ["<b>Cão ou gato não observável</b>, com sinais de raiva, morto ou desaparecido", "Leve → vacina (0, 3, 7, 14). Grave → vacina + soro."],
      ["<b>Mamífero doméstico de interesse econômico</b>: bovinos, búfalos, equinos, caprinos, suínos, ovinos", "Avaliar se o contato foi direto ou indireto. Leve → vacina; grave → vacina + soro. Atenção ao trabalhador rural que tentou “desengasgar” o animal (contato da mucosa da boca do animal com pele lesionada)."],
      ["<b>Mamíferos silvestres</b>, inclusive os domiciliados: macacos, saguis/micos, raposas, guaxinins, quatis, gambás, capivaras, cachorros-do-mato, felinos selvagens, javalis", "<b>Sempre grave</b>: vacina (0, 3, 7, 14) + soro."],
      ["<b>Morcegos</b> (qualquer espécie)", "<b>Sempre grave</b>: vacina + soro, inclusive no contato indireto (cartaz MS 2022)."],
      ["<b>Roedores e lagomorfos de baixo risco</b> (urbanos ou de criação): ratazana de esgoto, rato de telhado, camundongo, cobaia/porquinho-da-índia, hamster, coelho", "<b>Não indicar profilaxia</b> (NT 134/2022, item 1.5, citando o Guia de Vigilância em Saúde)."]
    ], nota: "Animais silvestres não podem ser considerados de baixo risco mesmo se domiciliados: a patogenia da raiva neles não é bem conhecida (NT 8/2022, item 2.3)." },
    { t: "lista", titulo: "Animal observável (definição)", itens: [
      "Cão ou gato <b>sem sinais sugestivos de raiva</b>, domiciliado ou não, em que seja possível verificar por 10 dias o comportamento normal (come e bebe água normalmente)",
      "Por que 10 dias: no cão e no gato, o vírus só aparece na saliva a partir de 2 a 5 dias antes dos sintomas, e o animal morre em até 5 dias depois. Se ele segue vivo e saudável no 10º dia, não havia vírus na saliva no momento da agressão"
    ] },
    { t: "lista", titulo: "Sinais sugestivos de raiva no cão ou no gato", itens: [
      "Dificuldade para engolir ou recusa de água; engasgos",
      "Salivação excessiva",
      "Paralisia de cabeça, pescoço ou de algum membro; arrastar as pernas",
      "Esconder-se, inquietação ou quietude anormal, mudança de comportamento"
    ] },
    { t: "box", v: "info", titulo: "Perfil atual da raiva no Brasil", html: "<p>Entre 2015 e 2021, 96,8% dos atendimentos antirrábicos foram por cães e gatos, mas <b>20 dos 25 casos humanos</b> foram transmitidos por animais silvestres (principalmente morcegos), 5 por cão/gato e nenhum por herbívoros (NT 134/2022). Por isso o soro deve ser priorizado para as exposições graves e para morcegos e silvestres.</p>" }
  ]
},
{
  id: "quadro-conduta", num: "06", titulo: "Quadro oficial: exposição × animal agressor", grupo: "exposicao", pag: 5,
  fonte: "Cartaz quadro MS 2022 · NT 8/2022 Quadro 3",
  resumo: "O quadro completo do Ministério da Saúde, cruzando o tipo de exposição com o animal agressor.",
  secoes: [
    { t: "tabela", titulo: "Profilaxia da raiva humana pós-exposição", head: ["Exposição", "Cão/gato observável, sem sinais", "Cão/gato não observável ou com sinais", "Interesse econômico", "Silvestres", "Morcegos"], rows: [
      ["<b>Contato indireto</b>", "Lavar. Não indicar profilaxia", "Lavar. Não indicar profilaxia", "Lavar. Não indicar profilaxia", "Lavar. Não indicar profilaxia", "Lavar. <b>Vacina (0, 3, 7, 14) + soro</b>*"],
      ["<b>Leve</b>", "Lavar. Não iniciar. Observar 10 dias; se morrer, desaparecer ou tiver sinais: <b>vacina (0, 3, 7, 14)</b>", "Lavar. <b>Vacina (0, 3, 7, 14)</b>", "Lavar. <b>Vacina (0, 3, 7, 14)</b>", "Lavar. <b>Vacina + soro</b>", "Lavar. <b>Vacina + soro</b>"],
      ["<b>Grave</b>", "Lavar. Não iniciar. Observar 10 dias; se morrer, desaparecer ou tiver sinais: <b>vacina (0, 3, 7, 14) + soro</b>", "Lavar. <b>Vacina + soro</b>", "Lavar. <b>Vacina + soro</b>", "Lavar. <b>Vacina + soro</b>", "Lavar. <b>Vacina + soro</b>"]
    ], nota: "*Cartaz MS 2022. No Quadro 3 da NT 8/2022, o contato indireto com morcego aparece como “não indicar profilaxia”: ver as divergências no tópico 04. Soro = SAR 40 UI/kg ou IGHAR 20 UI/kg. Para quem já foi vacinado antes, ver o tópico Reexposição." },
    { t: "fichas", titulo: "Cartazes oficiais", guia: "raiva", so: ["cartaz-quadro-profilaxia-raiva-ms-2022.pdf", "cartaz-fluxograma-profilaxia-raiva-ms-2022.pdf"] }
  ]
},
{
  id: "observacao-10-dias", num: "07", titulo: "Observação do cão ou gato por 10 dias", grupo: "exposicao", pag: 2,
  fonte: "NT 8/2022 item 2.5 · Cartaz fluxograma MS 2022 · NT Conjunta 35/2026 item 4.5",
  resumo: "Cão ou gato sem sinais e observável: não iniciar a profilaxia, mesmo em acidente grave. Observar por 10 dias; se o animal adoecer, sumir ou morrer, iniciar na hora.",
  secoes: [
    { t: "fluxo", titulo: "Fluxo da observação", passos: [
      { pergunta: "O cão ou gato tem sinais de raiva no momento da agressão?", sim: { tipo: "atb", html: "Não serve para observação: <b>iniciar a profilaxia</b> conforme a exposição (leve → vacina; grave → vacina + soro)." } },
      { pergunta: "É possível observar o animal por 10 dias (tem tutor, ou é comunitário e localizável)?", nao: { tipo: "atb", html: "<b>Iniciar a profilaxia</b> conforme a exposição (leve → vacina; grave → vacina + soro)." }, sim: { tipo: "nao-atb", html: "Lavar a ferida, <b>não iniciar</b> a profilaxia e orientar a observação por 10 dias, contados a partir da agressão." } },
      { pergunta: "No 10º dia, o animal está vivo e saudável?", sim: { tipo: "nao-atb", html: "<b>Encerrar o caso</b> sem profilaxia, qualquer que tenha sido o tipo de exposição." }, nao: { tipo: "atb", html: "Morreu, desapareceu ou apresentou sinais: iniciar <b>imediatamente</b> (leve → vacina 0, 3, 7, 14; grave → vacina + soro). Se morreu, acionar a vigilância/zoonoses para coleta do encéfalo." } }
    ], nota: "Fluxo do cartaz MS 2022 e da NT 8/2022 (item 2.5). A coleta de material do animal morto é feita pela vigilância ambiental/zoonoses do município." },
    { t: "lista", titulo: "O que orientar ao tutor e à pessoa agredida", itens: [
      "Manter o animal em casa, alimentado e sem passear solto durante os 10 dias",
      "Não sacrificar o animal: se ele morrer, avisar a vigilância para encaminhar o material ao laboratório",
      "Voltar à unidade <b>imediatamente</b> se o animal mudar de comportamento, adoecer, fugir ou morrer",
      "Anotar a data da agressão e a data final da observação (10º dia)"
    ] }
  ]
},
{
  id: "vacina", num: "08", titulo: "Vacina antirrábica: esquemas, vias e técnica", grupo: "imunobiologicos", pag: 3,
  fonte: "NT 8/2022 item 2.6 · Cartaz quadro MS 2022 · NT 160/2024 itens 6 e 8",
  resumo: "PEP: 4 doses nos dias 0, 3, 7 e 14. PrEP: 2 doses nos dias 0 e 7. ID 0,2 mL (2 × 0,1 mL) ou IM com o frasco inteiro; nunca no glúteo.",
  secoes: [
    { t: "tabela", titulo: "Esquemas da vacina raiva (inativada)", head: ["Situação", "Doses", "Dias"], rows: [
      ["<b>Pós-exposição (PEP)</b>", "4", "0, 3, 7 e 14"],
      ["<b>Pré-exposição (PrEP)</b>", "2", "0 e 7"],
      ["<b>Reexposição</b> de quem tem esquema completo (PrEP, ou PEP há 90 dias ou mais)", "2", "0 e 3"]
    ], nota: "Fonte: NT 8/2022 (itens 2.6 e 2.7). As mesmas doses e intervalos valem para a via ID e para a IM." },
    { t: "duas", titulo: "Via intradérmica × via intramuscular", a: { tipo: "nao-atb", rotulo: "Intradérmica (ID)", passos: [
      "Volume por dose: <b>0,2 mL</b>, dividido em <b>2 aplicações de 0,1 mL</b> em dois sítios diferentes",
      "Vale para frascos de 0,5 mL ou de 1,0 mL (o volume ID é sempre 0,2 mL)",
      "Local: antebraço ou região de inserção do deltoide",
      "Conferir a <b>pápula</b> na pele. Se a vacina foi para o subcutâneo ou o músculo por engano, <b>repetir a dose por via ID</b>",
      "Preferida na PrEP (agendada, com profissional treinado) e útil na PEP em grandes centros, porque economiza vacina"] }, b: { tipo: "talvez", rotulo: "Intramuscular (IM)", passos: [
      "Dose: <b>todo o volume do frasco</b> (0,5 ou 1,0 mL, conforme o laboratório)",
      "Local: deltoide; <b>vasto lateral da coxa</b> em menores de 2 anos",
      "<b>Nunca no glúteo</b>",
      "Preferir IM em imunocomprometidos e em quem usa cloroquina (NT 160/2024, item 8.2)"] }, nota: "As vias são intercambiáveis: um esquema iniciado por uma via pode continuar pela outra (NT 8/2022, item 2.6)." },
    { t: "box", v: "info", titulo: "Contraindicações e precauções", html: "<p>Não há contraindicação específica para a vacina raiva produzida em cultivo celular: pode ser usada em crianças de qualquer idade, gestantes, lactantes, pessoas com doenças intercorrentes e imunocomprometidos, inclusive PVHIV (NT 160/2024, item 8.1). Diante do risco de uma doença com letalidade de quase 100%, a profilaxia indicada não deve ser negada. Imunossuprimidos são avaliados individualmente (NT 8/2022). ESAVI: seguir o Manual de Vigilância Epidemiológica de Eventos Adversos Pós-Vacinação.</p>" }
  ]
},
{
  id: "soro", num: "09", titulo: "Soro (SAR) e imunoglobulina (IGHAR): dose, infiltração e regras", grupo: "imunobiologicos", pag: 1,
  fonte: "NT 8/2022 item 2.2, Quadro 2 e Anexo 1 · NT 134/2022 · NT Conjunta 35/2026 itens 3 e 4",
  resumo: "SAR 40 UI/kg ou IGHAR 20 UI/kg no dia 0 (até o 7º dia). Infiltrar o máximo na lesão; o restante IM no músculo mais próximo. Só para exposição grave em quem não foi vacinado. Regra: soro uma vez na vida.",
  secoes: [
    { t: "tabela", titulo: "Nomes e doses", head: ["Imunobiológico", "Nome internacional", "Dose", "Concentração (Quadro 2)"], rows: [
      ["<b>Soro antirrábico (SAR)</b>, equino/heterólogo", "eRIG", "<b>40 UI/kg</b>", "200 UI/mL"],
      ["<b>Imunoglobulina humana antirrábica (IGHAR)</b>, homóloga", "hRIG", "<b>20 UI/kg</b>", "150 UI/mL"]
    ], nota: "Use os nomes SAR e IGHAR no registro e na caderneta, com data, lote, unidade e vacinador (NT 8/2022, item 2.1)." },
    { t: "tabela", titulo: "Exemplos do Ministério da Saúde (NT 8/2022, Quadro 2)", head: ["Peso", "SAR (40 UI/kg; 200 UI/mL)", "IGHAR (20 UI/kg; 150 UI/mL)"], rows: [
      ["10 kg", "400 UI = 2 mL", "200 UI = 1,3 mL"],
      ["50 kg", "2.000 UI = 10 mL", "1.000 UI = 6,7 mL"],
      ["100 kg", "4.000 UI = 20 mL", "2.000 UI = 13,3 mL"]
    ] },
    { t: "lista", titulo: "Como aplicar", numerada: true, itens: [
      "Aplicar no <b>dia 0</b>, junto com a 1ª dose da vacina. Sem soro disponível: o mais rápido possível, <b>no máximo até o 7º dia</b> após a 1ª dose. Depois disso, é contraindicado",
      "Lavar a ferida por cerca de 15 minutos; suturar só <b>depois</b> da infiltração",
      "<b>Infiltrar o volume total, ou o máximo possível, dentro e ao redor das lesões</b>, recentes ou cicatrizadas. Ferida infectada ou cicatrizando não contraindica",
      "O que não couber na lesão: IM no músculo <b>mais próximo</b> da lesão, respeitando o volume máximo do músculo (tabela abaixo)",
      "<b>Nunca</b> no mesmo local da vacina e <b>nunca</b> na mesma seringa",
      "Pode diluir em SF 0,9% para conseguir infiltrar toda a área, sem passar da dose total em UI; não há proporção fixa (NT 35/2026)",
      "Múltiplas lesões, morcego ou exposição de mucosa: pode ser aplicado IM, distante da lesão (NT 35/2026)",
      "Não ultrapassar a dose calculada: excesso de anticorpos atrapalha a resposta à vacina"
    ] },
    { t: "tabela", titulo: "Volume máximo de qualquer medicação por grupo muscular (NT 8/2022, Anexo 1)", head: ["Idade", "Deltoide", "Ventroglúteo", "Dorsoglúteo", "Vasto lateral"], rows: [
      ["Lactentes", "—", "—", "—", "1,0 mL"],
      ["3 a 6 anos", "—", "1,5 mL", "1,0 mL", "1,5 mL"],
      ["6 a 14 anos", "0,5 mL", "1,5 a 2,0 mL", "1,5 a 2,0 mL", "1,5 mL"],
      ["Adolescentes", "1,0 mL", "2,0 a 2,5 mL", "2,0 a 2,5 mL", "1,5 a 2,0 mL"],
      ["Adultos", "1,0 mL (até 2 mL)", "4,0 mL (até 5 mL)", "4,0 mL (até 5 mL)", "4,0 mL (até 5 mL)"]
    ], nota: "Fonte: NT 8/2022, Anexo 1 (adaptado de Malkin, 2008). A tabela não traz a faixa de 1 a 3 anos." },
    { t: "box", v: "alerta", titulo: "Quando NÃO usar soro (NT Conjunta 35/2026)", html: "<ul><li><b>Exposição leve:</b> só vacina.</li><li><b>Quem já fez PrEP ou PEP completa, com comprovação:</b> não usar soro, mesmo em reexposição grave (inclusive morcego) e mesmo que tenha recebido soro antes. Vacina nos dias 0 e 3.</li><li><b>Cão ou gato de domicílio ou comunitário, saudável e observável:</b> nem soro nem vacina, mesmo em acidente grave. Observar por 10 dias.</li><li><b>Depois do 7º dia</b> da 1ª dose da vacina.</li></ul><p><b>Regra da NT 35/2026: o soro é usado uma única vez na vida.</b> <b>Exceção:</b> a pessoa imunocomprometida recebe soro e vacina sempre que indicado; faz sorologia a partir do 14º dia após a última dose e precisa de acompanhamento médico.</p>" },
    { t: "lista", titulo: "Situações especiais (NT Conjunta 35/2026)", itens: [
      "<b>PrEP incompleta ou sem comprovação:</b> tratar como não vacinado (soro, se a exposição for grave)",
      "<b>Crianças, gestantes e imunocomprometidos:</b> uso do soro avaliado caso a caso, conforme a exposição",
      "<b>Imunocomprometido grave:</b> pode não responder à PrEP ou PEP e precisar de soro na exposição",
      "<b>Feridas cicatrizadas:</b> infiltrar mesmo assim, sempre que possível",
      "<b>Silvestres, principalmente morcego:</b> espoliação (mordida de morcego hematófago) confirmada ou suspeita tem indicação de soro"
    ] },
    { t: "tabela", titulo: "Novo soro na rede: VINRAB 1000 UI (NT Conjunta 35/2026)", head: ["Item", "Especificação"], rows: [
      ["Fabricante", "Vins Bioproducts Limited (Índia), adquirido via Fundo Rotatório OPAS"],
      ["Apresentação", "Frasco de vidro de 5 mL com 1.000 UI (200 UI/mL)"],
      ["Via", "Intramuscular e infiltração local, conforme a técnica do SAR"],
      ["Conservação", "2 °C a 8 °C, protegido da luz. <b>Não congelar</b>"],
      ["Frasco aberto", "Usar <b>imediatamente</b>; descartar o que sobrar (bula)"],
      ["Registro", "Doses no SI-PNI e no Sinan; movimentação e perdas no SIES"]
    ], nota: "Excursão de temperatura: notificar pelo FOET-UF à coordenação estadual de imunização (NT Conjunta 351/2025)." }
  ]
},
{
  id: "escassez-soro", num: "10", titulo: "Uso racional do soro em escassez (NT 134/2022)", grupo: "imunobiologicos", pag: 2,
  fonte: "NT 134/2022-CGZV/DEIDT/SVS/MS · NT 8/2022 item 2.2",
  resumo: "Em escassez: infiltrar só na ferida (exceto morcegos e silvestres), abrir um frasco por vez, fracionar entre pacientes simultâneos e nunca atrasar a vacina.",
  secoes: [
    { t: "lista", titulo: "Medidas de uso racional", numerada: true, itens: [
      "Avaliar cada caso individualmente; o soro vai para as exposições de maior risco",
      "Em escassez, infiltrar SAR/IGHAR <b>somente no local da ferida</b>, <b>exceto</b> em agressões por <b>morcegos e outros silvestres</b>",
      "<b>Nunca adiar a vacina</b> por falta de soro: não há falta de vacina no estoque nacional",
      "Lavar a ferida por cerca de 15 minutos, mesmo que já tenha sido lavada",
      "Suturar só depois da infiltração; ferida infectada ou cicatrizando não contraindica o soro",
      "Abrir <b>um frasco de cada vez</b> e só abrir o próximo se faltar volume para infiltrar a região. Não abrir frasco só para aplicar o restante IM",
      "Dois pacientes com indicação ao mesmo tempo: o mesmo frasco pode ser <b>fracionado</b> entre eles e usado logo após a abertura, com assepsia",
      "Fortalecer a PrEP nos grupos de risco permanente: quem fez PrEP não precisa de soro numa exposição futura"
    ] },
    { t: "box", v: "info", titulo: "Contexto", html: "<p>A NT 134/2022 foi publicada durante o desabastecimento de SAR (dez/2022), mas a regra de abrir um frasco por vez foi <b>reafirmada pela NT Conjunta 35/2026</b> para a rotina. Confira com a coordenação estadual se a situação de escassez ainda vale na sua região.</p>" }
  ]
}
]);
