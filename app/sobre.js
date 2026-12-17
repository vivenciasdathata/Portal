/* Quem sou eu — montagem da página. Identidade amadurecida (paleta musgo/oliva/sálvia/dourado/marfim).
   Componentes reutilizáveis: veia() (texturas orgânicas), trilho de conexões, ramos(), rede final. */
import { INTRO, CAPS, ECOS, GRUPOS, VIDEO_HISTORIA } from "./sobre-dados.js?v=13";

const NS = "http://www.w3.org/2000/svg";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduz = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
const el = (tag, at, pai) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); pai.appendChild(e); return e; };
const idYT = (u) => (String(u).match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/) || [])[1];

/* Textura orgânica: folha com nervuras, raízes ou fibras, gerada com variação por semente */
export function veia(tipo, seed, cor) {
  sem = seed * 977 + 13; let d = "";
  if (tipo === "folha") {
    d += "M100 395 C 96 300, 104 190, 100 10 ";
    for (let i = 0; i < 9; i++) {
      const y = 360 - i * 38, lado = i % 2 ? 1 : -1, len = 70 - Math.abs(i - 4) * 6 + rnd() * 12;
      const x2 = 100 + lado * len, y2 = y - 34 - rnd() * 14;
      d += `M100 ${y} Q ${100 + lado * len * .45} ${y - 6}, ${x2} ${y2} `;
      d += `M${100 + lado * len * .55} ${y - 14} q ${lado * 6} ${-18}, ${lado * 18} ${-26} `;
    }
  } else if (tipo === "raiz") {
    for (let r = 0; r < 5; r++) {
      let x = 100 + (rnd() - .5) * 20, y = 0; d += `M${x} ${y} `;
      for (let s = 0; s < 6; s++) { const nx = x + (rnd() - .5) * 60, ny = y + 50 + rnd() * 25; d += `Q ${x + (rnd() - .5) * 30} ${(y + ny) / 2}, ${nx} ${ny} `; if (rnd() > .5) d += `M${nx} ${ny} q ${(rnd() - .5) * 40} 20, ${(rnd() - .5) * 50} ${30 + rnd() * 20} M${nx} ${ny} `; x = nx; y = ny; }
    }
  } else {
    for (let f = 0; f < 14; f++) { const y0 = f * 28 + rnd() * 10; d += `M -20 ${y0} C 60 ${y0 - 20 + rnd() * 40}, 140 ${y0 - 20 + rnd() * 40}, 220 ${y0 + (rnd() - .5) * 30} `; }
  }
  return `<svg class="tex" viewBox="0 0 200 400" aria-hidden="true"><path d="${d}" fill="none" stroke="${cor}" stroke-width="${tipo === "fibra" ? .6 : 1}" stroke-linecap="round"/></svg>`;
}

/* Conhecimentos se ramificando (capítulo NaTóralmente) */
function ramosHTML() {
  const N = [
    ["Metafísica", 16, 12], ["Meditação e PNL", 50, 26], ["Medicina Germânica", 82, 14],
    ["Aromaterapia", 18, 50], ["Leis sistêmicas", 52, 58], ["Constelação familiar", 83, 47],
    ["Cuidar do meu filho", 20, 86], ["Reiki", 52, 92], ["Mestrado", 84, 80],
  ];
  return `<div class="ramos" data-ramos><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>
    ${N.map(([t, x, y], i) => `<span class="rn" style="left:${x}%;top:${y}%;--i:${i}">${esc(t)}</span>`).join("")}
    <p class="fio">a meditação, sempre como fio condutor</p></div>`;
}
function desenhaRamos(box) {
  const s = box.querySelector("svg"); s.innerHTML = "";
  const P = [[16,12],[50,26],[82,14],[18,50],[52,58],[83,47],[20,86],[52,92],[84,80]];
  const lig = (a, b, cls, curva = 8) => { const [x1, y1] = P[a], [x2, y2] = P[b]; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - curva; const p = el("path", { d: `M${x1} ${y1} Q ${mx} ${my}, ${x2} ${y2}`, class: cls, "vector-effect": "non-scaling-stroke" }, s); return p; };
  const linhas = [lig(0, 1, "r"), lig(1, 2, "r"), lig(3, 4, "r", -6), lig(4, 5, "r"), lig(6, 7, "r", -4), lig(7, 8, "r", 6),
    lig(3, 6, "x", 10), lig(0, 2, "x", 16)];
  /* o fio da meditação atravessa os ramos */
  linhas.push(el("path", { d: "M50 0 C 40 20, 60 30, 50 26 S 40 45, 52 58 S 62 80, 52 92 S 48 100, 50 100", class: "m", "vector-effect": "non-scaling-stroke" }, s));
  linhas.forEach((l, i) => { l.style.setProperty("--d", i * 0.18 + "s"); });
  const ver = () => box.classList.add("on");
  if (reduz()) return ver();
  const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { ver(); io.disconnect(); } }, { threshold: .3 }); io.observe(box);
}

export function montar(raiz, { nome = "", whatsapp = "", foto = "" } = {}) {
  const tipos = ["folha", "fibra", "raiz"];
  const capHTML = (c, i) => {
    const escuro = i % 2 === 0, cor = escuro ? "#A3AD89" : "#626E46";
    const vid = c.video && idYT(c.video);
    return `<article class="cap ${escuro ? "esc" : "cla"}" id="cap-${c.id}">${veia(tipos[i % 3], i + 1, cor).replace('class="tex"', `class="tex t${i % 4}"`)}<div class="in">
    <p class="k">${esc(c.k)}</p><h3>${esc(c.t)}</h3><p class="intro">${esc(c.intro)}</p>
    ${c.frase ? `<blockquote>${esc(c.frase)}</blockquote>` : ""}
    ${c.ramos ? ramosHTML() : ""}
    ${c.fotos?.length ? `<div class="fotos">${c.fotos.map((f) => `<img src="${esc(f)}" alt="" loading="lazy">`).join("")}</div>` : ""}
    ${vid ? `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${vid}?playsinline=1&rel=0" title="${esc(c.t)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>` : ""}
    <details><summary><span class="a">Ler a história completa</span><span class="f">Recolher</span></summary><div class="corpo">${c.texto.map((p) => `<p>${esc(p)}</p>`).join("")}</div></details>
  </div></article>`;
  };
  const tag = (x) => Array.isArray(x) ? `<span>${esc(x[0])}<em>${esc(x[1])}</em></span>` : `<span>${esc(x)}</span>`;
  const vidH = idYT(VIDEO_HISTORIA);
  const zap = `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Olá, Thata! Aqui é ${nome}. Quero conhecer o seu acompanhamento integrativo. 💛`)}`;

  raiz.innerHTML = `<div class="sobre-v">
  <header class="s-hero">${veia("folha", 11, "#C6A66B").replace('class="tex"', 'class="tex hero-folha"')}<svg class="s-hero-rede" aria-hidden="true"></svg>
    <div class="w"><h1>A vida sempre foi a minha grande escola.</h1><div class="linha"></div><em>E fui aprendendo… NaTóralmente.</em><small>Thaís Adriene</small>
    <button class="desce" type="button" data-desce>Conhecer a minha história ↓</button></div></header>
  <section class="s-prazer" id="s-prazer">${veia("fibra", 5, "#C6A66B").replace('class="tex"', 'class="tex t1"')}<div class="w">
    ${foto ? `<img class="foto" src="${esc(foto)}" alt="Thata">` : ""}
    <h2>Prazer, sou a Thata!</h2><p class="nome">Thaís Adriene</p>
    <p class="ass">Educadora, <b>terapeuta integrativa</b> e facilitadora de processos de autoconhecimento.</p>
    ${vidH ? `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${vidH}?playsinline=1&rel=0" title="Minha história" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>` : ""}
    ${INTRO.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>
  <div class="s-hist" data-hist><svg class="rail" aria-hidden="true"></svg>${CAPS.map(capHTML).join("")}</div>
  <section class="s-saberes">${veia("raiz", 9, "#626E46").replace('class="tex"', 'class="tex t2"')}<div class="w">
    <h3>Meu repertório de conhecimentos</h3><p class="k">Saberes que se transformaram em vivência</p>
    ${GRUPOS.map((g) => `<div class="grupo"><div class="${g.fem ? "fem" : ""}"><h4>${esc(g.t)}</h4>${g.s ? `<small>${esc(g.s)}</small>` : ""}${g.sub ? g.sub.map(([n, l]) => `<p class="sub">${esc(n)}</p><div class="tags">${l.map(tag).join("")}</div>`).join("") : `<div class="tags">${g.tags.map(tag).join("")}</div>`}</div></div>`).join("")}
    <p class="limites">Integro saberes de diferentes tradições e práticas de autoconhecimento, espiritualidade e bem-estar, respeitando seus limites e a importância dos cuidados profissionais de saúde. As abordagens complementares não diagnosticam doenças nem substituem acompanhamento médico, psicológico ou nutricional. Não faço promessas de cura ou de eliminação de sintomas.</p></div></section>
  <section class="s-fim">${veia("raiz", 3, "#A3AD89").replace('class="tex"', 'class="tex t3"')}<div class="w">
    <h3>Tudo se conecta</h3><svg class="rede" viewBox="0 0 360 300" aria-hidden="true"></svg>
    <div class="frases"><p>A vida me apresenta os desafios.</p><p>Os desafios me conduzem ao conhecimento.</p><p>O conhecimento se transforma em vivência.</p><p>E a vivência se transforma em consciência.</p></div>
    <div class="adeus"><h3>A minha história continua</h3><p style="margin-top:16px">Desejo poder tocar a sua profundidade.<br>E ser útil na sua jornada.</p>
      <p class="nm">Namastê! 🙏🏾</p><p class="ass">Com carinho,<br><span>Thata</span></p>
      <a class="zap" target="_blank" rel="noopener" href="${esc(zap)}">Quero conhecer o seu acompanhamento integrativo</a></div></div></section></div>`;

  const v = raiz.querySelector(".sobre-v");
  v.querySelector("[data-desce]").onclick = () => v.querySelector("#s-prazer").scrollIntoView({ behavior: reduz() ? "auto" : "smooth" });
  v.querySelectorAll("[data-ramos]").forEach(desenhaRamos);

  /* capa: poucos pontos, quase imperceptíveis */
  { const s = v.querySelector(".s-hero-rede"); s.setAttribute("viewBox", "0 0 400 500"); s.setAttribute("preserveAspectRatio", "xMidYMid slice");
    const pts = [[300,60],[340,120],[262,140],[330,200],[372,250],[292,270]];
    for (let i = 1; i < pts.length; i++) el("line", { x1: pts[i-1][0], y1: pts[i-1][1], x2: pts[i][0], y2: pts[i][1], stroke: "#C6A66B", "stroke-width": .7, opacity: .28 }, s);
    el("line", { x1: 262, y1: 140, x2: 330, y2: 200, stroke: "#A3AD89", "stroke-width": .6, opacity: .2 }, s);
    pts.forEach(([x, y], i) => el("circle", { cx: x, cy: y, r: i === pts.length - 1 ? 3 : 2, fill: "#C6A66B", opacity: .5 }, s)); }

  /* trilho: a rede cresce conforme a leitura */
  const hist = v.querySelector("[data-hist]"), rail = hist.querySelector(".rail"); let alvos = [], viva = null, H = 1;
  const desenha = () => {
    rail.innerHTML = ""; alvos = []; sem = 7;
    const caps = [...hist.querySelectorAll(".cap")];
    const nos = caps.map((c, i) => ({ x: 24 + (i % 2 ? 7 : -5) + rnd() * 4, y: c.offsetTop + 66 }));
    H = hist.offsetHeight; rail.setAttribute("viewBox", `0 0 52 ${H}`); rail.style.height = H + "px";
    let d = `M ${nos[0].x} 0`;
    nos.forEach((n, i) => { const p = i ? nos[i - 1] : { x: n.x, y: 0 }; const my = (p.y + n.y) / 2; d += ` C ${p.x} ${my}, ${n.x} ${my}, ${n.x} ${n.y}`; });
    const u = nos[nos.length - 1]; d += ` C ${u.x} ${u.y + 60}, ${u.x + 6} ${H - 40}, ${u.x + 2} ${H}`;
    el("path", { d, class: "tronco" }, rail);
    viva = el("path", { d, class: "viva" }, rail); const L = viva.getTotalLength(); viva.style.strokeDasharray = L; viva._L = L;
    ECOS.forEach(([a, b]) => { const A = nos[a], B = nos[b], lado = (a + b) % 2 ? 50 : 2;
      const e = el("path", { d: `M ${A.x} ${A.y} C ${lado} ${A.y + 40}, ${lado} ${B.y - 40}, ${B.x} ${B.y}`, class: "eco" }, rail);
      e.style.setProperty("--len", e.getTotalLength()); alvos.push({ y: B.y, e }); });
    nos.forEach((n, i) => {
      for (let g = 0; g < 2 + (i % 2); g++) { const dir = rnd() > .5 ? 1 : -1, cx = n.x + dir * (8 + rnd() * 12), cy = n.y + 10 + rnd() * 50;
        alvos.push({ y: n.y, e: el("path", { d: `M ${n.x} ${n.y} Q ${n.x + dir * 4} ${cy - 10}, ${cx} ${cy}`, class: "galho" }, rail) }, { y: n.y, e: el("circle", { cx, cy, r: 1.6, class: "ponto" }, rail) }); }
      alvos.push({ y: n.y, e: el("circle", { cx: n.x, cy: n.y, r: 11, class: "halo" }, rail) }, { y: n.y, e: el("circle", { cx: n.x, cy: n.y, r: 4.5, class: "no" }, rail) });
    });
    atualiza();
  };
  const atualiza = () => {
    if (!document.body.contains(hist)) { removeEventListener("scroll", atualiza); ro.disconnect(); return; }
    if (!viva) return;
    const lim = scrollY + innerHeight * .62 - (hist.getBoundingClientRect().top + scrollY), r = reduz();
    viva.style.strokeDashoffset = r ? 0 : viva._L * (1 - Math.max(0, Math.min(1, lim / H)));
    alvos.forEach(({ y, e }) => e.classList.toggle("on", r || y < lim));
  };
  addEventListener("scroll", atualiza, { passive: true });
  const ro = new ResizeObserver(desenha); ro.observe(hist);

  /* encerramento: a rede se revela e permanece aberta */
  { const s = v.querySelector(".rede"); sem = 11; const P = [];
    for (let i = 0; i < 34; i++) P.push([20 + rnd() * 300, 20 + rnd() * 260]);
    const chave = [[40,250],[110,190],[180,215],[245,140],[300,90]], linhas = [];
    P.forEach((a, i) => P.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 62) linhas.push(el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, s)); }));
    chave.forEach((a) => P.forEach((b) => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 70) linhas.push(el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, s)); }));
    const fortes = chave.slice(1).map((b, i) => el("line", { x1: chave[i][0], y1: chave[i][1], x2: b[0], y2: b[1], class: "forte" }, s));
    const abertas = [[350,40],[355,110],[340,15]].map(([x, y]) => el("line", { x1: 300, y1: 90, x2: x, y2: y, class: "forte" }, s));
    const pts = P.map(([x, y]) => el("circle", { cx: x, cy: y, r: 2.2 }, s));
    const ch = chave.map(([x, y], i) => el("circle", { cx: x, cy: y, r: i === 4 ? 5 : 4, class: "chave" + (i === 4 ? " aberto" : "") }, s));
    const frases = [...v.querySelectorAll(".frases p")]; let foi = false;
    const io = new IntersectionObserver((es) => { if (!es[0].isIntersecting || foi) return; foi = true; io.disconnect();
      const k = reduz() ? 0 : 1;
      pts.forEach((p, i) => setTimeout(() => p.classList.add("on"), k * i * 40));
      linhas.forEach((l, i) => setTimeout(() => l.classList.add("on"), k * (300 + i * 12)));
      ch.forEach((c, i) => setTimeout(() => { c.classList.add("on"); fortes[i - 1]?.classList.add("on"); frases[i - 1]?.classList.add("on"); }, k * (1400 + i * 900)));
      abertas.forEach((l, i) => setTimeout(() => l.classList.add("on"), k * (5200 + i * 400)));
    }, { threshold: .3 });
    io.observe(s); }
}
