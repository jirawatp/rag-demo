/* ===========================================================================
   app.js — wires up the page: i18n, rendering, and the interactive demo.
   =========================================================================== */

(() => {
  "use strict";

  /* ---------- state ---------- */
  let LANG = localStorage.getItem("ragLang") === "th" ? "th" : "en";
  let INDEX = null;
  let runId = 0; // cancels an in-flight demo animation if a new one starts

  const USED_K = 3;   // passages handed to the "model"
  const SHOW_K = 5;   // passages shown in the retrieved list
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- tiny helpers ---------- */
  const $ = (sel) => document.querySelector(sel);
  const sleep = (ms) => new Promise((r) => setTimeout(r, REDUCED ? 0 : ms));
  const t = (key) => (CONTENT.ui[LANG] && CONTENT.ui[LANG][key]) || CONTENT.ui.en[key] || key;
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  /* ---------- i18n: apply static strings ---------- */
  function applyI18nText() {
    document.documentElement.lang = LANG;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((node) => {
      node.setAttribute("placeholder", t(node.getAttribute("data-i18n-ph")));
    });
    $("#langLabel").textContent = t("lang_name");
  }

  /* ---------- render: "why" cards ---------- */
  function renderWhy() {
    const wrap = $("#whyCards");
    wrap.innerHTML = "";
    CONTENT.why.forEach((c) => {
      wrap.appendChild(
        el("article", "info-card",
          `<span class="info-card__icon">${c.icon}</span>
           <h3>${esc(c[LANG].title)}</h3>
           <p>${esc(c[LANG].desc)}</p>`)
      );
    });
  }

  /* ---------- render: use-case cards ---------- */
  function renderUseCases() {
    const wrap = $("#useCards");
    wrap.innerHTML = "";
    CONTENT.useCases.forEach((c) => {
      wrap.appendChild(
        el("article", "info-card",
          `<span class="info-card__icon">${c.icon}</span>
           <h3>${esc(c[LANG].title)}</h3>
           <p>${esc(c[LANG].desc)}</p>`)
      );
    });
  }

  /* ---------- render: pipeline ---------- */
  function renderPipeline() {
    const track = $("#pipelineTrack");
    track.innerHTML = "";
    CONTENT.pipeline.forEach((step, i) => {
      if (i > 0) track.appendChild(el("div", "pstep__arrow", "➜"));
      const node = el("button", "pstep",
        `<span class="pstep__num">${i + 1}</span>
         <span class="pstep__icon">${step.icon}</span>
         <span class="pstep__title">${esc(step[LANG].title)}</span>
         <span class="pstep__phase">${step.phase === "index" ? t("how_phase_index") : t("how_phase_query")}</span>`);
      node.type = "button";
      node.dataset.phase = step.phase;
      node.addEventListener("click", () => {
        track.querySelectorAll(".pstep").forEach((p) => p.classList.remove("is-active"));
        node.classList.add("is-active");
        $("#pipelineDetail").innerHTML =
          `<strong>${i + 1} · ${esc(step[LANG].title)}</strong><br>${esc(step[LANG].desc)}`;
      });
      track.appendChild(node);
    });
  }

  /* ---------- render: embedding map ---------- */
  let MAXDIST = 1;
  function renderEmbed() {
    const map = $("#embedMap");
    const lines = $("#embedLines");
    // remove old bubbles (keep the <svg>)
    map.querySelectorAll(".bubble").forEach((b) => b.remove());
    lines.innerHTML = "";
    lines.setAttribute("viewBox", "0 0 100 100");
    lines.setAttribute("preserveAspectRatio", "none");

    const colorOf = (cid) => (CONTENT.embedClusters.find((c) => c.id === cid) || {}).color || "#999";

    // precompute max pairwise distance (for friendly similarity %)
    MAXDIST = 0;
    const pts = CONTENT.embedPoints;
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        MAXDIST = Math.max(MAXDIST, dist(pts[i], pts[j]));

    pts.forEach((p, i) => {
      const b = el("button", "bubble", esc(p[LANG]));
      b.type = "button";
      b.style.left = p.x * 100 + "%";
      b.style.top = p.y * 100 + "%";
      b.style.background = colorOf(p.c);
      b.dataset.index = i;
      b.addEventListener("click", () => selectBubble(i));
      map.appendChild(b);
    });

    // reset panel
    $("#embedSelected").textContent = t("embed_pick");
    $("#embedClosest").innerHTML = "";
  }

  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

  function selectBubble(idx) {
    const pts = CONTENT.embedPoints;
    const sel = pts[idx];
    const map = $("#embedMap");
    const lines = $("#embedLines");

    const neighbours = pts
      .map((p, i) => ({ i, d: dist(sel, p) }))
      .filter((o) => o.i !== idx)
      .sort((a, b) => a.d - b.d);
    const nearest = neighbours.slice(0, 3);
    const nearSet = new Set(nearest.map((n) => n.i));

    map.querySelectorAll(".bubble").forEach((b) => {
      const i = +b.dataset.index;
      b.classList.toggle("is-selected", i === idx);
      b.classList.toggle("is-dim", i !== idx && !nearSet.has(i));
    });

    // draw lines to nearest 3
    lines.innerHTML = "";
    nearest.forEach((n) => {
      const p = pts[n.i];
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", sel.x * 100); line.setAttribute("y1", sel.y * 100);
      line.setAttribute("x2", p.x * 100);   line.setAttribute("y2", p.y * 100);
      line.setAttribute("stroke", "#9b5de5");
      line.setAttribute("stroke-width", "0.6");
      line.setAttribute("stroke-dasharray", "2 2");
      line.setAttribute("opacity", "0.6");
      lines.appendChild(line);
    });

    $("#embedSelected").innerHTML = `${esc(t("embed_selected_prefix"))} <b>${esc(sel[LANG])}</b>`;
    const list = $("#embedClosest");
    list.innerHTML = "";
    nearest.forEach((n) => {
      const sim = Math.max(0, Math.round((1 - n.d / MAXDIST) * 100));
      list.appendChild(el("li", null, `${esc(pts[n.i][LANG])} <small>· ${sim}%</small>`));
    });
  }

  /* ---------- render: knowledge base ---------- */
  function renderKB() {
    const wrap = $("#kbList");
    wrap.innerHTML = "";
    CONTENT.knowledge.forEach((doc) => {
      const item = el("div", "kb-item",
        `<div class="kb-item__title"><span class="kb-item__id">${doc.id}</span>${esc(doc[LANG].title)}</div>
         <div class="kb-item__text">${esc(doc[LANG].text)}</div>`);
      item.dataset.id = doc.id;
      wrap.appendChild(item);
    });
  }

  /* ---------- render: suggested questions ---------- */
  function renderTryChips() {
    const wrap = $("#tryChips");
    wrap.innerHTML = "";
    CONTENT.questions.forEach((q) => {
      const chip = el("button", "try-chip", esc(q[LANG]));
      chip.type = "button";
      chip.addEventListener("click", () => {
        $("#queryInput").value = q[LANG];
        runDemo();
      });
      wrap.appendChild(chip);
    });
  }

  /* ---------- render: comparison table ---------- */
  function renderCompare() {
    const table = $("#compareTable");
    const h = CONTENT.compare.headers[LANG];
    let html = `<thead><tr>${h.map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>`;
    CONTENT.compare.rows.forEach((r) => {
      html += `<tr><td>${esc(r.feature[LANG])}</td><td>${esc(r.llm[LANG])}</td><td>${esc(r.ft[LANG])}</td><td>${esc(r.rag[LANG])}</td></tr>`;
    });
    html += "</tbody>";
    table.innerHTML = html;
  }

  /* ---------- build the search index for the current language ---------- */
  function rebuildIndex() {
    const docs = CONTENT.knowledge.map((d) => `${d[LANG].title}. ${d[LANG].text}`);
    INDEX = RAG.buildIndex(docs);
  }

  /* ---------- demo: reset to empty state ---------- */
  function resetDemo() {
    runId++; // cancel any running animation
    $("#demoStatus").innerHTML = "";
    $("#demoResults").hidden = true;
    $("#demoEmpty").hidden = false;
    document.querySelectorAll(".kb-item.is-hit").forEach((n) => n.classList.remove("is-hit"));
  }

  /* ---------- demo: run a query ---------- */
  async function runDemo() {
    const query = $("#queryInput").value.trim();
    if (!query) { $("#queryInput").focus(); return; }

    const myRun = ++runId;
    const results = RAG.search(INDEX, query);
    const hits = results.filter((r) => r.score > 0);
    const used = hits.slice(0, USED_K);

    // animated pipeline status
    $("#demoEmpty").hidden = true;
    $("#demoResults").hidden = true;
    const statusEl = $("#demoStatus");
    statusEl.innerHTML = "";
    const steps = ["st_token", "st_embed", "st_search", "st_rank", "st_augment", "st_generate"];
    for (const s of steps) {
      if (myRun !== runId) return; // a newer run superseded us
      const line = el("div", "status-line", `<span class="spin"></span><span>${esc(t(s))}</span>`);
      statusEl.appendChild(line);
      await sleep(300);
      if (myRun !== runId) return;
      const sp = line.querySelector(".spin");
      if (sp) { const tick = el("span", "tick", "✓"); sp.replaceWith(tick); }
    }
    if (myRun !== runId) return;

    renderResults(query, results, hits, used);
    $("#demoResults").hidden = false;
    $("#demoResults").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "nearest" });
  }

  function renderResults(query, results, hits, used) {
    const usedIds = new Set(used.map((u) => CONTENT.knowledge[u.index].id));

    // highlight KB items
    document.querySelectorAll(".kb-item").forEach((n) => {
      n.classList.toggle("is-hit", usedIds.has(+n.dataset.id));
    });

    // retrieved list
    const list = $("#retrievedList");
    list.innerHTML = "";
    const shown = (hits.length ? hits : results).slice(0, SHOW_K);
    const top = shown[0] ? shown[0].score : 0;
    shown.forEach((r, rank) => {
      const doc = CONTENT.knowledge[r.index];
      const isUsed = used.some((u) => u.index === r.index) && r.score > 0;
      const pct = Math.round(r.score * 100);
      const barW = top > 0 ? Math.round((r.score / top) * 100) : 0;
      const terms = r.terms.length
        ? `<span class="rcard__terms">${r.terms.map((tm) => `<span class="term">${esc(tm)}</span>`).join("")}</span>`
        : "";
      const card = el("div", "rcard" + (isUsed ? " is-top" : ""),
        `<div class="rcard__head">
           <span class="rcard__rank">${rank + 1}</span>
           <span class="rcard__title">${esc(doc[LANG].title)}</span>
           ${isUsed ? `<span class="rcard__used">${esc(t("demo_used_badge"))}</span>` : ""}
         </div>
         <div class="rcard__bar"><span></span></div>
         <div class="rcard__meta"><span class="rcard__score">${pct}% ${esc(t("demo_score"))}</span>${terms}</div>
         <div class="rcard__text">${esc(doc[LANG].text)}</div>`);
      list.appendChild(card);
      // animate bar after insertion
      requestAnimationFrame(() => { const b = card.querySelector(".rcard__bar > span"); if (b) b.style.width = barW + "%"; });
    });

    // prompt
    const promptBox = $("#promptBox");
    if (used.length) {
      const ctx = used
        .map((u, i) => {
          const d = CONTENT.knowledge[u.index];
          return `  [${i + 1}] ${esc(d[LANG].title)}: ${esc(d[LANG].text)}`;
        })
        .join("\n");
      promptBox.innerHTML =
        `<span class="p-label">${esc(t("demo_prompt_context"))}</span>\n<span class="p-ctx">${ctx}</span>\n\n` +
        `<span class="p-label">${esc(t("demo_prompt_question"))}</span> <span class="p-q">${esc(query)}</span>\n\n` +
        `${esc(t("demo_prompt_instruction"))}`;
    } else {
      promptBox.innerHTML =
        `<span class="p-label">${esc(t("demo_prompt_question"))}</span> <span class="p-q">${esc(query)}</span>\n\n` +
        `${esc(t("demo_prompt_instruction"))}`;
    }

    // answers
    $("#noRagAnswer").textContent = CONTENT.noRagAnswer[LANG];
    if (used.length) {
      $("#ragAnswer").textContent = CONTENT.knowledge[used[0].index][LANG].text;
      $("#ragSources").innerHTML = used
        .map((u) => `<b>[${esc(String(CONTENT.knowledge[u.index].id))}]</b> ${esc(CONTENT.knowledge[u.index][LANG].title)}`)
        .join(" · ");
    } else {
      $("#ragAnswer").textContent =
        LANG === "th"
          ? "ไม่พบข้อความที่เกี่ยวข้องในฐานความรู้ ลองถามด้วยคำอื่นดูนะ"
          : "I couldn't find anything relevant in the knowledge base. Try rephrasing your question.";
      $("#ragSources").textContent = "—";
    }
  }

  /* ---------- master re-render (called on load + language switch) ---------- */
  function renderAll() {
    applyI18nText();
    renderWhy();
    renderUseCases();
    renderPipeline();
    renderEmbed();
    renderKB();
    renderTryChips();
    renderCompare();
    rebuildIndex();
    resetDemo();
  }

  /* ---------- language toggle ---------- */
  function toggleLang() {
    LANG = LANG === "en" ? "th" : "en";
    localStorage.setItem("ragLang", LANG);
    renderAll();
  }

  /* ---------- nav scroll-spy + reveal on scroll + back-to-top ---------- */
  function setupObservers() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const links = new Map(
      Array.from(document.querySelectorAll(".nav__links a")).map((a) => [a.getAttribute("href").slice(1), a])
    );
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            links.forEach((a) => a.classList.remove("is-active"));
            const a = links.get(e.target.id);
            if (a) a.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));

    const reveal = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    document
      .querySelectorAll(".section__head, .acronym, .callout, .pipeline, .embed, .demo, .table-wrap, #whyCards, #useCards")
      .forEach((n) => { n.classList.add("reveal"); reveal.observe(n); });

    const toTop = $("#toTop");
    window.addEventListener("scroll", () => {
      toTop.classList.toggle("is-show", window.scrollY > 600);
    }, { passive: true });
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" }));
  }

  /* ---------- init ---------- */
  function init() {
    renderAll();
    setupObservers();
    $("#langToggle").addEventListener("click", toggleLang);
    $("#searchBtn").addEventListener("click", runDemo);
    $("#queryInput").addEventListener("keydown", (e) => { if (e.key === "Enter") runDemo(); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
