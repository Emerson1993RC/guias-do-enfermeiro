/* Guia + Enfermagem — app offline (PWA) sem dependências.
   Rotas (hash):  #/                      biblioteca de guias
                  #/<guia>                página inicial do guia (índice por grupos)
                  #/<guia>/<topico>?q=..  tópico (q destaca o termo buscado) */
(function () {
  "use strict";

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const app = $("#app");
  const GUIAS = self.GUIAS || [];
  const TOPICOS = () => window.GUIA_TOPICOS || {};

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const textoPuro = (html) => String(html).replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const slug = (s) => norm(textoPuro(s)).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const guia = (id) => GUIAS.find((g) => g.id === id);
  const topicosDe = (g) => TOPICOS()[g.id] || [];
  const grupoDe = (g, id) => g.grupos.find((x) => x.id === id) || { nome: id, sigla: "?" };

  /* ---------- carregamento dos arquivos de cada guia ---------- */
  function carregarScript(src) {
    return new Promise((ok, falha) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = ok;
      s.onerror = () => falha(new Error("Falha ao carregar " + src));
      document.body.appendChild(s);
    });
  }
  async function carregarGuias() {
    for (const g of GUIAS) for (const arq of g.arquivos) await carregarScript(arq);
  }

  /* ---------- rotas ---------- */
  function rotaAtual() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    const [caminho, qs] = h.split("?");
    const partes = caminho.split("/").filter(Boolean);
    const params = new URLSearchParams(qs || "");
    return { guiaId: partes[0], topicoId: partes[1], q: params.get("q") || "", params };
  }

  function render() {
    const { guiaId, topicoId, q, params } = rotaAtual();
    if (guiaId === "perguntar") { montarTopo(null, "Pergunte aos guias"); return renderPerguntar(params); }
    if (guiaId === "fichas") { montarTopo(null, "Fichas para baixar"); return renderPaginaFichas(); }
    if (guiaId === "campanhas") { montarTopo(null, "Campanhas do ano"); return renderCampanhas(); }
    const g = guiaId && guia(guiaId);
    montarTopo(g);
    if (!g) return renderBiblioteca();
    const t = topicoId && topicosDe(g).find((x) => x.id === topicoId);
    if (topicoId && !t) { app.innerHTML = `<div class="card bloco"><h2>Tópico não encontrado</h2><p><a href="#/${g.id}">Voltar ao guia</a></p></div>`; return; }
    if (t) renderTopico(g, t, q); else renderGuia(g);
  }

  function montarTopo(g, tituloPagina) {
    $("#topo-eyebrow").textContent = g || tituloPagina ? "Guia + Enfermagem · offline" : "Protocolos para seguir à risca";
    $("#topo-titulo").textContent = g ? g.titulo : tituloPagina || "Guia + Enfermagem";
    document.title = g ? `${g.titulo} · Guia + Enfermagem` : tituloPagina ? `${tituloPagina} · Guia + Enfermagem` : "Guia + Enfermagem";
    const nav = $("#atalhos");
    nav.innerHTML = g && g.atalhos
      ? `<span class="rotulo">Acessos rápidos</span>` + g.atalhos.map((a) => `<a class="chip-topo" href="#/${g.id}/${a.topico}">${esc(a.rotulo)}</a>`).join("")
      : "";
  }

  /* ---------- biblioteca ---------- */
  function renderBiblioteca() {
    const camp = cardCampanhaMes(), campTopo = camp.indexOf("camp-inicio") >= 0;
    app.innerHTML = `
      ${campTopo ? camp : ""}
      <section class="card hero">
        <div>
          <p class="eyebrow">Biblioteca</p>
          <h1>Guia + Enfermagem</h1>
          <p><b>Protocolos para seguir à risca.</b> Consulta rápida de condutas e posologias — funciona <b>sem internet</b> depois do primeiro acesso. Instale no celular para abrir como um aplicativo.</p>
          <div class="acoes-hero"><a class="btn primario" href="#/perguntar">Pergunte aos guias</a><a class="btn" href="#/fichas">Fichas para baixar</a><button class="btn" data-abrir-busca>Pesquisar em todos os guias</button></div>
        </div>
        <aside class="como-usar">
          <strong>Como usar na rotina</strong>
          <ol><li><span>Escolha um guia abaixo.</span></li><li><span>Navegue pelos grupos clínicos ou use a busca (tecla <b>/</b>).</span></li><li><span>No celular: menu do navegador → “Instalar app”.</span></li></ol>
        </aside>
      </section>
      ${campTopo ? "" : camp}
      <div class="biblioteca">
        ${GUIAS.map((g) => `
          <a class="card guia-card" href="#/${g.id}" style="--cor:${g.cor || "var(--accent)"}">
            <span class="sigla-g">${esc(g.sigla)}</span>
            <p class="eyebrow">${esc(g.fonte)}</p>
            <h2>${esc(g.titulo)}</h2>
            <p class="muted" style="margin:0">${esc(g.subtitulo)}</p>
            <span class="contador" style="align-self:flex-start">${topicosDe(g).length} tópicos${g.fichas && g.fichas.length ? ` · ${g.fichas.length} fichas` : ""}</span>
            ${g.notificacao ? `<span class="selo-notif">Notificação compulsória</span>` : ""}
          </a>`).join("")}
        <div class="card guia-card em-breve">
          <span class="sigla-g" style="background:var(--ink-3)">+</span>
          <h2>Novos documentos</h2>
          <p class="muted" style="margin:0">Outros guias e protocolos serão adicionados aqui.</p>
        </div>
      </div>`;
    const vb = $("[data-campanha-visto]", app);
    if (vb) vb.addEventListener("click", () => { try { localStorage.setItem(vb.dataset.campanhaVisto, "1"); } catch (e) {} renderBiblioteca(); });
  }

  /* ---------- campanhas do mês (meses coloridos) ---------- */
  const TIPO_CAMP = { lei: "Lei federal", ms: "Calendário do MS", popular: "Não oficial" };
  function itemCampanha(i) {
    return `<li class="camp-item" style="--c:${i.hex}"><span class="camp-cor" aria-hidden="true"></span><div><b>${esc(i.cor)}.</b> ${esc(i.def)}
      <small class="camp-base"><span class="camp-tipo ${i.tipo}">${TIPO_CAMP[i.tipo] || ""}</span> ${esc(i.base || "")}${i.link ? ` · <a href="${i.link}">Abrir o guia</a>` : ""}</small></div></li>`;
  }
  function datasCampanha(m) {
    return m.datas && m.datas.length ? `<ul class="camp-datas">${m.datas.map(([d, t, l]) => `<li><b>${esc(d)}</b> — ${l ? `<a href="${l}">${esc(t)}</a>` : esc(t)}</li>`).join("")}</ul>` : "";
  }
  function cardCampanhaMes() {
    const C = self.CAMPANHAS; if (!C) return "";
    const hoje = new Date(), m = C[hoje.getMonth()];
    const chave = `campanha-vista-${hoje.getFullYear()}-${hoje.getMonth() + 1}`;
    let visto = false; try { visto = localStorage.getItem(chave) === "1"; } catch (e) {}
    const inicio = hoje.getDate() <= 7 && !visto;
    if (visto) return `<a class="card camp-mini" href="#/campanhas">🎗️ Campanhas de ${esc(m.nome)}: ${m.itens.map((i) => esc(i.cor)).join(" · ")} <span class="muted">— ver o ano todo</span></a>`;
    return `
      <section class="card bloco camp-card ${inicio ? "camp-inicio" : ""}">
        <p class="eyebrow">${inicio ? "Lembrete — começou o mês" : "Campanhas do mês"}</p>
        <h2 style="margin-top:2px">${esc(m.nome)}</h2>
        <ul class="camp-lista">${m.itens.map(itemCampanha).join("")}</ul>
        ${m.datas && m.datas.length ? `<p style="margin:10px 0 4px"><b>Datas do mês</b></p>${datasCampanha(m)}` : ""}
        ${m.aviso ? `<p class="nota">⚠️ ${esc(m.aviso)}</p>` : ""}
        <div class="acoes-hero" style="margin-top:10px"><a class="btn" href="#/campanhas">Ver o ano todo</a><button class="btn" data-campanha-visto="${chave}">Ok, visto este mês</button></div>
      </section>`;
  }
  function renderCampanhas() {
    const C = self.CAMPANHAS || [], F = self.CAMPANHAS_FONTE || {}, atual = new Date().getMonth();
    app.innerHTML = `
      <section class="card hero"><div>
        <p class="eyebrow">Lembrete mensal</p>
        <h1>Campanhas de saúde do ano</h1>
        <p>Cada cor com uma definição breve e a base. <b>Lei federal</b> e <b>Calendário do MS</b> vêm do <a href="${F.oficial ? F.oficial.url : "#"}" target="_blank" rel="noopener">Calendário da Saúde do Ministério da Saúde</a>. <b>Não oficial</b> = cor usada por sociedades e ONGs, que não consta no calendário do MS — algumas se contradizem e isso aparece sinalizado.</p>
      </div></section>
      ${C.map((m, k) => `
        <section class="card bloco camp-card ${k === atual ? "camp-inicio" : ""}" id="mes-${m.mes}">
          <h2>${esc(m.nome)}${k === atual ? ' <span class="contador">mês atual</span>' : ""}</h2>
          <ul class="camp-lista">${m.itens.map(itemCampanha).join("")}</ul>
          ${datasCampanha(m)}
          ${m.aviso ? `<p class="nota">⚠️ ${esc(m.aviso)}</p>` : ""}
        </section>`).join("")}
      <section class="card bloco"><h2>Fontes</h2>
        <ul><li><a href="${F.oficial ? F.oficial.url : "#"}" target="_blank" rel="noopener">${esc(F.oficial ? F.oficial.titulo : "")}</a> (oficial)</li>
        ${(F.populares || []).map((f) => `<li><a href="${f.url}" target="_blank" rel="noopener">${esc(f.titulo)}</a> (não oficial)</li>`).join("")}</ul>
      </section>`;
    const el = document.getElementById("mes-" + (atual + 1));
    if (el && location.hash.indexOf("campanhas") >= 0) setTimeout(() => el.scrollIntoView({ block: "start" }), 50);
  }

  /* ---------- índice lateral ---------- */
  function indiceLateral(g, ativoTopico) {
    const tops = topicosDe(g);
    return `
      <aside class="card indice so-desktop" aria-label="Índice clínico">
        <div class="indice-cab"><span class="ico">≡</span><div><p class="eyebrow">Índice clínico</p><strong>Grupos clínicos</strong></div></div>
        ${g.grupos.map((gr) => {
          const ts = tops.filter((t) => t.grupo === gr.id);
          if (!ts.length) return "";
          const aberto = ativoTopico && ativoTopico.grupo === gr.id;
          return `
            <a class="grupo-btn ${aberto ? "ativo" : ""}" href="#/${g.id}" data-grupo="${gr.id}">
              <span class="sigla">${esc(gr.sigla)}</span>
              <span><small>${esc(gr.eyebrow)}</small>${esc(gr.nome)}</span>
            </a>
            ${ativoTopico && aberto ? `<ul class="indice-topicos">${ts.map((t) => `<li><a class="${t.id === ativoTopico.id ? "ativo" : ""}" href="#/${g.id}/${t.id}">${esc(t.titulo)}</a></li>`).join("")}</ul>` : ""}`;
        }).join("")}
      </aside>`;
  }

  /* ---------- página do guia ---------- */
  function renderGuia(g) {
    const tops = topicosDe(g);
    app.innerHTML = `
      <div class="grade">
        ${indiceLateral(g)}
        <div>
          <section class="card hero">
            <div>
              <p class="eyebrow">Índice clínico</p>
              <h1>${esc(g.titulo)}</h1>
              <p>Interface de consulta rápida baseada no guia <b>${esc(g.titulo.toUpperCase())}: ${esc(g.subtitulo.toUpperCase())}</b> para busca de diagnósticos, condutas e protocolos durante o atendimento.</p>
              ${g.definicao ? `<div class="definicao"><b>O que é:</b> ${g.definicao}</div>` : ""}
              <p class="muted"><small>Fonte: ${esc(g.fonte)}.</small></p>
              <div class="acoes-hero">
                <a class="btn primario" href="#/perguntar?g=${g.id}">Pergunte ao guia</a>
                <button class="btn" data-abrir-busca>Pesquisar no guia</button>
                ${g.pdf ? `<a class="btn" href="${g.pdf}" target="_blank" rel="noopener">Abrir PDF original</a>` : ""}
                ${g.fichas && g.fichas.length ? `<a class="btn" href="#/${g.id}" data-ir-fichas>Fichas para baixar</a>` : ""}
              </div>
            </div>
            <aside class="como-usar">
              <strong>Como usar na rotina</strong>
              <ol><li>Busca rápida por diagnóstico, conduta, medicamento ou tópico.</li><li>Navegação por grupos clínicos.</li><li>${g.grupos.some((x) => x.id === "utilitarios") ? "Calculadoras de apoio em Utilitários clínicos." : g.fichas ? "Fichas de notificação e formulários para baixar." : "Fonte e página indicadas em cada tópico."}</li></ol>
            </aside>
          </section>
          ${blocoFichasGuia(g)}
          ${g.grupos.map((gr) => {
            const ts = tops.filter((t) => t.grupo === gr.id);
            if (!ts.length) return "";
            return `
              <section class="secao-grupo" id="grupo-${gr.id}">
                <div class="secao-grupo-cab"><div><p class="eyebrow">${esc(gr.eyebrow)}</p><h2>${esc(gr.nome)}</h2></div><span class="contador">${ts.length} ${ts.length > 1 ? "protocolos" : "protocolo"}</span></div>
                <div class="lista-topicos">
                  ${ts.map((t) => `
                    <a class="card topico-card" href="#/${g.id}/${t.id}">
                      <span class="linha"><span class="num">${esc(t.num)}</span><strong>${esc(t.titulo)}</strong></span>
                      <p>${esc(t.resumo)}</p>
                      <span class="ver">Ver tópico ›</span>
                    </a>`).join("")}
                </div>
              </section>`;
          }).join("")}
        </div>
      </div>`;
    $$("[data-ir-fichas]", app).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); const f = $("#fichas"); if (f) f.scrollIntoView({ behavior: "smooth", block: "start" }); }));
    $$("[data-grupo]", app).forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const alvo = $("#grupo-" + a.dataset.grupo);
      if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  }

  /* ---------- página do tópico ---------- */
  function renderTopico(g, t, q) {
    const tops = topicosDe(g);
    const i = tops.indexOf(t);
    const ant = tops[i - 1], prox = tops[i + 1];
    const gr = grupoDe(g, t.grupo);
    const ids = new Set();
    const secoes = t.secoes.map((s, n) => {
      let id = s.titulo ? slug(s.titulo) : "s" + n;
      while (ids.has(id)) id += "-" + n;
      ids.add(id);
      return { s, id };
    });
    app.innerHTML = `
      <div class="grade">
        ${indiceLateral(g, t)}
        <article>
          <a class="voltar" href="#/${g.id}">‹ ${esc(g.titulo)}</a>
          <header class="card topico-cab">
            <div class="titulo-linha"><span class="num">${esc(t.num)}</span><h1>${esc(t.titulo)}</h1><span class="badge">${esc(gr.nome)}</span></div>
            <nav class="navsec" aria-label="Seções do tópico">${secoes.filter((x) => x.s.titulo).map((x) => `<a href="#${x.id}" data-sec="${x.id}">${esc(textoPuro(x.s.titulo))}</a>`).join("")}</nav>
            <div class="fonte-pag">${t.fonte ? `Fonte: ${esc(t.fonte)} — pág. ${t.pag}.` : `Fonte: ${esc(g.titulo)} — pág. ${t.pag} do guia.`}</div>
          </header>
          ${secoes.map(({ s, id }) => renderSecao(s, id)).join("")}
          <nav class="prox-ant">
            ${ant ? `<a class="card" href="#/${g.id}/${ant.id}"><small>‹ Anterior</small>${esc(ant.titulo)}</a>` : "<span></span>"}
            ${prox ? `<a class="card" href="#/${g.id}/${prox.id}"><small>Próximo ›</small>${esc(prox.titulo)}</a>` : "<span></span>"}
          </nav>
        </article>
      </div>`;
    // links internos de seção não devem trocar a rota
    $$("[data-sec]", app).forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const alvo = document.getElementById(a.dataset.sec);
      if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    ligarFerramentas(app);
    if (q) destacar(q);
  }

  /* ---------- renderização das seções ---------- */
  const ROTULO_BOX = { diag: "🩺", trat: "💊", alerta: "⚠️", info: "ℹ️" };

  function renderSecao(s, id) {
    const h2 = s.titulo ? `<h2>${s.titulo}</h2>` : "";
    switch (s.t) {
      case "texto":
        return `<section class="card bloco" id="${id}">${h2}${s.html}</section>`;
      case "lista": {
        const tag = s.numerada ? "ol" : "ul";
        return `<section class="card bloco" id="${id}">${h2}<${tag}>${s.itens.map((x) => `<li>${x}</li>`).join("")}</${tag}></section>`;
      }
      case "box":
        return `<section class="callout ${s.v}" id="${id}"><h2><span aria-hidden="true">${ROTULO_BOX[s.v] || ""}</span>${s.titulo || ""}</h2>${s.html}</section>`;
      case "esquemas": return renderEsquemas(s, id);
      case "tabela": return renderTabela(s, id);
      case "fluxo": return renderFluxo(s, id);
      case "duas": return renderDuas(s, id);
      case "decisao": return renderDecisao(s, id);
      case "centor": return renderCentor(s, id);
      case "sepse": return renderSepse(s, id);
      case "calc": return renderCalcPed(s, id);
      case "ccr": return renderCcr(s, id);
      case "pqtu": return renderPqtu(s, id);
      case "desmame": return renderDesmame(s, id);
      case "gif": return renderGif(s, id);
      case "checklist": return renderChecklist(s, id);
      case "escore": return renderEscore(s, id);
      case "mapa": return renderMapa(s, id);
      case "linha": return renderLinha(s, id);
      case "titulos": return renderTitulos(s, id);
      case "raivaconduta": return renderRaivaConduta(s, id);
      case "raivasoro": return renderRaivaSoro(s, id);
      case "hivrn": return renderHivRn(s, id);
      case "hivazt": return renderHivAzt(s, id);
      case "tbdose": return renderTbDose(s, id);
      case "tbescore": return renderTbEscore(s, id);
      case "tb3hp": return renderTb3hp(s, id);
      case "hepapri": return renderHepApri(s, id);
      case "hepchild": return renderHepChild(s, id);
      case "hepint": return renderHepInt(s, id);
      case "hepnasc": return renderHepNasc(s, id);
      case "pacalc": return renderPaCalc(s, id);
      case "mrpa": return renderMrpa(s, id);
      case "glicdiag": return renderGlicDiag(s, id);
      case "pedrisco": return renderPeRisco(s, id);
      case "ecn": return renderEcn(s, id);
      case "pnig": return renderPnIg(s, id);
      case "pnpeso": return renderPnPeso(s, id);
      case "pndmg": return renderPnDmg(s, id);
      case "ccrast": return renderCcRast(s, id);
      case "cchpv": return renderCcHpv(s, id);
      case "ccbirads": return renderCcBirads(s, id);
      case "dggrupo": return renderDgGrupo(s, id);
      case "dghidra": return renderDgHidra(s, id);
      case "dglaco": return renderDgLaco(s, id);
      case "tbfag": return renderTbFag(s, id);
      case "tbtrn": return renderTbTrn(s, id);
      case "hipo": return renderHipo(s, id);
      case "insulina": return renderInsulina(s, id);
      case "fichas": return renderFichasSecao(s, id);
      case "links": return `<section class="card bloco" id="${id}">${s.titulo ? `<h2>${s.titulo}</h2>` : ""}${blocoLinks(s.itens, "Acesse na fonte oficial")}</section>`;
      default: return "";
    }
  }

  function vias(txt) {
    const v = [];
    if (/\bVO\b/.test(txt)) v.push("Via oral (VO)");
    if (/\bIM\b/.test(txt)) v.push("IM");
    if (/\bIV\b/.test(txt)) v.push("IV");
    if (/vaginal/i.test(txt)) v.push("Via vaginal");
    return v;
  }

  function renderEsquemas(s, id) {
    const cols = s.cols || ["Adulto", "Criança"];
    return `
      <section class="card esquemas" id="${id}">
        <div class="esq-cab"><p class="eyebrow">Esquemas terapêuticos</p><h2>${s.titulo}</h2></div>
        ${s.intro ? `<div class="esq-intro">${s.intro}</div>` : ""}
        ${s.grupos.map((gr) => `
          <div class="esq-grupo-cab"><small>Farmacoterapia</small><strong>${gr.nome}</strong></div>
          ${gr.itens.map((it) => {
            const valores = [it.a, it.c].slice(0, cols.length);
            return `
              <div class="farmaco">
                <div class="farmaco-nome"><h3>${it.f}</h3><span class="vias">${vias(textoPuro(it.a + " " + (it.c || ""))).map((v) => `<span class="via">${v}</span>`).join("")}</span></div>
                <div class="doses">
                  ${valores.map((val, k) => val === undefined ? "" : `<div class="dose ${/^(Não se aplica|-)$/.test(textoPuro(val)) ? "na" : ""}"><small>${cols[k]}</small><div>${val}</div></div>`).join("")}
                </div>
              </div>`;
          }).join("")}`).join("")}
        ${s.nota ? `<div class="esq-nota">${s.nota}</div>` : ""}
      </section>`;
  }

  function renderTabela(s, id) {
    const head = s.head;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        ${s.intro || ""}
        ${s.busca ? `<input class="filtro-tabela" type="search" placeholder="Filtrar medicamento…" data-filtro="${id}-t" aria-label="Filtrar tabela">` : ""}
        <div class="tabela-wrap">
          <table class="empilha" id="${id}-t">
            <thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
            <tbody>
              ${s.rows.map((r) => r[0] && r[0].grupo
                ? `<tr class="grupo"><td colspan="${head.length}">${r[0].grupo}</td></tr>`
                : `<tr>${r.map((c, k) => `<td data-label="${esc(textoPuro(head[k] || ""))}">${c}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
        ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
      </section>`;
  }

  const ROTULO_RAMO = { atb: "Sim", alerta: "Sim", "nao-atb": "Não", talvez: "Avaliar" };
  function ramo(r, rotulo) {
    return `<div class="ramo ${r.tipo}"><b>${rotulo}</b>${r.html}</div>`;
  }
  function renderFluxo(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="fluxo">
          ${s.passos.map((p, k) => {
            const ramos = [];
            if (p.sim) ramos.push(ramo(p.sim, p.nao ? "Sim" : ROTULO_RAMO[p.sim.tipo] || "Conduta"));
            if (p.nao) ramos.push(ramo(p.nao, "Não"));
            const ultimo = k === s.passos.length - 1;
            const continua = !ultimo && (!p.nao || !p.sim) ? (p.sim && !p.nao ? "Não" : "Sim") : "";
            return `
              <div class="passo">
                <h3>${p.pergunta}</h3>
                ${p.itens ? `<ul>${p.itens.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
                ${p.obs ? `<p class="nota">${p.obs}</p>` : ""}
                <div class="ramos ${ramos.length === 1 ? "unico" : ""}">${ramos.join("")}</div>
              </div>
              ${!ultimo ? `<div class="seta">${continua ? "Se " + continua.toLowerCase() : ""}</div>` : ""}`;
          }).join("")}
        </div>
        ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
      </section>`;
  }

  function renderDuas(s, id) {
    const lado = (l) => `<div class="ramo ${l.tipo}"><b>${l.rotulo}</b><ul>${l.passos.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ramos">${lado(s.a)}${lado(s.b)}</div>
        ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
      </section>`;
  }

  /* ---------- ferramentas interativas ---------- */
  function renderDecisao(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="decisao">
          <p class="muted" style="margin-top:0">Marque o que o paciente apresenta:</p>
          ${s.criterios.map((c) => `
            <h3 style="margin:10px 0 6px">${c.nome}</h3>
            <div class="checks">
              ${(c.itens.length ? c.itens : [c.nome]).map((x) => `<label class="check"><input type="checkbox">${x}</label>`).join("")}
            </div>`).join("")}
          <div class="ramos" style="margin-top:14px">
            <div class="ramo atb" data-lado="sim"><b>Sim — algum critério presente</b>${s.sim}</div>
            <div class="ramo nao-atb" data-lado="nao"><b>Não — nenhum critério</b>${s.nao}</div>
          </div>
        </div>
      </section>`;
  }

  const CENTOR = [
    ["Febre > 38°C", 1], ["Ausência de tosse", 1], ["Adenopatia cervical anterior", 1], ["Exsudato ou edema amigdaliano", 1]
  ];
  function renderCentor(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <p class="muted">Definir a conduta com base nos Critérios de Centor Modificado.</p>
        <div class="ferramenta" data-ferramenta="centor">
          <div class="checks">
            ${CENTOR.map(([r, p]) => `<label class="check"><input type="checkbox" value="${p}">${r}<span class="pts">+${p}</span></label>`).join("")}
          </div>
          <div class="radios" role="radiogroup" aria-label="Idade">
            <label><input type="radio" name="${id}-idade" value="1">Idade 3-14 anos (+1)</label>
            <label><input type="radio" name="${id}-idade" value="0" checked>Idade 15-44 anos (0)</label>
            <label><input type="radio" name="${id}-idade" value="-1">Idade ≥ 45 anos (-1)</label>
          </div>
          <div class="resultado" data-saida></div>
        </div>
        <table class="empilha" style="margin-top:14px">
          <thead><tr><th>Escore</th><th>Probabilidade de infecção estreptocócica</th><th>Conduta</th></tr></thead>
          <tbody>
            <tr><td data-label="Escore">0, 1 ou 2</td><td data-label="Probabilidade">≤ 1 ponto: baixa · 2-3 pontos: moderada</td><td data-label="Conduta">❌ Não precisa prescrever antimicrobiano. Tratamento com sintomático.</td></tr>
            <tr><td data-label="Escore">3</td><td data-label="Probabilidade">Moderada</td><td data-label="Conduta">❓ Considerar tratamento com antimicrobiano, caso paciente apresente outros sinais e sintomas sugestivos de infecção bacteriana.</td></tr>
            <tr><td data-label="Escore">≥ 4</td><td data-label="Probabilidade">Alta</td><td data-label="Conduta">❗ Tratamento com antimicrobiano e sintomáticos.</td></tr>
          </tbody>
        </table>
      </section>`;
  }

  function renderSepse(s, id) {
    const disf = ["Hipotensão: PAS < 90mmHg", "Alteração do nível de consciência", "SatO<sub>2</sub> < 90%, necessidade de O<sub>2</sub> ou dispneia importante", "Oligúria (diurese < 0,5 ml/kg/h)",
      "Lab.: creatinina > 2mg/dL", "Lab.: lactato acima do valor normal", "Lab.: plaquetas < 100.000", "Lab.: INR > 1,5", "Lab.: bilirrubinas > 2mg/dL"];
    const sirs = ["Febre (Tax > 37,5°C) ou hipotermia (temperatura central < 35°C)", "Taquicardia (FC > 90bpm)", "Taquipneia (FR > 20 irpm)", "Leucocitose (> 12.000/mm³) ou leucopenia (< 4.000/mm³)"];
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="sepse">
          <div class="colunas-2">
            <div><h3 style="margin:0 0 6px">Paciente apresenta UMA disfunção orgânica?</h3>
              <div class="checks">${disf.map((x) => `<label class="check"><input type="checkbox" data-tipo="disf">${x}</label>`).join("")}</div>
              <p class="nota">Exames laboratoriais: se disponível.</p></div>
            <div><h3 style="margin:0 0 6px">…OU pelo menos DOIS sinais de SIRS?</h3>
              <div class="checks">${sirs.map((x) => `<label class="check"><input type="checkbox" data-tipo="sirs">${x}</label>`).join("")}</div></div>
          </div>
          <h3 style="margin:14px 0 6px">Suspeita ou confirmação de infecção?</h3>
          <div class="radios">
            <label><input type="radio" name="${id}-inf" value="sim">Sim</label>
            <label><input type="radio" name="${id}-inf" value="nao">Não</label>
          </div>
          <div class="resultado" data-saida></div>
        </div>
      </section>`;
  }

  // Doses da tabela "Posologia em pediatria" (pág. 46). Só entram itens expressos em mg/kg/dia com divisão definida.
  const CALC_PED = [
    { f: "Amoxicilina", min: 50, max: 90, maxDose: 500, ops: [[3, "8/8h"]] },
    { f: "Amoxicilina-clavulanato (componente amoxicilina)", min: 50, max: 90, ops: [[3, "8/8h"]] },
    { f: "Azitromicina", min: 5, max: 12, maxDia: 500, ops: [[1, "1x/dia"]] },
    { f: "Cefalexina", min: 25, max: 100, maxDose: 1000, ops: [[4, "6/6h"]] },
    { f: "Claritromicina", min: 15, max: 15, maxDose: 500, ops: [[2, "12/12h"]] },
    { f: "Clindamicina", min: 30, max: 40, maxDia: 1800, ops: [[4, "6/6h"], [3, "8/8h"]] },
    { f: "Nitrofurantoína", min: 5, max: 7, ops: [[4, "6/6h"]] },
    { f: "Penicilina V", min: 25, max: 75, ops: [[4, "6/6h"], [3, "8/8h"]] },
    { f: "Sulfametoxazol-trimetoprim (dose do trimetoprim)", min: 6, max: 12, ops: [[2, "12/12h"]] }
  ];
  function renderCalcPed(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="ped">
          <div class="campos">
            <div class="campo"><label for="${id}-peso">Peso (kg)</label><input id="${id}-peso" type="number" min="1" max="150" step="0.1" inputmode="decimal" placeholder="ex.: 18"></div>
            <div class="campo" style="grid-column: span 2"><label for="${id}-f">Antimicrobiano</label>
              <select id="${id}-f">${CALC_PED.map((c, k) => `<option value="${k}">${c.f} — ${c.min === c.max ? c.min : c.min + "-" + c.max} mg/kg/dia</option>`).join("")}</select></div>
            <div class="campo"><label for="${id}-int">Intervalo</label><select id="${id}-int"></select></div>
          </div>
          <div class="resultado" data-saida>Informe o peso.</div>
          <p class="nota">Cálculo de apoio a partir da tabela do guia: dose diária = mg/kg/dia × peso, dividida pelo número de tomadas e limitada aos máximos indicados. Confira sempre a apresentação disponível e a indicação clínica.</p>
        </div>
      </section>`;
  }

  function renderCcr(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="ccr">
          <div class="campos">
            <div class="campo"><label for="${id}-idade">Idade (anos)</label><input id="${id}-idade" type="number" min="18" max="120" inputmode="numeric"></div>
            <div class="campo"><label for="${id}-peso">Peso (kg)</label><input id="${id}-peso" type="number" min="20" max="300" step="0.1" inputmode="decimal"></div>
            <div class="campo"><label for="${id}-cr">Creatinina (mg/dL)</label><input id="${id}-cr" type="number" min="0.1" max="20" step="0.01" inputmode="decimal"></div>
            <div class="campo"><label for="${id}-sexo">Sexo</label><select id="${id}-sexo"><option value="m">Masculino</option><option value="f">Feminino</option></select></div>
          </div>
          <div class="resultado" data-saida>Preencha os campos para estimar o clearance.</div>
          <p class="nota">Cockcroft-Gault: ClCr = [(140 − idade) × peso] ÷ (72 × creatinina), × 0,85 se feminino. Estimativa de apoio; não substitui avaliação clínica. A calculadora não faz parte do guia original.</p>
        </div>
      </section>`;
  }

  /* ---------- ferramentas do guia de hanseníase (PCDT 2022) ---------- */
  function renderPqtu(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="pqtu">
          <div class="campos">
            <div class="campo"><label for="${id}-peso">Peso (kg)</label><input id="${id}-peso" type="number" min="1" max="250" step="0.1" inputmode="decimal" placeholder="ex.: 22"></div>
            <div class="campo"><label for="${id}-cl">Classificação operacional</label><select id="${id}-cl"><option value="MB">Multibacilar (MB) — 12 doses</option><option value="PB">Paucibacilar (PB) — 6 doses</option></select></div>
          </div>
          <div class="resultado" data-saida>Informe o peso.</div>
          <p class="nota">Conforme o Quadro 1 do PCDT: acima de 50 kg → PQT-U Adulto; de 30 a 50 kg → PQT-U Infantil; abaixo de 30 kg → doses por mg/kg (adaptação da PQT-U Infantil). Alta: PB com 6 doses em até 9 meses; MB com 12 doses em até 18 meses.</p>
        </div>
      </section>`;
  }

  function renderDesmame(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="desmame">
          <div class="campos">
            <div class="campo"><label for="${id}-peso">Peso (kg)</label><input id="${id}-peso" type="number" min="5" max="250" step="0.1" inputmode="decimal" placeholder="ex.: 60"></div>
            <div class="campo"><label for="${id}-ini">Data de início (opcional)</label><input id="${id}-ini" type="date"></div>
          </div>
          <div class="resultado" data-saida>Informe o peso.</div>
          <div data-tabela></div>
          <p class="nota">Esquema do PCDT para reações hansênicas: prednisona 1 mg/kg/dia, reduzindo em torno de 10 mg a cada 15 dias; a partir de 20 mg/dia, reduzir 5 mg a cada 15 dias; 5 mg/dia por 15 dias e depois 5 mg em dias alternados por mais 15 dias. Dose inicial arredondada para múltiplo de 5 mg (comprimidos de 5 e 20 mg). O PCDT orienta manter a corticoterapia, em média, por <b>no mínimo seis meses</b>: ajuste o ritmo da redução conforme a resposta clínica e a função neural (ANS). Iniciar com profilaxia de estrongiloidíase (albendazol 400 mg/dia por 3 dias ou ivermectina 200 mcg/kg dose única). Ferramenta de apoio — não substitui a avaliação clínica.</p>
        </div>
      </section>`;
  }

  const GIF_PARTES = [["Olho direito", "Olho esquerdo"], ["Mão direita", "Mão esquerda"], ["Pé direito", "Pé esquerdo"]];
  function renderGif(s, id) {
    let n = 0;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="gif">
          <div class="campos">
            ${GIF_PARTES.flat().map((parte) => { const k = n++; return `<div class="campo"><label for="${id}-g${k}">${parte}</label><select id="${id}-g${k}"><option value="0">Grau 0</option><option value="1">Grau 1</option><option value="2">Grau 2</option></select></div>`; }).join("")}
          </div>
          <div class="resultado" data-saida></div>
          <p class="nota">GIF do paciente = maior grau encontrado. OMP = soma dos graus dos dois olhos, das duas mãos e dos dois pés (0 a 12). Critérios de cada grau: ver <a href="#/hanseniase/ans-gif">ANS e grau de incapacidade</a>. Graus 1 e 2 só são atribuídos à hanseníase quando excluídas outras causas.</p>
        </div>
      </section>`;
  }

  /* ---------- fichas de notificação e formulários para baixar ---------- */
  const nomeArquivo = (f) => f.arquivo.split("/").pop();
  function cartaoFicha(f, g) {
    return `
      <div class="ficha">
        <span class="ficha-ico ${f.tipo === "Word" ? "word" : ""}" aria-hidden="true">${f.tipo === "Word" ? "DOC" : "PDF"}</span>
        <div class="ficha-txt">
          <strong>${esc(f.titulo)}</strong>
          <small>${esc(f.desc || "")}</small>
          <small class="muted">${esc(f.origem || "")}${f.tamanho ? " · " + esc(f.tipo) + ", " + esc(f.tamanho) : ""}${g ? " · " + esc(g.titulo) : ""}</small>
        </div>
        <div class="ficha-acoes">
          <a class="btn primario" href="${f.arquivo}" download="${nomeArquivo(f)}">Baixar</a>
          ${f.tipo === "PDF" ? `<a class="btn" href="${f.arquivo}" target="_blank" rel="noopener">Abrir</a>` : ""}
        </div>
      </div>`;
  }
  function blocoLinks(links, titulo = "Se o arquivo não abrir, acesse direto na fonte oficial") {
    if (!links || !links.length) return "";
    return `
      <div class="links-oficiais">
        <p class="eyebrow" style="margin:0 0 6px">${esc(titulo)}</p>
        ${links.map((l) => `
          <a class="link-oficial" href="${l.url}" target="_blank" rel="noopener">
            <span aria-hidden="true">↗</span>
            <span><strong>${esc(l.titulo)}</strong>${l.desc ? `<small>${esc(l.desc)}</small>` : ""}<small class="muted">${esc(new URL(l.url).hostname)} · precisa de internet</small></span>
          </a>`).join("")}
      </div>`;
  }
  function blocoPreencher(g) {
    return g && g.preencher ? blocoLinks([].concat(g.preencher), "Preencher a notificação on-line") : "";
  }
  function renderFichasSecao(s, id) {
    const g = guia(s.guia);
    const lista = ((g && g.fichas) || []).filter((f) => !s.so || s.so.includes(nomeArquivo(f)));
    if (!lista.length) return "";
    return `
      <section class="card bloco" id="${id}">
        <h2>${s.titulo || (s.so ? "Para baixar e imprimir" : "Fichas e documentos para baixar")}</h2>
        ${s.so ? "" : blocoPreencher(g)}
        <div class="fichas">${lista.map((f) => cartaoFicha(f)).join("")}</div>
        <p class="nota">Ficam salvas no celular para uso offline. No celular: “Baixar” guarda o arquivo; “Abrir” mostra o PDF para imprimir ou compartilhar.</p>
        ${s.so ? "" : blocoLinks(g.links)}
      </section>`;
  }
  function blocoFichasGuia(g) {
    if (!g.fichas || !g.fichas.length) return "";
    return `
      <section class="card bloco fichas-guia" id="fichas">
        <div class="secao-grupo-cab" style="margin:0 0 8px"><div><p class="eyebrow">${esc(g.notificacao || "Formulários")}</p><h2 style="margin:0">Fichas e formulários para baixar</h2></div><span class="contador">${g.fichas.length} ${g.fichas.length > 1 ? "arquivos" : "arquivo"}</span></div>
        ${blocoPreencher(g)}
        <div class="fichas">${g.fichas.map((f) => cartaoFicha(f)).join("")}</div>
        ${blocoLinks(g.links)}
      </section>`;
  }
  function renderPaginaFichas() {
    const com = GUIAS.filter((g) => g.fichas && g.fichas.length);
    app.innerHTML = `
      <section class="card hero" style="grid-template-columns:1fr">
        <div>
          <p class="eyebrow">Notificação e formulários</p>
          <h1>Fichas para baixar</h1>
          <p>Fichas de notificação, investigação e formulários dos guias, prontas para imprimir ou preencher. Ficam disponíveis <b>sem internet</b> depois do primeiro acesso. Abaixo de cada guia há links para as fontes oficiais, caso algum arquivo não abra.</p>
          ${blocoLinks([{ titulo: "Portal Sinan — fichas de todas as doenças e agravos", desc: "Fichas oficiais de notificação/investigação do Sinan e instruções de preenchimento.", url: "https://portalsinan.saude.gov.br/doencas-e-agravos" }, { titulo: "e-SUS Sinan — notificar on-line", desc: "Sistema oficial do Ministério da Saúde (login gov.br).", url: "https://esussinan.saude.gov.br/login" }], "Fontes oficiais gerais")}
        </div>
      </section>
      ${com.map((g) => `
        <section class="secao-grupo">
          <div class="secao-grupo-cab"><div><p class="eyebrow">${esc(g.notificacao || "Formulários")}</p><h2><a href="#/${g.id}" style="color:inherit;text-decoration:none">${esc(g.titulo)}</a></h2></div><span class="contador">${g.fichas.length} ${g.fichas.length > 1 ? "arquivos" : "arquivo"}</span></div>
          <div class="card bloco">${blocoPreencher(g)}<div class="fichas">${g.fichas.map((f) => cartaoFicha(f)).join("")}</div>${blocoLinks(g.links)}</div>
        </section>`).join("")}`;
  }

  /* ---------- ferramentas do guia de insulinoterapia ---------- */
  function renderChecklist(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="checklist">
          <div class="checks">
            ${s.itens.map(([t, q]) => `<label class="check"><input type="checkbox"><span><b>${t}</b><br><small>${q}</small></span></label>`).join("")}
          </div>
          <div class="resultado" data-saida></div>
        </div>
      </section>`;
  }

  function renderEscore(s, id) {
    let n = 0;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="escore" data-faixas="${esc(JSON.stringify(s.faixas))}">
          ${s.dimensoes.map((d) => `
            <h3 style="margin:12px 0 6px">${d.nome}</h3>
            <div class="checks">
              ${d.itens.map((q) => `<label class="check"><input type="checkbox"><span><b>${++n}.</b> ${q}</span><span class="pts">Sim = 1</span></label>`).join("")}
            </div>`).join("")}
          <div class="resultado" data-saida></div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  /* ---------- mapa de conduta rápida (infográfico em etapas) ---------- */
  function renderMapa(s, id) {
    const ramoM = (r) => `<div class="ramo ${r.tipo}"><b>${r.rotulo}</b>${r.html}</div>`;
    return `
      <section class="card bloco mapa-sec" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        ${s.intro ? `<p class="muted">${s.intro}</p>` : ""}
        <ol class="mapa">
          ${s.etapas.map((e, k) => `
            <li class="etapa c-${e.cor || "info"}">
              <span class="no" aria-hidden="true">${e.no || k + 1}</span>
              <div class="corpo">
                ${e.tag ? `<span class="tag">${e.tag}</span>` : ""}
                <h3>${e.titulo}</h3>
                ${e.itens ? `<ul>${e.itens.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
                ${e.ramos ? `<div class="ramos ${e.ramos.length === 1 ? "unico" : ""}">${e.ramos.map(ramoM).join("")}</div>` : ""}
              </div>
            </li>`).join("")}
        </ol>
        ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
      </section>`;
  }

  function renderLinha(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        ${s.intro ? `<p class="muted">${s.intro}</p>` : ""}
        <ol class="linha">
          ${s.marcos.map((m) => `<li class="${m.destaque ? "destaque" : ""}"><b>${m.quando}</b><span>${m.oque}</span></li>`).join("")}
        </ol>
        ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
      </section>`;
  }

  const TITULOS = ["NR", "1:1", "1:2", "1:4", "1:8", "1:16", "1:32", "1:64", "1:128", "1:256", "1:512", "1:1024", "1:2048"];
  function renderTitulos(s, id) {
    const sel = (k, rot, def) => `<div class="campo"><label for="${id}-${k}">${rot}</label><select id="${id}-${k}" data-k="${k}">${TITULOS.map((t, i) => `<option value="${i - 1}" ${t === def ? "selected" : ""}>${t === "NR" ? "Não reagente" : t === "1:1" ? "1:1 (amostra pura)" : t}</option>`).join("")}</select></div>`;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="titulos">
          <div class="radios" role="radiogroup" aria-label="Situação">
            <label><input type="radio" name="${id}-modo" value="mon" checked>Monitoramento pós-tratamento</label>
            <label><input type="radio" name="${id}-modo" value="rn">Recém-nascido × mãe (no parto)</label>
          </div>
          <div data-modo="mon">
            <div class="campos">
              ${sel("a", "Título no diagnóstico / início do tratamento", "1:32")}
              ${sel("b", "Título atual", "1:8")}
              <div class="campo"><label for="${id}-m">Meses desde o tratamento</label><input id="${id}-m" data-k="m" type="number" min="0" max="36" step="1" inputmode="numeric" value="3"></div>
              <div class="campo"><label for="${id}-e">Estágio tratado</label><select id="${id}-e" data-k="e"><option value="6">Sífilis recente (até 1 ano)</option><option value="12">Sífilis tardia / duração ignorada</option></select></div>
            </div>
          </div>
          <div data-modo="rn" hidden>
            <div class="campos">
              ${sel("mae", "Título da mãe (parto)", "1:4")}
              ${sel("rn", "Título do RN (sangue periférico)", "1:4")}
              <div class="campo"><label for="${id}-t">Tratamento materno</label><select id="${id}-t" data-k="t"><option value="ok">Adequado (documentado)</option><option value="nao">Não tratada / não adequado</option></select></div>
            </div>
          </div>
          <div class="resultado" data-saida></div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderRaivaConduta(s, id) {
    const sel = (k, rot, ops) => `<div class="campo"><label for="${id}-${k}">${rot}</label><select id="${id}-${k}" data-k="${k}">${ops.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></div>`;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="raivaconduta">
          <div class="campos" style="grid-template-columns:1fr">
            ${sel("an", "Animal agressor", [["caoobs", "Cão ou gato observável, sem sinais de raiva"], ["caonao", "Cão ou gato NÃO observável, com sinais, morto ou desaparecido"], ["prod", "Mamífero de produção (bovino, equino, caprino, ovino, suíno, búfalo)"], ["silv", "Mamífero silvestre (macaco, sagui, raposa, quati, capivara…), mesmo domiciliado"], ["morc", "Morcego"], ["roed", "Rato, camundongo, hamster, porquinho-da-índia ou coelho"]])}
            ${sel("ex", "Tipo de exposição", [["leve", "Leve: superficial no tronco ou membros (exceto mãos e pés)"], ["grave", "Grave: mucosa, cabeça, mãos, pés, profunda, múltipla ou extensa"], ["ind", "Contato indireto: tocar, alimentar, lambedura em pele íntegra"]])}
            ${sel("hist", "Vacina antirrábica anterior (comprovada)", [["nunca", "Nunca, só 1 dose, ou sem comprovação"], ["prep", "PrEP completa (2 doses), em qualquer tempo"], ["pepc", "PEP completa há menos de 90 dias"], ["pepi", "PEP incompleta (2 ou mais doses) há menos de 90 dias"], ["pep90", "PEP com 2 ou mais doses há 90 dias ou mais"]])}
          </div>
          <div class="radios"><label><input type="checkbox" data-k="imuno">Imunocomprometido (doença ou medicamento)</label></div>
          <div class="resultado" data-saida></div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderRaivaSoro(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="raivasoro">
          <div class="campos">
            <div class="campo"><label for="${id}-peso">Peso (kg)</label><input id="${id}-peso" data-k="peso" type="number" min="1" max="250" step="0.1" inputmode="decimal" placeholder="ex.: 70"></div>
            <div class="campo"><label for="${id}-prod">Imunobiológico</label><select id="${id}-prod" data-k="prod"><option value="sar">SAR (soro heterólogo) · 40 UI/kg · 200 UI/mL</option><option value="ighar">IGHAR (imunoglobulina humana) · 20 UI/kg · 150 UI/mL</option></select></div>
            <div class="campo"><label for="${id}-idade">Faixa etária (volume máximo IM)</label><select id="${id}-idade" data-k="idade"><option value="adulto">Adulto</option><option value="adol">Adolescente</option><option value="6a14">6 a 14 anos</option><option value="3a6">3 a 6 anos</option><option value="lact">Lactente</option></select></div>
            <div class="campo"><label for="${id}-d0">Data da 1ª dose da vacina (dia 0)</label><input id="${id}-d0" data-k="d0" type="date"></div>
          </div>
          <div class="resultado" data-saida="dose">Informe o peso.</div>
          <div class="resultado" data-saida="datas">Informe a data da 1ª dose para ver o calendário.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderHivRn(s, id) {
    const crit = [
      ["semprenatal", "Pré-natal não realizado"],
      ["semtarv", "TARV não usada na gestação"],
      ["tardia", "TARV iniciada na 2ª metade da gestação"],
      ["intraparto", "ARV somente no intraparto, ou profilaxia do parto indicada e não feita"],
      ["aguda", "Infecção materna aguda pelo HIV na gestação ou no aleitamento"],
      ["cvdet", "CV ≥ 50 cópias/mL no 3º trimestre (ou &lt; 50 não documentada a partir da 28ª semana)"],
      ["cvdesc", "CV materna desconhecida"],
      ["diagparto", "Diagnóstico materno no momento do parto"],
      ["adesao", "Falha de adesão à TARV na gestação"]
    ];
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="hivrn">
          <p style="margin:0 0 6px"><b>1. Marque tudo o que se aplica à mãe</b> (nenhum item = baixo risco)</p>
          <div class="checks">
            ${crit.map(([k, t]) => `<label class="check"><input type="checkbox" data-c="${k}"><span>${t}</span></label>`).join("")}
          </div>
          <p style="margin:12px 0 6px"><b>2. Dados do recém-nascido</b></p>
          <div class="campos">
            <div class="campo"><label for="${id}-ig">Idade gestacional ao nascer (semanas)</label><input id="${id}-ig" data-k="ig" type="number" min="22" max="44" step="0.1" inputmode="decimal" placeholder="ex.: 38"></div>
            <div class="campo"><label for="${id}-peso">Peso (kg)</label><input id="${id}-peso" data-k="peso" type="number" min="0.3" max="6" step="0.01" inputmode="decimal" placeholder="ex.: 3,1"></div>
          </div>
          <div class="resultado" data-saida>Informe a idade gestacional e o peso.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderHivAzt(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="hivazt">
          <div class="campos">
            <div class="campo"><label for="${id}-peso">Peso da parturiente (kg)</label><input id="${id}-peso" data-k="peso" type="number" min="30" max="200" step="0.1" inputmode="decimal" placeholder="ex.: 70"></div>
          </div>
          <div class="resultado" data-saida>Informe o peso.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderTbDose(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="tbdose">
          <div class="campos">
            <div class="campo"><label for="${id}-idade">Idade</label><select id="${id}-idade" data-k="idade"><option value="adulto">10 anos ou mais</option><option value="crianca">Menos de 10 anos</option></select></div>
            <div class="campo"><label for="${id}-peso">Peso (kg)</label><input id="${id}-peso" data-k="peso" type="number" min="1" max="250" step="0.1" inputmode="decimal" placeholder="ex.: 58"></div>
            <div class="campo"><label for="${id}-forma">Forma clínica</label><select id="${id}-forma" data-k="forma"><option value="comum">Pulmonar e demais formas</option><option value="meningo">Meningoencefálica ou osteoarticular</option></select></div>
          </div>
          <div class="resultado" data-saida>Informe o peso.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderTbEscore(s, id) {
    const g = [
      ["clin", "Quadro clínico", [["15", "Febre ou tosse, adinamia, expectoração, emagrecimento, sudorese por ≥ 2 semanas (+15)"], ["0", "Assintomático ou sintomas há menos de 2 semanas (0)"], ["-10", "Infecção respiratória que melhorou com antibiótico para germes comuns ou sem antibiótico (−10)"]]],
      ["rx", "Radiografia de tórax", [["15", "Adenomegalia hilar ou padrão miliar e/ou condensação/infiltrado ≥ 2 semanas inalterado, ou piorando sem melhora com antibiótico (+15)"], ["5", "Condensação ou infiltrado de qualquer tipo há menos de 2 semanas (+5)"], ["-5", "Radiografia normal (−5)"]]],
      ["cont", "Contato com adulto com TB", [["10", "Próximo, nos últimos 2 anos (+10)"], ["0", "Ocasional ou negativo (0)"]]],
      ["pt", "Prova tuberculínica", [["10", "PT ≥ 10 mm (+10)"], ["5", "PT de 5 a 9 mm (+5)"], ["0", "PT &lt; 5 mm (0)"]]],
      ["nut", "Estado nutricional", [["5", "Desnutrição grave — peso &lt; percentil 10 (+5)"], ["0", "Peso ≥ percentil 10 (0)"]]]
    ];
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="tbescore">
          ${g.map(([k, t, ops]) => `<p style="margin:10px 0 4px"><b>${t}</b></p><div class="checks">${ops.map(([v, l]) => `<label class="check"><input type="radio" name="${id}-${k}" data-g="${k}" value="${v}"><span>${l}</span></label>`).join("")}</div>`).join("")}
          <div class="resultado" data-saida>Marque uma opção em cada critério.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderTb3hp(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="tb3hp">
          <div class="campos">
            <div class="campo"><label for="${id}-idade">Idade (anos)</label><input id="${id}-idade" data-k="idade" type="number" min="0" max="120" step="1" inputmode="numeric" placeholder="ex.: 34"></div>
            <div class="campo"><label for="${id}-peso">Peso (kg)</label><input id="${id}-peso" data-k="peso" type="number" min="1" max="250" step="0.1" inputmode="decimal" placeholder="ex.: 62"></div>
            <div class="campo"><label for="${id}-data">Data da 1ª dose</label><input id="${id}-data" data-k="data" type="date"></div>
          </div>
          <div class="resultado" data-saida="dose">Informe idade e peso.</div>
          <div class="resultado" data-saida="datas">Informe a data da 1ª dose para ver o calendário do 3HP.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderHepApri(s, id) {
    const campo = (k, rot, ph) => `<div class="campo"><label for="${id}-${k}">${rot}</label><input id="${id}-${k}" data-k="${k}" type="number" min="0" step="any" inputmode="decimal" placeholder="${ph}"></div>`;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="hepapri">
          <div class="campos">
            ${campo("ast", "AST/TGO (U/L)", "ex.: 48")}
            ${campo("lsn", "Limite superior da AST (U/L)", "ex.: 40")}
            ${campo("plaq", "Plaquetas (mil/mm³)", "ex.: 210")}
            ${campo("alt", "ALT/TGP (U/L) — FIB-4", "ex.: 55")}
            ${campo("idade", "Idade (anos) — FIB-4", "ex.: 52")}
          </div>
          <div class="resultado" data-saida="apri">Informe AST, limite superior da AST e plaquetas para o APRI.</div>
          <div class="resultado" data-saida="fib4">Some ALT e idade para o FIB-4.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderHepChild(s, id) {
    const g = [
      ["bil", "Bilirrubina total (mg/dL)", [["1", "&lt; 2,0 (1)"], ["2", "2,0 a 3,0 (2)"], ["3", "&gt; 3,0 (3)"]]],
      ["alb", "Albumina (g/dL)", [["1", "&gt; 3,5 (1)"], ["2", "2,8 a 3,5 (2)"], ["3", "&lt; 2,8 (3)"]]],
      ["asc", "Ascite", [["1", "Ausente (1)"], ["2", "Leve (2)"], ["3", "Moderada (3)"]]],
      ["enc", "Encefalopatia", [["1", "Ausente (1)"], ["2", "Leve (2)"], ["3", "Moderada (3)"]]],
      ["tp", "Tempo de protrombina acima do controle OU RNI", [["1", "0–4 s ou RNI &lt; 1,7 (1)"], ["2", "4–6 s ou RNI 1,7–2,3 (2)"], ["3", "&gt; 6 s ou RNI &gt; 2,3 (3)"]]]
    ];
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="hepchild">
          ${g.map(([k, t, ops]) => `<p style="margin:10px 0 4px"><b>${t}</b></p><div class="checks">${ops.map(([v, l]) => `<label class="check"><input type="radio" name="${id}-${k}" data-g="${k}" value="${v}"><span>${l}</span></label>`).join("")}</div>`).join("")}
          <div class="resultado" data-saida>Marque uma opção em cada critério.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderHepInt(s, id) {
    const r = (k, v, l) => `<label class="check"><input type="radio" name="${id}-${k}" data-g="${k}" value="${v}"><span>${l}</span></label>`;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="hepint">
          <div class="campos">
            <div class="campo"><label for="${id}-dias">Dias seguidos sem tomar</label><input id="${id}-dias" data-k="dias" type="number" min="1" max="400" step="1" inputmode="numeric" placeholder="ex.: 10"></div>
          </div>
          <p style="margin:10px 0 4px"><b>Antes de parar, já tinha completado 1 mês de tratamento?</b></p>
          <div class="checks">${r("mes", "sim", "Sim, 1 mês ou mais")}${r("mes", "nao", "Não, menos de 1 mês")}</div>
          <div class="resultado" data-saida>Informe os dias sem tomar e se já tinha 1 mês de tratamento.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  function renderHepNasc(s, id) {
    const r = (v, l) => `<label class="check"><input type="radio" name="${id}-mae" data-g="mae" value="${v}"><span>${l}</span></label>`;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="hepnasc">
          <div class="campos">
            <div class="campo"><label for="${id}-data">Data do nascimento</label><input id="${id}-data" data-k="data" type="date"></div>
            <div class="campo"><label for="${id}-hora">Hora do nascimento</label><input id="${id}-hora" data-k="hora" type="time"></div>
          </div>
          <p style="margin:10px 0 4px"><b>HBsAg da mãe</b></p>
          <div class="checks">${r("r", "Reagente")}${r("nr", "Não reagente")}${r("d", "Desconhecido")}</div>
          <div class="resultado" data-saida="rn">Informe a data e a hora do nascimento e o HBsAg da mãe.</div>
          <div class="resultado" data-saida="seg">O calendário da criança aparece aqui.</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }

  /* ---------- Hipertensão e Diabetes ---------- */
  function hdCampo(id, k, rot, ph, extra) {
    return `<div class="campo"><label for="${id}-${k}">${rot}</label><input id="${id}-${k}" data-k="${k}" type="number" min="0" step="any" inputmode="decimal" placeholder="${ph}"${extra || ""}></div>`;
  }
  function hdCheck(k, rot) { return `<label class="check"><input type="checkbox" data-k="${k}"><span>${rot}</span></label>`; }
  function hdSecao(s, id, ferr, corpo, msg) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="${ferr}">
          ${corpo}
          <div class="resultado" data-saida>${msg}</div>
          ${s.nota ? `<p class="nota">${s.nota}</p>` : ""}
        </div>
      </section>`;
  }
  function renderPaCalc(s, id) {
    const r = (v, l, chk) => `<label class="check"><input type="radio" name="${id}-sit" data-g="sit" value="${v}"${chk ? " checked" : ""}><span>${l}</span></label>`;
    return hdSecao(s, id, "pacalc", `
      <div class="campos">${hdCampo(id, "pas", "PAS (mmHg)", "ex.: 152")}${hdCampo(id, "pad", "PAD (mmHg)", "ex.: 94")}${hdCampo(id, "idade", "Idade (anos)", "ex.: 58")}</div>
      <p style="margin:10px 0 4px"><b>Situação</b></p>
      <div class="checks">${r("rastreio", "Sem diagnóstico (rastreamento)", true)}${r("trat", "Hipertenso em tratamento")}${r("gest", "Gestante")}</div>
      <p style="margin:10px 0 4px"><b>Marque se houver</b></p>
      <div class="checks">${hdCheck("lesao", "Sinal de lesão aguda: dor no peito, falta de ar, déficit neurológico, confusão, convulsão, alteração visual, cefaleia intensa, dor torácica/dorsal intensa")}${hdCheck("dcv", "Doença cardiovascular ou lesão de órgão-alvo já conhecida")}${hdCheck("fr", "Fator de risco cardiovascular (DM, tabagismo, dislipidemia, obesidade, DRC, história familiar)")}${hdCheck("fragil", "Idoso frágil")}${hdCheck("ig20", "Gestante com 20 semanas ou mais")}</div>`,
      "Informe PAS e PAD.");
  }
  function renderMrpa(s, id) {
    return hdSecao(s, id, "mrpa", `
      <div class="campo"><label for="${id}-l">Uma medida por linha (PAS/PAD ou PAS x PAD)</label>
      <textarea id="${id}-l" data-k="linhas" rows="7" style="width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink)" placeholder="138/86&#10;132 x 84&#10;141/88"></textarea></div>`,
      "Digite as medidas anotadas pela pessoa.");
  }
  function renderGlicDiag(s, id) {
    return hdSecao(s, id, "glicdiag", `
      <div class="campos">${hdCampo(id, "jejum", "Glicemia de jejum (mg/dL)", "ex.: 132")}${hdCampo(id, "a1c", "HbA1c (%)", "ex.: 6,8")}${hdCampo(id, "acaso", "Glicemia ao acaso (mg/dL)", "ex.: 230")}${hdCampo(id, "t1", "TTGO 1 hora (mg/dL)", "ex.: 190")}${hdCampo(id, "t2", "TTGO 2 horas (mg/dL)", "ex.: 160")}</div>
      <div class="checks">${hdCheck("sint", "Sintomas clássicos (poliúria, polidipsia, perda de peso sem intenção)")}${hdCheck("fr3", "3 ou mais fatores de risco para DM2")}</div>`,
      "Informe pelo menos um exame.");
  }
  function renderPeRisco(s, id) {
    return hdSecao(s, id, "pedrisco", `
      <div class="checks">${hdCheck("psp", "<b>PSP</b> — perda da sensibilidade protetora")}${hdCheck("dap", "<b>DAP</b> — doença arterial periférica")}${hdCheck("def", "<b>Deformidade</b> do pé")}${hdCheck("ulc", "Úlcera prévia no pé")}${hdCheck("amp", "Amputação de membro inferior (menor ou maior)")}${hdCheck("drt", "Doença renal em estágio terminal")}</div>`,
      "Marque os achados do exame dos pés (nenhum marcado = categoria 0).");
  }
  function renderEcn(s, id) {
    const linha = (k, t, ops) => `<tr><td>${t}</td>${["d", "e"].map((l) => `<td><select data-k="${k}-${l}" aria-label="${textoPuro(t)} — ${l === "d" ? "direita" : "esquerda"}">${ops.map(([v, o]) => `<option value="${v}">${o}</option>`).join("")}</select></td>`).join("")}</tr>`;
    const sens = [["0", "Preservada (0)"], ["1", "Alterada (1)"]];
    return hdSecao(s, id, "ecn", `
      <div class="tabela-wrap"><table><thead><tr><th>Teste</th><th>Direita</th><th>Esquerda</th></tr></thead><tbody>
        ${linha("vib", "Vibratória (128 Hz)", sens)}${linha("ter", "Térmica", sens)}${linha("dor", "Dor superficial", sens)}
        ${linha("aq", "Reflexo aquileu", [["0", "Normal (0)"], ["1", "Presente com reforço (1)"], ["2", "Ausente (2)"]])}
      </tbody></table></div>
      <p class="nota">⚠️ No Quadro 13 do PCDT, “dor superficial” aparece como “Ausente: 0 / Presente: 1”, ao contrário dos outros itens e do NDS original. Aqui pontua 1 quando a sensibilidade dolorosa está <b>alterada</b>.</p>`,
      "Escore 0 de 10 — neuropatia ausente.");
  }


  /* ---------- Pré-natal: IG/DPP, ganho de peso, diabetes gestacional ---------- */
  function pnData(id, k, rot) {
    return `<div class="campo"><label for="${id}-${k}">${rot}</label><input id="${id}-${k}" data-k="${k}" type="date"></div>`;
  }
  function renderPnIg(s, id) {
    return hdSecao(s, id, "pnig", `
      <div class="campos">${pnData(id, "hoje", "Data da consulta")}${pnData(id, "dum", "DUM (1º dia da última menstruação)")}</div>
      <p style="margin:10px 0 4px"><b>Ou pela ultrassonografia</b> (de preferência a mais precoce)</p>
      <div class="campos">${pnData(id, "usg", "Data do exame")}${hdCampo(id, "usem", "IG no exame — semanas", "ex.: 9")}${hdCampo(id, "udia", "e dias", "ex.: 3")}</div>`,
      "Informe a DUM ou a data e a IG da ultrassonografia.");
  }
  function renderPnPeso(s, id) {
    return hdSecao(s, id, "pnpeso", `
      <div class="campos">${hdCampo(id, "alt", "Altura (cm)", "ex.: 160")}${hdCampo(id, "pre", "Peso antes da gestação (kg)", "ex.: 62")}${hdCampo(id, "atual", "Peso hoje (kg)", "ex.: 68")}${hdCampo(id, "ig", "IG hoje (semanas)", "ex.: 24")}</div>`,
      "Informe altura e peso pré-gestacional.");
  }
  function renderPnDmg(s, id) {
    return hdSecao(s, id, "pndmg", `
      <p style="margin:0 0 4px"><b>Glicemia de jejum</b> (1ª consulta, antes de 20 semanas)</p>
      <div class="campos">${hdCampo(id, "gj", "Jejum (mg/dL)", "ex.: 88")}</div>
      <p style="margin:10px 0 4px"><b>TOTG 75 g</b> (24–28 semanas)</p>
      <div class="campos">${hdCampo(id, "t0", "Jejum (mg/dL)", "ex.: 85")}${hdCampo(id, "t1", "1 hora", "ex.: 170")}${hdCampo(id, "t2", "2 horas", "ex.: 140")}</div>`,
      "Informe a glicemia de jejum ou o TOTG.");
  }


  /* ---------- Rastreamento colo do útero e mama ---------- */
  function ccSel(id, k, rot, ops) {
    return `<div class="campo"><label for="${id}-${k}">${rot}</label><select id="${id}-${k}" data-k="${k}">${ops.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></div>`;
  }
  function renderCcRast(s, id) {
    return hdSecao(s, id, "ccrast", `
      <div class="campos">${hdCampo(id, "idade", "Idade (anos)", "ex.: 45")}
      ${ccSel(id, "hpv", "Último DNA-HPV", [["nunca", "Nunca fez / não sabe"], ["neg", "Negativo"], ["pos", "Positivo (em seguimento)"]])}
      ${hdCampo(id, "anos", "Há quantos anos foi?", "ex.: 3")}</div>
      <p style="margin:10px 0 4px"><b>Marque se houver</b></p>
      <div class="checks">${hdCheck("colo", "Tem colo do útero")}${hdCheck("sex", "Já teve atividade sexual")}${hdCheck("hiv", "HIV/aids ou imunossupressão")}${hdCheck("nic", "Já tratou NIC 2, NIC 3 ou AIS")}${hdCheck("mamas", "Tem mamas (não fez mastectomia bilateral)")}${hdCheck("sint", "Tem sinal ou sintoma (nódulo, sangramento, colo alterado…)")}</div>`,
      "Informe a idade.");
  }
  function renderCcHpv(s, id) {
    return hdSecao(s, id, "cchpv", `
      <div class="campos">${ccSel(id, "res", "Resultado do DNA-HPV", [["", "Selecione"], ["neg", "Não detectado"], ["1618", "HPV 16 e/ou 18 detectado"], ["outros", "Outros tipos oncogênicos (não 16/18)"], ["inv", "Inválido / inconclusivo"]])}
      ${ccSel(id, "cit", "Citologia reflexa (se outros tipos)", [["", "Ainda sem resultado"], ["neg", "Negativa (sem atipias)"], ["alt", "Alterada (ASC-US, ASC-H, AGC, AOI, LSIL, HSIL, carcinoma, AIS)"], ["ins", "Insatisfatória"]])}
      ${ccSel(id, "seg", "Momento", [["1", "1º teste (rotina)"], ["12", "Repetição de 12 meses"], ["24", "Repetição de 24 meses"]])}</div>
      <div class="checks">${hdCheck("hiv", "HIV/aids ou imunossupressão")}${hdCheck("acesso", "Difícil acesso / risco de perder o seguimento")}${hdCheck("auto", "Amostra por autocoleta")}</div>`,
      "Selecione o resultado do DNA-HPV.");
  }
  function renderCcBirads(s, id) {
    return hdSecao(s, id, "ccbirads", `
      <div class="campos">${ccSel(id, "cat", "Categoria BI-RADS®", [["", "Selecione"], ["0", "0 — incompleta"], ["1", "1 — negativo"], ["2", "2 — benigno"], ["3", "3 — provavelmente benigno"], ["4", "4 — suspeito"], ["5", "5 — altamente suspeito"], ["6", "6 — câncer comprovado"]])}
      ${hdCampo(id, "idade", "Idade (anos)", "ex.: 56")}</div>`,
      "Selecione a categoria do laudo.");
  }

  /* ---------- Dengue: grupo de risco, hidratação, prova do laço ---------- */
  function renderDgGrupo(s, id) {
    return hdSecao(s, id, "dggrupo", `
      <p style="margin:0 0 4px"><b>Sinais de gravidade</b></p>
      <div class="checks">${hdCheck("choque", "Choque: taquicardia, extremidades frias, pulso fraco, enchimento capilar &gt; 2 s, PA convergente (≤ 20 mmHg), oligúria, hipotensão")}${hdCheck("resp", "Desconforto respiratório")}${hdCheck("sgrave", "Sangramento grave (hematêmese, melena, metrorragia volumosa, SNC)")}${hdCheck("orgao", "Comprometimento grave de órgão (consciência alterada, miocardite, AST/ALT &gt; 1.000)")}</div>
      <p style="margin:10px 0 4px"><b>Sinais de alarme</b></p>
      <div class="checks">${hdCheck("abd", "Dor abdominal intensa e contínua")}${hdCheck("vom", "Vômitos persistentes")}${hdCheck("liq", "Acúmulo de líquidos (ascite, derrame pleural ou pericárdico)")}${hdCheck("post", "Hipotensão postural ou lipotimia")}${hdCheck("hep", "Hepatomegalia &gt; 2 cm")}${hdCheck("muc", "Sangramento de mucosa")}${hdCheck("let", "Letargia ou irritabilidade")}${hdCheck("ht", "Hematócrito em aumento progressivo")}</div>
      <p style="margin:10px 0 4px"><b>Sem alarme: marque se houver</b></p>
      <div class="checks">${hdCheck("pele", "Petéquias ou outro sangramento de pele, ou prova do laço positiva")}${hdCheck("esp", "Condição especial: &lt; 2 anos, gestante, &gt; 65 anos")}${hdCheck("comorb", "Comorbidade: HAS/DCV grave, DM, DPOC, asma, obesidade, doença hematológica, DRC, doença ácido-péptica, hepatopatia, autoimune")}${hdCheck("social", "Risco social (mora só, longe, sem como voltar ou se hidratar)")}</div>`,
      "Nenhum item marcado = <b>grupo A</b>.");
  }
  function renderDgHidra(s, id) {
    return hdSecao(s, id, "dghidra", `
      <div class="campos">${hdCampo(id, "peso", "Peso (kg)", "ex.: 70")}
      ${ccSel(id, "fx", "Idade", [["ad", "Adulto ou ≥ 13 anos"], ["cr", "Criança (&lt; 13 anos)"]])}
      ${ccSel(id, "gr", "Grupo", [["ab", "A ou B (via oral)"], ["c", "C (sinal de alarme)"], ["d", "D (grave)"]])}</div>`,
      "Informe o peso.");
  }
  function renderDgLaco(s, id) {
    return hdSecao(s, id, "dglaco", `
      <div class="campos">${hdCampo(id, "pas", "PAS (mmHg)", "ex.: 120")}${hdCampo(id, "pad", "PAD (mmHg)", "ex.: 80")}
      ${ccSel(id, "fx", "Idade", [["ad", "Adulto"], ["cr", "Criança"]])}${hdCampo(id, "pet", "Petéquias contadas (quadrado de 2,5 cm)", "ex.: 12")}</div>`,
      "Informe PAS e PAD.");
  }

  /* ---------- Tabagismo: Fagerström e tratamento ---------- */
  function renderTbFag(s, id) {
    const sn = [["", "Selecione"], ["1", "Sim"], ["0", "Não"]];
    return hdSecao(s, id, "tbfag", `
      <div class="campos">
      ${ccSel(id, "q1", "1. Quanto tempo após acordar fuma o 1º cigarro?", [["", "Selecione"], ["3", "Nos primeiros 5 minutos"], ["2", "De 6 a 30 minutos"], ["1", "De 31 a 60 minutos"], ["0", "Mais de 60 minutos"]])}
      ${ccSel(id, "q2", "2. Acha difícil não fumar em lugares proibidos?", sn)}
      ${ccSel(id, "q3", "3. Qual cigarro do dia traz mais satisfação?", [["", "Selecione"], ["1", "O 1º da manhã"], ["0", "Os outros"]])}
      ${ccSel(id, "q4", "4. Quantos cigarros fuma por dia?", [["", "Selecione"], ["0", "10 ou menos"], ["1", "11 a 20"], ["2", "21 a 30"], ["3", "31 ou mais"]])}
      ${ccSel(id, "q5", "5. Fuma mais frequentemente pela manhã?", sn)}
      ${ccSel(id, "q6", "6. Fuma mesmo doente, quando precisa ficar acamado?", sn)}</div>`,
      "Responda as 6 perguntas.");
  }
  function renderTbTrn(s, id) {
    return hdSecao(s, id, "tbtrn", `
      <div class="campos">${hdCampo(id, "cig", "Cigarros por dia", "ex.: 20")}
      ${ccSel(id, "prim", "1º cigarro após acordar", [["", "Selecione"], ["30", "Até 30 minutos"], ["60", "De 31 a 60 minutos"], ["mais", "Mais de 60 minutos"]])}
      ${hdCampo(id, "fag", "Fagerström (0–10, se tiver)", "ex.: 6")}</div>
      <p style="margin:10px 0 4px"><b>Marque se houver</b></p>
      <div class="checks">${hdCheck("semabst", "Não sente sintomas de abstinência quando fica sem fumar")}${hdCheck("dific", "Mais de 20 cigarros/dia, com dificuldade para reduzir, e motivado a parar")}${hdCheck("recusa", "Prefere não usar medicamento (após orientação)")}${hdCheck("gest", "Gestante ou amamentando")}${hdCheck("menor", "Menor de 18 anos")}</div>
      <p style="margin:10px 0 4px"><b>Contraindicações</b></p>
      <div class="checks">${hdCheck("iam", "IAM nos últimos 15 dias")}${hdCheck("card", "Arritmia grave (fibrilação atrial), angina instável ou doença vascular periférica")}${hdCheck("ulc", "Úlcera péptica")}${hdCheck("pele", "Doença de pele (para o adesivo)")}${hdCheck("boca", "Lesão na boca, prótese dentária móvel, problema de ATM ou edema de corda vocal")}${hdCheck("conv", "Epilepsia, convulsão (inclusive febril na infância), tumor do SNC, TCE ou EEG alterado")}${hdCheck("imao", "Usa IMAO ou parou há menos de 15 dias")}${hdCheck("psiq", "Transtorno psiquiátrico (depressão, esquizofrenia…)")}${hdCheck("idoso", "Mais de 65 anos, doença renal ou hepática crônica")}</div>`,
      "Informe quantos cigarros fuma por dia.");
  }

  function renderHipo(s, id) {
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="hipo">
          <div class="campos">
            <div class="campo"><label for="${id}-peso">Peso da criança (kg)</label><input id="${id}-peso" type="number" min="1" max="80" step="0.1" inputmode="decimal" placeholder="ex.: 20"></div>
          </div>
          <div class="resultado" data-saida>Informe o peso.</div>
          <p class="nota">Criança consciente e capaz de engolir com segurança: <b>0,3 g de carboidrato de rápida absorção por kg</b>. Reavaliar a glicemia em 15 minutos; se ainda &lt; 70 mg/dL, repetir a mesma quantidade e checar de novo após 15 minutos. Se houver hiperglicemia excessiva depois da correção, a equipe reavalia a quantidade para os próximos episódios.</p>
        </div>
      </section>`;
  }

  function renderInsulina(s, id) {
    const campo = (k, rot, ph, extra = "") => `<div class="campo"><label for="${id}-${k}">${rot}</label><input id="${id}-${k}" data-k="${k}" type="number" min="0" step="0.1" inputmode="decimal" placeholder="${ph}" ${extra}></div>`;
    return `
      <section class="card bloco" id="${id}">
        ${s.titulo ? `<h2>${s.titulo}</h2>` : ""}
        <div class="ferramenta" data-ferramenta="insulina">
          <h3 style="margin:0 0 6px">1. Início de NPH no DM2 (antes de dormir)</h3>
          <div class="campos">${campo("peso", "Peso (kg)", "ex.: 80")}</div>
          <div class="resultado" data-saida="inicio">Informe o peso.</div>

          <h3 style="margin:16px 0 6px">2. Dividir a NPH em duas doses</h3>
          <div class="campos">${campo("noturna", "Dose noturna atual de NPH (UI)", "ex.: 30")}</div>
          <div class="resultado" data-saida="divisao">Informe a dose noturna.</div>

          <h3 style="margin:16px 0 6px">3. Trocar NPH por glargina</h3>
          <div class="campos">
            ${campo("nphTotal", "Dose total diária de NPH (UI)", "ex.: 40")}
            <div class="campo"><label for="${id}-vezes">NPH aplicada</label><select id="${id}-vezes" data-k="vezes"><option value="1">1 vez ao dia</option><option value="2">2 ou mais vezes ao dia</option></select></div>
          </div>
          <div class="resultado" data-saida="glargina">Informe a dose de NPH.</div>

          <h3 style="margin:16px 0 6px">4. Fator de correção (quem usa bolus)</h3>
          <div class="campos">
            ${campo("dtdi", "Dose total diária de insulina (UI) — opcional", "ex.: 60")}
            ${campo("glic", "Glicemia antes da refeição (mg/dL)", "ex.: 250")}
            ${campo("alvo", "Valor máximo do objetivo (mg/dL)", "ex.: 130")}
          </div>
          <div class="resultado" data-saida="fc">Informe a glicemia e o objetivo.</div>
          <p class="nota">Fontes: PCDT do DM2 (2026) e Nota Técnica Conjunta nº 169/2026, conforme os cadernos do Ministério da Saúde/CONASEMS. Ferramenta de apoio: a prescrição, a titulação e o fator de correção são individualizados pelo prescritor, ensinados pela equipe e sempre acompanhados de plano para hipoglicemia.</p>
        </div>
      </section>`;
  }

  const fmt = (n) => (Math.round(n * 10) / 10).toLocaleString("pt-BR");

  function ligarFerramentas(raiz) {
    $$('[data-ferramenta="decisao"]', raiz).forEach((el) => {
      const upd = () => {
        const algum = $$("input:checked", el).length > 0;
        const sim = $('[data-lado="sim"]', el), nao = $('[data-lado="nao"]', el);
        sim.style.opacity = algum ? 1 : 0.45; nao.style.opacity = algum ? 0.45 : 1;
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="centor"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        let pts = $$('input[type="checkbox"]:checked', el).reduce((a, i) => a + +i.value, 0);
        pts += +($('input[type="radio"]:checked', el) || { value: 0 }).value;
        let cls, txt;
        if (pts <= 2) { cls = "baixo"; txt = "❌ Não precisa prescrever antimicrobiano. Tratamento com sintomático."; }
        else if (pts === 3) { cls = "medio"; txt = "❓ Considerar tratamento com antimicrobiano, caso paciente apresente outros sinais e sintomas sugestivos de infecção bacteriana."; }
        else { cls = "alto"; txt = "❗ Tratamento com antimicrobiano e sintomáticos."; }
        const prob = pts <= 1 ? "baixa" : pts <= 3 ? "moderada" : "alta";
        out.className = "resultado " + cls;
        out.innerHTML = `<span class="grande">${pts} ${Math.abs(pts) === 1 ? "ponto" : "pontos"}</span> · probabilidade ${prob} de infecção estreptocócica<br>${txt}`;
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="sepse"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const d = $$('[data-tipo="disf"]:checked', el).length;
        const s = $$('[data-tipo="sirs"]:checked', el).length;
        const inf = ($('input[type="radio"]:checked', el) || {}).value;
        const crit = d >= 1 || s >= 2;
        if (!crit) { out.className = "resultado"; out.innerHTML = `Critérios: ${d} disfunção(ões) orgânica(s), ${s} sinal(is) de SIRS. <b>Sem critérios → NÃO É SEPSE.</b> Reavalie se o quadro mudar.`; return; }
        if (!inf) { out.className = "resultado medio"; out.innerHTML = "Critérios presentes. Responda: há <b>suspeita ou confirmação de infecção</b>?"; return; }
        if (inf === "nao") { out.className = "resultado baixo"; out.innerHTML = "Sem suspeita de infecção → <b>NÃO É SEPSE</b>."; return; }
        out.className = "resultado alto";
        out.innerHTML = '<span class="grande">SEPSE ou CHOQUE SÉPTICO</span><br>Siga a conduta abaixo: antibioticoterapia conforme o foco provável, reposição volêmica precoce quando indicada e encaminhamento para UPA ou hospital.';
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="ped"]', raiz).forEach((el) => {
      const [peso] = $$("input", el);
      const [sf, si] = $$("select", el);
      const out = $("[data-saida]", el);
      const preencherInt = () => {
        const c = CALC_PED[+sf.value];
        si.innerHTML = c.ops.map(([n, r], k) => `<option value="${k}">${r} (${n}x/dia)</option>`).join("");
      };
      const upd = () => {
        const c = CALC_PED[+sf.value];
        const [n, rot] = c.ops[+si.value || 0];
        const p = parseFloat(String(peso.value).replace(",", "."));
        if (!(p > 0)) { out.className = "resultado"; out.textContent = "Informe o peso."; return; }
        let dMin = c.min * p, dMax = c.max * p;
        const avisos = [];
        if (c.maxDia) { if (dMax > c.maxDia) avisos.push(`máx. ${fmt(c.maxDia)} mg/dia`); dMin = Math.min(dMin, c.maxDia); dMax = Math.min(dMax, c.maxDia); }
        let tMin = dMin / n, tMax = dMax / n;
        if (c.maxDose) { if (tMax > c.maxDose) avisos.push(`máx. ${fmt(c.maxDose)} mg/dose`); tMin = Math.min(tMin, c.maxDose); tMax = Math.min(tMax, c.maxDose); }
        const faixa = (a, b) => (Math.abs(a - b) < 0.05 ? fmt(a) : `${fmt(a)} a ${fmt(b)}`);
        out.className = "resultado";
        out.innerHTML = `<b>${c.f}</b> · ${fmt(p)} kg<br>` +
          `<span class="grande">${faixa(tMin, tMax)} mg</span> por dose, de ${rot}<br>` +
          `<small>Total diário: ${faixa(tMin * n, tMax * n)} mg/dia (${c.min === c.max ? c.min : c.min + "-" + c.max} mg/kg/dia)${avisos.length ? " — limitado: " + avisos.join(", ") : ""}</small>`;
      };
      sf.addEventListener("change", () => { preencherInt(); upd(); });
      si.addEventListener("change", upd);
      peso.addEventListener("input", upd);
      preencherInt(); upd();
    });

    $$('[data-ferramenta="ccr"]', raiz).forEach((el) => {
      const [idade, peso, cr] = $$("input", el);
      const sexo = $("select", el);
      const out = $("[data-saida]", el);
      const num = (i) => parseFloat(String(i.value).replace(",", "."));
      const upd = () => {
        const a = num(idade), p = num(peso), c = num(cr);
        if (!(a > 0 && p > 0 && c > 0)) { out.className = "resultado"; out.textContent = "Preencha os campos para estimar o clearance."; return; }
        let v = ((140 - a) * p) / (72 * c);
        if (sexo.value === "f") v *= 0.85;
        const cls = v >= 60 ? "baixo" : v >= 30 ? "medio" : "alto";
        out.className = "resultado " + cls;
        out.innerHTML = `<span class="grande">${fmt(v)} mL/min</span><br>Use a faixa correspondente na coluna “Insuficiência renal” da tabela abaixo (ex.: 30-50, 10-30, &lt;10).`;
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="pqtu"]', raiz).forEach((el) => {
      const peso = $("input", el), cl = $("select", el), out = $("[data-saida]", el);
      const upd = () => {
        const p = parseFloat(String(peso.value).replace(",", "."));
        const doses = cl.value === "MB" ? "12 doses mensais (MB) em até 18 meses" : "6 doses mensais (PB) em até 9 meses";
        if (!(p > 0)) { out.className = "resultado"; out.textContent = "Informe o peso."; return; }
        out.className = "resultado";
        if (p > 50) {
          out.innerHTML = `<span class="grande">PQT-U Adulto</span> · ${fmt(p)} kg · ${doses}<br>` +
            `<b>Dose mensal supervisionada:</b> rifampicina 600 mg + clofazimina 300 mg + dapsona 100 mg<br>` +
            `<b>Dose diária autoadministrada:</b> clofazimina 50 mg diariamente + dapsona 100 mg diariamente`;
        } else if (p >= 30) {
          out.innerHTML = `<span class="grande">PQT-U Infantil</span> · ${fmt(p)} kg · ${doses}<br>` +
            `<b>Dose mensal supervisionada:</b> rifampicina 450 mg + clofazimina 150 mg + dapsona 50 mg<br>` +
            `<b>Dose diária autoadministrada:</b> clofazimina 50 mg em dias alternados + dapsona 50 mg diariamente`;
        } else {
          const rif = 10 * p, cloM = 6 * p, dapM = 2 * p, cloD = 1 * p, dapD = 2 * p;
          out.innerHTML = `<span class="grande">Adaptação da PQT-U Infantil (&lt; 30 kg)</span> · ${fmt(p)} kg · ${doses}<br>` +
            `<b>Dose mensal supervisionada:</b> rifampicina ${fmt(rif)} mg (10 mg/kg = ${fmt(rif / 20)} mL da suspensão 20 mg/mL) + clofazimina ${fmt(cloM)} mg (6 mg/kg) + dapsona ${fmt(dapM)} mg (2 mg/kg)<br>` +
            `<b>Dose diária autoadministrada:</b> clofazimina ${fmt(cloD)} mg/dia (1 mg/kg/dia) + dapsona ${fmt(dapD)} mg/dia (2 mg/kg/dia)<br>` +
            `<small>Clofazimina diária: total semanal de ${fmt(cloD * 7)} mg — como só há cápsulas de 50 e 100 mg, dividir a dose semanal em 2 ou 3 tomadas (ex. do PCDT: 15 kg → 105 mg/semana → 50 mg duas vezes por semana).</small>`;
        }
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="desmame"]', raiz).forEach((el) => {
      const [peso, ini] = $$("input", el), out = $("[data-saida]", el), tab = $("[data-tabela]", el);
      const dataBr = (d) => d.toLocaleDateString("pt-BR", { timeZone: "UTC" });
      const upd = () => {
        const p = parseFloat(String(peso.value).replace(",", "."));
        if (!(p > 0)) { out.className = "resultado"; out.textContent = "Informe o peso."; tab.innerHTML = ""; return; }
        let dose = Math.max(5, Math.round(p / 5) * 5);
        const etapas = [];
        while (dose > 20) { etapas.push(dose); dose = Math.max(20, dose - 10); }
        while (dose > 5) { etapas.push(dose); dose -= 5; }
        etapas.push(5);
        const linhas = etapas.map((d) => [`${d} mg/dia`]);
        linhas.push(["5 mg em dias alternados"]);
        const base = ini.value ? new Date(ini.value + "T00:00:00Z") : null;
        const rows = linhas.map(([txt], k) => {
          const de = k * 15 + 1, ate = (k + 1) * 15;
          let periodo = `Dias ${de} a ${ate}`;
          if (base) { const a = new Date(base.getTime() + (de - 1) * 864e5), b = new Date(base.getTime() + (ate - 1) * 864e5); periodo += ` (${dataBr(a)} a ${dataBr(b)})`; }
          return `<tr><td data-label="Período">${periodo}</td><td data-label="Prednisona">${txt}</td></tr>`;
        }).join("");
        const total = linhas.length * 15;
        out.className = "resultado";
        out.innerHTML = `<span class="grande">Início: ${etapas[0]} mg/dia</span> (1 mg/kg/dia · ${fmt(p)} kg)<br>Cronograma-base de ${total} dias (${linhas.length} etapas de 15 dias). Mantenha, em média, no mínimo 6 meses, ajustando conforme a resposta.`;
        tab.innerHTML = `<div class="tabela-wrap"><table class="empilha"><thead><tr><th>Período</th><th>Prednisona</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="gif"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const v = $$("select", el).map((x) => +x.value);
        const gif = Math.max(...v), omp = v.reduce((a, b) => a + b, 0);
        out.className = "resultado " + (gif === 0 ? "baixo" : gif === 1 ? "medio" : "alto");
        out.innerHTML = `<span class="grande">GIF ${gif}</span> · escore OMP = ${omp}` + (gif === 2 ? "<br>Grau 2 no diagnóstico indica detecção tardia." : "");
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="checklist"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el), cx = $$("input", el);
      const upd = () => {
        const n = cx.filter((c) => c.checked).length;
        out.className = "resultado " + (n === cx.length ? "baixo" : n >= cx.length / 2 ? "medio" : "alto");
        out.innerHTML = `<span class="grande">${n} de ${cx.length}</span> componentes organizados` + (n < cx.length ? "<br>Leve os itens desmarcados para a próxima reunião de equipe." : "<br>Fluxo organizado: mapear, pactuar, registrar, acompanhar e reavaliar.");
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="escore"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el), cx = $$("input", el), faixas = JSON.parse(el.dataset.faixas);
      const upd = () => {
        const n = cx.filter((c) => c.checked).length;
        const f = faixas.find((x) => n <= x.ate) || faixas[faixas.length - 1];
        out.className = "resultado " + f.classe;
        out.innerHTML = `<span class="grande">${n} de ${cx.length} pontos</span> ${f.rotulo}<br>${f.texto}`;
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="titulos"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const val = (k) => { const i = $(`[data-k="${k}"]`, el); return i ? Number(i.value) : NaN; };
      const nome = (i) => TITULOS[i + 1];
      const dil = (n) => n + (n === 1 ? " diluição" : " diluições");
      const upd = () => {
        const modo = ($("input[type=radio]:checked", el) || {}).value || "mon";
        $$("[data-modo]", el).forEach((d) => { d.hidden = d.dataset.modo !== modo; });
        let classe = "medio", txt = "";
        if (modo === "mon") {
          const a = val("a"), b = val("b"), m = val("m"), lim = val("e");
          if (b < 0) { classe = "baixo"; txt = `<span class="grande">Não reagente</span> sororreversão: resposta imunológica adequada.<br>Manter o seguimento até completar 12 meses (gestante: mensal até o parto; depois 3, 6, 9 e 12 meses).`; }
          else if (a < 0) { classe = "alto"; txt = `<span class="grande">Passou a reagente</span> (antes não reagente, agora ${nome(b)}).<br>Investigar nova exposição (reinfecção) e seguir o fluxo de diagnóstico; tratar pessoa e parcerias.`; }
          else {
            const d = a - b;
            if (d <= -2) { classe = "alto"; txt = `<span class="grande">Subiu ${dil(-d)}</span> (${nome(a)} → ${nome(b)})<br><b>Critério de retratamento</b> (reinfecção/reativação). Investigar reexposição e tratamento incompleto; retratar a pessoa e as parcerias. Se tratamento completo sem nova exposição, ou se PVHIV: punção lombar para investigar neurossífilis.`; }
            else if (d >= 2) { classe = "baixo"; txt = `<span class="grande">Caiu ${dil(d)}</span> (${nome(a)} → ${nome(b)})<br><b>Resposta imunológica adequada.</b> Continuar o monitoramento até 12 meses para afastar aumento. Títulos baixos que persistem após a queda, sem nova exposição, = cicatriz sorológica (não é falha).`; }
            else if (m >= lim) { classe = "alto"; txt = `<span class="grande">Sem queda de 2 diluições em ${m} meses</span> (${nome(a)} → ${nome(b)})<br><b>Critério de retratamento</b> (limite: ${lim} meses para sífilis ${lim === 6 ? "recente" : "tardia"}). Avaliar reexposição, adesão e parcerias; retratar conforme o caso; investigar neurossífilis se não houve nova exposição (sempre em PVHIV).`; }
            else { classe = "medio"; txt = `<span class="grande">Variação de ${dil(Math.abs(d))}</span> (${nome(a)} → ${nome(b)})<br>Ainda dentro do prazo (${lim} meses) para a queda de 2 diluições. Variação de 1 diluição pode ser só diferença de leitura: interpretar com cautela. Manter o monitoramento (trimestral; gestante mensal) e observar aumento ≥ 2 diluições ou sinais clínicos.`; }
          }
        } else {
          const ma = val("mae"), rn = val("rn"), t = $(`[data-k="t"]`, el).value;
          const acima = rn >= 0 && (ma < 0 ? rn + 1 : rn - ma);
          if (t === "nao") { classe = "alto"; txt = `<span class="grande">Sífilis congênita</span> (mãe não tratada ou tratamento não adequado)<br>Notificar. RN: hemograma, glicemia, RX de ossos longos e líquor (celularidade, proteínas, VDRL). Conduta pelo fluxograma da maternidade (Figura 9), independentemente do título.`; }
          else if (acima >= 2) { classe = "alto"; txt = `<span class="grande">RN ${dil(acima)} acima da mãe</span> (${nome(ma)} × ${nome(rn)})<br><b>Sífilis congênita</b>: notificar e conduzir como criança de mãe não adequadamente tratada (Figura 9).`; }
          else { classe = "baixo"; txt = `<span class="grande">${rn < 0 ? "RN não reagente" : "RN até 1 diluição acima"}</span> (${nome(ma)} × ${nome(rn)})<br>Mãe adequadamente tratada: se o <b>exame físico for normal</b> → criança exposta, sem tratamento imediato; seguimento na APS com teste não treponêmico em 1, 3, 6, 12 e 18 meses. Exame físico alterado: se TNT não reagente, avaliar STORCH; se reagente, notificar SC. Título igual ou menor <b>não exclui</b> sífilis congênita.`; }
        }
        out.className = "resultado " + classe;
        out.innerHTML = txt;
      };
      el.addEventListener("change", upd); el.addEventListener("input", upd); upd();
    });

    $$('[data-ferramenta="raivaconduta"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const v = (k) => $(`[data-k="${k}"]`, el).value;
      const VAC = "<b>vacina nos dias 0, 3, 7 e 14</b> (ID ou IM)";
      const SORO = "<b>soro</b> (SAR 40 UI/kg ou IGHAR 20 UI/kg) no dia 0, infiltrando a lesão";
      const upd = () => {
        const an = v("an"), ex = v("ex"), hist = v("hist"), imuno = $('[data-k="imuno"]', el).checked;
        let base, classe, txt, extra = [];
        // 1) conduta do quadro oficial (pessoa não vacinada)
        if (an === "roed") base = "nada";
        else if (ex === "ind") base = an === "morc" ? "vs" : "nada";
        else if (an === "caoobs") base = "obs";
        else if (an === "silv" || an === "morc" || ex === "grave") base = "vs";
        else base = "v";
        if (an === "roed") extra.push("Roedores urbanos ou de criação e coelhos são de baixo risco (NT 134/2022). Outros roedores silvestres (capivara, por exemplo) entram como silvestres.");
        if (an === "morc" && ex === "ind") extra.push("<b>Divergência:</b> o cartaz MS 2022 indica vacina + soro no contato indireto com morcego; o Quadro 3 da NT 8/2022 indica não fazer profilaxia. O app segue o cartaz e a NT 35/2026 (morcego, independentemente do tipo de lesão).");
        if (an === "prod") extra.push("Animal de produção: confirme se houve contato direto (por exemplo, mão na boca do animal ao tentar “desengasgá-lo”).");
        // 2) ajuste pelo histórico vacinal
        const previo = hist !== "nunca";
        const reexp = { prep: "Vacina nos <b>dias 0 e 3</b>, <b>sem soro</b> (PrEP completa).", pepc: "<b>Não indicar profilaxia</b>: PEP completa há menos de 90 dias. Sem soro.", pepi: "Aplicar só as <b>doses que faltam</b> do esquema anterior. Sem soro.", pep90: "Vacina nos <b>dias 0 e 3</b>, <b>sem soro</b> (≥ 2 doses de PEP há 90 dias ou mais)." };
        if (base === "nada") { classe = "baixo"; txt = `<span class="grande">Não indicar profilaxia</span><br>Lavar com água e sabão. Notificar o atendimento.`; }
        else if (base === "obs") {
          classe = "baixo";
          const se = previo ? reexp[hist] : ex === "grave" ? `${VAC} + ${SORO}` : VAC;
          txt = `<span class="grande">Não iniciar: observar o animal por 10 dias</span><br>Lavar com água e sabão e notificar. Vivo e saudável no 10º dia → encerrar o caso.<br>Se o animal <b>morrer, desaparecer ou tiver sinais de raiva</b>: ${se}`;
          if (ex === "grave") extra.push("NT 35/2026: cão de domicílio ou comunitário, saudável e observável não precisa de soro nem de vacina, mesmo em acidente grave.");
        } else if (previo) { classe = hist === "pepc" ? "baixo" : "medio"; txt = `<span class="grande">Reexposição</span><br>Lavar com água e sabão e notificar. ${reexp[hist]}`; extra.push("Vale só com comprovação (caderneta ou SI-PNI). Sem comprovação → marque “Nunca”. Quem tem esquema completo não recebe soro, mesmo em exposição grave por morcego (NT 35/2026)."); }
        else if (base === "v") { classe = "medio"; txt = `<span class="grande">Vacina</span><br>Lavar com água e sabão, ${VAC} e notificar. Sem soro (exposição leve).`; }
        else { classe = "alto"; txt = `<span class="grande">Vacina + soro</span><br>Lavar com água e sabão, ${VAC} + ${SORO}; o restante IM no músculo mais próximo. Soro até o 7º dia após a 1ª dose, no máximo. Notificar.`; }
        if (imuno && base !== "nada") { classe = "alto"; extra.unshift("<b>Imunocomprometido:</b> avaliação individual com a referência (NT 8/2022). Preferir via IM; sorologia a partir do 14º dia após a última dose. NT 35/2026: é a exceção à regra do “soro uma vez na vida”, ou seja, recebe soro e vacina quando a exposição indicar, e o imunocomprometido grave pode precisar de soro mesmo com vacinação anterior. Acompanhamento médico indispensável."); }
        out.className = "resultado " + classe;
        out.innerHTML = txt + (extra.length ? `<ul style="margin:8px 0 0;padding-left:18px">${extra.map((x) => `<li>${x}</li>`).join("")}</ul>` : "");
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="raivasoro"]', raiz).forEach((el) => {
      const outD = $('[data-saida="dose"]', el), outT = $('[data-saida="datas"]', el);
      const v = (k) => $(`[data-k="${k}"]`, el).value;
      const MAXIM = { adulto: "deltoide 1,0 mL (até 2 mL) · ventroglúteo, dorsoglúteo ou vasto lateral 4,0 mL (até 5 mL)", adol: "deltoide 1,0 mL · ventroglúteo/dorsoglúteo 2,0–2,5 mL · vasto lateral 1,5–2,0 mL", "6a14": "deltoide 0,5 mL · ventroglúteo/dorsoglúteo 1,5–2,0 mL · vasto lateral 1,5 mL", "3a6": "ventroglúteo 1,5 mL · dorsoglúteo 1,0 mL · vasto lateral 1,5 mL (deltoide não)", lact: "somente vasto lateral, 1,0 mL" };
      const dataBR = (d) => d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
      const upd = () => {
        const p = parseFloat(String(v("peso")).replace(",", "."));
        if (!(p > 0)) { outD.className = "resultado"; outD.textContent = "Informe o peso."; }
        else {
          const sar = v("prod") === "sar", uikg = sar ? 40 : 20, conc = sar ? 200 : 150;
          const ui = p * uikg, ml = ui / conc;
          const frascos = sar ? `<br>Frascos de SAR de 5 mL (1.000 UI): até <b>${Math.ceil(ml / 5 - 1e-9)}</b> — abra um de cada vez e só abra o próximo se faltar volume para infiltrar a ferida.` : `<br>Confira o volume do frasco de IGHAR disponível; abra um de cada vez.`;
          outD.className = "resultado medio";
          outD.innerHTML = `<span class="grande">${fmt(ui)} UI = ${fmt(ml)} mL de ${sar ? "SAR" : "IGHAR"}</span><br>${fmt(p)} kg × ${uikg} UI/kg ÷ ${conc} UI/mL. Não exceder esta dose.${frascos}<br>Infiltrar o máximo na(s) lesão(ões). Volume máximo IM por músculo nesta idade: ${MAXIM[v("idade")]}. Nunca no mesmo local da vacina.`;
        }
        const d0 = v("d0");
        if (!d0) { outT.className = "resultado"; outT.textContent = "Informe a data da 1ª dose para ver o calendário."; return; }
        const base = new Date(d0 + "T00:00:00Z");
        const dia = (n) => { const d = new Date(base); d.setUTCDate(d.getUTCDate() + n); return dataBR(d); };
        outT.className = "resultado baixo";
        outT.innerHTML = `<span class="grande">Calendário da PEP</span><br><b>Dia 0:</b> ${dia(0)} (1ª dose + soro, se indicado)<br><b>Dia 3:</b> ${dia(3)}<br><b>Dia 7:</b> ${dia(7)} — último dia para o soro<br><b>Dia 14:</b> ${dia(14)} (esquema concluído)<br><small>Reexposição com esquema completo: só dia 0 e dia 3 (${dia(3)}). Se faltar, aplicar no dia em que voltar e manter os intervalos seguintes.</small>`;
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="hivrn"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const num = (k) => parseFloat(String($(`[data-k="${k}"]`, el).value).replace(",", "."));
      const f2 = (n) => (Math.round(n * 100) / 100).toLocaleString("pt-BR");
      const dose = (nome, mgkg, peso, freq) => `<b>${nome}</b>: ${f2(mgkg)} mg/kg = <b>${f2(mgkg * peso)} mg</b> (${f2(mgkg * peso / 10)} mL se 10 mg/mL) ${freq}`;
      const upd = () => {
        const marcados = $$("input[data-c]:checked", el).map((c) => c.closest("label").textContent.trim());
        const alto = marcados.length > 0;
        const ig = num("ig"), p = num("peso");
        if (!(ig > 0) || !(p > 0)) { out.className = "resultado"; out.textContent = "Informe a idade gestacional e o peso."; return; }
        let azt;
        if (ig >= 35) azt = dose("Zidovudina (AZT) VO", 4, p, "de 12/12 h por 4 semanas");
        else if (ig >= 30) azt = dose("Zidovudina (AZT) VO", 2, p, "de 12/12 h por 14 dias") + `<br>→ a partir do 15º dia: ${f2(3 * p)} mg (3 mg/kg; ${f2(0.3 * p)} mL) de 12/12 h até completar 4 semanas`;
        else azt = dose("Zidovudina (AZT) VO", 2, p, "de 12/12 h por 4 semanas");
        const linhas = [azt];
        let esquema, alerta = "";
        if (!alto) esquema = "AZT isolado";
        else if (ig >= 37 && p >= 2) {
          esquema = "AZT + 3TC + RAL (preferencial)";
          linhas.push(dose("Lamivudina (3TC) VO", 2, p, "de 12/12 h por 4 semanas"));
          linhas.push(`<b>Raltegravir (RAL) granulado</b>: 1ª semana ${f2(1.5 * p)} mg (1,5 mg/kg) <b>1×/dia</b>; da 2ª à 4ª semana ${f2(3 * p)} mg (3 mg/kg) de 12/12 h <small>(recalcular pelo peso atual na 2ª semana)</small>`);
          alerta = "Alternativa ao RAL: nevirapina " + f2(6 * p) + " mg (6 mg/kg) de 12/12 h. Mãe usou RAL 2–24 h antes do parto → 1ª dose de RAL do RN em 24–48 h.";
        } else if (ig >= 34) {
          esquema = "AZT + 3TC + NVP";
          linhas.push(dose("Lamivudina (3TC) VO", 2, p, "de 12/12 h por 4 semanas"));
          linhas.push(`<b>Nevirapina (NVP) VO</b>: 1ª semana ${f2(4 * p)} mg (4 mg/kg) de 12/12 h; da 2ª à 4ª semana ${f2(6 * p)} mg (6 mg/kg) de 12/12 h`);
          if (ig >= 37) alerta = "Raltegravir não indicado com peso &lt; 2 kg — por isso NVP (PCDT, nota c do Quadro 5).";
        } else {
          esquema = "AZT isolado (IG &lt; 34 semanas)";
          alerta = "Alto risco em prematuro &lt; 34 semanas: o PCDT indica AZT isolado; discutir com especialista.";
        }
        out.className = "resultado " + (alto ? "alto" : "baixo");
        out.innerHTML = `<span class="grande">${alto ? "Alto risco" : "Baixo risco"}: ${esquema}</span><br>` +
          (alto ? `<small>Critério(s): ${marcados.join(" · ")}</small><br>` : "") +
          linhas.join("<br>") + `<br>Iniciar em até 4 horas após o nascimento. Duração total: 4 semanas.` +
          (alerta ? `<br><small>${alerta}</small>` : "") +
          `<br><small>AZT IV (se VO impossível) = 75% da dose oral. Depois: SMX-TMP a partir de 4 semanas; CV com 14 dias, 6 e 12 semanas.</small>`;
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="hivazt"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el), inp = $("input", el);
      const upd = () => {
        const p = parseFloat(String(inp.value).replace(",", "."));
        if (!(p > 0)) { out.className = "resultado"; out.textContent = "Informe o peso."; return; }
        const mlA = 0.2 * p, mlM = 0.1 * p;
        const gA = Math.round((100 + mlA) / 3), gM = Math.round((100 + mlM) / 3);
        out.className = "resultado medio";
        out.innerHTML = `<span class="grande">Ataque: ${fmt(2 * p)} mg = ${fmt(mlA)} mL de AZT</span><br>` +
          `Diluir em SG 5% 100 mL e correr em 1 hora: <b>${gA} gotas/min</b>.<br>` +
          `<b>Manutenção: ${fmt(p)} mg/h = ${fmt(mlM)} mL de AZT por hora</b>: a cada hora, ${fmt(mlM)} mL de AZT em SG 5% 100 mL a <b>${gM} gotas/min</b>, em infusão contínua até o clampeamento do cordão.<br>` +
          `<small>Início: no começo do trabalho de parto ou 3 h antes da cesárea eletiva. Concentração ≤ 4 mg/mL.</small>`;
      };
      inp.addEventListener("input", upd); upd();
    });

    $$('[data-ferramenta="tbdose"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const val = (k) => $(`[data-k="${k}"]`, el).value;
      const upd = () => {
        const p = parseFloat(String(val("peso")).replace(",", "."));
        if (!(p > 0)) { out.className = "resultado"; out.textContent = "Informe o peso."; return; }
        const men = val("forma") === "meningo", mant = men ? 10 : 4, tot = 2 + mant;
        const cor = men ? `<br><small>Meningoencefálica: associar prednisona 1–2 mg/kg/dia por 4 semanas (${fmt(p)} kg → ${fmt(p)}–${fmt(2 * p)} mg/dia; ou dexametasona IV 0,3–0,4 mg/kg/dia nos casos graves). Conduzir com a referência.</small>` : "";
        if (val("idade") === "adulto") {
          if (p < 20) { out.className = "resultado alto"; out.innerHTML = `<span class="grande">Peso abaixo de 20 kg</span><br>As faixas do Esquema Básico para ≥ 10 anos começam em 20 kg. Discutir dose individualizada com a referência.`; return; }
          const f = p <= 35 ? [2, "1 RH 300/150"] : p <= 50 ? [3, "1 RH 300/150 + 1 RH 150/75"] : p <= 70 ? [4, "2 RH 300/150"] : [5, "2 RH 300/150 + 1 RH 150/75"];
          const faixa = p <= 35 ? "20 a 35 kg" : p <= 50 ? "36 a 50 kg" : p <= 70 ? "51 a 70 kg" : "acima de 70 kg";
          out.className = "resultado medio";
          out.innerHTML = `<span class="grande">${f[0]} comprimidos de RHZE por dia</span> (faixa ${faixa})<br>` +
            `<b>Fase intensiva — 2 meses:</b> ${f[0]} cp RHZE 150/75/400/275 mg, 1×/dia<br>` +
            `<b>Manutenção — ${mant} meses:</b> ${f[1]} por dia <small>(ou ${f[0]} cp de RH 150/75)</small><br>` +
            `Duração total: <b>${tot} meses</b>. TDO: mínimo 24 doses observadas na fase intensiva${men ? "" : " e 48 na manutenção"}.` + cor;
          return;
        }
        if (p < 4) {
          out.className = "resultado alto";
          out.innerHTML = `<span class="grande">Menos de 4 kg: sem DFC</span><br>Rifampicina suspensão 20 mg/mL: <b>${fmt(15 * p)} mg/dia</b> (15 mg/kg; faixa ${fmt(10 * p)}–${fmt(20 * p)} mg = ${fmt(15 * p / 20)} mL)<br>Isoniazida: <b>${fmt(10 * p)} mg/dia</b> (10 mg/kg; faixa ${fmt(7 * p)}–${fmt(15 * p)} mg)<br>Pirazinamida dispersível: <b>${fmt(35 * p)} mg/dia</b> (35 mg/kg; só nos 2 primeiros meses)<br>Duração: 2 meses RHZ + ${mant} meses RH (${tot} meses).` + cor;
          return;
        }
        if (p < 25) {
          const n = p < 8 ? 1 : p < 12 ? 2 : p < 16 ? 3 : 4;
          out.className = "resultado medio";
          out.innerHTML = `<span class="grande">${n} comprimido${n > 1 ? "s" : ""} dispersíve${n > 1 ? "is" : "l"} por dia</span><br>` +
            `<b>Fase intensiva — 2 meses:</b> ${n} cp RHZ 75/50/150 mg<br><b>Manutenção — ${mant} meses:</b> ${n} cp RH 75/50 mg<br>` +
            `Duração total: <b>${tot} meses</b>. Sem etambutol. Pesar todo mês e mudar de faixa quando ganhar peso.` + cor;
          return;
        }
        const t = p <= 30 ? [450, 900] : p <= 35 ? [500, 1000] : p < 40 ? [600, 1500] : p < 45 ? [600, 1500] : [600, 2000];
        out.className = "resultado medio";
        out.innerHTML = `<span class="grande">Criança ≥ 25 kg: fármacos individualizados</span><br>` +
          `<b>Fase intensiva — 2 meses:</b> rifampicina ${t[0]} mg + isoniazida 300 mg + pirazinamida ${fmt(t[1])} mg por dia<br>` +
          `<b>Manutenção — ${mant} meses:</b> rifampicina ${t[0]} mg + isoniazida 300 mg<br>` +
          `<small>Pirazinamida: dispersível 150 mg até 35 kg; comprimido 500 mg a partir de 36 kg.</small>` + cor;
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="tbescore"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const g = ["clin", "rx", "cont", "pt", "nut"];
        const sel = g.map((k) => $(`input[data-g="${k}"]:checked`, el));
        const feitos = sel.filter(Boolean).length;
        const soma = sel.reduce((a, c) => a + (c ? parseInt(c.value, 10) : 0), 0);
        if (!feitos) { out.className = "resultado"; out.textContent = "Marque uma opção em cada critério."; return; }
        const falta = feitos < g.length ? `<br><small>Faltam ${g.length - feitos} critério(s): o total ainda pode mudar.</small>` : "";
        let cls, txt;
        if (soma >= 40) { cls = "alto"; txt = "Diagnóstico muito provável — iniciar o tratamento da TB"; }
        else if (soma >= 30) { cls = "medio"; txt = "Diagnóstico possível — indicativo de TB; tratar a critério médico"; }
        else { cls = "baixo"; txt = "Diagnóstico pouco provável — prosseguir a investigação"; }
        out.className = "resultado " + cls;
        out.innerHTML = `<span class="grande">${soma} pontos</span><br>${txt}` + falta;
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="tb3hp"]', raiz).forEach((el) => {
      const outD = $('[data-saida="dose"]', el), outT = $('[data-saida="datas"]', el);
      const val = (k) => $(`[data-k="${k}"]`, el).value;
      const upd = () => {
        const i = parseFloat(String(val("idade")).replace(",", ".")), p = parseFloat(String(val("peso")).replace(",", "."));
        if (!(i >= 0) || !(p > 0)) { outD.className = "resultado"; outD.textContent = "Informe idade e peso."; }
        else {
          const r4 = i < 10 ? `${fmt(Math.min(15 * p, 600))} mg/dia (15 mg/kg, faixa 10–20 mg/kg, máx. 600 mg)` : `${fmt(Math.min(10 * p, 600))} mg/dia (10 mg/kg, máx. 600 mg)`;
          const h = i < 10 ? `${fmt(Math.min(10 * p, 300))} mg/dia (10 mg/kg, máx. 300 mg)` : `${fmt(Math.min(10 * p, 300))} mg/dia (5–10 mg/kg, máx. 300 mg)`;
          let hp;
          if (i > 14 && p >= 30) hp = `<span class="grande">3HP: 3 comprimidos de H+P 300/300 mg, 1×/semana</span><br>= isoniazida 900 mg + rifapentina 900 mg por semana, 12 semanas`;
          else if (i >= 2 && i <= 14 && p >= 10) {
            const f = p <= 15 ? [300, 300] : p <= 23 ? [500, 450] : p <= 30 ? [600, 600] : [700, 750];
            hp = `<span class="grande">3HP: isoniazida ${f[0]} mg + rifapentina ${f[1]} mg, 1×/semana</span><br>Criança de 2 a 14 anos, 12 semanas (doses do folder do MS por faixa de peso)`;
          } else hp = `<span class="grande">3HP não indicado para esta idade/peso</span><br>O folder do MS prevê 3HP de 2 a 14 anos (a partir de 10 kg) e acima de 14 anos com ≥ 30 kg. Use 4R ou isoniazida.`;
          outD.className = "resultado medio";
          outD.innerHTML = hp + `<br><b>Alternativa 4R:</b> rifampicina ${r4} por 4 meses (120 doses)<br><b>Alternativa 6H/9H:</b> isoniazida ${h} (180 ou 270 doses)<br><small>Afastar TB ativa antes. Não usar 3HP na gestação.</small>`;
        }
        const d0 = val("data");
        if (!d0) { outT.className = "resultado"; outT.textContent = "Informe a data da 1ª dose para ver o calendário do 3HP."; return; }
        const base = new Date(d0 + "T12:00:00");
        const dia = (n) => { const d = new Date(base); d.setDate(d.getDate() + n); return d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" }); };
        const ds = Array.from({ length: 12 }, (_, k) => `<b>${k + 1}ª</b> ${dia(7 * k)}`);
        outT.className = "resultado baixo";
        outT.innerHTML = `<span class="grande">Calendário do 3HP</span><br>${ds.join(" · ")}<br><small>Prazo máximo para completar as 12 doses: ${dia(7 * 15 - 1)} (15 semanas).</small>`;
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="hepapri"]', raiz).forEach((el) => {
      const oA = $('[data-saida="apri"]', el), oF = $('[data-saida="fib4"]', el);
      const v = (k) => parseFloat(String($(`[data-k="${k}"]`, el).value).replace(",", "."));
      const f2 = (n) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const upd = () => {
        const ast = v("ast"), lsn = v("lsn"), pl = v("plaq"), alt = v("alt"), id = v("idade");
        if (ast > 0 && lsn > 0 && pl > 0) {
          const apri = (ast / lsn) * 100 / pl;
          let cls, txt;
          if (apri < 1) { cls = "baixo"; txt = "<b>APRI &lt; 1</b>: baixa probabilidade de cirrose. Hepatite C sem cirrose: <b>sofosbuvir + daclatasvir 12 semanas</b>, podendo tratar na APS se não houver outra condição de encaminhamento."; }
          else if (apri < 2) { cls = "medio"; txt = "<b>APRI ≥ 1 (zona cinza)</b>: não define a fibrose. Avaliação adicional (ultrassom/elastografia) e <b>atenção especializada</b>. Hepatite C: sofosbuvir/velpatasvir 12 semanas (24 se Child B/C)."; }
          else { cls = "alto"; txt = "<b>APRI ≥ 2</b>: alta probabilidade de cirrose. Calcular Child-Pugh e encaminhar à <b>atenção especializada</b>. Hepatite C: sofosbuvir/velpatasvir 12 semanas (Child A) ou 24 semanas (Child B/C)."; }
          oA.className = "resultado " + cls;
          oA.innerHTML = `<span class="grande">APRI = ${f2(apri)}</span><br>${txt}`;
        } else { oA.className = "resultado"; oA.textContent = "Informe AST, limite superior da AST e plaquetas para o APRI."; }
        if (ast > 0 && pl > 0 && alt > 0 && id > 0) {
          const fib = (id * ast) / (pl * Math.sqrt(alt));
          let cls, txt;
          if (fib < 1.45) { cls = "baixo"; txt = "&lt; 1,45: baixa probabilidade de fibrose F2–F4 (hepatite C)."; }
          else if (fib < 3.25) { cls = "medio"; txt = "1,45 a 3,24: zona cinza — não define o estádio."; }
          else { cls = "alto"; txt = "≥ 3,25: alta probabilidade de F3–F4."; }
          const hbv = id > 30 ? (fib <= 0.7 ? "<br><small>Hepatite B (&gt; 30 anos): FIB-4 ≤ 0,70 exclui cirrose com boa acurácia — menor urgência de estadiamento.</small>" : "<br><small>Hepatite B (&gt; 30 anos): FIB-4 &gt; 0,70 não exclui cirrose — priorizar elastografia.</small>") : "";
          oF.className = "resultado " + cls;
          oF.innerHTML = `<span class="grande">FIB-4 = ${f2(fib)}</span><br>${txt}${hbv}`;
        } else { oF.className = "resultado"; oF.textContent = "Some ALT e idade para o FIB-4."; }
      };
      el.addEventListener("input", upd); upd();
    });

    $$('[data-ferramenta="hepchild"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const g = ["bil", "alb", "asc", "enc", "tp"];
        const sel = g.map((k) => $(`input[data-g="${k}"]:checked`, el));
        const feitos = sel.filter(Boolean).length;
        if (!feitos) { out.className = "resultado"; out.textContent = "Marque uma opção em cada critério."; return; }
        const soma = sel.reduce((a, c) => a + (c ? parseInt(c.value, 10) : 0), 0);
        const falta = feitos < g.length ? `<br><small>Faltam ${g.length - feitos} critério(s): o total ainda pode mudar.</small>` : "";
        let cls, txt;
        if (soma <= 6) { cls = "baixo"; txt = "<b>Child A</b> — cirrose compensada. Hepatite C: sofosbuvir/velpatasvir 12 semanas."; }
        else if (soma <= 9) { cls = "medio"; txt = "<b>Child B</b> — cirrose descompensada. Hepatite C: sofosbuvir/velpatasvir <b>24 semanas</b>, na atenção especializada."; }
        else { cls = "alto"; txt = "<b>Child C</b> — cirrose descompensada grave. Hepatite C: sofosbuvir/velpatasvir <b>24 semanas</b>; avaliação especializada (transplante)."; }
        out.className = "resultado " + cls;
        out.innerHTML = `<span class="grande">${soma} pontos</span><br>${txt}` + falta;
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="hepint"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const d = parseInt($('[data-k="dias"]', el).value, 10);
        const m = $('input[data-g="mes"]:checked', el);
        if (!(d > 0) || !m) { out.className = "resultado"; out.textContent = "Informe os dias sem tomar e se já tinha 1 mês de tratamento."; return; }
        let cls, html;
        if (d <= 7) { cls = "baixo"; html = `<span class="grande">Até 7 dias: retomar e completar</span><br>Retomar já e completar o tempo previsto (12 ou 24 semanas). Não precisa de carga viral.`; }
        else if (m.value === "nao") { cls = "medio"; html = `<span class="grande">Mais de 7 dias, antes de 1 mês</span><br>Retomar o medicamento e colher <b>HCV-RNA imediatamente</b>.<br>• <b>Não detectável</b> → completar o tempo previsto (12 ou 24 semanas).<br>• <b>Detectável ou sem exame</b> → completar o tempo restante <b>+ 4 semanas</b>.`; }
        else if (d <= 20) { cls = "medio"; html = `<span class="grande">8 a 20 dias, depois de 1 mês</span><br>Retomar e colher <b>HCV-RNA no reinício</b>.<br>• <b>Não detectável</b> → completar o tempo previsto.<br>• <b>Detectável ou sem exame</b> → <b>interromper</b>: tratar como falha e encaminhar para <b>retratamento</b>.`; }
        else { cls = "alto"; html = `<span class="grande">21 dias ou mais, depois de 1 mês</span><br><b>Não retomar o tratamento</b>; colher <b>HCV-RNA a partir de 12 semanas após a suspensão</b> (avaliação de RVS).<br>• <b>Não detectável</b> → RVS confirmada, não precisa retomar.<br>• <b>Detectável ou sem exame</b> → falha terapêutica → <b>retratamento</b>.`; }
        out.className = "resultado " + cls; out.innerHTML = html;
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="hepnasc"]', raiz).forEach((el) => {
      const oR = $('[data-saida="rn"]', el), oS = $('[data-saida="seg"]', el);
      const upd = () => {
        const d0 = $('[data-k="data"]', el).value, h0 = $('[data-k="hora"]', el).value || "12:00";
        const m = $('input[data-g="mae"]:checked', el);
        if (!d0 || !m) { oR.className = "resultado"; oR.textContent = "Informe a data e a hora do nascimento e o HBsAg da mãe."; oS.className = "resultado"; oS.textContent = "O calendário da criança aparece aqui."; return; }
        const nasc = new Date(`${d0}T${h0}:00`);
        const mais = (h) => new Date(nasc.getTime() + h * 3600e3);
        const dh = (x) => x.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
        const dd = (x) => x.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
        const mes = (n) => { const x = new Date(nasc); x.setMonth(x.getMonth() + n); return x; };
        const agora = new Date(), horas = (agora - nasc) / 3600e3;
        const idade = horas < 0 ? "" : horas < 72 ? `<br><small>Agora: ${Math.floor(horas)} h de vida.</small>` : `<br><small>Agora: ${Math.floor(horas / 24)} dias de vida.</small>`;
        let vac = `<b>Vacina hepatite B (monovalente):</b> ideal até ${dh(mais(12))} (12 h) · até ${dh(mais(24))} (24 h) · limite ${dd(mais(30 * 24))} (30 dias — depois disso não aplicar)`;
        let html, cls;
        if (m.value === "r") { cls = "alto"; html = `<span class="grande">Vacina + IGHAHB</span><br>${vac}<br><b>IGHAHB</b> (em outro músculo): ideal até ${dh(mais(12))} · até ${dh(mais(24))} · máximo ${dd(mais(7 * 24))} (7 dias)<br><small>Notificar a criança exposta e a mãe.</small>`; }
        else if (m.value === "d") { cls = "medio"; html = `<span class="grande">Vacina já + TR de HBsAg na mãe</span><br>${vac}<br>Fazer o <b>TR de HBsAg da mãe</b> agora (admissão/puerpério). Se reagente, aplicar <b>IGHAHB</b> até ${dd(mais(7 * 24))} (máximo 7 dias), de preferência nas primeiras 12–24 h.`; }
        else { cls = "baixo"; html = `<span class="grande">Vacina ao nascer</span><br>${vac}`; }
        oR.className = "resultado " + cls; oR.innerHTML = html + idade;
        let seg = `<span class="grande">Calendário da criança</span><br><b>Pentavalente:</b> 2 meses ${dd(mes(2))} · 4 meses ${dd(mes(4))} · 6 meses ${dd(mes(6))} (a 3ª nunca antes dos 6 meses)`;
        if (m.value === "r") seg += `<br><b>HBsAg + anti-HBs:</b> a partir de ${dd(mes(9))} (9 meses, porque recebeu IGHAHB), até 1–2 meses após a última dose`;
        else seg += `<br><small>Sorologia pós-vacinal (HBsAg + anti-HBs) só para filhos de mãe reagente ou com HBsAg desconhecido, mãe com HIV e outros grupos de risco: 1–2 meses após a última dose.</small>`;
        oS.className = "resultado baixo"; oS.innerHTML = seg;
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    /* ---------- Hipertensão e Diabetes ---------- */
    const hdNum = (el, k) => { const i = $(`[data-k="${k}"]`, el); return i ? parseFloat(String(i.value).replace(",", ".")) : NaN; };
    const hdChk = (el, k) => { const i = $(`[data-k="${k}"]`, el); return !!(i && i.checked); };
    const hdOut = (o, cls, html) => { o.className = "resultado" + (cls ? " " + cls : ""); o.innerHTML = html; };

    $$('[data-ferramenta="pacalc"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const pas = hdNum(el, "pas"), pad = hdNum(el, "pad"), idade = hdNum(el, "idade");
        const sit = ($('input[data-g="sit"]:checked', el) || {}).value || "rastreio";
        if (!(pas > 0 && pad > 0)) return hdOut(out, "", "Informe PAS e PAD.");
        if (pad >= pas) return hdOut(out, "medio", "A PAD está igual ou maior que a PAS — confira os valores digitados.");
        const cats = [["PA ótima", 0], ["Normal", 1], ["Normal alta", 2], ["Hipertensão grau 1", 3], ["Hipertensão grau 2", 4], ["Hipertensão grau 3", 5]];
        const cs = pas < 120 ? 0 : pas < 130 ? 1 : pas < 140 ? 2 : pas < 160 ? 3 : pas < 180 ? 4 : 5;
        const cd = pad < 80 ? 0 : pad < 85 ? 1 : pad < 90 ? 2 : pad < 100 ? 3 : pad < 110 ? 4 : 5;
        const c = Math.max(cs, cd);
        const rot = `<span class="grande">${pas}/${pad} mmHg</span><br>`;
        const lesao = hdChk(el, "lesao"), dcv = hdChk(el, "dcv");
        if (sit === "gest") {
          if (pas >= 160 || pad >= 110) return hdOut(out, "alto", rot + "<b>Hipertensão grave na gestação.</b> Repetir em <b>15 minutos</b>; se mantiver, tratar prontamente e <b>encaminhar como urgência obstétrica</b> (nifedipino VO ou hidralazina IV no serviço de referência). Avaliar sulfato de magnésio mesmo sem sintomas. Sinais de iminência (cefaleia, escotomas, dor epigástrica): encaminhar já.");
          if (pas >= 140 || pad >= 90) return hdOut(out, "medio", rot + "<b>PA ≥ 140/90 na gestação.</b> Confirmar com nova medida em 4–6 horas (método auscultatório). " + (hdChk(el, "ig20") ? "Com 20 semanas ou mais: investigar <b>pré-eclâmpsia</b> (proteinúria, plaquetas, TGO/TGP, creatinina, sintomas) e encaminhar ao pré-natal de alto risco." : "Antes de 20 semanas: sugere hipertensão crônica — avaliação médica e pré-natal de alto risco.") + " IECA, BRA, espironolactona e atenolol são proibidos.");
          return hdOut(out, "baixo", rot + "PA abaixo de 140/90 na gestação. Manter a aferição em toda consulta de pré-natal. Em tratamento, a meta é PAS 120–160 e PAD 80–110 (em torno de 85).");
        }
        if (pas >= 180 || pad >= 120) {
          if (lesao) return hdOut(out, "alto", rot + "<b>Suspeita de EMERGÊNCIA HIPERTENSIVA</b> (PA muito elevada + sinal de lesão aguda de órgão-alvo). Encaminhar <b>no mesmo dia</b> ao serviço de urgência — acionar <b>SAMU/regulação</b>. O tratamento é IV, em ambiente hospitalar; não baixar rápido na UBS.");
          return hdOut(out, "alto", rot + "<b>Urgência hipertensiva ou pseudocrise</b> (sem sinal de lesão aguda). Repetir com técnica correta em ambiente calmo; tratar dor/ansiedade; <b>avaliação médica no mesmo dia</b>. Redução gradual por via oral em 24–48 h — captopril 25 mg é <b>VO, não sublingual</b>, a critério médico. ⚠️ O PCDT ora orienta observar e liberar (item 10), ora encaminhar à urgência no mesmo dia (item 13): siga a regulação local.");
        }
        if (sit === "trat") {
          let meta = "&lt; 140/90 (inicial); &lt; 130/80 se tolerar, sobretudo &lt; 65 anos e com DM, DRC, coronariopatia ou pós-AVC", alvoS = 140, alvoD = 90;
          if (hdChk(el, "fragil")) { meta = "140–149 / 70–79 (idoso frágil)"; alvoS = 150; alvoD = 80; }
          else if (idade >= 75) { meta = "PAS 130–139 se 65–79 anos; mas, pelo PCDT, quem tem ≥ 75 anos já é idoso frágil (meta 140–149 / 70–79) — marque a opção se for o caso"; alvoS = 140; alvoD = 80; }
          else if (idade >= 65 && idade < 80) { meta = "PAS 130–139 (abaixo de 130 só se tolerar); PAD &lt; 80; nunca &lt; 120/70"; alvoS = 140; alvoD = 80; }
          if (pas >= alvoS || pad >= alvoD) return hdOut(out, "medio", rot + `<b>${cats[c][0]} — acima da meta.</b> Meta: ${meta}.<br>Antes de aumentar: conferir <b>adesão</b>, técnica e manguito, sal, álcool, anti-inflamatório e outros remédios que elevam a PA. Se mantiver, intensificar (inércia clínica é causa de mau controle) e <b>reavaliar em 1 mês</b>.`);
          if (pas < 120 || pad < 70) return hdOut(out, "medio", rot + "PA abaixo de 120/70 em tratamento: avaliar sintomas de hipotensão (tontura, queda) e hipotensão postural; considerar reduzir a medicação (avaliação médica).");
          return hdOut(out, "baixo", rot + `<b>Na meta</b> (${meta}). Manter; consulta semestral; exames anuais.`);
        }
        if (c >= 5 || dcv) return hdOut(out, "alto", rot + `<b>${cats[c][0]}</b>${dcv && c < 5 ? " com DCV/lesão de órgão-alvo" : ""}. Se PA ≥ 140/90: <b>diagnóstico definido nesta consulta</b> e <b>consulta médica imediata</b>.` + (c < 3 ? " PA ainda abaixo de 140/90: com lesão de órgão-alvo, considerar hipertensão mascarada (MAPA/MRPA)." : ""));
        if (c === 4) return hdOut(out, "alto", rot + "<b>Hipertensão grau 2 (suspeita).</b> <b>Consulta médica imediata.</b> Tratamento costuma começar com combinação de 2 fármacos.");
        if (c === 3) return hdOut(out, "medio", rot + "<b>Suspeita de hipertensão grau 1.</b> Confirmar com <b>2 novas medidas em 7 a 14 dias</b>; suspeita de avental branco → MAPA ou MRPA. " + (idade >= 40 && idade <= 74 ? "Estratificar o risco (HEARTS)." : ""));
        if (c === 2) return hdOut(out, "medio", rot + "<b>PA normal alta.</b> " + (hdChk(el, "fr") ? "Com fator de risco: medir em mais 2 ocasiões, com 7 a 14 dias de intervalo (suspeitar de hipertensão mascarada)." : "Sem fator de risco: orientar mudança de modo de vida.") + (idade >= 40 && idade <= 74 ? " Estratificar o risco cardiovascular (HEARTS)." : "") + " Reavaliar anualmente.");
        return hdOut(out, "baixo", rot + `<b>${cats[c][0]}.</b> Orientar prevenção (sal, peso, atividade física, álcool, tabaco). Nova medida em <b>1 ano</b>.`);
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="mrpa"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const txt = $('[data-k="linhas"]', el).value;
        const med = [], ruins = [];
        txt.split(/\n/).map((l) => l.trim()).filter(Boolean).forEach((l) => {
          const m = l.match(/^(\d{2,3})\s*(?:\/|x|X|×|-)\s*(\d{2,3})$/);
          if (m && +m[1] > +m[2]) med.push([+m[1], +m[2]]); else ruins.push(l);
        });
        if (!med.length) return hdOut(out, "", ruins.length ? "Não reconheci as medidas. Use o formato 138/86 ou 138 x 86, uma por linha." : "Digite as medidas anotadas pela pessoa.");
        const ms = med.reduce((a, b) => a + b[0], 0) / med.length, md = med.reduce((a, b) => a + b[1], 0) / med.length;
        const f = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
        let html = `<span class="grande">Média ${f(ms)}/${f(md)} mmHg</span><br>${med.length} medida(s) válidas.`;
        if (ruins.length) html += ` ${ruins.length} linha(s) ignorada(s).`;
        if (med.length < 10) html += "<br>⚠️ Poucas medidas: o PCDT pede 5 dias × 2 ocasiões (item 7) ou 3 a 7 dias com 2 medidas por ocasião (Material Suplementar 2).";
        if (ms >= 130 || md >= 80) return hdOut(out, "alto", html + "<br><b>MRPA ≥ 130/80: hipertensão confirmada fora do consultório</b> (ou hipertensão mascarada, se o consultório estava normal). Levar ao médico para definir o tratamento.");
        return hdOut(out, "baixo", html + "<br><b>MRPA &lt; 130/80: normal fora do consultório.</b> Se a PA do consultório está ≥ 140/90, sugere <b>hipertensão do avental branco</b>: orientar modo de vida e acompanhar (pode evoluir para hipertensão).");
      };
      el.addEventListener("input", upd); upd();
    });

    $$('[data-ferramenta="glicdiag"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const j = hdNum(el, "jejum"), a = hdNum(el, "a1c"), r = hdNum(el, "acaso"), t1 = hdNum(el, "t1"), t2 = hdNum(el, "t2");
        const sint = hdChk(el, "sint");
        const tem = [j, a, r, t1, t2].some((x) => x > 0);
        if (!tem) return hdOut(out, "", "Informe pelo menos um exame.");
        const dm = [], pre = [], norm = [];
        if (j > 0) (j >= 126 ? dm : j >= 100 ? pre : norm).push(`jejum ${j}`);
        if (a > 0) (a >= 6.5 ? dm : a >= 5.7 ? pre : norm).push(`HbA1c ${String(a).replace(".", ",")}%`);
        if (t1 > 0) (t1 >= 209 ? dm : t1 >= 155 ? pre : norm).push(`TTGO-1h ${t1}`);
        if (t2 > 0) (t2 >= 200 ? dm : t2 >= 140 ? pre : norm).push(`TTGO-2h ${t2}`);
        const lst = (x) => x.join(", ");
        if (sint && r >= 200) return hdOut(out, "alto", "<b>Diabetes tipo 2</b>: sintomas clássicos + glicemia ao acaso ≥ 200 mg/dL. Não precisa repetir. Iniciar o cuidado: metas, metformina, avaliação de pés, rins, olhos e risco CV. Glicemia muito alta com sintomas: avaliar insulina (HbA1c &gt; 9% ou jejum ≥ 300).");
        if (sint && dm.length) return hdOut(out, "alto", `<b>Diabetes tipo 2</b>: sintomas + exame alterado (${lst(dm)}).`);
        if (dm.length >= 2) return hdOut(out, "alto", `<b>Diabetes tipo 2</b>: dois exames alterados (${lst(dm)}).`);
        if (dm.length === 1) return hdOut(out, "medio", `<b>Um exame na faixa de diabetes</b> (${lst(dm)}). Confirmar: repetir o mesmo exame ou fazer outro (HbA1c, jejum ou TTGO). Dois alterados — no mesmo dia ou em dias diferentes — confirmam o DM2.` + (sint ? "" : " Sem sintomas, um único exame não fecha o diagnóstico."));
        if (r >= 200 && !sint) return hdOut(out, "medio", "Glicemia ao acaso ≥ 200 sem sintomas clássicos: não confirma. Fazer glicemia de jejum e HbA1c.");
        if (sint && !(j > 0 || a > 0 || t1 > 0 || t2 > 0)) return hdOut(out, "medio", "Sintomas com glicemia ao acaso &lt; 200: fazer jejum + HbA1c ou TTGO.");
        if (pre.length) return hdOut(out, "medio", `<b>Pré-diabetes</b> (${lst(pre)}). Orientar mudança de modo de vida (alimentação, atividade física, peso) e <b>reavaliar anualmente</b>. ⚠️ O texto do PCDT fala em jejum 101–125; o Quadro 4, em 100–125.`);
        return hdOut(out, "baixo", `<b>Normal</b> (${lst(norm)}). Repetir o rastreio em <b>${hdChk(el, "fr3") ? "1 ano (3 ou mais fatores de risco)" : "3 anos"}</b>.`);
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="pedrisco"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const psp = hdChk(el, "psp"), dap = hdChk(el, "dap"), def = hdChk(el, "def");
        const hist = hdChk(el, "ulc") || hdChk(el, "amp") || hdChk(el, "drt");
        let cat, risco, freq, cls;
        if ((psp || dap) && hist) { cat = 3; risco = "Alto"; freq = "a cada 1–3 meses"; cls = "alto"; }
        else if ((psp && dap) || (psp && def) || (dap && def)) { cat = 2; risco = "Moderado"; freq = "a cada 3–6 meses"; cls = "medio"; }
        else if (psp || dap) { cat = 1; risco = "Baixo"; freq = "a cada 6–12 meses"; cls = "medio"; }
        else { cat = 0; risco = "Muito baixo"; freq = "1 vez ao ano"; cls = "baixo"; }
        let extra = "";
        if (!psp && !dap && (def || hist)) extra = "<br><small>Deformidade ou história de úlcera/amputação/DRT sem PSP nem DAP não muda a categoria pelo IWGDF — confira o exame neurológico e vascular.</small>";
        if (dap) extra += "<br><small>DAP: pulsos ausentes, deformidade importante ou suspeita de isquemia → encaminhar a nível mais complexo. Isquemia aguda → urgência.</small>";
        hdOut(out, cls, `<span class="grande">Categoria ${cat} — risco ${risco.toLowerCase()}</span><br>Reavaliar os pés <b>${freq}</b>. Orientar autocuidado diário (inspeção, secar entre os dedos, unhas retas, nunca andar descalço).${extra}`);
      };
      el.addEventListener("change", upd); upd();
    });


    /* Pré-natal */
    const pnDia = (el, k) => { const i = $(`[data-k="${k}"]`, el); if (!i || !i.value) return null; const [a, m, d] = i.value.split("-").map(Number); return Date.UTC(a, m - 1, d); };
    const pnFmtData = (t) => { const d = new Date(t); return `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/${d.getUTCFullYear()}`; };
    const pnIg = (dias) => `${Math.floor(dias / 7)} semanas e ${dias % 7} dia${dias % 7 === 1 ? "" : "s"}`;
    const DIA = 86400000;
    $$('[data-ferramenta="pnig"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const hj = $('[data-k="hoje"]', el);
      if (hj && !hj.value) { const d = new Date(); hj.value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
      const upd = () => {
        const hoje = pnDia(el, "hoje"), dum = pnDia(el, "dum"), usg = pnDia(el, "usg");
        const us = hdNum(el, "usem"), ud = hdNum(el, "udia") || 0;
        if (!hoje) return hdOut(out, "", "Informe a data da consulta.");
        const est = [];
        if (dum) est.push({ fonte: "DUM", inicio: dum });
        if (usg && us >= 0 && !isNaN(us)) est.push({ fonte: "USG", inicio: usg - (Math.round(us) * 7 + Math.round(ud)) * DIA });
        if (!est.length) return hdOut(out, "", "Informe a DUM ou a data e a IG da ultrassonografia.");
        const base = est.find((e) => e.fonte === "USG") || est[0];
        const dias = Math.round((hoje - base.inicio) / DIA);
        if (dias < 0) return hdOut(out, "medio", "A data informada fica depois da consulta. Confira as datas.");
        if (dias > 45 * 7) return hdOut(out, "medio", "IG acima de 45 semanas: confira as datas.");
        const sem = Math.floor(dias / 7);
        const dpp = base.inicio + 280 * DIA;
        const tri = sem < 14 ? "1º trimestre" : sem < 28 ? "2º trimestre" : "3º trimestre";
        const freq = sem < 28 ? "mensal" : sem < 36 ? "quinzenal (a cada 15 dias)" : "semanal";
        const fazer = [];
        if (sem < 12) fazer.push("Captação dentro do prazo (até 12 semanas): exames e testes rápidos da 1ª consulta, USG idealmente entre 7 e 12 semanas.");
        else if (sem < 14) fazer.push("1º trimestre: garantir todos os exames e testes rápidos da 1ª consulta; USG se ainda não fez.");
        if (sem >= 12 && sem < 20) fazer.push("Se tiver risco de pré-eclâmpsia: <b>AAS de preferência antes de 16 semanas</b> (prescrição médica).");
        if (sem >= 20) fazer.push("<b>dTpa</b> (a partir de 20 semanas, em toda gestação).");
        if (sem >= 24 && sem < 29) fazer.push("<b>TOTG 75 g</b> (24–28 semanas), se o jejum inicial foi &lt; 92.");
        if (sem >= 28) fazer.push("<b>VSR</b> (dose única a partir de 28 semanas) e <b>exames do 3º trimestre</b> (hemograma, jejum, sífilis, HIV, toxo se suscetível, urina e urocultura).");
        if (sem >= 41) fazer.push("<b>41 semanas ou mais: encaminhar à maternidade de referência</b> para avaliação.");
        let difer = "";
        if (est.length === 2) {
          const dd = Math.round(Math.abs(est[0].inicio - est[1].inicio) / DIA);
          difer = `<br><small>DUM × USG: diferença de ${dd} dia${dd === 1 ? "" : "s"}. O cálculo usa a USG.${dd > 7 ? " ⚠️ Diferença grande — confira a DUM e discuta com a equipe qual data adotar." : ""}</small>`;
        }
        hdOut(out, sem >= 41 ? "alto" : sem >= 36 ? "medio" : "baixo",
          `<span class="grande">IG ${pnIg(dias)}</span> (${tri}, por ${base.fonte})<br>DPP: <b>${pnFmtData(dpp)}</b> (Naegele: início + 280 dias)<br>Consultas agora: <b>${freq}</b>.${difer}` +
          (fazer.length ? `<ul style="margin:8px 0 0 18px">${fazer.map((f) => `<li>${f}</li>`).join("")}</ul>` : ""));
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="pnpeso"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const alt = hdNum(el, "alt"), pre = hdNum(el, "pre"), atual = hdNum(el, "atual"), ig = hdNum(el, "ig");
        if (!(alt > 0 && pre > 0)) return hdOut(out, "", "Informe altura e peso pré-gestacional.");
        const m = alt > 3 ? alt / 100 : alt;
        const imc = pre / (m * m);
        const faixas = [[18.5, "Baixo peso", 9.7, 12.2, 242], [25, "Eutrofia", 8, 12, 200], [30, "Sobrepeso", 7, 9, 175], [Infinity, "Obesidade", 5, 7.2, 125]];
        const [, cl, mn, mx, sem] = faixas.find((f) => imc < f[0]);
        let txt = `<span class="grande">IMC pré-gestacional ${fmt(imc)}</span> — <b>${cl}</b><br>Ganho total recomendado até 40 semanas: <b>${fmt(mn)} a ${fmt(mx)} kg</b>.`;
        let cls = "baixo";
        if (atual > 0) {
          const g = atual - pre;
          txt += `<br>Ganho até hoje: <b>${g >= 0 ? "+" : ""}${fmt(g)} kg</b>${ig > 0 ? ` com ${fmt(ig)} semanas` : ""}.`;
          if (g > mx) { cls = "alto"; txt += ` Já passou do máximo da faixa. <b>Não orientar perda de peso</b>: manter ganho mínimo de cerca de <b>${sem} g por semana</b> até o parto, com apoio de nutrição.`; }
          else if (g < 0 && ig >= 14) { cls = "medio"; txt += " Perda de peso no 2º/3º trimestre: investigar (alimentação, vômitos, doença, insegurança alimentar)."; }
          txt += "<br><small>Marque o ganho no gráfico da Caderneta da Gestante para a faixa de IMC, conferindo semana a semana.</small>";
        }
        hdOut(out, cls, txt);
      };
      el.addEventListener("input", upd); upd();
    });

    $$('[data-ferramenta="pndmg"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const gj = hdNum(el, "gj"), t0 = hdNum(el, "t0"), t1 = hdNum(el, "t1"), t2 = hdNum(el, "t2");
        if (t0 > 0 || t1 > 0 || t2 > 0) {
          if (t0 >= 126 || t2 >= 200) return hdOut(out, "alto", "<b>Diabetes diagnosticado na gestação</b> (diabetes prévio): TOTG com jejum ≥ 126 ou 2 h ≥ 200. Encaminhar ao <b>pré-natal de alto risco</b> e manter o vínculo com a UBS.");
          const alt = [];
          if (t0 >= 92) alt.push(`jejum ${t0}`);
          if (t1 >= 180) alt.push(`1 h ${t1}`);
          if (t2 >= 153) alt.push(`2 h ${t2}`);
          if (alt.length) return hdOut(out, "alto", `<b>Diabetes mellitus gestacional</b> (${alt.join(", ")}). Um valor alterado já basta. Orientar alimentação e atividade física, monitorar a glicemia e seguir o fluxo local (compartilhar com o médico / alto risco).`);
          if (t0 > 0 && t1 > 0 && t2 > 0) return hdOut(out, "baixo", "<b>TOTG normal</b> (jejum &lt; 92, 1 h &lt; 180, 2 h &lt; 153). Seguir o pré-natal de rotina; glicemia de jejum no 3º trimestre.");
          return hdOut(out, "medio", "TOTG incompleto e sem valor alterado até aqui: informe os três tempos (jejum, 1 h e 2 h).");
        }
        if (!(gj > 0)) return hdOut(out, "", "Informe a glicemia de jejum ou o TOTG.");
        if (gj >= 126) return hdOut(out, "alto", `<b>Diabetes diagnosticado na gestação</b> (jejum ${gj} ≥ 126). Confirmar com nova glicemia conforme o fluxo local e encaminhar ao <b>pré-natal de alto risco</b>.`);
        if (gj >= 92) return hdOut(out, "alto", `<b>Diabetes mellitus gestacional</b> (jejum ${gj}, faixa 92–125). Não precisa de TOTG. Orientar alimentação e atividade física e seguir o fluxo local.`);
        return hdOut(out, "baixo", `Jejum ${gj} &lt; 92: <b>normal</b>. Fazer <b>TOTG 75 g entre 24 e 28 semanas</b>.`);
      };
      el.addEventListener("input", upd); upd();
    });


    /* Rastreamento colo e mama */
    const ccVal = (el, k) => { const i = $(`[data-k="${k}"]`, el); return i ? i.value : ""; };
    $$('[data-ferramenta="ccrast"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      ["colo", "sex", "mamas"].forEach((k) => { const i = $(`[data-k="${k}"]`, el); if (i) i.checked = true; });
      const upd = () => {
        const id = hdNum(el, "idade");
        if (!(id > 0)) return hdOut(out, "", "Informe a idade.");
        if (hdChk(el, "sint")) return hdOut(out, "alto", "<b>Com sinal ou sintoma não é rastreamento</b>: investigar. Mama: <a href=\"#/colo-mama/mama-sinais\">critérios de encaminhamento</a>. Colo/sangramento: <a href=\"#/colo-mama/colo-sintomas\">fluxo de investigação</a>.");
        const hpv = ccVal(el, "hpv"), anos = hdNum(el, "anos");
        const hiv = hdChk(el, "hiv"), nic = hdChk(el, "nic");
        const intervalo = hiv ? 3 : 5;
        let colo;
        if (!hdChk(el, "colo")) colo = "Sem colo do útero: <b>não rastrear</b> (exceto histerectomia por lesão precursora ou câncer: coleta vaginal por 25 anos ou mais).";
        else if (!hdChk(el, "sex")) colo = "Sem atividade sexual: <b>não rastrear</b>.";
        else if (hpv === "pos") colo = "Está em <b>seguimento de HPV positivo</b>: use a <a href=\"#/colo-mama/calc-hpv\">calculadora do resultado</a> e confira se a colposcopia/repetição foi feita.";
        else if (hiv) colo = `<b>HIV/imunossupressão</b>: rastrear desde o início da vida sexual, <b>a cada 3 anos</b>, sem idade para parar. ${hpv === "neg" && anos >= 0 && anos < 3 ? `Próximo teste em <b>${fmt(3 - anos)} ano(s)</b>.` : "<b>Fazer DNA-HPV agora.</b>"}`;
        else if (id < 25) colo = "<b>Menos de 25 anos: não rastrear.</b> Começar aos 25.";
        else if (id > 64 || (id > 60 && hpv === "neg" && !nic)) {
          if (nic) colo = "Tratou NIC 2/3 ou AIS: manter o rastreamento <b>até 25 anos após o tratamento</b>.";
          else if (hpv === "nunca") colo = "Acima de 60 anos <b>sem teste prévio</b>: <b>fazer um DNA-HPV</b>; negativo → encerrar.";
          else colo = "Último teste negativo acima de 60 anos: <b>pode encerrar</b> o rastreamento. ⚠️ O Protocolo de Acesso 2026 fala em 64 anos.";
        } else if (hpv === "neg" && anos >= 0 && anos < intervalo) colo = `DNA-HPV negativo há ${fmt(anos)} ano(s): <b>próximo em ${fmt(intervalo - anos)} ano(s)</b>.`;
        else colo = `<b>Fazer DNA-HPV agora</b> (25 a 64 anos, a cada ${intervalo} anos).${id >= 30 && id <= 49 && hpv === "nunca" ? " <b>Prioridade 1</b> na convocação." : ""}`;
        let mama;
        if (!hdChk(el, "mamas")) mama = "Sem mamas: não se aplica.";
        else if (id < 40) mama = "Menos de 40 anos (risco padrão): <b>não rastrear</b>. Alto risco hereditário → especialista.";
        else if (id < 50) mama = "<b>40 a 49 anos: mamografia sob demanda</b>, com decisão compartilhada (explicar benefícios e danos). Sem periodicidade fixa.";
        else if (id <= 74) mama = "<b>Mamografia bilateral a cada 2 anos</b> (50 a 74 anos).";
        else mama = "Acima de 74 anos: <b>decisão individual</b> (comorbidades e expectativa de vida).";
        hdOut(out, "baixo", `<b>Colo do útero:</b> ${colo}<br><br><b>Mama:</b> ${mama}`);
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="cchpv"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const res = ccVal(el, "res"), cit = ccVal(el, "cit"), seg = ccVal(el, "seg");
        const hiv = hdChk(el, "hiv"), acesso = hdChk(el, "acesso"), auto = hdChk(el, "auto");
        if (!res) return hdOut(out, "", "Selecione o resultado do DNA-HPV.");
        if (res === "inv") return hdOut(out, "medio", "<b>Resultado inválido</b>: nova coleta pelo profissional de saúde e repetir o teste.");
        if (res === "neg") return hdOut(out, "baixo", seg === "1" ? `<b>Não detectado</b>: rotina, <b>repetir em ${hiv ? 3 : 5} anos</b>.` : `<b>Não detectado na repetição</b>: <b>volta ao rastreamento de rotina</b> (${hiv ? 3 : 5} anos).`);
        if (res === "1618") return hdOut(out, "alto", "<b>HPV 16/18: encaminhar para colposcopia.</b> Comunicar a mulher, explicar que não é diagnóstico de câncer e acompanhar até a consulta.");
        if (hiv) return hdOut(out, "alto", "<b>HIV/imunossupressão com HPV de alto risco: colposcopia</b>, qualquer que seja a citologia reflexa.");
        if (seg === "24") return hdOut(out, "alto", "<b>HPV oncogênico persistente após 24 meses: colposcopia</b>, independentemente da citologia.");
        if (acesso && !cit) return hdOut(out, "alto", "Difícil acesso ou risco de perda de seguimento: a equipe <b>pode encaminhar direto à colposcopia</b>. Se for aguardar, a amostra segue para <b>citologia reflexa</b>.");
        if (!cit) return hdOut(out, "medio", `<b>Outros tipos oncogênicos</b>: aguardar a <b>citologia reflexa</b> (feita na mesma amostra, sem novo pedido).${auto ? " <b>Autocoleta</b>: chamar para nova coleta pelo profissional para a citologia." : ""}`);
        if (cit === "alt" || cit === "ins") return hdOut(out, "alto", `<b>Citologia reflexa ${cit === "ins" ? "insatisfatória" : "alterada"}: colposcopia.</b>${cit === "ins" ? " Pós-menopausa com atrofia: colposcopia com preparo de estrogênio tópico." : ""}`);
        if (seg === "1") return hdOut(out, "medio", "<b>Citologia reflexa negativa</b>: repetir o <b>DNA-HPV em 12 meses</b> (a partir da data do resultado).");
        return hdOut(out, "medio", "<b>12 meses: outros tipos de novo com citologia negativa</b> → repetir o DNA-HPV em <b>mais 12 meses</b>. Se continuar positivo aos 24 meses → colposcopia.");
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="ccbirads"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const c = ccVal(el, "cat"), id = hdNum(el, "idade");
        if (c === "") return hdOut(out, "", "Selecione a categoria do laudo.");
        const rotina = id >= 50 && id <= 74 ? "nova mamografia em <b>2 anos</b>" : id >= 40 && id < 50 ? "rastreamento <b>sob demanda</b> (40–49)" : id > 74 ? "decisão individual acima de 74 anos" : "rotina conforme a idade";
        const M = {
          "0": ["medio", "<b>Incompleta</b>: complementar (incidências adicionais, ultrassonografia) e <b>reclassificar</b>."],
          "1": ["baixo", `<b>Negativo</b>: ${rotina}.`],
          "2": ["baixo", `<b>Benigno</b>: ${rotina}.`],
          "3": ["medio", "<b>Provavelmente benigno</b>: controle por 3 anos — <b>mamografia em 6 meses</b> e de novo aos 12 meses (semestral no 1º ano), depois anual no 2º e 3º. Estável → volta à rotina. Eventualmente biópsia."],
          "4": ["alto", "<b>Suspeito: biópsia.</b> Encaminhar à progressão da avaliação diagnóstica (punção/biópsia), com prioridade."],
          "5": ["alto", "<b>Altamente suspeito: biópsia.</b> Encaminhar com prioridade à progressão da avaliação diagnóstica."],
          "6": ["alto", "<b>Câncer comprovado</b>: seguir o tratamento oncológico; a UBS acompanha e coordena o cuidado."]
        };
        hdOut(out, M[c][0], M[c][1]);
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    /* Dengue */
    $$('[data-ferramenta="dggrupo"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const tem = (ks) => ks.filter((k) => hdChk(el, k)).length;
        if (tem(["choque", "resp", "sgrave", "orgao"])) return hdOut(out, "alto", "<b>GRUPO D — dengue grave.</b> <b>SF 0,9% 20 mL/kg em até 20 min</b> agora, em qualquer serviço, inclusive durante a transferência; reavaliar a cada 15–30 min; repetir até 3 vezes. Acionar regulação/SAMU: <b>UTI</b>. Notificar. <a href=\"#/dengue/calc-hidratacao\">Calcular volume</a>.");
        if (tem(["abd", "vom", "liq", "post", "hep", "muc", "let", "ht"])) return hdOut(out, "alto", "<b>GRUPO C — sinal de alarme.</b> <b>SF 0,9% 10 mL/kg na 1ª hora</b>, já na UBS e durante a transferência, sem esperar exame. Reavaliar após 1 h. <b>Internação (mínimo 48 h)</b>; exames: hemograma, albumina, transaminases. Notificar. <a href=\"#/dengue/calc-hidratacao\">Calcular volume</a>.");
        if (tem(["pele", "esp", "comorb", "social"])) return hdOut(out, "medio", "<b>GRUPO B.</b> <b>Hemograma obrigatório</b> (resultado em até 2 h, no máximo 4 h). Hidratação oral como grupo A e <b>observação na unidade</b> até o resultado. Hemoconcentração ou alarme → grupo C. Hematócrito normal → casa, com <b>reavaliação diária até 48 h após a febre</b>. Notificar.");
        hdOut(out, "baixo", "<b>GRUPO A.</b> Tratamento em casa: <b>hidratação oral</b>, paracetamol ou dipirona (nada de AAS, anti-inflamatório ou corticoide), repouso, cartão da dengue, repelente. <b>Retorno no dia em que a febre baixar</b> ou no 5º dia. Voltar já se surgir alarme. Notificar.");
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="dghidra"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const L = (ml) => { const r = Math.round(ml / 10) * 10; return r >= 1000 ? `${(r / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} L` : `${r} mL`; };
      const upd = () => {
        const p = hdNum(el, "peso"), fx = ccVal(el, "fx"), gr = ccVal(el, "gr");
        if (!(p > 0)) return hdOut(out, "", "Informe o peso.");
        if (p > 250) return hdOut(out, "", "Confira o peso.");
        if (gr === "d") return hdOut(out, "alto", `<b>Grupo D: SF 0,9% ${L(20 * p)} (20 mL/kg) em até 20 minutos.</b> Reavaliar a cada 15–30 min; pode repetir até 3 vezes (${L(60 * p)} no total). Hematócrito a cada 2 h.`);
        if (gr === "c") return hdOut(out, "alto", `<b>Grupo C: SF 0,9% ${L(10 * p)} (10 mL/kg) na 1ª hora.</b> Reavaliar após 1 h. Manter ${L(10 * p)}/h na 2ª hora até o hematócrito (máximo ${L(20 * p)} por fase de 2 h; até 3 fases). Com melhora, manutenção: ${L(25 * p)} em 6 h, depois ${L(25 * p)} em 8 h.`);
        let por, txt;
        if (fx === "cr") { por = p <= 10 ? 130 : p <= 20 ? 100 : 80; txt = `criança ${p <= 10 ? "até 10 kg" : p <= 20 ? "de 10 a 20 kg" : "acima de 20 kg"}: ${por} mL/kg/dia`; }
        else { por = 60; txt = "adulto: 60 mL/kg/dia"; }
        const dia = por * p;
        hdOut(out, "baixo", `<b>Volume oral: ${L(dia)} por dia</b> (${txt}).<br>• <b>SRO: ${L(dia / 3)}</b> (1/3) e o restante, ${L(dia * 2 / 3)}, em água, suco, chá, água de coco.<br>• <b>Nas primeiras 4 a 6 horas: ${L(dia / 3)}</b>.<br>Manter durante a febre e até 24–48 h depois. Escrever o volume no cartão da dengue.${p > 100 && fx !== "cr" ? "<br>⚠️ Peso alto: avaliar o volume caso a caso (obesidade, idoso, cardiopata, DRC)." : ""}`);
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="dglaco"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const pas = hdNum(el, "pas"), pad = hdNum(el, "pad"), cr = ccVal(el, "fx") === "cr";
        if (!(pas > 0 && pad > 0)) return hdOut(out, "", "Informe PAS e PAD.");
        if (pad >= pas) return hdOut(out, "", "A PAD deve ser menor que a PAS.");
        const pam = Math.round((pas + pad) / 2), corte = cr ? 10 : 20;
        const base = `Insuflar o manguito até <b>${pam} mmHg</b> ((PAS + PAD) ÷ 2) e manter por <b>${cr ? 3 : 5} minutos</b>. Desenhar um quadrado de <b>2,5 cm de lado</b> no antebraço e contar as petéquias dentro dele (observar também o resto do antebraço, o dorso das mãos e os dedos). Positiva: <b>${corte} ou mais</b> petéquias.`;
        const pet = $('[data-k="pet"]', el).value === "" ? null : hdNum(el, "pet");
        if (pet === null) return hdOut(out, "", base);
        if (pet >= corte) return hdOut(out, "medio", `${base}<br><br><b>Prova do laço POSITIVA (${fmt(pet)} petéquias)</b>: sem sinal de alarme → <b>grupo B</b> (hemograma obrigatório).`);
        hdOut(out, "baixo", `${base}<br><br><b>Prova do laço negativa (${fmt(pet)} petéquias).</b> ⚠️ Negativa não exclui dengue nem gravidade (falso-negativo em obesos e no choque).`);
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    /* Tabagismo */
    $$('[data-ferramenta="tbfag"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const v = ["q1", "q2", "q3", "q4", "q5", "q6"].map((k) => ccVal(el, k));
        const falta = v.filter((x) => x === "").length;
        if (falta) return hdOut(out, "", `Responda as 6 perguntas (faltam ${falta}).`);
        const t = v.reduce((a, x) => a + Number(x), 0);
        const [g, cls] = t <= 2 ? ["muito baixa", "baixo"] : t <= 4 ? ["baixa", "baixo"] : t === 5 ? ["média", "medio"] : t <= 7 ? ["elevada", "alto"] : ["muito elevada", "alto"];
        hdOut(out, cls, `<b>${t} pontos — dependência ${g}.</b>${t > 6 ? " Espere sintomas de abstinência desconfortáveis: planeje o medicamento junto com o aconselhamento." : t <= 4 ? " Fagerström ≤ 4 é um dos critérios para tratar <b>só com aconselhamento</b> (PCDT 7.2.2)." : ""} <a href="#/tabagismo/calc-tratamento">Ver tratamento</a>.`);
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="tbtrn"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const c = hdNum(el, "cig"), prim = ccVal(el, "prim"), fag = hdNum(el, "fag");
        const C = (k) => hdChk(el, k);
        if (!(c >= 0) || $('[data-k="cig"]', el).value === "") return hdOut(out, "", "Informe quantos cigarros fuma por dia.");
        const acons = "<b>Aconselhamento estruturado</b> (4 sessões semanais, 2 quinzenais, mensais até 12 meses), de preferência em grupo.";
        if (C("gest")) return hdOut(out, "medio", `<b>Gestante ou nutriz: só aconselhamento, sem medicamento</b> (TRN e bupropiona sem evidência suficiente de segurança). ${acons}`);
        if (C("menor")) return hdOut(out, "medio", `<b>Menor de 18 anos: aconselhamento estruturado, de preferência em grupo.</b> Bupropiona não é preconizada; medicamento só com avaliação médica.`);
        if (C("recusa")) return hdOut(out, "medio", `<b>Só aconselhamento</b>, respeitando a escolha. ${acons} A pessoa pode rever a decisão depois.`);
        const motivos = [];
        if (C("semabst")) motivos.push("sem sintomas de abstinência");
        if (c <= 5) motivos.push("5 cigarros/dia ou menos");
        if (prim === "mais") motivos.push("1º cigarro 1 h ou mais após acordar");
        if (fag >= 0 && fag <= 4 && $('[data-k="fag"]', el).value !== "") motivos.push("Fagerström ≤ 4");
        const adOk = !(C("iam") || C("card") || C("ulc") || C("pele"));
        const rapOk = !(C("ulc") || C("boca") || C("iam"));
        const bupOk = !(C("conv") || C("imao"));
        if (motivos.length) return hdOut(out, "baixo", `<b>Preferência: só aconselhamento</b> (${motivos.join("; ")}). ${acons}${c <= 5 && rapOk ? "<br>Se precisar de medicamento (abstinência na prática): <b>sem adesivo</b>; goma ou pastilha 2 mg, até 5 por dia." : ""}`);
        let ad = c <= 10 ? 7 : c <= 19 ? 14 : 21, adTxt = `adesivo de <b>${ad} mg</b>`, red;
        if (c > 20 && C("dific")) { const extra = c > 40 ? 21 : c > 30 ? 14 : 7; ad = 21 + extra; adTxt = `<b>associação de adesivos 21 + ${extra} mg</b> (${ad} mg/dia)`; red = "retirar 7 mg por semana, conforme a abstinência"; }
        else red = ad === 21 ? "21 mg nas semanas 1–4 → 14 mg nas 5–8 → 7 mg nas 9–12" : ad === 14 ? "14 mg e depois 7 mg, completando cerca de 12 semanas (o PCDT só detalha o esquema que começa em 21 mg; confirmar com o prescritor)" : "7 mg por cerca de 12 semanas no total (confirmar com o prescritor)";
        const linhas = [];
        if (adOk && rapOk) linhas.push(`<b>1ª escolha — TRN combinada:</b> ${adTxt} 1 vez ao dia — ${red}; mais <b>goma ou pastilha 2 mg</b> nos momentos de fissura, até 5 por dia.`);
        else if (adOk) linhas.push(`<b>TRN isolada — adesivo:</b> ${adTxt} — ${red}. Goma/pastilha contraindicadas.`);
        else if (rapOk) linhas.push(`<b>TRN isolada — goma ou pastilha 2 mg:</b> 1 a cada 1–2 h (semanas 1–4), 2–4 h (5–8), 4–8 h (9–12); máximo 15 por dia. Adesivo contraindicado.`);
        else linhas.push("<b>TRN contraindicada</b> (adesivo e formas rápidas).");
        if (bupOk) linhas.push(`<b>Bupropiona</b> (receita médica de controle especial): ${C("idoso") ? "<b>150 mg/dia pela manhã</b> (idoso, doença renal ou hepática)" : "150 mg pela manhã nos dias 1–3, depois 150 mg 2 vezes ao dia (8 h de intervalo, 2ª dose até 16 h) até o 84º dia"}. ${adOk || rapOk ? "É opção à TRN combinada, sozinha ou com uma TRN isolada." : "<b>Opção principal</b>, já que a TRN está contraindicada."}${C("psiq") ? " Com transtorno psiquiátrico, deve ser considerada, com avaliação médica (de preferência saúde mental)." : ""}`);
        else linhas.push(`<b>Bupropiona contraindicada</b> (${[C("conv") ? "risco de convulsão" : "", C("imao") ? "IMAO: esperar 15 dias após suspender" : ""].filter(Boolean).join("; ")}).`);
        if (C("iam")) linhas.push("⚠️ IAM há menos de 15 dias: evitar TRN nas 2 primeiras semanas; uso antes disso só por decisão médica, com quadro cardiovascular estável.");
        if (!adOk && !rapOk && !bupOk) return hdOut(out, "alto", `<b>Sem medicamento possível pelo PCDT.</b> ${acons} Discutir com o médico.`);
        hdOut(out, "medio", `${acons}<br>${linhas.map((l) => "• " + l).join("<br>")}<br><b>A TRN só começa no dia em que parar de fumar</b>, nunca junto com o cigarro.`);
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="ecn"]', raiz).forEach((el) => {
      const out = $("[data-saida]", el);
      const upd = () => {
        const t = $$("select[data-k]", el).reduce((a, s) => a + (+s.value || 0), 0);
        const [g, cls] = t <= 2 ? ["ausente", "baixo"] : t <= 5 ? ["leve", "medio"] : t <= 8 ? ["moderada", "alto"] : ["severa", "alto"];
        hdOut(out, cls, `<span class="grande">Escore ${t} de 10</span><br>Neuropatia <b>${g}</b> (0–2 ausente · 3–5 leve · 6–8 moderada · 9–10 severa).` + (t >= 3 ? " Excluir outras causas (B12, álcool, tireoide) e reforçar o cuidado com os pés." : ""));
      };
      el.addEventListener("change", upd); upd();
    });

    $$('[data-ferramenta="hipo"]', raiz).forEach((el) => {
      const peso = $("input", el), out = $("[data-saida]", el);
      const upd = () => {
        const p = parseFloat(String(peso.value).replace(",", "."));
        if (!(p > 0)) { out.className = "resultado"; out.textContent = "Informe o peso."; return; }
        const g = 0.3 * p;
        out.className = "resultado";
        out.innerHTML = `<span class="grande">${fmt(g)} g de carboidrato</span> de rápida absorção (${fmt(p)} kg × 0,3 g/kg)<br><small>Referência: 15 g ≈ 150 mL de refrigerante comum ou de suco de fruta ≈ 1 colher de sopa de açúcar ou de mel. ${fmt(g)} g ≈ ${fmt(g / 15 * 150)} mL de refrigerante comum ou suco.</small>`;
      };
      peso.addEventListener("input", upd); upd();
    });

    $$('[data-ferramenta="insulina"]', raiz).forEach((el) => {
      const v = (k) => { const i = $(`[data-k="${k}"]`, el); return i ? parseFloat(String(i.value).replace(",", ".")) : NaN; };
      const saida = (k) => $(`[data-saida="${k}"]`, el);
      const r5 = (x) => Math.round(x);
      const upd = () => {
        const peso = v("peso"), o1 = saida("inicio");
        if (peso > 0) {
          o1.className = "resultado";
          o1.innerHTML = `<span class="grande">10 UI ou ${r5(0.1 * peso)} a ${r5(0.2 * peso)} UI</span> de NPH antes de dormir (0,1–0,2 UI/kg)<br>` +
            `Ajustar <b>+2 UI a cada 3 dias</b> até jejum de 80–130 mg/dL; jejum &lt; 70 ou hipoglicemia noturna → reduzir 2 a 4 UI.<br>` +
            `<small>Limites: basal máxima ${r5(0.5 * peso)} UI/dia (0,5 UI/kg; ${r5(0.75 * peso)} UI só na obesidade com resistência importante). Dose total diária esperada no DM2: ${r5(0.5 * peso)}–${r5(1.0 * peso)} UI (50% basal / 50% bolus).</small>`;
        } else { o1.className = "resultado"; o1.textContent = "Informe o peso."; }

        const noturna = v("noturna"), o2 = saida("divisao");
        if (noturna > 0) {
          const tot = noturna * 0.8, manha = tot * 2 / 3, noite = tot / 3;
          o2.className = "resultado";
          o2.innerHTML = `80% de ${fmt(noturna)} UI = <b>${fmt(tot)} UI</b><br><span class="grande">${r5(manha)} UI de manhã + ${r5(noite)} UI antes de dormir</span> (2/3 e 1/3)<br><small>Ajustar a dose da manhã +1 a 3 UI a cada 3 dias até glicemia antes do jantar de 80–130 mg/dL.</small>`;
        } else { o2.className = "resultado"; o2.textContent = "Informe a dose noturna."; }

        const nph = v("nphTotal"), vezes = ($(`[data-k="vezes"]`, el) || {}).value, o3 = saida("glargina");
        if (nph > 0) {
          const dose = vezes === "1" ? nph : nph * 0.8;
          o3.className = "resultado";
          o3.innerHTML = `<span class="grande">Glargina ${r5(dose)} UI, 1 vez ao dia</span>` +
            (vezes === "1" ? " (conversão 1:1)" : ` (${fmt(nph)} UI − 20%; de preferência no horário da maior dose anterior de NPH)`) +
            `<br><small>Ajustar pela glicemia de jejum, com titulação em intervalos de até 3 dias. Manter a insulina prandial (regular), se em uso.</small>`;
        } else { o3.className = "resultado"; o3.textContent = "Informe a dose de NPH."; }

        const dtdi = v("dtdi"), glic = v("glic"), alvo = v("alvo"), o4 = saida("fc");
        const fc = dtdi > 0 ? 1800 / dtdi : 50;
        if (glic > 0 && alvo > 0) {
          const ui = glic > alvo ? (glic - alvo) / fc : 0;
          o4.className = "resultado" + (ui > 0 ? "" : " baixo");
          o4.innerHTML = `Fator de correção: <b>${fmt(fc)} mg/dL por UI</b> ${dtdi > 0 ? `(1.800 ÷ ${fmt(dtdi)})` : "(FC inicial = 50)"}<br>` +
            (ui > 0 ? `<span class="grande">${fmt(ui)} UI</span> de correção (${fmt(glic)} − ${fmt(alvo)} = ${fmt(glic - alvo)} mg/dL ÷ ${fmt(fc)}), somadas à dose prandial prescrita` : "Glicemia dentro do objetivo: sem dose de correção.");
        } else { o4.className = "resultado"; o4.innerHTML = `Fator de correção: <b>${fmt(fc)} mg/dL por UI</b>. Informe a glicemia e o objetivo.`; }
      };
      el.addEventListener("input", upd); el.addEventListener("change", upd); upd();
    });

    $$("[data-filtro]", raiz).forEach((inp) => {
      const tab = document.getElementById(inp.dataset.filtro);
      inp.addEventListener("input", () => {
        const q = norm(inp.value.trim());
        $$("tbody tr", tab).forEach((tr) => tr.classList.toggle("oculto", !!q && !norm(tr.textContent).includes(q)));
      });
    });
  }

  /* ---------- texto puro de uma seção (busca e "Pergunte aos guias") ---------- */
  function partesSecao(s) {
    const partes = [s.titulo || "", s.html || "", s.intro || "", s.nota || "", s.sim || "", s.nao || ""];
    (s.itens || []).forEach((x) => partes.push(Array.isArray(x) ? x.join(": ") : x && x.url ? x.titulo + ". " + (x.desc || "") : x));
    (s.grupos || []).forEach((gr) => { partes.push(gr.nome); gr.itens.forEach((it) => partes.push(it.f + ": " + (it.a || "") + " " + (it.c || ""))); });
    if (s.head && s.rows) s.rows.forEach((r) => partes.push(r[0] && r[0].grupo ? r[0].grupo : r.map((c, k) => (k ? textoPuro(s.head[k] || "") + ": " : "") + c).join(" — ")));
    (s.passos || []).forEach((p) => partes.push(p.pergunta, ...(p.itens || []), p.sim ? p.sim.html : "", p.nao ? p.nao.html : ""));
    (s.criterios || []).forEach((c) => partes.push(c.nome, ...c.itens));
    (s.dimensoes || []).forEach((d) => partes.push(d.nome + ": " + d.itens.join(" ")));
    (s.faixas || []).forEach((f) => partes.push(f.rotulo + ": " + f.texto));
    (s.etapas || []).forEach((e) => partes.push((e.tag ? e.tag + " — " : "") + e.titulo, ...(e.itens || []), ...(e.ramos || []).map((r) => r.rotulo + ": " + r.html)));
    (s.marcos || []).forEach((m) => partes.push(m.quando + ": " + m.oque));
    if (s.a && s.a.passos) partes.push(s.a.rotulo, ...s.a.passos, s.b.rotulo, ...s.b.passos);
    return partes;
  }

  /* ---------- "Pergunte aos guias": respostas com os trechos dos próprios guias (offline, sem IA) ---------- */
  const PARADAS = new Set(("a o as os um uma uns umas de do da dos das no na nos nas em por para pra com sem e ou que qual quais quanto quantos quanta quantas " +
    "como quando onde porque por que se ser sao é eh esta estao foi tem ter deve devo devem pode posso podem fazer faco faz fica qual " +
    "ao aos à às pelo pela pelos pelas me mim meu minha seu sua seus suas isso isto esse essa este esta ele ela eles elas voce voces " +
    "mais menos muito muita sobre entre ate apos antes depois ja nao sim tambem ainda so apenas cada todo toda todos todas outro outra " +
    "paciente pessoa pessoas usar uso usa usando dia dias caso casos").split(/\s+/));
  // radical simples: os 6 primeiros caracteres de palavras longas ("aplicar" e "aplicação" → "aplica")
  const SINONIMOS = { hipo: "hipogl", hiper: "hiperg", has: "hipert", pa: "pressa", dm: "diabet", gestante: "gestac", gestantes: "gestac", gravida: "gestac", gravidas: "gestac", gravidez: "gestac",
    crianca: "crianc", criancas: "crianc", idosa: "idoso", idosos: "idoso", idosas: "idoso", geladeira: "refrig", atb: "antimi", antibiotico: "antimi", antibioticos: "antimi" };
  const raiz = (w) => {
    if (SINONIMOS[w]) return SINONIMOS[w];
    if (w.length > 6) return w.slice(0, 6);
    if (w.length > 3 && /s$/.test(w) && !/\d/.test(w)) return w.slice(0, -1);
    return w;
  };
  const termosDe = (q) => [...new Set(norm(q).replace(/[^a-z0-9→,.%+-]+/g, " ").split(/\s+/)
    .map((w) => w.replace(/^[,.]+|[,.]+$/g, "")).filter((w) => w && (w.length > 2 || /\d/.test(w)) && !PARADAS.has(w)).map(raiz))];

  // números curtos ("2", "30") só contam como palavra inteira, para não casar com "192" ou "300"
  const conta = (texto, x) => /^\d+$/.test(x) ? (texto.match(new RegExp("(^|[^0-9])" + x + "(?![0-9])", "g")) || []).length : texto.split(x).length - 1;
  let trechos = null;
  function montarTrechos() {
    trechos = [];
    for (const g of GUIAS) for (const t of topicosDe(g)) t.secoes.forEach((s, n) => {
      const texto = textoPuro(partesSecao(s).join(" · "));
      if (!texto) return;
      trechos.push({ g, t, s, n, texto, ntexto: norm(texto), ncab: norm(t.titulo + " " + t.resumo + " " + textoPuro(s.titulo || "")) });
    });
  }

  function responder(pergunta, gid) {
    if (!trechos) montarTrechos();
    const termos = termosDe(pergunta);
    if (!termos.length) return { termos, res: [] };
    const base = trechos.filter((c) => !gid || c.g.id === gid);
    const N = base.length || 1;
    const df = Object.fromEntries(termos.map((x) => [x, base.filter((c) => conta(c.ntexto, x) || conta(c.ncab, x)).length]));
    const res = base.map((c) => {
      let score = 0, achados = 0;
      for (const x of termos) {
        if (!df[x]) continue;
        const idf = Math.log(1 + N / df[x]);
        const noTexto = Math.min(4, conta(c.ntexto, x)), noCab = conta(c.ncab, x) ? 1 : 0;
        if (noTexto || noCab) achados++;
        score += idf * (noTexto + noCab * 3);
      }
      return { ...c, score: achados ? score * (achados / termos.length) ** 2 : 0, achados };
    }).filter((c) => c.score > 0).sort((a, b) => b.score - a.score);
    // no máximo 2 trechos do mesmo tópico, para variar as fontes
    const porTopico = {}, out = [];
    for (const c of res) { const k = c.g.id + "/" + c.t.id; porTopico[k] = (porTopico[k] || 0) + 1; if (porTopico[k] <= 2) out.push(c); if (out.length >= 6) break; }
    return { termos, res: out };
  }

  function frasesRelevantes(c, termos) {
    const frases = c.texto.split(/(?<=[.;!?])\s+|\s·\s/).map((f) => f.trim()).map((f) => f.replace(/^·\s*/, "")).filter((f) => f.length > 3);
    const pont = frases.map((f, i) => ({ f, i, p: termos.filter((x) => conta(norm(f), x)).length })).filter((o) => o.p > 0);
    pont.sort((a, b) => b.p - a.p || a.i - b.i);
    const escolhidas = pont.slice(0, 3).sort((a, b) => a.i - b.i).map((o) => o.f);
    let txt = (escolhidas.length ? escolhidas : frases.slice(0, 2)).join(" … ");
    if (txt.length > 420) txt = txt.slice(0, 417) + "…";
    let h = esc(txt);
    termos.filter((x) => x.length > 2).forEach((x) => { h = destacarSemAcento(h, x); });
    return h;
  }

  function renderPerguntar(params) {
    const gid = params.get("g") || "";
    const pergunta = params.get("p") || "";
    const exemplos = ["Como tratar hipoglicemia nível 2?", "Dose inicial de NPH no DM2", "Por quanto tempo a insulina aberta pode ser usada?", "Quais contatos recebem BCG na hanseníase?", "Amoxicilina na otite em criança"];
    let corpo = "";
    if (pergunta) {
      const { termos, res } = responder(pergunta, gid);
      corpo = res.length ? `
        <p class="muted" style="margin:0 0 10px">Trechos dos guias que respondem à sua pergunta, do mais relevante para o menos. Toque para abrir o tópico completo.</p>
        ${res.map((c) => `
          <a class="card resposta" href="#/${c.g.id}/${c.t.id}?q=${encodeURIComponent(termos.join(" "))}" style="--cor:${c.g.cor || "var(--accent)"}">
            <span class="onde">${esc(c.g.sigla)} · ${esc(grupoDe(c.g, c.t.grupo).nome)}</span>
            <strong>${esc(c.t.titulo)}${c.s.titulo ? ` — ${esc(textoPuro(c.s.titulo))}` : ""}</strong>
            <p>${frasesRelevantes(c, termos)}</p>
            <small class="muted">${c.t.fonte ? esc(c.t.fonte) : esc(c.g.titulo)} · pág. ${c.t.pag}</small>
          </a>`).join("")}`
        : `<div class="card bloco"><p>Não encontrei esse assunto ${gid ? "neste guia" : "nos guias"}. Tente outras palavras (ex.: o nome do medicamento ou da condição)${gid ? ` ou <a href="#/perguntar?p=${encodeURIComponent(pergunta)}">pergunte a todos os guias</a>` : ""}.</p></div>`;
    }
    app.innerHTML = `
      <section class="card hero" style="grid-template-columns:1fr">
        <div>
          <p class="eyebrow">Funciona sem internet</p>
          <h1>Pergunte ${gid && guia(gid) ? "ao guia" : "aos guias"}</h1>
          <p>Escreva sua dúvida como falaria com um colega. A resposta vem <b>com o texto dos próprios guias</b>, indicando o tópico e a página — sem inteligência artificial, sem inventar nada.</p>
          <form class="perguntar-form" data-perguntar>
            <textarea name="p" rows="2" placeholder="Ex.: qual a dose de NPH para começar no DM2?" aria-label="Sua pergunta">${esc(pergunta)}</textarea>
            <div class="perguntar-linha">
              <select name="g" aria-label="Onde procurar">
                <option value="">Todos os guias</option>
                ${GUIAS.map((g) => `<option value="${g.id}" ${g.id === gid ? "selected" : ""}>${esc(g.titulo)}</option>`).join("")}
              </select>
              <button class="btn primario" type="submit">Perguntar</button>
            </div>
          </form>
          ${pergunta ? "" : `<div class="exemplos">${exemplos.map((x) => `<button class="chip-ex" type="button" data-exemplo="${esc(x)}">${esc(x)}</button>`).join("")}</div>`}
        </div>
      </section>
      <div class="respostas">${corpo}</div>`;
    const form = $("[data-perguntar]", app);
    const ir = (p, g) => { location.hash = `#/perguntar?${new URLSearchParams({ ...(g ? { g } : {}), p }).toString()}`; };
    form.addEventListener("submit", (e) => { e.preventDefault(); const p = form.p.value.trim(); if (p) ir(p, form.g.value); });
    form.p.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
    $$("[data-exemplo]", app).forEach((b) => b.addEventListener("click", () => ir(b.dataset.exemplo, form.g.value)));
    if (!pergunta) setTimeout(() => form.p.focus(), 30);
  }

  /* ---------- bolinha flutuante do "Pergunte aos guias" ---------- */
  const bolinha = $("#chat-bolinha"), painel = $("#chat-painel"), chatCorpo = $("#chat-corpo"), chatForm = $("#chat-form");
  const EXEMPLOS_CHAT = ["Como tratar hipoglicemia nível 2?", "Dose inicial de NPH no DM2", "Quais contatos recebem BCG?", "Onde aplicar insulina na gestante?"];
  let chatIniciado = false;
  function chatBoasVindas() {
    chatCorpo.innerHTML = `<div class="msg bot">Olá! Escreva sua dúvida e eu mostro <b>os trechos dos guias</b> que respondem, com tópico e página.<div class="exemplos">${EXEMPLOS_CHAT.map((x) => `<button class="chip-ex" type="button" data-chat-ex="${esc(x)}">${esc(x)}</button>`).join("")}</div></div>`;
  }
  function abrirChat() {
    const { guiaId } = rotaAtual();
    chatForm.g.innerHTML = `<option value="">Todos os guias</option>` + GUIAS.map((g) => `<option value="${g.id}">${esc(g.titulo)}</option>`).join("");
    if (!chatIniciado) { chatBoasVindas(); chatIniciado = true; chatForm.g.value = guia(guiaId) ? guiaId : ""; }
    painel.hidden = false; bolinha.setAttribute("aria-expanded", "true"); bolinha.classList.add("aberta");
    setTimeout(() => chatForm.p.focus(), 30);
  }
  function fecharChat() { painel.hidden = true; bolinha.setAttribute("aria-expanded", "false"); bolinha.classList.remove("aberta"); }
  function perguntarNoChat(p) {
    const gid = chatForm.g.value;
    const { termos, res } = responder(p, gid);
    const q = encodeURIComponent(termos.join(" "));
    const resposta = res.length
      ? `<div class="msg bot"><small class="muted">Encontrei ${res.length > 3 ? "estes trechos" : res.length === 1 ? "este trecho" : "estes trechos"}${gid ? " neste guia" : ""}:</small>
          ${res.slice(0, 4).map((c) => `
            <a class="chat-res" href="#/${c.g.id}/${c.t.id}?q=${q}" style="--cor:${c.g.cor || "var(--accent)"}">
              <span class="onde">${esc(c.g.sigla)} · ${esc(c.t.titulo)}</span>
              <span class="txt">${frasesRelevantes(c, termos)}</span>
              <small class="muted">pág. ${c.t.pag} · abrir tópico ›</small>
            </a>`).join("")}
          <a class="chat-mais" href="#/perguntar?${new URLSearchParams({ ...(gid ? { g: gid } : {}), p }).toString()}">Ver todos os resultados</a></div>`
      : `<div class="msg bot">Não encontrei esse assunto${gid ? " neste guia" : " nos guias"}. Tente outras palavras, como o nome do medicamento ou da condição${gid ? ", ou escolha “Todos os guias”" : ""}.</div>`;
    chatCorpo.insertAdjacentHTML("beforeend", `<div class="msg eu">${esc(p)}</div>${resposta}`);
    chatCorpo.scrollTop = chatCorpo.scrollHeight;
  }
  bolinha.addEventListener("click", () => (painel.hidden ? abrirChat() : fecharChat()));
  $("[data-chat-fechar]").addEventListener("click", fecharChat);
  chatForm.addEventListener("submit", (e) => { e.preventDefault(); const p = chatForm.p.value.trim(); if (!p) return; chatForm.p.value = ""; perguntarNoChat(p); });
  chatForm.p.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); chatForm.requestSubmit(); } });
  chatCorpo.addEventListener("click", (e) => {
    const ex = e.target.closest("[data-chat-ex]");
    if (ex) { perguntarNoChat(ex.dataset.chatEx); return; }
    if (e.target.closest("a")) fecharChat();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !painel.hidden) fecharChat(); });
  // a bolinha some na própria página do Pergunte aos guias
  const ajustarBolinha = () => { const naPagina = rotaAtual().guiaId === "perguntar"; bolinha.hidden = naPagina; if (naPagina) fecharChat(); };

  /* ---------- busca ---------- */
  let indice = null;
  function montarIndice() {
    indice = [];
    for (const g of GUIAS) for (const t of topicosDe(g)) {
      const partes = [t.titulo, t.resumo];
      for (const s of t.secoes) partes.push(...partesSecao(s));
      const texto = textoPuro(partes.join(" · "));
      indice.push({ g, t, texto, ntexto: norm(texto), ntitulo: norm(t.titulo + " " + t.resumo) });
    }
  }

  function buscar(q) {
    if (!indice) montarIndice();
    const termos = norm(q).split(/\s+/).filter((x) => x.length > 1);
    if (!termos.length) return [];
    return indice
      .filter((e) => termos.every((x) => e.ntexto.includes(x) || e.ntitulo.includes(x)))
      .map((e) => {
        let score = 0;
        termos.forEach((x) => { if (norm(e.t.titulo).includes(x)) score += 10; if (e.ntitulo.includes(x)) score += 3; score += Math.min(5, e.ntexto.split(x).length - 1); });
        return { ...e, score };
      })
      .sort((a, b) => b.score - a.score);
  }

  function trecho(e, termos) {
    const pos = Math.max(0, e.ntexto.indexOf(termos[0]));
    const ini = Math.max(0, pos - 60), fim = Math.min(e.texto.length, pos + 110);
    let s = esc((ini > 0 ? "…" : "") + e.texto.slice(ini, fim) + (fim < e.texto.length ? "…" : ""));
    termos.forEach((x) => { s = destacarSemAcento(s, x); });
    return s;
  }
  // Marca o termo ignorando acentos; só mexe no texto fora de tags.
  // (norm() preserva o comprimento para caracteres latinos pré-compostos, então os índices batem.)
  function destacarSemAcento(html, termo) {
    return html.replace(/(^|>)([^<]+)/g, (m, a, txt) => {
      const n = norm(txt);
      const t = norm(termo);
      let out = "", i = 0, k;
      while ((k = n.indexOf(t, i)) !== -1) {
        let fim = k + t.length;
        while (fim < n.length && /[a-z0-9]/.test(n[fim])) fim++; // completa a palavra ("hipogl" → "hipoglicemia")
        out += txt.slice(i, k) + "<mark>" + txt.slice(k, fim) + "</mark>"; i = fim;
      }
      return a + out + txt.slice(i);
    });
  }

  const busca = $("#busca"), bInput = $("#busca-input"), bRes = $("#busca-resultados");
  let sel = 0;
  function abrirBusca() {
    busca.hidden = false;
    bInput.value = "";
    desenharResultados();
    setTimeout(() => bInput.focus(), 10);
  }
  function fecharBusca() { busca.hidden = true; }
  function desenharResultados() {
    const q = bInput.value.trim();
    if (!q) {
      bRes.innerHTML = `<div class="busca-vazio">Digite um diagnóstico, medicamento ou tópico.<br><small>Ex.: “sífilis”, “amoxicilina”, “gestante”, “raiva”.</small></div>`;
      return;
    }
    const termos = norm(q).split(/\s+/).filter((x) => x.length > 1);
    const res = buscar(q).slice(0, 30);
    sel = 0;
    bRes.innerHTML = res.length
      ? res.map((e, k) => `<a class="res ${k === 0 ? "sel" : ""}" href="#/${e.g.id}/${e.t.id}?q=${encodeURIComponent(q)}"><span class="onde">${esc(e.g.sigla)} · ${esc(grupoDe(e.g, e.t.grupo).nome)}</span><strong>${destacarSemAcento(esc(e.t.titulo), termos[0] || "")}</strong><span class="trecho">${trecho(e, termos)}</span></a>`).join("")
      : `<div class="busca-vazio">Nenhum resultado para “${esc(q)}”.</div>`;
  }
  bInput.addEventListener("input", desenharResultados);
  bInput.addEventListener("keydown", (e) => {
    const itens = $$(".res", bRes);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!itens.length) return;
      itens[sel].classList.remove("sel");
      sel = (sel + (e.key === "ArrowDown" ? 1 : itens.length - 1)) % itens.length;
      itens[sel].classList.add("sel");
      itens[sel].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && itens[sel]) { location.hash = itens[sel].getAttribute("href"); fecharBusca(); }
  });
  bRes.addEventListener("click", (e) => { if (e.target.closest(".res")) fecharBusca(); });
  $("#busca-fechar").addEventListener("click", fecharBusca);
  busca.addEventListener("click", (e) => { if (e.target === busca) fecharBusca(); });
  $("#btn-busca").addEventListener("click", abrirBusca);
  document.addEventListener("click", (e) => { if (e.target.closest("[data-abrir-busca]")) abrirBusca(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !busca.hidden) fecharBusca();
    const digitando = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (!digitando && (e.key === "/" || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)))) { e.preventDefault(); abrirBusca(); }
  });

  // destaca o termo buscado dentro do tópico e rola até a primeira ocorrência
  function destacar(q) {
    const termos = norm(q).split(/\s+/).filter((x) => x.length > 1);
    if (!termos.length) return;
    const art = $("article", app);
    const walker = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest("script,style,input,select,.navsec,.topico-cab h1") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nos = [];
    while (walker.nextNode()) nos.push(walker.currentNode);
    let primeiro = null;
    for (const no of nos) {
      const n = norm(no.nodeValue);
      const achados = [];
      termos.forEach((t) => { let i = 0, k; while ((k = n.indexOf(t, i)) !== -1) { achados.push([k, k + t.length]); i = k + t.length; } });
      if (!achados.length) continue;
      achados.sort((a, b) => a[0] - b[0]);
      const frag = document.createDocumentFragment();
      let pos = 0;
      for (const [a, b] of achados) {
        if (a < pos) continue;
        frag.append(no.nodeValue.slice(pos, a));
        const m = document.createElement("mark");
        m.className = "destaque";
        m.textContent = no.nodeValue.slice(a, b);
        frag.append(m);
        primeiro = primeiro || m;
        pos = b;
      }
      frag.append(no.nodeValue.slice(pos));
      no.replaceWith(frag);
    }
    if (primeiro) setTimeout(() => primeiro.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  }

  /* ---------- PWA ---------- */
  let promptInstalar = null;
  // Já aberto como app instalado: não oferece instalar de novo.
  // Só mostra o botão dentro do navegador comum (display-mode: browser).
  const instalado = () => !matchMedia("(display-mode: browser)").matches || navigator.standalone === true;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); promptInstalar = e; $("#btn-instalar").hidden = instalado(); });
  $("#btn-instalar").addEventListener("click", async () => {
    if (!promptInstalar) return;
    promptInstalar.prompt();
    await promptInstalar.userChoice;
    promptInstalar = null;
    $("#btn-instalar").hidden = true;
  });
  window.addEventListener("appinstalled", () => { promptInstalar = null; $("#btn-instalar").hidden = true; });
  const statusRede = () => { $("#status-offline").hidden = navigator.onLine; };
  window.addEventListener("online", statusRede);
  window.addEventListener("offline", statusRede);
  statusRede();

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").then((reg) => {
      reg.addEventListener("updatefound", () => {
        const nw = reg.installing;
        nw && nw.addEventListener("statechange", () => {
          if (nw.state === "installed" && navigator.serviceWorker.controller) avisarAtualizacao();
        });
      });
      // app instalado que fica aberto em segundo plano: procurar versão nova ao voltar para ele
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
    }).catch(() => {});
    function avisarAtualizacao() {
      $("#rodape-versao").innerHTML = 'Nova versão disponível — <a href="#" data-recarregar>atualizar agora</a>.';
      if (!$("#aviso-atualizacao")) {
        const d = document.createElement("div");
        d.id = "aviso-atualizacao"; d.setAttribute("role", "status");
        d.innerHTML = '<span>🔄 Nova versão do Guia + Enfermagem disponível.</span><button class="btn primario" data-recarregar>Atualizar agora</button>';
        document.body.appendChild(d);
      }
      $$("[data-recarregar]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); location.reload(); }));
    }
    navigator.serviceWorker.addEventListener("message", (e) => {
      if (e.data && e.data.versao) $("#rodape-versao").textContent = "Versão " + e.data.versao + " · disponível offline";
    });
    navigator.serviceWorker.ready.then((r) => r.active && r.active.postMessage("versao"));
  }

  /* ---------- início ---------- */
  window.addEventListener("hashchange", () => { render(); ajustarBolinha(); if (!rotaAtual().q) window.scrollTo(0, 0); });
  ajustarBolinha();
  carregarGuias()
    .then(() => { render(); })
    .catch((err) => { app.innerHTML = `<div class="card bloco"><h2>Não foi possível carregar o conteúdo</h2><p>${esc(err.message)}</p><p>Conecte-se à internet uma vez para baixar os guias.</p></div>`; });
})();
