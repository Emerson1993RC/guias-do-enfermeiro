# Guia + Enfermagem — instruções para o Claude

- Responder em português. Nunca usar a palavra "curso": o conteúdo é apresentado como guia de protocolos.
- Basear tudo em documentos oficiais e atuais do Ministério da Saúde; sinalizar divergências entre fontes nos tópicos, nunca resolvê-las em silêncio.
- A cada mudança de conteúdo, subir `VERSAO` em `sw.js`. Antes de publicar, testar com o service worker LIGADO (Playwright sem
  `serviceWorkers: "block"`) que ele chega a "activated": um arquivo inexistente ou repetido no pré-cache impede a atualização
  em todos os aparelhos.
- Todo guia tem uma **definição breve do tema** no campo `definicao` de `guias/registro.js` (aparece em “O que é” no topo
  do guia). Vale para todo guia novo; manter de 2 a 3 frases, em linguagem simples e conforme o documento oficial.
- **Lembrete mensal de campanhas:** `guias/campanhas.js` lista, mês a mês, as cores/campanhas com definição breve,
  a base (lei federal, Calendário da Saúde do MS ou “não oficial”) e as datas do mês. Fonte oficial:
  https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/calendario/saude. A tela inicial mostra o mês atual
  (no topo nos 7 primeiros dias) e `#/campanhas` mostra o ano todo. Ao criar um guia novo, ligar as campanhas e datas
  do tema a ele (`link`), e sinalizar cores que divergem do calendário oficial em vez de escolher uma.

## Plano futuro: fichas de Notificação/Conclusão (usuário, 20/12/2026)
Fazer aos poucos, um pouco por dia, sem pressa: levar ao Notifica APS as fichas da Lista Nacional (Portaria GM/MS nº 11.211/2026; brucelose humana entra em 01/01/2027 pela Portaria nº 12.508/2026, a conferir) **apenas as que são “Ficha de Notificação/Conclusão”**, para o usuário repassar à secretaria. Conferir cada uma no Portal Sinan / e-SUS Sinan antes; não inventar campos. Guia + Enfermagem e Notifica APS vão virar **um sistema só**: manter cada ficha ligada ao guia nos dois sentidos. Detalhes em `RESUMO-PROJETO.md`.

## Tema novo = prompt para o app de notificações
Sempre que um tema/guia novo entrar aqui e tiver notificação compulsória, entregar também ao usuário
um prompt pronto para a outra sessão, que mantém o **Notificações Compulsórias — APS**
(https://notifica-aps-vjt.vercel.app/). O prompt deve:
1. Listar cada ficha do Sinan (ou do sistema próprio) do agravo, com o link da ficha em branco publicada
   em `https://emerson1993rc.github.io/guias-do-enfermeiro/guias/<id>/fichas/...` e a origem oficial (Portal Sinan).
2. Sugerir a rota (ex.: `/tuberculose/`) e o padrão das fichas já existentes (/hanseniase/, /anti-rabico/,
   /sifilis-gestante/, /sifilis-adquirida/; conferido em 18/12/2026): o PDF oficial é preenchido com pdf-lib em
   coordenadas calibradas com pdfplumber; usa `sinan-comum.js`, `sinan-ficha.css` e `historico.js` (IndexedDB +
   Google Drive); cartão na página inicial com link "Guia clínico" para o tópico do guia; dados só no aparelho.
   **Sempre** abrir https://notifica-aps-vjt.vercel.app/ antes de escrever o prompt (o host já está liberado no
   ambiente), comparar com as notificações de TODOS os guias de `guias/registro.js` e pedir no prompt só as fichas
   que faltam, dizendo ao usuário quais já existem e quais faltam.
3. Trazer as regras de preenchimento que o guia levantou (quem notifica, tipo de entrada, datas, encerramento)
   e dizer o que NÃO vai no Sinan (ex.: IL-TB, Site-TB) ou não está publicado.
4. Pedir de volta as URLs finais, para ligar o campo `preencher` do guia em `guias/registro.js`.
Nunca incluir dados de pacientes no prompt.

Resumo compacto do projeto: `RESUMO-PROJETO.md` (ler primeiro para retomar o trabalho).

## Fila de guias (definida pelo usuário em 19/12/2026)
Seguir esta ordem, um guia por vez, marcando aqui o que ficar pronto:
1. Hipertensão e Diabetes — **pronto** (`guias/hipertensao-diabetes/`, commit 566b8fb)
2. Pré-natal (Rede Alyne) — **pronto** (`guias/prenatal/`, v1.20.0) — juntar e ligar o que já existe para a gestante nos guias de sífilis, HIV e hepatites
   (links para os tópicos existentes, sem duplicar conteúdo); conferir a portaria vigente da Rede Alyne
3. Rastreamento de câncer do colo do útero e de mama — **pronto** (`guias/colo-mama/`, v1.21.0)
4. Dengue — **pronto** (`guias/dengue/`, v1.22.0; prompt do Notifica APS em `/home/user/prompt-notifica-aps-dengue.md`)
5. Tabagismo — **pronto** (`guias/tabagismo/`, v1.23.0; sem notificação compulsória)
6. **Ao terminar a fila:** fazer um resumo compacto do projeto (só pontos importantes, sem redundância: arquitetura,
   regras, guias e fontes, divergências abertas, pendências) e salvar numa pasta em **Documentos** no PC do usuário
   (pedir a conexão com a pasta via request_computer_folder). Objetivo: aliviar a janela de contexto das próximas sessões.
