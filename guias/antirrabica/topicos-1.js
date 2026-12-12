/* Profilaxia da raiva humana — mapas de conduta rápida e ferramentas
   Fontes: cartazes MS "Profilaxia da Raiva Humana" (quadro e fluxograma, 2022); NT nº 8/2022-CGZV/DEIDT/SVS/MS;
   NT nº 134/2022-CGZV/DEIDT/SVS/MS; NT nº 160/2024-SVSA/SAPS/SESAI/MS; NT Conjunta nº 35/2026-CGGI/CGICI/DPNI/CGZHA/DEDT/SVSA/MS */
(window.GUIA_TOPICOS = window.GUIA_TOPICOS || {}).antirrabica = (window.GUIA_TOPICOS.antirrabica || []).concat([
{
  id: "mapa-atendimento", num: "01", titulo: "Mapa rápido: atendimento antirrábico", grupo: "mapas", pag: 5,
  fonte: "Cartazes MS 2022 (fluxograma e quadro) · NT 8/2022 itens 2.2–2.10 · NT 134/2022 · NT Conjunta 35/2026",
  resumo: "Lavar a ferida → classificar o animal → classificar a exposição → checar vacinação anterior → vacina (dias 0, 3, 7 e 14) ± soro → notificar → agendar e fazer busca ativa.",
  secoes: [
    { t: "mapa", titulo: "Conduta rápida — pessoa agredida ou exposta a animal", intro: "Siga as etapas na ordem. Cores: azul = avaliar, verde = conduta/imunobiológico, laranja = atenção, rosa = notificar, roxo = acompanhar.", etapas: [
      { tag: "Cuidar da ferida", cor: "trat", titulo: "Lavar a ferida com água e sabão, abundantemente, por cerca de 15 minutos", itens: [
        "Lavar mesmo que a pessoa já tenha lavado em casa (NT 134/2022, item 2.7)",
        "Depois, antisséptico só na primeira consulta: PVPI (povidine), clorexidina ou álcool iodado",
        "Ferida que precisa de sutura: suturar somente <b>depois</b> da infiltração do soro, quando o soro estiver indicado",
        "Avaliar também a profilaxia do tétano (cartão vacinal)"] },
      { tag: "Avaliar", cor: "diag", titulo: "Qual animal?", ramos: [
        { tipo: "nao-atb", rotulo: "Cão ou gato observável e sem sinais de raiva", html: "<b>Não iniciar profilaxia.</b> Observar o animal por 10 dias (qualquer tipo de exposição). Ver etapa 5." },
        { tipo: "talvez", rotulo: "Cão/gato não observável, com sinais, morto ou desaparecido · mamífero de produção", html: "Bovinos, búfalos, equinos, caprinos, ovinos, suínos: a conduta depende do <b>tipo de exposição</b> (etapa 3)." },
        { tipo: "atb", rotulo: "Morcego ou outro mamífero silvestre (mesmo domiciliado)", html: "Macaco, sagui/mico, raposa, quati, gambá, capivara, guaxinim, cachorro-do-mato, felino selvagem, javali: <b>sempre grave → vacina + soro</b>." },
        { tipo: "nao-atb", rotulo: "Roedor ou coelho de baixo risco", html: "Ratazana, rato de telhado, camundongo, porquinho-da-índia, hamster, coelho: <b>não indicar profilaxia</b> (NT 134/2022)." }] },
      { tag: "Avaliar", cor: "diag", titulo: "Qual o tipo de exposição?", ramos: [
        { tipo: "nao-atb", rotulo: "Contato indireto", html: "Tocar ou alimentar o animal, lambedura em pele íntegra, contato de pele íntegra com secreções → lavar e <b>não indicar profilaxia</b>. <b>Exceção: morcego</b> → vacina + soro." },
        { tipo: "talvez", rotulo: "Leve", html: "Mordedura ou arranhadura <b>superficial</b> no tronco ou membros (<b>exceto mãos e pés</b>); lambedura de lesões superficiais → <b>vacina</b> (dias 0, 3, 7 e 14)." },
        { tipo: "atb", rotulo: "Grave", html: "Mucosas, cabeça/face/pescoço, mãos, pés; lesões múltiplas ou extensas; profunda (mesmo puntiforme); lambedura de lesão profunda ou de mucosa; qualquer ferimento por silvestre → <b>vacina + soro</b>." }] },
      { tag: "Atenção", cor: "alerta", titulo: "Já tomou vacina antirrábica antes? (peça o comprovante)", ramos: [
        { tipo: "nao-atb", rotulo: "PrEP completa (2 doses) ou PEP com ≥ 2 doses há 90 dias ou mais", html: "<b>Sem soro.</b> Vacina nos <b>dias 0 e 3</b>." },
        { tipo: "nao-atb", rotulo: "PEP há menos de 90 dias", html: "Esquema completo: <b>não indicar profilaxia</b>. Incompleto: aplicar só as <b>doses que faltam</b>. Sem soro." },
        { tipo: "atb", rotulo: "Nunca vacinou, só 1 dose, ou sem comprovação", html: "Tratar como <b>não vacinado</b>: esquema completo e soro se a exposição for grave." }] },
      { tag: "Cão/gato observável", cor: "monit", titulo: "Observação do animal por 10 dias (a partir da agressão)", ramos: [
        { tipo: "nao-atb", rotulo: "Vivo e saudável no 10º dia", html: "<b>Encerrar o caso</b>, sem profilaxia, qualquer que seja a exposição." },
        { tipo: "atb", rotulo: "Morreu, desapareceu ou mostrou sinais de raiva", html: "Iniciar <b>já</b>: leve → vacina (0, 3, 7, 14); grave → vacina + soro. A pessoa deve avisar o serviço <b>imediatamente</b>." }] },
      { tag: "Aplicar", cor: "trat", titulo: "Vacina: 4 doses nos dias 0, 3, 7 e 14 (ID ou IM)", itens: [
        "<b>ID:</b> 0,2 mL por dose, divididos em 2 aplicações de 0,1 mL em sítios diferentes (deltoide ou antebraço); conferir a pápula",
        "<b>IM:</b> todo o frasco (0,5 ou 1,0 mL, conforme o laboratório) no deltoide; vasto lateral da coxa se menor de 2 anos; <b>nunca no glúteo</b>",
        "Nunca adiar a vacina por falta de soro (NT 134/2022)"] },
      { tag: "Se indicado", cor: "trat", titulo: "Soro: SAR 40 UI/kg ou IGHAR 20 UI/kg, no dia 0 (no máximo até o 7º dia após a 1ª dose)", itens: [
        "Infiltrar o máximo possível <b>dentro e ao redor</b> das lesões, recentes ou cicatrizadas; o que sobrar, IM no músculo mais próximo, respeitando o volume máximo",
        "Nunca no mesmo local nem na mesma seringa da vacina",
        "Depois do 7º dia da 1ª dose da vacina: soro <b>contraindicado</b>",
        "Use a calculadora deste guia para dose, volume e frascos"] },
      { tag: "Notificar", cor: "notif", titulo: "Ficha de Investigação de Atendimento Antirrábico Humano (Sinan) + registro das doses no SI-PNI", itens: [
        "Todo atendimento antirrábico é notificado, com ou sem indicação de profilaxia",
        "Registrar as doses aplicadas no SI-PNI e na caderneta: imunobiológico, data, lote, unidade e vacinador (NT 8/2022; NT 35/2026)"] },
      { tag: "Acompanhar", cor: "monit", titulo: "Agendar as datas e fazer busca ativa de faltosos", itens: [
        "Faltou? <b>Não reiniciar</b>: aplicar a dose no dia em que voltar e manter os intervalos seguintes",
        "Orientar a pessoa a avisar se o animal adoecer, sumir ou morrer",
        "Dúvidas: Disque Saúde 136 e a referência municipal/estadual de raiva"] }
    ], nota: "Fluxo do cartaz oficial do Ministério da Saúde (2022) e das notas técnicas vigentes. O esquema é prescrito pelo médico ou pelo enfermeiro, que avaliam o caso. Atenção à divergência entre o cartaz e a NT 8/2022 no contato indireto com morcego (ver tópico 04)." },
    { t: "linha", titulo: "Linha do tempo da profilaxia pós-exposição", intro: "Conte os dias a partir da 1ª dose (dia 0).", marcos: [
      { quando: "Dia 0", oque: "Lavar a ferida · 1ª dose da vacina · soro (se indicado) · notificar", destaque: true },
      { quando: "Dia 3", oque: "2ª dose da vacina" },
      { quando: "Dia 7", oque: "3ª dose · último dia em que o soro ainda pode ser aplicado", destaque: true },
      { quando: "Dia 10", oque: "Fim da observação do cão/gato (contado a partir da agressão)" },
      { quando: "Dia 14", oque: "4ª dose: esquema concluído" }
    ], nota: "Reexposição de quem já tinha esquema completo: só dias 0 e 3, sem soro." },
    { t: "fichas", titulo: "Versão para imprimir", guia: "antirrabica", so: ["mapa-conduta-antirrabica.pdf", "cartaz-fluxograma-profilaxia-raiva-ms-2022.pdf", "cartaz-quadro-profilaxia-raiva-ms-2022.pdf"] }
  ]
},
{
  id: "decisor-conduta", num: "02", titulo: "Decisor de conduta (animal × exposição × vacina anterior)", grupo: "mapas", pag: 5,
  fonte: "NT 8/2022 Quadro 3 e item 2.7 · Cartaz quadro MS 2022 · NT 134/2022 item 1.5 · NT 160/2024 item 7 · NT Conjunta 35/2026 itens 4.2 e 4.7",
  resumo: "Escolha o animal, o tipo de exposição e o histórico vacinal: o app mostra a conduta do quadro oficial já ajustada para quem foi vacinado antes.",
  secoes: [
    { t: "raivaconduta", titulo: "Qual a conduta para esta pessoa?", nota: "Ferramenta de apoio montada sobre o quadro oficial (cartaz MS 2022 e NT 8/2022, Quadro 3) e as regras de reexposição (NT 8/2022, item 2.7; NT 35/2026, item 4.7). Em todos os casos: lavar a ferida com água e sabão e notificar. Situações fora do quadro (por exemplo, animal de produção com contato duvidoso ou imunossupressão grave) precisam de avaliação individual com a referência." }
  ]
},
{
  id: "calculadora-soro", num: "03", titulo: "Calculadora de soro e agenda das doses", grupo: "mapas", pag: 1,
  fonte: "NT 8/2022 Quadro 2 e Anexo 1 · NT 134/2022 itens 2.10–2.13 · NT Conjunta 35/2026 itens 3.2 e 4.4",
  resumo: "SAR 40 UI/kg (200 UI/mL; frasco de 5 mL = 1.000 UI) ou IGHAR 20 UI/kg (150 UI/mL). Volume, frascos, volume máximo por músculo e datas das doses.",
  secoes: [
    { t: "raivasoro", titulo: "Dose de soro, volume e datas", nota: "Concentrações usadas no cálculo: SAR 200 UI/mL (NT 8/2022 Quadro 2; frasco VINRAB de 5 mL com 1.000 UI, NT 35/2026) e IGHAR 150 UI/mL (NT 8/2022 Quadro 2). Confira sempre a concentração no rótulo do frasco que você tem em mãos. A dose calculada não deve ser excedida (NT 35/2026)." },
    { t: "box", v: "alerta", titulo: "Abra um frasco de cada vez", html: "<p>Exemplo oficial: pessoa de 100 kg → 4.000 UI de SAR = 20 mL = 4 frascos. Abra o 1º frasco e infiltre na ferida; <b>só abra o próximo se o volume não bastar para infiltrar toda a região</b>. Não abra um frasco só para aplicar o restante por via IM (NT 134/2022, item 2.11; reafirmado na NT 35/2026).</p><p>A OMS indica que o volume aplicado IM, longe da ferida, dá pouca ou nenhuma proteção a mais que a infiltração só da ferida (NT 134/2022, item 2.12).</p>" }
  ]
}
]);
