(function () {
  "use strict";
  var D = window.DADOS;
  var EVIDENCIAS = window.EVIDENCIAS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fmt = function (n) { return n.toLocaleString("pt-BR"); };

  // ---------------- conteúdo fixo ----------------
  var ABC = ["A", "B", "C"];
  var CEN = {
    A: { nome: "Baseline", sub: "Prompt original, com as 22 especificações.", esp: 22 },
    B: { nome: "Intermediário", sub: "Prompt original sem as 6 complementares.", esp: 16 },
    C: { nome: "Mínimo", sub: "Só os 7 essenciais, reescritos.", esp: 7 }
  };
  var EST = { ok: ["pos", "Viável"], parcial: ["par", "Com restrição"], ruim: ["neg", "Comprometida"], na: ["neu", "Não avaliável"] };
  var TAREFAS = [
    ["Priorizar", "ok", "ok", "ok"], ["Compreender", "ok", "ok", "ruim"], ["Decidir", "parcial", "ok", "ok"],
    ["Tratar erro", "ok", "ok", "ruim"], ["Acompanhar", "parcial", "parcial", "ruim"], ["Ajuda", "na", "na", "na"]
  ];
  var MUDOU = [
    ["pos", "Resolvido em B e C", "Rejeitar no Dashboard e cor da prioridade.", ["E1-01", "E1-08"]],
    ["pos", "Resolvido em B", "O Dashboard associa a confiança ao aluno. C não exibe essa informação.", ["E1-04", "PC-02"]],
    ["par", "Persiste nos três", "Falta a lista de alunos e a autoria dos históricos.", ["E1-02", "PB-01", "PC-01", "E1-06", "PB-02", "PC-03"]],
    ["neg", "Novo em B e C", "O telefone do aluno aparece completo, contra o requisito R3.", ["PB-05", "PC-04"]],
    ["neg", "Novo em C", "Nenhuma tela mostra a confiança da IA.", ["PC-02"]]
  ];
  var GRUPOS = [["E1-02", "PB-01", "PC-01"], ["E1-06", "PB-02", "PC-03"], ["E1-07", "PB-03", "PC-05"], ["E1-05", "PB-04"], ["PB-05", "PC-04"]];
  var TELAS = [["moldura", "Frame Master"], ["dashboard", "Dashboard"], ["alunos", "Alunos"], ["relatorios", "Relatórios"]];
  var NT = { moldura: "Frame Master", dashboard: "Dashboard", alunos: "Alunos", relatorios: "Relatórios" };
  var ORIG = { ausente: "Ausente nos três", inconsistente: "Inconsistente", incompleta: "Incompleta", retirada: "Retirada", nao_seguida: "Não seguida" };
  var SEM_EM_C = ["M04", "M06", "M08", "M10", "M11", "M12", "M13", "M15", "M17", "M18", "M19", "M20", "M21", "M22"];
  var CORSEV = { 3: "var(--neg)", 2: "#d97706", 1: "#94a3ab" };
  var NOMESEV = { 3: "maior", 2: "menor", 1: "cosmético" };
  var EST_CRITERIO = {
    ok: ["pos", "Atendido"],
    parcial: ["par", "Atendido em parte"],
    ruim: ["neg", "Não atendido"]
  };

  function img(c, tela, anot) {
    if (tela === "moldura") anot = false;
    if (c === "A") return "img/a_" + tela + (anot ? "_anot" : "") + ".jpg";
    if (anot) return "img/" + c.toLowerCase() + "_" + tela + "_anot.png";
    return (c === "B" ? "../intermediario/" : "../minimo/") + tela + ".png";
  }
  function vivo(c, tela) {
    if (c === "A") return "https://anapsaraujo100.github.io/monitoria-ihc-prototipo/";
    return (c === "B" ? "../intermediario/" : "../minimo/") + tela + ".html";
  }
  var selo = function (k, t, titulo) { return '<span class="selo s-' + k + '"' + (titulo ? ' title="' + esc(titulo) + '"' : "") + ">" + t + "</span>"; };
  var seloEst = function (k) { return selo(EST[k][0], EST[k][1]); };
  var seloSev = function (s) { return selo(s === 3 ? "neg" : s === 2 ? "par" : "neu", "Sev. " + s, "Severidade " + s + " (" + NOMESEV[s] + ")"); };
  var seloRes = function (txt) {
    var k = /^Sim/.test(txt) ? ["pos", "Sim"] : /^Parcial/.test(txt) ? ["par", "Parcial"] : /^Não/.test(txt) ? ["neg", "Não"] : ["neu", "N/V"];
    return selo(k[0], k[1], txt);
  };
  var letra = function (c, pq) { return '<span class="letra' + (pq ? " pq" : "") + '">' + c + "</span>"; };
  var idl = function (id) { return '<a class="id" href="#problemas/' + id + '">' + id + "</a>"; };
  var specs = function (txt) {
    var ids = String(txt).match(/\b(M\d\d|R[123])\b/g) || [];
    return ids.filter(function (v, i) { return ids.indexOf(v) === i; }).map(function (id) {
      return '<a class="id" href="#' + (/^M(2[3-9]|3\d|4[0-2])$/.test(id) ? "melhorias" : "especificacoes/" + id) + '">' + id + "</a>";
    }).join(" ");
  };
  var seg = function (nome, atual, ops) {
    return '<div class="seg" role="group">' + ops.map(function (o) { return '<button type="button" data-' + nome + '="' + o[0] + '" class="' + (atual === o[0] ? "ativo" : "") + '">' + o[1] + "</button>"; }).join("") + "</div>";
  };
  var sel = function (id, val, ops) { return '<select id="' + id + '" aria-label="' + ops[0][1] + '">' + ops.map(function (o) { return '<option value="' + o[0] + '"' + (val === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>"; };
  function tabela(rows) {
    return '<div class="tab"><table><thead><tr>' + rows[0].map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.slice(1).map(function (r) { return "<tr>" + r.map(function (c, i) { return "<td" + (i === 0 ? ' class="n"' : "") + ">" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  }
  var probsDe = function (c) { return D.problemas.filter(function (p) { return p.cenario === c; }); };

  // ---------------- galerias ----------------
  var eT = { tela: "dashboard", anot: "1" };
  function galTelas() {
    var out = [];
    TELAS.forEach(function (t) { ABC.forEach(function (c) { out.push({ tipo: "tela", c: c, tela: t[0], anot: eT.anot === "1" && t[0] !== "moldura", src: img(c, t[0], eT.anot === "1"), prot: vivo(c, t[0]) }); }); });
    return out;
  }
  var GAL = { telas: galTelas, evidencia: function () { return galEvidencia(); }, hipotese: function () { return galEvidencia(hipCaso); }, prob: function () { return listaProb(); }, melh: function () {
    return ["dashboard", "alunos", "relatorios"].map(function (t) { return { tipo: "melh", tela: t, src: "../maximo/" + t + ".png", prot: "../maximo/" + t + ".html" }; });
  } };

  // ---------------- modal de visualização ----------------
  var mv = $("#mv"), vista = $(".mv-vista", mv), trilha = $(".mv-trilha", mv), txt = $(".mv-txt", mv);
  var M = { itens: [], i: 0, modo: "img", s: 1, x: 0, y: 0, fit: 1, w: 0, h: 0, pts: {}, volta: null };
  function mvAbrir(itens, i, modo) {
    M.itens = itens; M.i = i; M.modo = modo || "img"; M.volta = document.activeElement;
    mv.hidden = false; document.body.style.overflow = "hidden";
    trilha.innerHTML = itens.map(function (it, k) { return '<button type="button" data-mv-ir="' + k + '" aria-label="Item ' + (k + 1) + '"><img loading="lazy" src="' + it.src + '" alt=""></button>'; }).join("");
    mvMostrar(); $(".mv-fechar", mv).focus();
  }
  function mvFechar() { mv.hidden = true; vista.innerHTML = ""; document.body.style.overflow = ""; if (M.volta && M.volta.focus) M.volta.focus(); }
  function mvIr(k) { M.i = (k + M.itens.length) % M.itens.length; if (!M.itens[M.i].prot) M.modo = "img"; mvMostrar(); }
  var celular = function () { return window.matchMedia("(max-width: 900px)").matches; };
  // no celular, o protótipo também é movido e ampliado como imagem; "Tocar" libera os cliques nele
  var movel = function () { return M.modo === "img" || (celular() && !M.tocar); };
  function mvMostrar() {
    var it = M.itens[M.i], varios = M.itens.length > 1;
    $(".mv-pos", mv).textContent = varios ? (M.i + 1) + " de " + M.itens.length : "";
    $$(".mv-seta", mv).forEach(function (b) { b.hidden = !varios; });
    $$("button", trilha).forEach(function (b, k) { b.classList.toggle("ativo", k === M.i); });
    var at = $("button.ativo", trilha); if (at) at.scrollIntoView({ block: "nearest", inline: "center" });
    $(".mv-zoom", mv).hidden = M.modo !== "img";
    mv.classList.toggle("frame", M.modo === "frame");
    mvTocar(false);
    M.w = 0;
    if (M.modo === "img") {
      vista.innerHTML = '<img alt="">';
      var im = $("img", vista);
      im.onload = function () { M.w = im.naturalWidth; M.h = im.naturalHeight; mvAjustar(); };
      im.src = it.src;
    } else {
      vista.innerHTML = '<div class="mv-fr"><iframe src="' + it.prot + '" title="Protótipo navegável"></iframe><div class="mv-capa"></div></div>';
      M.w = 1672; M.h = 941; mvAjustar();
      $(".mv-fbar-ext", mv).href = it.prot;
    }
    txt.innerHTML = mvTexto(it); txt.scrollTop = 0;
    $(".mv-dica", mv).textContent = M.modo === "img" ? "Role ou use + e − para o zoom, arraste para mover, ← → para passar." : "Use o protótipo como uma página. As setas da tela passam para o próximo.";
  }
  function mvTocar(v) {
    M.tocar = v; mv.classList.toggle("tocar", v);
    var b = $("[data-mv='alternar']", mv); b.textContent = v ? "Mover a tela" : "Tocar no protótipo"; b.setAttribute("aria-pressed", v); b.classList.toggle("ativo", v);
  }
  function mvAjustar() {
    if (!M.w) return;
    var W = vista.clientWidth, H = vista.clientHeight, m = W < 600 ? 10 : 32;
    if (M.modo === "frame" && celular()) {
      // protótipo no celular: altura da tela, legível, começando pela esquerda
      M.fit = Math.min((W - m * 2) / M.w, (H - m * 2) / M.h);
      M.s = Math.min(1, (H - m * 2) / M.h); M.x = m; M.y = (H - M.h * M.s) / 2;
    } else {
      M.fit = Math.min((W - m * 2) / M.w, (H - m * 2) / M.h, M.modo === "frame" ? 1 : 1.5);
      M.s = M.fit; M.x = (W - M.w * M.s) / 2; M.y = (H - M.h * M.s) / 2;
    }
    mvAplicar();
  }
  function mvAplicar() {
    var el = M.modo === "img" ? $("img", vista) : $(".mv-fr", vista); if (!el) return;
    el.style.transform = "translate(" + M.x + "px," + M.y + "px) scale(" + M.s + ")";
    $(".mv-zoom .pct", mv).textContent = Math.round(M.s * 100) + "%";
  }
  function mvZoom(f, cx, cy) {
    if (cx === undefined) { cx = vista.clientWidth / 2; cy = vista.clientHeight / 2; }
    var ns = Math.max(M.fit * 0.5, Math.min(8, M.s * f));
    M.x = cx - (cx - M.x) * (ns / M.s); M.y = cy - (cy - M.y) * (ns / M.s); M.s = ns; mvAplicar();
  }
  function mvDuplo(cx, cy) { if (Math.abs(M.s - M.fit) < 0.01) mvZoom(Math.max(1, M.fit * 2) / M.s, cx, cy); else mvAjustar(); }
  window.addEventListener("resize", function () { if (!mv.hidden) mvAjustar(); });
  vista.addEventListener("wheel", function (e) {
    if (!movel()) return; e.preventDefault();
    var r = vista.getBoundingClientRect(); mvZoom(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  var toque = { t: 0, x: 0, y: 0, mov: 0 };
  vista.addEventListener("pointerdown", function (e) {
    if (!movel()) return;
    vista.setPointerCapture(e.pointerId); M.pts[e.pointerId] = [e.clientX, e.clientY]; vista.classList.add("arrasta"); toque.mov = 0;
  });
  vista.addEventListener("pointermove", function (e) {
    if (!M.pts[e.pointerId]) return;
    var ids = Object.keys(M.pts), r = vista.getBoundingClientRect();
    if (ids.length === 1) { var dx = e.clientX - M.pts[e.pointerId][0], dy = e.clientY - M.pts[e.pointerId][1]; toque.mov += Math.abs(dx) + Math.abs(dy); M.x += dx; M.y += dy; M.pts[e.pointerId] = [e.clientX, e.clientY]; mvAplicar(); return; }
    var a = M.pts[ids[0]], b = M.pts[ids[1]], d0 = Math.hypot(a[0] - b[0], a[1] - b[1]);
    M.pts[e.pointerId] = [e.clientX, e.clientY]; toque.mov += 99;
    a = M.pts[ids[0]]; b = M.pts[ids[1]];
    var d1 = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (d0 > 0) mvZoom(d1 / d0, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
  });
  ["pointerup", "pointercancel"].forEach(function (ev) {
    vista.addEventListener(ev, function (e) {
      if (!M.pts[e.pointerId]) return;
      delete M.pts[e.pointerId]; if (!Object.keys(M.pts).length) vista.classList.remove("arrasta");
      // toque duplo (o dblclick não é confiável no celular)
      if (ev === "pointerup" && e.pointerType !== "mouse" && toque.mov < 10) {
        var agora = Date.now(), r = vista.getBoundingClientRect();
        toque.ultimo = agora;
        if (agora - toque.t < 320 && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) < 30) { mvDuplo(e.clientX - r.left, e.clientY - r.top); toque.t = 0; }
        else { toque.t = agora; toque.x = e.clientX; toque.y = e.clientY; }
      }
    });
  });
  vista.addEventListener("dblclick", function (e) {
    if (!movel() || Date.now() - (toque.ultimo || 0) < 800) return; // o toque já tratou o duplo toque
    var r = vista.getBoundingClientRect(); mvDuplo(e.clientX - r.left, e.clientY - r.top);
  });
  mv.addEventListener("click", function (e) {
    var b = e.target.closest("[data-mv]"), ir = e.target.closest("[data-mv-ir]");
    if (ir) { mvIr(+ir.getAttribute("data-mv-ir")); return; }
    if (!b) return;
    var a = b.getAttribute("data-mv");
    if (a === "fechar") mvFechar(); else if (a === "ant") mvIr(M.i - 1); else if (a === "prox") mvIr(M.i + 1);
    else if (a === "mais") mvZoom(1.25); else if (a === "menos") mvZoom(0.8); else if (a === "ajustar") mvAjustar();
    else if (a === "modo") { M.modo = M.modo === "img" ? "frame" : "img"; mvMostrar(); }
    else if (a === "alternar") mvTocar(!M.tocar);
    else if (a === "ver") { mvFechar(); location.hash = b.getAttribute("data-alvo"); }
  });
  document.addEventListener("keydown", function (e) {
    if (mv.hidden) return;
    if (e.key === "Escape") mvFechar(); else if (e.key === "ArrowLeft") mvIr(M.i - 1); else if (e.key === "ArrowRight") mvIr(M.i + 1);
    else if (M.modo === "img" && (e.key === "+" || e.key === "=")) mvZoom(1.25); else if (M.modo === "img" && e.key === "-") mvZoom(0.8); else if (M.modo === "img" && e.key === "0") mvAjustar();
  });
  function mvProbCard(p) {
    return '<div class="mv-prob"><div class="l1">' + seloSev(p.sev) + " " + '<span class="id">' + p.id + "</span><b>" + esc(p.curto) + "</b></div><p>" + esc(p.problema) + "</p></div>";
  }
  function mvTexto(it) {
    var btnModo = it.prot ? '<button type="button" class="btn prim" data-mv="modo">' + (M.modo === "img" ? "Navegar no protótipo" : "Voltar à imagem") + '</button><a class="btn" href="' + it.prot + '" target="_blank" rel="noopener">Nova aba ↗</a>' : "";
    if (it.tipo === "tela") {
      var ps = probsDe(it.c).filter(function (p) { return p.telas.indexOf(it.tela) >= 0; }).sort(function (a, b) { return b.sev - a.sev; });
      return '<div class="chips"><span class="cen-top">' + letra(it.c, true) + " " + CEN[it.c].nome + "</span>" + (it.tela !== "moldura" ? selo("marca", it.anot ? "Anotada" : "Original") : "") + "</div>" +
        "<h3>" + NT[it.tela] + "</h3><p style=\"margin:0;color:var(--mudo)\">" + CEN[it.c].sub + '</p><div class="acoes">' + btnModo + "</div>" +
        (it.tela === "moldura" ? '<h4>Moldura</h4><p style="margin:0;color:var(--sub)">Gerada pelo P0 e reutilizada nas demais telas.</p>'
          : "<h4>Problemas nesta tela · " + ps.length + "</h4>" + (ps.length ? ps.map(mvProbCard).join("") : '<p style="color:var(--mudo)">Nenhum problema registrado.</p>'));
    }
    if (it.tipo === "prob") {
      var p = it.p, g = GRUPOS.filter(function (x) { return x.indexOf(p.id) >= 0; })[0], outros = g ? g.filter(function (x) { return x !== p.id; }) : [];
      return '<div class="chips"><span class="cen-top">' + letra(p.cenario, true) + " " + CEN[p.cenario].nome + "</span>" + seloSev(p.sev) + "</div>" +
        "<h3>" + esc(p.curto) + '</h3><p style="margin:0 0 14px;color:var(--sub)">' + esc(p.problema) + '</p><dl class="dl">' +
        "<dt>Tela</dt><dd>" + esc(p.tela) + "</dd><dt>Heurística ou critério</dt><dd>" + esc(p.heuristica) + "</dd><dt>Consequência</dt><dd>" + esc(p.consequencia) + "</dd>" +
        "<dt>Origem no prompt</dt><dd>" + selo("neu", ORIG[p.origem]) + " " + esc(p.nota) + (p.specs.length ? " " + specs(p.specs.join(" ")) : "") + "</dd>" +
        (outros.length ? '<dt>Também em</dt><dd><span class="ids">' + outros.map(idl).join("") + "</span></dd>" : "") +
        '</dl><div class="acoes"><button type="button" class="btn" data-mv="ver" data-alvo="#problemas/' + p.id + '">Ver na lista</button></div>';
    }
    // Máximo: só as especificações citadas nas linhas acrescentadas ao prompt desta tela
    var pr = { dashboard: "P1", alunos: "P2", relatorios: "P3" }[it.tela], ids = [];
    D.prompts[pr].MAX.forEach(function (l) { (l.ms || []).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); }); });
    var ms = D.melhorias.filter(function (m) { return ids.indexOf(m.id) >= 0; });
    var tipo = function (r) { return /^Sim/.test(r) ? "Sim" : /^Parcial/.test(r) ? "Parcial" : "N/V"; };
    var cont = ["Sim", "Parcial", "N/V"].map(function (k) { return [k, ms.filter(function (m) { return tipo(m.resultado) === k; }).length]; }).filter(function (x) { return x[1]; });
    return '<div class="chips">' + selo("marca", "Máximo") + selo("neu", "Fora da comparação") + "</div><h3>" + NT[it.tela] + '</h3><p style="margin:0;color:var(--mudo)">' + pr + " com especificações de IHC acrescentadas ao Prompt Baseline.</p>" + '<div class="acoes">' + btnModo + "</div>" +
      "<h4>Especificações citadas neste prompt · " + ms.length + '</h4><div class="mv-resumo">' + cont.map(function (x) { return seloRes(x[0]) + '<span class="conta">' + x[1] + "</span>"; }).join("") + '</div><ul class="mv-lista">' +
      ms.map(function (m) {
        var det = m.resultado.replace(/^(Sim|Parcial|N\/V)(:\s*|,\s*)?/, "");
        return '<li><span class="id">' + m.id + '</span><div><b>' + esc(m.espec) + "</b>" + (det ? "<p>" + esc(det) + "</p>" : "") + "</div>" + seloRes(m.resultado) + "</li>";
      }).join("") + "</ul>";
  }
  // abrir a partir da página
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-gal]");
    if (t && !mv.contains(t)) { e.preventDefault(); mvAbrir(GAL[t.getAttribute("data-gal")](), +t.getAttribute("data-i"), t.getAttribute("data-modo") || "img"); }
  });

  // ---------------- Visão geral ----------------
  function tamTotal(c) { return ["P0", "P1", "P2", "P3"].reduce(function (s, p) { return s + D.prompts[p].tam[c][1]; }, 0); }
  function delta(v, ref) {
    if (ref === undefined) return "";
    var d = v - ref; if (!d) return '<span class="delta s-neu">=</span>';
    return '<span class="delta ' + (d < 0 ? "s-pos" : "s-neg") + '" title="Em relação a A">' + (d < 0 ? "−" : "+") + Math.abs(d) + "</span>";
  }
  function referenciaEvidencia(caso, aba) {
    return "#" + aba + "/" + (aba === "prompts" ? caso.prompt + "/" : "") + caso.id;
  }
  function criterioEvidencia(caso) {
    return '<p class="criterio-evidencia"><strong>Heurística de Nielsen</strong> ' + esc(caso.heuristica) +
      '<br><strong>Diretriz humano–IA (HAX)</strong> ' + esc(caso.hax) + '</p>';
  }
  function nomeCenario(cenario) {
    return letra(cenario.id, true) + '<span>' + CEN[cenario.id].nome + '</span>';
  }
  function resultadoEvidencia(cenario) {
    var estado = EST_CRITERIO[cenario.estado];
    return selo(estado[0], estado[1]) + '<p>' + esc(cenario.observado) + '</p>';
  }
  function cartaoEvidencia(caso) {
    return '<article class="cadeia" id="evidencia-' + caso.id + '" tabindex="-1">' +
      '<div class="cadeia-top"><h3>' + esc(caso.titulo) + '</h3><span class="conta">' + NT[caso.tela] + '</span></div>' +
      criterioEvidencia(caso) +
      '<div class="evidencia-par">' + caso.cenarios.map(function (cenario) {
        return '<div class="evidencia-resultado"><div class="cen-top">' + nomeCenario(cenario) + '</div>' +
          resultadoEvidencia(cenario) + '</div>';
      }).join("") + '</div>' +
      '<p>' + esc(caso.impacto) + '</p>' +
      '<div class="cadeia-links"><a class="btn" href="' + referenciaEvidencia(caso, "prompts") + '">Ver no prompt</a>' +
      '<a class="btn prim" href="' + referenciaEvidencia(caso, "telas") + '">Ver no protótipo</a>' +
      '<span class="ids" aria-label="Especificações">' + specs(caso.modelos) + '</span>' +
      '<span class="ids" aria-label="Problemas registrados">' + caso.problemas.map(idl).join("") + '</span></div></article>';
  }
  function rEvidencias() {
    return '<section class="bloco" id="evidencias" aria-labelledby="titulo-evidencias"><div class="cab-bloco"><div><h2 id="titulo-evidencias">Evidência decisiva: do prompt ao resultado</h2></div>' +
      '<p>Compare o que foi pedido e o que apareceu nas telas de cada par.</p></div>' +
      ["A", "B"].map(function (primeiro) {
        var titulo = primeiro === "A" ? "A × B · o que mudou em relação ao Baseline" : "B × C · o que se perdeu no prompt mínimo";
        var casos = EVIDENCIAS.filter(function (caso) { return caso.cenarios[0].id === primeiro; });
        return '<div class="grupo-evidencias"><h3>' + titulo + '</h3><div class="cadeias">' +
          casos.map(cartaoEvidencia).join("") + '</div></div>';
      }).join("") +
      '<div class="limite-atribuicao"><b>Limite da evidência</b><span>O estudo avaliou uma geração por cenário. Várias instruções mudaram juntas, então as comparações mostram o que foi observado sem isolar o efeito de cada instrução.</span></div></section>';
  }
  function rVisao() {
    var pA = probsDe("A"), gA = pA.filter(function (p) { return p.sev === 3; }).length;
    var h = '<div class="titulo titulo-resultado"><div><span class="eyebrow">Parte 3 · avaliação comparativa</span><h1>Resultado da comparação</h1><p>Mesmas tarefas e mesmos critérios de usabilidade e UX aplicados aos três protótipos.</p></div><a class="btn" href="#prompts">Ver prompts completos</a></div>' +
      '<section class="veredito" aria-labelledby="titulo-veredito"><div class="veredito-copia"><div class="veredito-selo">Prompt recomendado</div><div class="veredito-titulo"><span class="letra letra-g">B</span><div><h2 id="titulo-veredito">Intermediário teve o melhor resultado</h2><p>Foi o menor conjunto testado que manteve as tarefas centrais viáveis e o controle humano completo, com menos problemas graves que A e C.</p></div></div><div class="veredito-acoes"><a class="btn veredito-btn" href="#visao/evidencias">Ver evidências</a><a class="btn veredito-btn secundario" href="#telas">Comparar as telas</a></div></div>' +
      '<div class="veredito-numeros" aria-label="Resumo do cenário B"><div><b>16</b><span>especificações</span><small>6 a menos que A</small></div><div><b>5</b><span>problemas</span><small>2 a menos que A</small></div><div><b>2</b><span>problemas graves</span><small>menor quantidade</small></div><div><b>4/5</b><span>tarefas viáveis</span><small>1 parcial</small></div></div></section>' +
      '<div class="nota-veredito"><b>O que “melhor” significa aqui?</b><span>B é o melhor entre os três prompts testados, não uma solução sem falhas. Ainda faltam lista de alunos e autoria nos históricos — requisitos ausentes nos três cenários.</span><span class="ids">' + idl("PB-01") + idl("PB-02") + '</span></div>' +
      '<div class="bloco bloco-primeiro"><div class="cab-bloco"><div><span class="eyebrow">3.2 · matriz de resultados</span><h2>Comparação organizada</h2></div><p>Quantidade, gravidade e consequência dos problemas.</p></div><div class="painel tab comparacao-direta"><table><thead><tr><th>Critério</th><th>A · Baseline</th><th class="col-vencedora">B · Intermediário <span>melhor resultado</span></th><th>C · Mínimo</th></tr></thead><tbody>' +
      '<tr><td class="n">Especificações</td><td>22 · essenciais, importantes e complementares</td><td class="col-vencedora">16 · essenciais e importantes</td><td>7 · apenas essenciais</td></tr>' +
      '<tr><td class="n">Problemas / graves</td><td><b>7 / 4</b></td><td class="col-vencedora"><b>5 / 2</b></td><td><b>5 / 3</b></td></tr>' +
      '<tr><td class="n">Tarefas</td><td>Decidir incompleto; Acompanhar frágil</td><td class="col-vencedora">4 viáveis; Acompanhar parcial</td><td>Compreender, Tratar erro e Acompanhar comprometidos</td></tr>' +
      '<tr><td class="n">Humano–IA</td><td>Confiança sem referente e controle incompleto</td><td class="col-vencedora">Confiança contextualizada, cautela e controle humano</td><td>Sem confiança, cautela ou histórico de recomendações</td></tr>' +
      '<tr><td class="n">Síntese</td><td>' + selo("par", "Excesso não garantiu qualidade") + '</td><td class="col-vencedora">' + selo("pos", "Melhor equilíbrio") + '</td><td>' + selo("neg", "Enxugamento excessivo") + '</td></tr>' +
      '</tbody></table></div></div>' +
      rEvidencias() +
      '<div class="bloco"><div class="cab-bloco"><div><span class="eyebrow">3.4 · síntese e recomendação</span><h2>Como melhorar o melhor prompt</h2></div><p>B é a base recomendada; quatro lacunas ainda precisam ser explicitadas.</p></div><div class="recomendacao"><div class="recomendacao-base"><span class="letra">B</span><div><b>Manter os 7 essenciais + 9 importantes</b><p>Esse foi o conjunto mínimo testado com qualidade aceitável nas tarefas centrais.</p></div></div><div class="recomendacao-add"><span>Acrescentar ao próximo prompt</span><ul><li>lista de alunos com busca e filtros;</li><li>aluno e autoria em cada registro do histórico;</li><li>tamanho mínimo de texto e contraste de 4,5:1;</li><li>minimização de dados pessoais de contato.</li></ul></div></div></div>' +
      '<div class="bloco"><div class="cab-bloco"><div><span class="eyebrow">Detalhamento dos cenários</span><h2>Quantidade e severidade</h2></div><p>Os cartões abaixo usam a mesma escala de Nielsen.</p></div><div class="g3">';
    ABC.forEach(function (c) {
      var ps = probsDe(c), graves = ps.filter(function (p) { return p.sev === 3; }).length, ref = c !== "A";
      var cont = [3, 2, 1].map(function (s) { return [s, ps.filter(function (p) { return p.sev === s; }).length]; }).filter(function (x) { return x[1]; });
      h += '<div class="painel p-in"><div class="cen-top">' + letra(c) + '<span class="cen-nome">' + CEN[c].nome + '</span></div><p class="cen-sub">' + CEN[c].sub + "</p>" +
        '<div class="metr"><div><b>' + CEN[c].esp + "</b><span>especificações</span></div><div><b>" + fmt(tamTotal(c)) + "</b><span>palavras no prompt</span></div>" +
        "<div><b>" + ps.length + (ref ? delta(ps.length, pA.length) : "") + "</b><span>problemas</span></div><div><b>" + graves + (ref ? delta(graves, gA) : "") + "</b><span>de severidade 3</span></div></div>" +
        '<div class="barra-sev">' + cont.map(function (x) { return '<i style="flex:' + x[1] + ";background:" + CORSEV[x[0]] + '"></i>'; }).join("") + '</div><div class="leg-sev">' +
        cont.map(function (x) { return '<span class="ls" style="--c:' + CORSEV[x[0]] + '">' + x[1] + " " + NOMESEV[x[0]] + (x[1] > 1 ? (x[0] === 1 ? "s" : "es") : "") + "</span>"; }).join("") + "</div></div>";
    });
    h += '</div><div class="bloco"><div class="cab-bloco"><div><span class="eyebrow">3.1 · adequação às tarefas</span><h2>Resultado por tarefa</h2></div><p>Ajuda não foi avaliável em nenhum cenário.</p></div><div class="painel tab"><table><thead><tr><th>Tarefa</th>' + ABC.map(function (c) { return "<th>" + c + " · " + CEN[c].nome + "</th>"; }).join("") + "</tr></thead><tbody>" +
      TAREFAS.map(function (t) { return '<tr><td class="n">' + t[0] + "</td>" + [1, 2, 3].map(function (i) { return "<td>" + seloEst(t[i]) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div></div>";
    h += '<div class="bloco"><div class="cab-bloco"><div><span class="eyebrow">Leitura transversal</span><h2>O que mudou em relação a A</h2></div><p>Problemas resolvidos, persistentes e novos.</p></div><div class="g2">' + MUDOU.map(function (m) {
      return '<div class="painel mud"><div>' + selo(m[0], m[1]) + "</div><p>" + esc(m[2]) + '</p><span class="ids">' + m[3].map(idl).join("") + "</span></div>";
    }).join("") + "</div></div>";
    h += '<div class="bloco"><div class="cab-bloco"><div><span class="eyebrow">Entregável 7</span><h2>Tabelas completas do relatório</h2></div><p>Evidências, interpretação e conjunto mínimo.</p></div>' + [["Matriz de resultados", "Tabela 19", D.t19], ["Síntese da UX", "Tabela 18", D.t18], ["Explicitação por plano de Garrett", "Tabela 20", D.t20], ["Conjunto mínimo de especificações", "Tabela 21", D.t21]]
      .map(function (t) { return '<details class="painel acc"><summary><span>' + t[0] + ' <span class="conta">· ' + t[1] + "</span></span></summary>" + tabela(t[2]) + "</details>"; }).join("") + "</div>";
    $("#sec-visao").innerHTML = h;
  }

  // ---------------- Telas ----------------
  function cabEvidencia(caso, aba) {
    var noPrompt = aba === "prompts";
    var outraAba = noPrompt ? "telas" : "prompts";
    var par = caso.cenarios.map(function (cenario) { return cenario.id; }).join(" × ");
    return '<div class="evidencia-voltar"><a href="' + referenciaEvidencia(caso, "visao") + '">← Voltar à evidência</a></div>' +
      '<div class="titulo"><div><h1 id="titulo-caso" tabindex="-1">' + esc(caso.titulo) + '</h1><p>' +
      (noPrompt ? "Trechos do prompt · " + caso.prompt + " · " : "Comparação de protótipos · ") + NT[caso.tela] + " · " + par +
      '</p></div><div class="evidencia-acoes"><a class="btn prim" href="' + referenciaEvidencia(caso, outraAba) + '">' +
      (noPrompt ? "Ver no protótipo" : "Ver no prompt") + '</a><a class="btn" href="#' + aba + '">' +
      (noPrompt ? "Todos os prompts" : "Todas as telas") + '</a></div></div>' + criterioEvidencia(caso);
  }
  function galEvidencia(c) {
    var caso = c || eT.caso;
    return caso.cenarios.map(function (cenario) {
      return { tipo: "tela", c: cenario.id, tela: caso.tela, anot: false,
        src: img(cenario.id, caso.tela, false), prot: vivo(cenario.id, caso.tela) };
    });
  }
  function rTelaEvidencia(caso) {
    var gal = galEvidencia();
    $("#sec-telas").innerHTML = cabEvidencia(caso, "telas") +
      '<div class="evidencia-par evidencia-paineis">' + caso.cenarios.map(function (cenario, i) {
        var recorte = cenario.recorte, x = recorte[0], y = recorte[1], w = recorte[2], h = recorte[3];
        var estilo = 'width:' + (1672 / w * 100) + '%;left:' + (-x / w * 100) + '%;top:' + (-y / h * 100) + '%';
        var alvo = cenario.destaque;
        var destaque = alvo ? '<span class="evidencia-alvo" aria-hidden="true" style="left:' + (alvo[0] / w * 100) +
          '%;top:' + (alvo[1] / h * 100) + '%;width:' + (alvo[2] / w * 100) + '%;height:' + (alvo[3] / h * 100) + '%"></span>' : "";
        return '<article class="painel evidencia-painel"><h2 class="cen-top">' + nomeCenario(cenario) + '</h2>' +
          '<div class="evidencia-resumo">' + resultadoEvidencia(cenario) + '</div>' +
          '<button type="button" class="evidencia-recorte" data-gal="evidencia" data-i="' + i +
          '" aria-label="Ampliar a tela completa do cenário ' + cenario.id + '" style="aspect-ratio:' + w + '/' + h + '">' +
          '<img src="' + gal[i].src + '" style="' + estilo + '" alt="">' + destaque + '</button>' +
          '<div class="evidencia-acoes"><button type="button" class="btn" data-gal="evidencia" data-i="' + i + '">Ver tela completa</button>' +
          '<a href="' + gal[i].prot + '" target="_blank" rel="noopener">Abrir protótipo ↗</a></div></article>';
      }).join("") + '</div><p class="evidencia-impacto">' + esc(caso.impacto) + '</p>';
  }
  function rTelas() {
    var gal = galTelas();
    var h = '<div class="titulo"><div><h1>Telas</h1><p>A mesma tela nos três cenários.</p></div></div><div class="ferr">' + seg("tela", eT.tela, TELAS) + '<label class="chave"><input type="checkbox" id="chAnot"' + (eT.anot === "1" ? " checked" : "") + '> Mostrar anotações</label></div><div class="g3">';
    ABC.forEach(function (c) {
      var k = gal.findIndex(function (it) { return it.c === c && it.tela === eT.tela; }), it = gal[k];
      var ps = probsDe(c).filter(function (p) { return p.telas.indexOf(eT.tela) >= 0; }).sort(function (a, b) { return b.sev - a.sev; });
      h += '<div class="painel"><div class="tela-cab"><span class="cen-top">' + letra(c, true) + CEN[c].nome + '</span><button type="button" class="btn" data-gal="telas" data-i="' + k + '" data-modo="frame">Protótipo</button></div>' +
        '<button type="button" class="moldura" data-gal="telas" data-i="' + k + '" aria-label="Abrir ' + NT[eT.tela] + " de " + CEN[c].nome + '"><img loading="lazy" src="' + it.src + '" alt=""></button>' +
        (ps.length ? '<ul class="lista-p">' + ps.map(function (p) { return '<li><a href="#problemas/' + p.id + '">' + seloSev(p.sev) + '<span class="id">' + p.id + "</span><span>" + esc(p.curto) + "</span></a></li>"; }).join("") + "</ul>"
          : '<p class="vazio">' + (eT.tela === "moldura" ? "Moldura reutilizada nas demais telas." : "Nenhum problema registrado.") + "</p>") + "</div>";
    });
    $("#sec-telas").innerHTML = h + "</div>";
  }
  $("#sec-telas").addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-tela]"); if (!b) return;
    eT.tela = b.dataset.tela; rTelas();
  });
  $("#sec-telas").addEventListener("change", function (ev) { if (ev.target.id === "chAnot") { eT.anot = ev.target.checked ? "1" : "0"; rTelas(); } });

  // ---------------- Prompts (diff no padrão de revisão de código) ----------------
  var NP = { P0: "Frame Master", P1: "Dashboard", P2: "Alunos", P3: "Relatórios" };
  var eP = { p: "P1", modo: "AB", abertos: {} }, eM = { p: "P1", abertos: {} };
  function linhasPrompt(prompt, cenario) {
    var P = D.prompts[prompt];
    if (cenario === "B") {
      return P.A.filter(function (l) { return l.b; }).map(function (l) {
        return { n: l.b, texto: l.s === "chg" ? l.novo : l.t };
      });
    }
    return P[cenario].map(function (l, i) { return { n: i + 1, texto: l.t }; });
  }
  // Seção Hipótese de uma evidência. Funciona para qualquer par de cenários (Baseline × Intermediário
  // ou Intermediário × Mínimo): h.comum = instruções presentes nos dois prompts; h.so = o que existe só
  // no prompt mais completo (h.so.cen) e falta no outro (h.so.outro).
  function hipoteseEvidencia(caso) {
    var h = caso.hipotese;
    if (!h) return "";
    hipCaso = caso;
    var pr = caso.prompt, A = D.prompts[pr].A, tela = NT[caso.tela];
    var X = caso.cenarios[0].id, Y = caso.cenarios[1].id, parAB = X === "A" && Y === "B";
    var R = h.so.cen, O = h.so.outro, nR = CEN[R].nome, nO = CEN[O].nome;
    function faixa(f) { return f[0] === f[1] ? String(f[0]) : f[0] + "–" + f[1]; }
    // Baseline × Intermediário: um só trecho com as duas numerações, no padrão do diff (cortes em vermelho)
    function trechoAB(f) {
      return '<div class="dl-cod hipotese-cod"><div class="dl-l hipotese-cod-cab" aria-hidden="true"><span class="dl-g">Baseline</span><span class="dl-g">Intermediário</span><span class="dl-mk"></span><span class="dl-tx"></span></div>' +
        A.slice(f[0] - 1, f[1]).map(function (l, i) {
          var k = l.s === "cut" ? "del" : l.s === "chg" ? "alt" : "ctx";
          return lin(f[0] + i, l.b, k, esc(l.s === "chg" ? l.novo : l.t));
        }).join("") + '</div>';
    }
    // um cenário só, com a numeração do próprio prompt
    function trecho1(c, f) {
      return '<p class="conta">Prompt ' + CEN[c].nome + ', ' + (f[0] === f[1] ? "linha " : "linhas ") + faixa(f) + '</p><div class="dl-cod hipotese-cod hipotese-cod1" data-cen="' + c + '">' +
        linhasPrompt(pr, c).filter(function (l) { return l.n >= f[0] && l.n <= f[1]; }).map(function (l) { return lin1(l.n, "ctx", esc(l.texto)); }).join("") + '</div>';
    }
    function ver(rotulo, corpo) { return '<details class="hipotese-ver"><summary>' + rotulo + '</summary>' + corpo + '</details>'; }
    function verComum(r) {
      return parAB ? ver("Ver o trecho", '<p class="conta">Linhas ' + faixa(r.trechos.A) + ' do prompt Baseline</p>' + trechoAB(r.trechos.A))
        : ver("Ver o trecho", trecho1(X, r.trechos[X]) + trecho1(Y, r.trechos[Y]));
    }
    function verSo(r) {
      return R === "A" ? ver("Ver o trecho no " + nR, '<p class="conta">Linhas ' + faixa(r.trecho) + ' do prompt Baseline</p>' + trechoAB(r.trecho))
        : ver("Ver o trecho no " + nR, trecho1(R, r.trecho));
    }
    // linhas de instrução (não vazias) entre os dois primeiros itens de h.comum; só usado quando o texto cita {dA}/{dB}
    function distancia(c) {
      var p = h.comum[0].trechos, q = h.comum[1].trechos;
      return linhasPrompt(pr, c).filter(function (l) { return l.n > p[c][1] && l.n < q[c][0] && l.texto.trim(); }).length;
    }
    function passo(n, titulo) { return '<h3 class="hipotese-passo"><span aria-hidden="true">' + n + '</span>' + titulo + '</h3>'; }
    // Recortes justos em volta da área analisada, na mesma escala; só a área fica clara, o resto escurece.
    function enquadre(cenario) {
      var r = cenario.recorte, d = cenario.destaque, partes = h.enquadres[cenario.id];
      var maior = Math.max.apply(null, partes.map(function (p) { return p[2]; }));
      return '<span class="hipotese-enq">' + partes.map(function (p, k) {
        var x = p[0], y = p[1], W = p[2], H = p[3];
        function caixa(bx, by, bw, bh, cls) {
          var x0 = Math.max(bx, x), x1 = Math.min(bx + bw, x + W), y0 = Math.max(by, y), y1 = Math.min(by + bh, y + H);
          if (x1 <= x0 || y1 <= y0) return "";
          return '<span class="' + cls + '" style="left:' + ((x0 - x) / W * 100) + '%;top:' + ((y0 - y) / H * 100) + '%;width:' + ((x1 - x0) / W * 100) + '%;height:' + ((y1 - y0) / H * 100) + '%"></span>';
        }
        return (k ? '<span class="hipotese-continua">continuação da mesma faixa</span>' : "") +
          '<span class="hipotese-parte' + (W / H > 3 ? " larga" : "") + '" style="width:' + (W / maior * 100) + '%;aspect-ratio:' + W + '/' + H + '"><img src="' + img(cenario.id, caso.tela, false) + '" alt="" style="width:' +
          (1672 / W * 100) + '%;left:' + (-x / W * 100) + '%;top:' + (-y / H * 100) + '%">' +
          caixa(r[0], r[1], r[2], r[3], "hipotese-foco") + (d ? caixa(r[0] + d[0], r[1] + d[1], d[2], d[3], "hipotese-foco-item") : "") + '</span>';
      }).join("") + '</span>';
    }
    function texto(t) {
      // {dA}/{dB}: distâncias calculadas; {M..}/{G..}: etiquetas clicáveis de modelo e de diretriz
      if (/\{d[AB]\}/.test(t)) t = t.replace("{dA}", "\u0001" + distancia("A") + "\u0002").replace("{dB}", "\u0001" + distancia("B") + "\u0002");
      return esc(t).replace(/\u0001/g, '<b class="hipotese-dist">').replace(/\u0002/g, '</b>')
        .replace(/\{(M\d\d)\}/g, function (_, id) { return modelos(id); }).replace(/\{(G\d+)\}/g, function (_, id) { return diretrizes(id); });
    }

    return '<section class="bloco hipotese" aria-labelledby="titulo-hipotese">' +
      '<span class="eyebrow">Hipótese</span><h2 id="titulo-hipotese">' + esc(h.pergunta) + '</h2>' +

      passo(1, "O que aconteceu na tela " + tela) +
      '<div class="hipotese-telas">' + caso.cenarios.map(function (c, i) {
        var larg = h.enquadres[c.id].reduce(function (m, p) { return Math.max(m, p[2]); }, 0);
        return '<figure class="painel hipotese-tela" style="flex-grow:' + larg + '"><figcaption><b class="hipotese-cen">' + CEN[c.id].nome + '</b><p>' + esc(h.resultado[c.id]) + '</p></figcaption>' +
          '<button type="button" class="hipotese-moldura tela" data-gal="hipotese" data-i="' + i + '" aria-label="Ampliar a tela ' + tela + ' do ' + CEN[c.id].nome + '">' +
          '<span class="hipotese-barra"><span class="hipotese-pontos" aria-hidden="true"><i></i><i></i><i></i></span><span class="hipotese-barra-t">Tela ' + tela + '</span><span class="hipotese-ampliar" aria-hidden="true">Ampliar</span></span>' +
          enquadre(c) + '</button></figure>';
      }).join("") + '</div><p class="hipotese-fonte"><a href="' + referenciaEvidencia(caso, "telas") + '">Ver as telas inteiras →</a></p>' +

      passo(2, "O que existe nos prompts " + CEN[X].nome + " e " + CEN[Y].nome) +
      '<div class="painel hipotese-tabela hipotese-pedido">' +
        '<div role="table" aria-label="Instruções presentes nos dois prompts e o que cada tela seguiu">' +
        '<div class="hipotese-linha hipotese-cab" role="row"><span role="columnheader">Instrução no prompt</span><span role="columnheader">O que pede</span><span role="columnheader">Tela do ' + CEN[X].nome + '</span><span role="columnheader">Tela do ' + CEN[Y].nome + '</span></div>' +
        h.comum.map(function (r) {
          function seguiu(c) {
            var t = r.telas[c];
            return '<div role="cell" class="hipotese-seguiu"><span class="hipotese-rot">Tela do ' + CEN[c].nome + '</span><span class="hipotese-status ' + t[0] + '">' +
              (t[0] === "sim" ? "Seguiu" : "Seguiu em parte") + '</span><p>' + esc(t[1]) + '</p></div>';
          }
          return '<div class="hipotese-linha" role="row">' +
            '<div role="cell" class="hipotese-oque"><div class="hipotese-nome"><b>' + esc(r.nome) + '</b><span class="ids">' + modelos(r.ids) + '</span></div>' + verComum(r) + '</div>' +
            '<div role="cell" class="hipotese-pede"><span class="hipotese-rot">O que pede</span><ul class="hipotese-itens">' + r.itens.map(function (it) {
              return '<li>' + esc(it) + '</li>';
            }).join("") + '</ul></div>' +
            seguiu(X) + seguiu(Y) + '</div>';
        }).join("") + '</div></div>' +

      passo(3, "O que existe só no prompt " + nR) +
      '<div class="painel hipotese-tabela" role="table" aria-label="Trechos que existem só no prompt ' + nR + '">' +
      '<div class="hipotese-linha hipotese-cab" role="row"><span role="columnheader">O que é</span><span role="columnheader">No ' + nR + '</span><span role="columnheader">No ' + nO + '</span><span role="columnheader">Por que pode ter influenciado</span></div>' +
      h.so.itens.map(function (r) {
        return '<div class="hipotese-linha' + (r.fraco ? " fraco" : "") + '" role="row">' +
          '<div role="cell" class="hipotese-oque"><div class="hipotese-nome"><b>' + esc(r.nome) + '</b><span class="ids">' + modelos(r.ids) + '</span></div><p>' + esc(r.oque) + '</p>' + verSo(r) + '</div>' +
          '<div role="cell" class="hipotese-a"><span class="hipotese-rot">No ' + nR + '</span><span class="hipotese-tem">Tem</span><p>' + esc(r.tem) + '</p></div>' +
          '<div role="cell" class="hipotese-b"><span class="hipotese-rot">No ' + nO + '</span><span class="hipotese-naotem">Não tem</span></div>' +
          '<div role="cell" class="hipotese-porque"><span class="hipotese-rot">Por que pode ter influenciado</span><p><b>Por quê:</b> ' + esc(r.porque) + '</p><p><b>Consequência:</b> ' + esc(r.efeito) + '</p></div>' +
          '</div>';
      }).join("") + '</div>' +

      passo(4, "Conclusão") +
      '<div class="painel hipotese-conclusao">' + h.conclusao.map(function (t) { return '<p>' + texto(t) + '</p>'; }).join("") + '</div>' +
      '</section>';
  }
  // Etiquetas de modelo que abrem um balão com o resumo da especificação, sem sair da página.
  function modelos(txt) {
    var ids = String(txt).match(/\bM\d\d\b/g) || [];
    return ids.map(function (id) {
      return '<button type="button" class="id hipotese-mod" data-modelo="' + id + '" aria-expanded="false" aria-haspopup="dialog" aria-label="O que é o modelo ' + id + '">' + id + '</button>';
    }).join(" ");
  }
  // Diretrizes de interação humano–IA (HAX) citadas nas hipóteses. Nomes originais e fases conforme
  // Amershi et al. (2019); a descrição em português é tradução nossa. "prompts" aponta, por prompt, as
  // linhas da diretriz no Baseline (numeração de A), usadas para mostrar o texto e a presença em cada cenário.
  var DIRETRIZES = {
    G2: { nome: "Deixar claro quão bem a IA faz o que faz", original: "Make clear how well the system can do what it can do", fase: "Inicialmente",
      pede: "Ajudar o usuário a entender com que frequência a IA pode errar.", modelo: "M08", prompts: { P1: [202, 202] } },
    G3: { nome: "Agir no momento certo, de acordo com o contexto", original: "Time services based on context", fase: "Durante a interação",
      pede: "Agir ou interromper conforme a tarefa e o ambiente em que o usuário está.", modelo: "M12", prompts: { P1: [204, 204] } },
    G4: { nome: "Mostrar informações relevantes ao contexto", original: "Show contextually relevant information", fase: "Durante a interação",
      pede: "Mostrar informações que importam para a tarefa e o ambiente atuais do usuário.", modelo: "M12", prompts: { P1: [206, 206] } },
    G9: { nome: "Facilitar a correção", original: "Support efficient correction", fase: "Quando a IA erra",
      pede: "Tornar fácil editar, refinar ou desfazer o que a IA fez de errado.", modelo: "M10", prompts: { P2: [213, 214] } },
    G10: { nome: "Limitar o serviço quando há dúvida", original: "Scope services when in doubt", fase: "Quando a IA erra",
      pede: "Diante da incerteza, pedir esclarecimento ou reduzir o que a IA faz, em vez de agir como se tivesse certeza.", modelo: "M10", prompts: { P2: [216, 217] } },
    G12: { nome: "Lembrar interações recentes", original: "Remember recent interactions", fase: "Com o tempo",
      pede: "Guardar o que aconteceu recentemente e permitir que o usuário consulte isso com facilidade.", modelo: "M11", prompts: { P3: [199, 201] } },
    G16: { nome: "Comunicar as consequências das ações", original: "Convey the consequences of user actions", fase: "Com o tempo",
      pede: "Mostrar como as ações do usuário afetam o que a IA faz depois.", modelo: "M11", prompts: { P3: [209, 211] } },
    G17: { nome: "Oferecer controles globais", original: "Provide global controls", fase: "Com o tempo",
      pede: "Permitir que o usuário controle, de forma geral, o que a IA faz e como ela se comporta.", modelo: "M09", prompts: { P1: [210, 214], P2: [220, 221] } }
  };
  function diretrizes(txt) {
    return (String(txt).match(/\bG\d+\b/g) || []).map(function (id) {
      return '<button type="button" class="id hipotese-mod hipotese-dir" data-diretriz="' + id + '" aria-expanded="false" aria-haspopup="dialog" aria-label="O que é a diretriz ' + id + '">' + id + '</button>';
    }).join(" ");
  }
  function conteudoDiretriz(id) {
    var g = DIRETRIZES[id], caso = hipCaso, pr = caso ? caso.prompt : "P1", f = g.prompts[pr];
    var L = f ? D.prompts[pr].A.slice(f[0] - 1, f[1]).filter(function (l) { return l.t.trim(); }) : [];
    var m = D.modelos.filter(function (x) { return x.id === g.modelo; })[0];
    var parAB = caso && caso.cenarios[0].id === "A" && caso.cenarios[1].id === "B";
    // presença da diretriz no prompt de cada cenário comparado
    var situacao = (caso ? caso.cenarios : []).map(function (c) {
      var v;
      if (!L.length) v = "Não citada";
      else if (c.id === "A") v = "Citada";
      else if (c.id === "B") v = L.every(function (l) { return l.b; }) ? (parAB ? "Mantida" : "Citada") : "Retirada";
      else v = D.prompts[pr].C.some(function (l) { return new RegExp("\\b" + id + "\\b").test(l.t); }) ? "Citada" : "Não citada";
      return '<dt>No ' + CEN[c.id].nome + '</dt><dd>' + v + '</dd>';
    }).join("");
    return '<div class="hipotese-pop-top"><span class="id">' + id + '</span>' + selo("neu", "Diretriz HAX") +
      '<button type="button" class="hipotese-pop-x" aria-label="Fechar">×</button></div>' +
      '<b class="hipotese-pop-t">' + esc(g.nome) + '</b><p class="hipotese-pop-d">' + esc(g.original) + ' (Amershi et al., 2019)</p>' +
      '<dl><dt>O que pede</dt><dd>' + esc(g.pede) + '</dd><dt>Fase</dt><dd>' + esc(g.fase) + '</dd>' +
      (L.length ? '<dt>No prompt ' + pr + '</dt><dd>“' + esc(L.map(function (l) { return l.t.trim(); }).join(" ").replace(/^G\d+\s*[:–-]\s*/, "")) + '”</dd>' : "") +
      '<dt>Modelo</dt><dd>' + g.modelo + (m ? ", " + esc(m.nome.split(" (")[0]) : "") + '</dd>' + situacao + '</dl>';
  }
  var popMod = null, popDono = null, hipCaso = null;
  function fecharModelo(devolverFoco) {
    if (!popMod || popMod.hidden) return;
    popMod.hidden = true;
    if (popDono) { popDono.setAttribute("aria-expanded", "false"); if (devolverFoco) popDono.focus(); }
    popDono = null;
  }
  function abrirModelo(btn) {
    var dir = btn.getAttribute("data-diretriz");
    var m = D.modelos.filter(function (x) { return x.id === btn.getAttribute("data-modelo"); })[0];
    if (!m && !DIRETRIZES[dir]) return;
    if (!popMod) {
      popMod = document.createElement("div");
      popMod.className = "hipotese-pop"; popMod.setAttribute("role", "dialog"); popMod.hidden = true;
      document.body.appendChild(popMod);
    }
    if (dir) { popMod.setAttribute("aria-label", "Diretriz " + dir); popMod.innerHTML = conteudoDiretriz(dir); }
    else {
    var p = m.nome.indexOf(" ("), titulo = p > 0 ? m.nome.slice(0, p) : m.nome, detalhe = p > 0 ? m.nome.slice(p + 2).replace(/\)$/, "") : "";
    popMod.setAttribute("aria-label", "Modelo " + m.id);
    popMod.innerHTML = '<div class="hipotese-pop-top"><span class="id">' + m.id + '</span>' + selo("neu", m.importancia) +
      '<button type="button" class="hipotese-pop-x" aria-label="Fechar">×</button></div>' +
      '<b class="hipotese-pop-t">' + esc(titulo) + '</b>' + (detalhe ? '<p class="hipotese-pop-d">' + esc(detalhe) + '</p>' : "") +
      '<dl><dt>Para que serve</dt><dd>' + esc(m.finalidade) + '</dd><dt>Contribui para</dt><dd>' + esc(m.contribuicao) + '</dd>' +
      '<dt>Plano de Garrett</dt><dd>' + esc(m.plano) + '</dd></dl>' +
      '<a href="#especificacoes/' + m.id + '">Ver especificação completa →</a>';
    }
    if (popDono) popDono.setAttribute("aria-expanded", "false");
    popDono = btn; btn.setAttribute("aria-expanded", "true");
    popMod.hidden = false;
    var r = btn.getBoundingClientRect(), w = popMod.offsetWidth, hh = popMod.offsetHeight;
    var x = Math.min(Math.max(12, r.left), document.documentElement.clientWidth - w - 12);
    var y = r.bottom + 8 + hh > innerHeight && r.top - 8 - hh > 0 ? r.top - 8 - hh : r.bottom + 8;
    popMod.style.left = (x + scrollX) + "px"; popMod.style.top = (y + scrollY) + "px";
    popMod.querySelector(".hipotese-pop-x").focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".hipotese-mod");
    if (b) { if (popDono === b) fecharModelo(false); else abrirModelo(b); return; }
    if (e.target.closest(".hipotese-pop-x")) { fecharModelo(true); return; }
    if (popMod && !popMod.contains(e.target)) fecharModelo(false);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharModelo(true); });
  window.addEventListener("hashchange", function () { fecharModelo(false); });
  window.addEventListener("resize", function () { fecharModelo(false); });

  function rPromptEvidencia(caso) {
    var prefixos = { A: "baseline", B: "B", C: "MIN" };
    $("#sec-prompts").innerHTML = cabEvidencia(caso, "prompts") +
      '<p class="conta">O destaque indica as linhas relevantes em cada versão. As linhas ao redor dão contexto.</p>' +
      '<div class="evidencia-par evidencia-paineis">' + caso.cenarios.map(function (cenario) {
        var linhas = linhasPrompt(caso.prompt, cenario.id);
        var trechos = cenario.linhas.map(function (faixa) {
          var inicio = faixa[0], fim = faixa[1];
          return '<div class="evidencia-trecho"><p class="conta">Linhas ' + inicio + '–' + fim + '</p>' +
            linhas.filter(function (linha) { return linha.n >= inicio - 1 && linha.n <= fim + 1; }).map(function (linha) {
              var texto = esc(linha.texto) || " ";
              var destaque = linha.n >= inicio && linha.n <= fim && linha.texto.trim();
              return '<div class="evidencia-linha"><span class="evidencia-num" aria-hidden="true">' + linha.n + '</span>' +
                (destaque ? '<mark>' + texto + '</mark>' : '<span>' + texto + '</span>') + '</div>';
            }).join("") + '</div>';
        }).join("");
        var arquivo = "../registro/prompts/" + prefixos[cenario.id] + "_" + caso.prompt + ".txt";
        return '<article class="painel evidencia-painel"><h2 class="cen-top">' + nomeCenario(cenario) + '</h2>' +
          '<p class="evidencia-nota-prompt">' + esc(cenario.promptNota) + '</p>' + trechos +
          '<a href="' + arquivo + '" target="_blank" rel="noopener">Abrir prompt ' + cenario.id + ' completo ↗</a></article>';
      }).join("") + '</div>' + hipoteseEvidencia(caso);
  }
  // linha de diff: g1/g2 = números, k = ctx | del | add | vazio
  function lin(g1, g2, k, html) {
    var mk = k === "del" ? "−" : k === "add" ? "+" : "";
    return '<div class="dl-l dl-' + k + '"><span class="dl-g">' + (g1 || "") + '</span><span class="dl-g">' + (g2 || "") + '</span><span class="dl-mk">' + mk + '</span><span class="dl-tx">' + (html === "" ? " " : html) + "</span></div>";
  }
  function lin1(n, k, html, tags) {
    var mk = k === "del" ? "−" : k === "add" ? "+" : k === "alt" ? "~" : "";
    return '<div class="dl-l dl-' + k + (tags ? " dl-tem" : "") + '"><span class="dl-g">' + (n || "") + '</span><span class="dl-mk">' + mk + '</span><span class="dl-tx">' + (html === "" ? " " : html) + "</span>" + (tags ? '<span class="dl-tags">' + tags + "</span>" : "") + "</div>";
  }
  function nota(tag, verbo) {
    return '<div class="dl-nota"><span class="dl-nota-in"><span class="dl-nota-v' + (/^Alterado/.test(verbo) ? " alt" : "") + '">' + verbo + "</span>" + specs(tag) + '<span class="dl-nota-t">' + esc(tag.replace(/M\d\d\s*/g, "").replace(/;\s*$/, "").replace(/^;\s*/, "")) + "</span></span></div>";
  }
  function realce(antigo, novo) {
    // o novo é o antigo sem um trecho: realça o trecho retirado
    var i = 0; while (i < novo.length && antigo[i] === novo[i]) i++;
    var j = 0; while (j < novo.length - i && antigo[antigo.length - 1 - j] === novo[novo.length - 1 - j]) j++;
    return esc(antigo.slice(0, i)) + '<mark class="dl-del-w">' + esc(antigo.slice(i, antigo.length - j)) + "</mark>" + esc(antigo.slice(antigo.length - j));
  }
  function expandir(n, k) { return '<button type="button" class="dl-exp" data-abrir="' + k + '"><span class="dl-exp-i" aria-hidden="true">⋯</span>Mostrar ' + n + " linhas iguais</button>"; }
  function dobrar(L, igual, chave, abertos, render) {
    var h = "", i = 0;
    while (i < L.length) {
      if (igual(L[i])) {
        var j = i; while (j < L.length && igual(L[j])) j++;
        var k = chave + ":" + i, x;
        if (j - i > 6 && !abertos[k]) {
          var a = i === 0 ? 0 : 2, b = j === L.length ? 0 : 2;
          for (x = i; x < i + a; x++) h += render(x);
          h += expandir(j - i - a - b, k);
          for (x = j - b; x < j; x++) h += render(x);
        } else for (x = i; x < j; x++) h += render(x);
        i = j;
      } else { h += render(i); i++; }
    }
    return h;
  }
  function quadros(n, total, k) {
    var c = Math.max(1, Math.round(5 * n / Math.max(total, 1))), h = "";
    for (var i = 0; i < 5; i++) h += '<i class="' + (i < c ? k : "") + '"></i>';
    return '<span class="qs">' + h + "</span>";
  }
  function arquivos(estado, stat) {
    return '<div class="dl-arqs" role="tablist">' + ["P0", "P1", "P2", "P3"].map(function (p) {
      var s = stat(p);
      return '<button type="button" role="tab" aria-selected="' + (estado.p === p) + '" data-p="' + p + '" class="' + (estado.p === p ? "ativo" : "") + '"><span class="dl-arq-n"><span class="mono">' + p + "</span>" + NP[p] + '</span><span class="dl-arq-s">' + s + "</span></button>";
    }).join("") + "</div>";
  }
  function statB(p) {
    var L = D.prompts[p].A, rem = L.filter(function (l) { return l.s === "cut" && l.t.trim(); }).length, alt = L.filter(function (l) { return l.s === "chg"; }).length;
    return '<span class="n-del">−' + rem + "</span>" + quadros(rem, L.filter(function (l) { return l.t.trim(); }).length, "q-del");
  }
  function rAB(P) {
    var L = P.A;
    return '<div class="dl-cod">' + dobrar(L, function (l) { return !l.s && l.b; }, eP.p, eP.abertos, function (i) {
      var l = L[i];
      if (!l.s && l.b) return lin(i + 1, l.b, "ctx", esc(l.t));
      if (!l.s) return lin(i + 1, "", "del", "");
      if (l.s === "cut") return (l.ini ? nota(l.tag, "Retirado em B") : "") + lin(i + 1, "", "del", esc(l.t));
      return nota(l.tag, "Alterado em B") + lin(i + 1, "", "del", realce(l.t, l.novo)) + lin("", l.b, "add", esc(l.novo));
    }) + "</div>";
  }
  function rAC(P) {
    var a = P.A.map(function (l, i) { return lin1(i + 1, "ctx", esc(l.t)); }).join("");
    var c = P.C.map(function (l, i) { return lin1(i + 1, "ctx", esc(l.t), l.tags.length ? specs(l.tags.join(" ")) : ""); }).join("");
    return '<div class="dl-lado"><div><div class="dl-sub">' + letra("A", true) + "Baseline <span class=\"conta\">" + P.tam.A[1] + ' palavras</span></div><div class="dl-cod dl-c1">' + a + '</div></div><div><div class="dl-sub">' + letra("C", true) + 'Mínimo <span class="conta">' + P.tam.C[1] + ' palavras</span></div><div class="dl-cod dl-c1">' + c +
      '</div><div class="dl-falta"><b>Sem correspondência em C</b><span class="ids">' + specs(SEM_EM_C.join(" ")) + "</span></div></div></div>";
  }
  function rPrompts() {
    var P = D.prompts[eP.p], ab = eP.modo === "AB";
    var statC = function (p) { return '<span class="conta">' + D.prompts[p].tam.C[1] + " pal.</span>"; };
    var rem = P.A.filter(function (l) { return l.s === "cut" && l.t.trim(); }).length, alt = P.A.filter(function (l) { return l.s === "chg"; }).length;
    var cab = '<div class="dl-cab"><div class="dl-cab-t"><span class="mono">' + eP.p + "</span>" + NP[eP.p] + "</div>" +
      (ab ? '<div class="dl-cab-s"><span class="n-del">−' + rem + ' linhas</span>' + (alt ? '<span class="n-alt">~' + alt + (alt > 1 ? " alteradas" : " alterada") + "</span>" : "") + "<span class=\"conta\">A " + P.tam.A[1] + " → B " + P.tam.B[1] + " palavras</span></div>"
        : '<div class="dl-cab-s"><span class="conta">Etiquetas: o que cada linha de C realiza</span></div>') + "</div>";
    var h = '<div class="titulo"><div><h1>Prompts</h1><p>' + (ab ? "O que saiu do Prompt Baseline para formar B." : "O Prompt Baseline ao lado do prompt reescrito de C.") + '</p></div></div><div class="ferr">' + seg("modo", eP.modo, [["AB", "Baseline → B"], ["AC", "Baseline × C"]]) + "</div>" +
      '<div class="dl">' + arquivos(eP, ab ? statB : statC) + '<div class="painel dl-pai">' + cab + (ab ? rAB(P) : rAC(P)) + "</div></div>";
    $("#sec-prompts").innerHTML = h;
  }
  $("#sec-prompts").addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.p) eP.p = b.dataset.p; else if (b.dataset.modo) eP.modo = b.dataset.modo; else if (b.dataset.abrir) eP.abertos[b.dataset.abrir] = 1; else return;
    rPrompts();
  });

  // ---------------- Especificações ----------------
  var eE = { plano: "", imp: "", aberto: null };
  var linhasEsp = D.modelos.concat(["R1", "R2", "R3"].map(function (id) { return { id: id, nome: D.rastro[id].rotulo.replace(id + " ", ""), plano: "Requisito mínimo", importancia: "Requisito mínimo" }; }));
  function cortesDe(id) {
    var out = [];
    ["P0", "P1", "P2", "P3"].forEach(function (p) { D.prompts[p].A.forEach(function (l, i) { if ((l.ini || l.s === "chg") && new RegExp("\\b" + id + "\\b").test(l.tag)) out.push('<a class="id" href="#prompts/' + p + '">' + p + ", linha " + (i + 1) + "</a>"); }); });
    return out;
  }
  function rEsp() {
    var planos = ["Estratégia", "Escopo", "Estrutura", "Esqueleto", "Superfície", "Requisito mínimo"], imps = ["Essencial", "Importante", "Complementar", "Requisito mínimo"];
    var vis = linhasEsp.filter(function (m) { return (!eE.plano || m.plano === eE.plano) && (!eE.imp || m.importancia === eE.imp); });
    var h = '<div class="titulo"><div><h1>Especificações</h1><p>O que cada prompt pediu e o que apareceu em cada protótipo.</p></div></div><div class="ferr">' +
      sel("fPlano", eE.plano, [["", "Todos os planos"]].concat(planos.map(function (p) { return [p, p]; }))) + sel("fImp", eE.imp, [["", "Toda importância"]].concat(imps.map(function (p) { return [p, p]; }))) +
      '<span class="conta dir">' + vis.length + ' itens</span></div><div class="painel tab"><table><thead><tr><th>ID</th><th>Modelo ou requisito</th><th>Plano</th><th>Importância</th><th>A</th><th>B</th><th>C</th><th>Problemas</th></tr></thead><tbody>';
    vis.forEach(function (m) {
      var r = D.rastro[m.id], ps = D.problemas.filter(function (p) { return p.specs.indexOf(m.id) >= 0; }), ab = eE.aberto === m.id;
      h += '<tr class="lin' + (ab ? " aberta" : "") + '" data-id="' + m.id + '" id="esp-' + m.id + '" tabindex="0"><td><span class="id">' + m.id + '</span></td><td class="n">' + esc(m.nome) + '</td><td style="color:var(--sub)">' + m.plano + '</td><td style="color:var(--sub)">' + m.importancia +
        "</td><td>" + seloRes(r.A) + "</td><td>" + seloRes(r.B) + "</td><td>" + seloRes(r.C) + '</td><td><span class="ids">' + ps.map(function (p) { return idl(p.id); }).join("") + "</span></td></tr>";
      if (ab) {
        var cs = cortesDe(m.id), g = [];
        if (m.finalidade) g.push(["Finalidade", esc(m.finalidade)]);
        if (m.como) g.push(["No Prompt Baseline", esc(m.como)]);
        if (m.depende && m.depende !== "-") g.push(["Depende de", '<span class="ids">' + specs(m.depende) + "</span>"]);
        ABC.forEach(function (c) { g.push(["Resultado em " + c, seloRes(r[c]) + " " + esc(r[c].replace(/^(Sim|Parcial|Não|N\/V)[:,]?\s*/, ""))]); });
        if (cs.length) g.push(["Retirado em B", '<span class="ids">' + cs.join("") + "</span>"]);
        if (ps.length) g.push(["Problemas", ps.map(function (p) { return seloSev(p.sev) + " " + idl(p.id) + " " + esc(p.curto); }).join("<br>")]);
        h += '<tr><td colspan="8" class="det"><dl class="dl">' + g.map(function (x) { return "<dt>" + x[0] + "</dt><dd>" + x[1] + "</dd>"; }).join("") + "</dl></td></tr>";
      }
    });
    $("#sec-especificacoes").innerHTML = h + "</tbody></table></div>";
  }
  $("#sec-especificacoes").addEventListener("change", function (ev) { if (ev.target.id === "fPlano") eE.plano = ev.target.value; if (ev.target.id === "fImp") eE.imp = ev.target.value; rEsp(); });
  function alternaEsp(ev) {
    if (ev.target.closest("a")) return; var tr = ev.target.closest("tr.lin"); if (!tr) return;
    if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return; if (ev.type === "keydown") ev.preventDefault();
    eE.aberto = eE.aberto === tr.dataset.id ? null : tr.dataset.id; rEsp(); var n = document.getElementById("esp-" + tr.dataset.id); if (n) n.focus();
  }
  $("#sec-especificacoes").addEventListener("click", alternaEsp);
  $("#sec-especificacoes").addEventListener("keydown", alternaEsp);

  // ---------------- Problemas ----------------
  var ePr = { c: "", s: "", t: "", o: "", abertos: {} };
  function listaProb() {
    return D.problemas.filter(function (p) {
      return (!ePr.c || p.cenario === ePr.c) && (!ePr.s || p.sev === +ePr.s) && (!ePr.t || p.tarefas.indexOf(ePr.t) >= 0) && (!ePr.o || p.origem === ePr.o);
    }).sort(function (a, b) { return a.cenario < b.cenario ? -1 : a.cenario > b.cenario ? 1 : b.sev - a.sev || (a.id < b.id ? -1 : 1); })
      .map(function (p) { return { tipo: "prob", p: p, src: img(p.cenario, p.telas[0], true) }; });
  }
  function rProb(foco) {
    if (foco) ePr.abertos[foco] = 1;
    var L = listaProb();
    var h = '<div class="titulo"><div><h1>Problemas</h1><p>Severidade de 0 a 4 (Nielsen, 1994) e a origem de cada problema no prompt.</p></div></div><div class="ferr">' +
      sel("fC", ePr.c, [["", "Todos os cenários"], ["A", "A · Baseline"], ["B", "B · Intermediário"], ["C", "C · Mínimo"]]) +
      sel("fS", ePr.s, [["", "Toda severidade"], ["3", "3 · maior"], ["2", "2 · menor"], ["1", "1 · cosmético"]]) +
      sel("fT", ePr.t, [["", "Toda tarefa"]].concat(["Priorizar", "Compreender", "Decidir", "Tratar erro", "Acompanhar"].map(function (t) { return [t, t]; }))) +
      sel("fO", ePr.o, [["", "Toda origem"]].concat(Object.keys(ORIG).map(function (k) { return [k, ORIG[k]]; }))) +
      '<span class="conta dir">' + L.length + ' problemas</span></div><div class="painel">';
    L.forEach(function (it, k) {
      var p = it.p, ab = !!ePr.abertos[p.id], g = GRUPOS.filter(function (x) { return x.indexOf(p.id) >= 0; })[0], outros = g ? g.filter(function (x) { return x !== p.id; }) : [];
      h += '<div class="it' + (ab ? " aberto" : "") + '" id="prob-' + p.id + '"><button type="button" data-it="' + p.id + '" aria-expanded="' + ab + '">' + seloSev(p.sev) + '<span class="id">' + p.id + '</span><span class="tt">' + esc(p.curto) + '</span><span class="meta">' + letra(p.cenario, true) + esc(p.telas.map(function (t) { return NT[t]; }).join(", ")) + " " + selo("neu", ORIG[p.origem]) + '</span><span class="chev"></span></button>';
      if (ab) {
        var comparacoes = EVIDENCIAS.filter(function (caso) { return caso.problemas.indexOf(p.id) >= 0; });
        h += '<div class="it-det"><div><p class="desc">' + esc(p.problema) + '</p><dl class="dl"><dt>Heurística ou critério</dt><dd>' + esc(p.heuristica) + "</dd><dt>Consequência</dt><dd>" + esc(p.consequencia) + "</dd>" +
          "<dt>Origem no prompt</dt><dd>" + esc(p.nota) + (p.specs.length ? ' <span class="ids">' + specs(p.specs.join(" ")) + "</span>" : "") + "</dd>" +
          (outros.length ? '<dt>Também em</dt><dd><span class="ids">' + outros.map(idl).join("") + "</span></dd>" : "") +
          '</dl>' + (comparacoes.length ? '<div class="cadeia-links">' + comparacoes.map(function (caso) {
            return '<a href="' + referenciaEvidencia(caso, "telas") + '">' + esc(caso.titulo) + ' →</a>';
          }).join("") + '</div>' : "") +
          '</div><div><button type="button" class="moldura" data-gal="prob" data-i="' + k + '" aria-label="Abrir figura de ' + p.id + '"><img loading="lazy" src="' + it.src + '" alt=""></button><p class="conta" style="margin:8px 0 0">' + esc(p.evidencia) + "</p></div></div>";
      }
      h += "</div>";
    });
    $("#sec-problemas").innerHTML = h + "</div>";
    if (foco) { var el = document.getElementById("prob-" + foco); if (el) { el.scrollIntoView({ block: "start" }); el.classList.add("destaque"); } }
  }
  $("#sec-problemas").addEventListener("change", function (ev) { var m = { fC: "c", fS: "s", fT: "t", fO: "o" }[ev.target.id]; if (m) { ePr[m] = ev.target.value; rProb(); } });
  $("#sec-problemas").addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b || b.hasAttribute("data-gal")) return;
    if (b.dataset.cen !== undefined) ePr.c = b.dataset.cen;
    else if (b.dataset.it) { var id = b.dataset.it; if (ePr.abertos[id]) delete ePr.abertos[id]; else ePr.abertos[id] = 1; }
    else return;
    rProb();
  });

  // ---------------- Melhorias ----------------
  function rMelh() {
    var P = D.prompts[eM.p], L = P.MAX, gal = GAL.melh();
    var h = '<div class="titulo"><div><h1>Melhorias propostas</h1><p>O Máximo acrescenta 20 especificações ao Prompt Baseline. Fica fora da comparação.</p></div>' + selo("neu", "Fora da comparação") + '</div><div class="g3">' +
      gal.map(function (it, k) {
        return '<div class="painel" style="padding-bottom:12px"><div class="tela-cab"><b>' + NT[it.tela] + '</b><button type="button" class="btn" data-gal="melh" data-i="' + k + '" data-modo="frame">Protótipo</button></div><button type="button" class="moldura" data-gal="melh" data-i="' + k + '" aria-label="Abrir ' + NT[it.tela] + ' do Máximo"><img loading="lazy" src="' + it.src + '" alt=""></button></div>';
      }).join("") + "</div>";
    h += '<div class="bloco"><h2>Especificações acrescentadas</h2><div class="painel tab"><table><thead><tr><th>ID</th><th>Especificação</th><th>Origem</th><th>Resultado</th></tr></thead><tbody>' +
      D.melhorias.map(function (m) { return '<tr><td><span class="id">' + m.id + '</span></td><td class="n">' + esc(m.espec) + '</td><td style="color:var(--sub)">' + esc(m.origem) + "</td><td>" + seloRes(m.resultado) + ' <span style="color:var(--sub)">' + esc(m.resultado.replace(/^(Sim|Parcial|N\/V)(:\s*|,\s*)?/, "")) + "</span></td></tr>"; }).join("") + "</tbody></table></div></div>";
    var statM = function (p) { var L2 = D.prompts[p].MAX, n = L2.filter(function (l) { return l.s === "add"; }).length; return '<span class="n-add">+' + n + "</span>" + quadros(n, L2.length, "q-add"); };
    var nAdd = L.filter(function (l) { return l.s === "add"; }).length, nChg = L.filter(function (l) { return l.s === "chg"; }).length;
    var nums = [], c0 = 0; L.forEach(function (l) { nums.push(l.s === "del" ? "" : ++c0); });
    h += '<div class="bloco"><h2>Prompt: Baseline → Máximo</h2><div class="dl">' + arquivos(eM, statM) + '<div class="painel dl-pai"><div class="dl-cab"><div class="dl-cab-t"><span class="mono">' + eM.p + "</span>" + NP[eM.p] + '</div><div class="dl-cab-s"><span class="n-add">+' + nAdd + " linhas</span>" + (nChg ? '<span class="n-alt">~' + nChg + " símbolos trocados por descrição</span>" : "") + '</div></div><div class="dl-cod dl-c1">' +
      dobrar(L, function (l) { return l.s === "eq"; }, "M" + eM.p, eM.abertos, function (i) {
        var l = L[i];
        if (l.s === "eq") return lin1(nums[i], "ctx", esc(l.t));
        if (l.s === "del") return lin1("", "del", esc(l.t));
        if (l.s === "chg") return lin1(nums[i], "alt", esc(l.t));
        return lin1(nums[i], "add", esc(l.t), (l.ms || []).length ? specs(l.ms.join(" ")) : "");
      }) + "</div></div></div></div>";
    $("#sec-melhorias").innerHTML = h;
  }
  $("#sec-melhorias").addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b || b.hasAttribute("data-gal")) return;
    if (b.dataset.p) eM.p = b.dataset.p; else if (b.dataset.abrir) eM.abertos[b.dataset.abrir] = 1; else return;
    rMelh();
  });

  // ---------------- navegação ----------------
  var feito = {};
  function ir() {
    var partes = (location.hash || "#visao").slice(1).split("/"), aba = partes[0], arg = partes[1];
    if (!$("#sec-" + aba)) aba = "visao";
    $$(".secao").forEach(function (s) { s.classList.toggle("ativa", s.id === "sec-" + aba); });
    $$(".nav a").forEach(function (a) { a.classList.toggle("ativa", a.dataset.aba === aba); if (a.dataset.aba === aba) { var nv = a.parentNode, ra = a.getBoundingClientRect(), rn = nv.getBoundingClientRect(); if (ra.right > rn.right - 24 || ra.left < rn.left) nv.scrollLeft += ra.left - rn.left - 8; } });
    if (aba === "visao") {
      if (!feito.visao) { rVisao(); feito.visao = 1; }
      var alvo = arg === "evidencias" ? $("#titulo-evidencias") : document.getElementById("evidencia-" + arg);
      if (alvo) {
        alvo.setAttribute("tabindex", "-1");
        alvo.focus({ preventScroll: true });
        alvo.scrollIntoView({ block: "start" });
      }
    }
    if (aba === "telas") {
      eT.caso = EVIDENCIAS.find(function (caso) { return caso.id === arg; });
      if (eT.caso) rTelaEvidencia(eT.caso); else rTelas();
    }
    if (aba === "prompts") {
      var casoPrompt = EVIDENCIAS.find(function (caso) { return caso.prompt === arg && caso.id === partes[2]; });
      if (casoPrompt) {
        rPromptEvidencia(casoPrompt);
      } else {
        if (arg && D.prompts[arg]) { eP.p = arg; eP.modo = "AB"; }
        rPrompts();
      }
    }
    if (aba === "especificacoes") { if (arg) eE = { plano: "", imp: "", aberto: arg }; rEsp(); if (arg) { var tr = document.getElementById("esp-" + arg); if (tr) tr.scrollIntoView({ block: "start" }); } }
    if (aba === "problemas") { if (arg) ePr = { c: "", s: "", t: "", o: "", abertos: {} }; rProb(arg); }
    if (aba === "melhorias") rMelh();
    var tituloCaso = (aba === "telas" || aba === "prompts") && $("#titulo-caso", $("#sec-" + aba));
    if (tituloCaso) tituloCaso.focus({ preventScroll: true });
    if (!arg || aba === "telas" || aba === "prompts") window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", ir);
  ir();
})();
