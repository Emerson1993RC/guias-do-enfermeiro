# Guia + Enfermagem — resumo do projeto (19/12/2026)

## O que é
PWA offline de protocolos de enfermagem para a APS ("protocolos para seguir à risca").
- Repositório: `Emerson1993RC/guias-do-enfermeiro`, branch `main` (publica sozinho no GitHub Pages).
- Site: https://emerson1993rc.github.io/guias-do-enfermeiro/
- Versão atual: **1.23.2** (ficha Sinan de dengue/chikungunya no guia; botão de toxoplasmose no pré-natal).

## Regras do projeto
(Também estão no `CLAUDE.md` do repositório.)
- Responder em português e **nunca usar a palavra "curso"**.
- Usar só fontes oficiais atuais (MS, Conitec, INCA, Anvisa). **Sinalizar divergências**, sem resolvê-las em silêncio; cada guia tem um tópico "Divergências".
- Todo guia tem:
  - `definicao` ("O que é", 2–3 frases simples);
  - mapas de conduta rápida (também em PDF para imprimir);
  - calculadoras.
- **Campanhas** (`guias/campanhas.js`): ligar as datas e cores do tema ao guia novo. Cores não oficiais ficam marcadas como "popular".
- **Tema com notificação compulsória:** fazer um prompt para a sessão do Notificações Compulsórias — APS (https://notifica-aps-vjt.vercel.app/).
  - Abrir o site antes e pedir só as fichas que faltam.
  - Nunca colocar dados de pacientes.
- **A cada mudança:** subir `VERSAO` em `sw.js` e testar com o service worker ligado até "activated".

## Arquitetura
Sem build:
- `index.html`, `app.js` (rotas `#/<guia>/<tópico>`), `app.css`, `sw.js` (pré-cache com base em `guias/registro.js`).
- Cada guia fica em `guias/<id>/topicos-N.js`, com fichas em `guias/<id>/fichas/`.
- O cadastro dos guias fica em `guias/registro.js`.
- Tipos de seção: texto, lista, box, tabela, fluxo, duas, mapa, linha, fichas, links e calculadoras (`case` em `renderSecao` + função de render + handler em `ligarFerramentas`).

## Guias (14 guias, 319 tópicos)

| Guia | Tópicos | Notificação | Ficha no Notifica APS |
|---|---|---|---|
| Antimicrobianos | 20 | — | — |
| Hanseníase | 23 | Sinan | ✅ |
| Insulinoterapia | 52 | — | — |
| Mpox | 12 | imediata 24 h (e-SUS Sinan) | ❌ falta |
| Sífilis | 21 | Sinan (adquirida, gestante, congênita) | ✅ as 3 |
| Raiva | 16 | Sinan (atendimento antirrábico) | ✅ |
| HIV/Aids | 25 | Sinan | ✅ adulto, criança, gestante · ❌ criança exposta |
| Tuberculose | 27 | Sinan-TB | ✅ + acompanhamento |
| Hepatites | 26 | Sinan | ❌ falta (URL "preencher" pendente) |
| Hipertensão e Diabetes | 35 | — | — |
| Pré-natal (Rede Alyne) | 16 | (liga sífilis, HIV, hepatites) | ✅ toxoplasmose (/toxoplasmose/) · ❌ HTLV |
| Colo do útero e mama | 16 | — | — |
| Dengue | 17 | casos semanal, óbito 24 h | ❌ falta |
| Tabagismo | 13 | — | — |

A fila definida em 19/12 (HAS/DM → pré-natal → colo/mama → dengue → tabagismo) está **concluída**.

## Pendências
1. **Notifica APS** (site conferido de novo em 19/12/2026):
   - Já existem: raiva, hanseníase + ANS, sífilis (3 fichas), tuberculose + acompanhamento, aids adulto/criança, gestante HIV, toxoplasmose (ligada em #/prenatal/mapa-infeccoes e na página de fichas do pré-natal).
   - Faltam: hepatites, dengue/chikungunya, mpox, HTLV, criança exposta ao HIV.
   - Prompt único com tudo: `/home/user/prompt-notifica-aps-pendentes.md` (substitui os prompts anteriores).
   - HTLV e criança exposta não têm ficha própria no Portal Sinan: o prompt pede para conferir a Ficha Individual / e-SUS Sinan e avisar em vez de inventar.
   - Quando voltarem as URLs, preencher o campo `preencher` em `guias/registro.js` (hepatites, dengue, mpox, pré-natal, HIV).
2. **Pontos a conferir quando sair versão nova:**
   - PCDT do Tabagismo (o vigente é de 2020);
   - notas técnicas de cigarro eletrônico (2025; não abriram);
   - manual de enfermagem da dengue (2026; erro 404);
   - prazos da Portaria 11.211/2026 (conferidos só em cópias);
   - situação da vacina Butantan (suspensa pelas NT 58 e 83/2026).

## Divergências mais importantes (detalhes no tópico "Divergências" de cada guia)
- **Colo do útero:** idade para encerrar o rastreio, 60 × 64 anos.
- **Mamografia 40–49 anos:** regra federal × municipal.
- **Dengue:**
  - grupo B no texto × no fluxograma;
  - prova do laço com baixo valor preditivo;
  - vacina Butantan suspensa × notícia da Afya.
- **Tabagismo:**
  - gomas por dia, 5 × 15;
  - adolescentes;
  - prescrição de TRN pelo enfermeiro depende do protocolo municipal;
  - sem dose oficial de reposição para quem usa vape.

## Como testar
Scripts Playwright de teste:
- `hd.js`: guias e links;
- `und.js`: procura undefined/NaN;
- `sw4.js`: service worker;
- `camp.js`: campanhas;
- testes das calculadoras.

Os scripts ficam no scratchpad da sessão e se perdem quando ela termina. Se precisar, recriar a partir do padrão: abrir cada rota e verificar se há erros e campos vazios.
