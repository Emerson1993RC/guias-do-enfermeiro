# Guia + Enfermagem — resumo (20/12/2026)

PWA offline de protocolos de enfermagem para a APS.
- **Repositório:** `Emerson1993RC/guias-do-enfermeiro` (`main` publica sozinho)
- **Site:** https://emerson1993rc.github.io/guias-do-enfermeiro/
- **Versão:** 1.24.0
- **App irmão:** Notifica APS — https://notifica-aps-vjt.vercel.app/

## Estrutura
- **Sem build:**
  - `index.html`
  - `app.js` (rotas `#/<guia>/<tópico>`, renderização e calculadoras)
  - `app.css`
  - `sw.js` (offline; subir `VERSAO` a cada mudança)
- **`guias/registro.js`:** cadastro dos guias — título, `definicao`, fonte, cor, notificação, fichas, links, grupos, atalhos e `preencher` (link do Notifica APS).
- **`guias/<id>/topicos-N.js`:** conteúdo de cada guia. PDFs ficam em `guias/<id>/fichas/`.
- **`guias/campanhas.js`:** campanhas do mês, ligadas aos guias.
- **`CLAUDE.md`:** regras para o Claude. **`RESUMO-PROJETO.md`:** cópia deste resumo.

## Regras
- Português; nunca "curso".
- Só fontes oficiais atuais.
- **Divergências sempre sinalizadas** (tópico próprio em cada guia).
- Todo guia tem "O que é", mapa de conduta rápida (com PDF) e calculadoras.
- Tema com notificação: abrir o Notifica APS, pedir só a ficha que falta e ligar o botão "Preencher a ficha". Nunca usar dados de pacientes.
- Antes de publicar: testar com o service worker ligado (tem que chegar a "activated").

## Guias (14)
- **Com ficha no Notifica APS:**
  - Hanseníase
  - Sífilis
  - Raiva
  - HIV/Aids
  - Tuberculose
  - Hepatites
  - Mpox
  - Dengue
  - Pré-natal (toxoplasmose e HTLV)
- **Sem notificação:**
  - Antimicrobianos
  - Insulinoterapia
  - Hipertensão e Diabetes
  - Colo do útero e mama
  - Tabagismo

## Pendências
1. **Criança exposta ao HIV:** sem ficha oficial no Sinan; confirmar com a vigilância local.
2. **Fichas de Notificação/Conclusão** (plano do usuário; com calma, um pouco por dia):
   - **O que fazer:** levar ao Notifica APS só as fichas da Lista Nacional desse tipo, para repassar à secretaria.
   - **Base:** Portaria GM/MS nº 11.211/2026 (66 itens) e nº 12.508/2026 (brucelose a partir de 01/01/2027) — conferir no DOU.
   - **Antes de cada ficha:** conferir no Portal Sinan / e-SUS Sinan. A de toxoplasmose já segue esse modelo.
3. **Unificação:** Guia + Enfermagem e Notifica APS vão virar um sistema só. Manter cada ficha ligada ao guia nos dois sentidos.
4. **Conferir quando sair versão nova:**
   - PCDT do Tabagismo (vigente é de 2020)
   - notas técnicas de cigarro eletrônico (2025)
   - manual de enfermagem da dengue (2026)
   - vacina dengue Butantan (suspensa)
   - prazos de notificação da Portaria 11.211/2026
