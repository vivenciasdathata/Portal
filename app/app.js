// Vivências da Thata — app da consulente (navegação de app, mesma base de dados)
import { sb, $, esc, emailDoUsuario, idYouTube, ICONES, ampliar, dataBR, WHATSAPP, FLOR } from "../comum.js?v=8";
const VERSAO = "23";

/* ---------------- Metodologia ---------------- */
const MOSTRAR_DIMENSOES = false; // deixar para quando os conteúdos estiverem mais robustos
const PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs";
const PDFJS_WORKER = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";
const FASES = [
  { n: 1, nome: "Investigação", desc: "Escuta da queixa, da história e do contexto.", desc2: "Escuta do que você traz, da sua história e do seu contexto." },
  { n: 2, nome: "Liberação e ressignificação", desc: "Acolhimento de experiências e reconhecimento de padrões." },
  { n: 3, nome: "Harmonização", desc: "Recursos complementares conforme a sua necessidade." },
  { n: 4, nome: "Integração e sustentação", desc: "Meditação, afirmações e práticas do dia a dia." },
  { n: 5, nome: "Autonomia", desc: "Perceber necessidades e cultivar o próprio equilíbrio." },
];
const DIMENSOES = ["Emocional", "Mental", "Relacional e sistêmica", "Energética", "Espiritual", "Fisiológica"];
const MODOS = {
  consultar: { nome: "Consultar", desc: "Guias e materiais de apoio" },
  compreender: { nome: "Compreender", desc: "Vídeos e conteúdos explicativos" },
  vivenciar: { nome: "Vivenciar", desc: "Áudios e meditações guiadas" },
};
const CHECK_PADRAO = ["Consegui desacelerar e estar presente", "Percebi meu corpo e minha respiração", "Algo novo surgiu em mim", "Senti acolhimento"];
const HUMORES = [["😣", "Agitada"], ["😕", "Tensa"], ["😐", "Neutra"], ["🙂", "Calma"], ["😌", "Leve"]];
const PILARES = {
  consciencia: { nome: "Consciência", pergunta: "O que percebi sobre mim hoje?" },
  percepcao: { nome: "Percepção", pergunta: "O que senti no corpo e nas emoções?" },
  intencao: { nome: "Intenção", pergunta: "O que escolho cultivar a partir de agora?" },
  autonomia: { nome: "Autonomia", pergunta: "Que recurso descobri em mim?" },
};

/* ---------------- Ícones ---------------- */
const I = {
  casa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  espiral: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 12a1.5 1.5 0 1 1 1.5 1.5A3 3 0 0 1 10.5 10.5 4.5 4.5 0 0 1 15 6a6 6 0 0 1 6 6 7.5 7.5 0 0 1-7.5 7.5A9 9 0 0 1 4.5 10.5"/></svg>',
  livros: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13"/><path d="M8 7h7M8 11h5"/></svg>',
  pena: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4c-8 0-13 5-14 14l-2 2"/><path d="M20 4c0 8-5 12-11 13M14 8l-6 6"/></svg>',
  voltar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18 9 12l6-6"/></svg>',
  seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  cadeado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  olho: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  lotus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20c-4 0-8-2-9-6 3 0 6 1 9 6 3-5 6-6 9-6-1 4-5 6-9 6z"/><path d="M12 20c-2-3-2-8 0-13 2 5 2 10 0 13z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>',
  img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
  chave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/></svg>',
  celular: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  sair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
};
const iconeTipo = (t) => ({ pdf: I.doc, audio: ICONES.fone, meditacao: I.lotus, video: ICONES.play, imagem: I.img, calendario: I.cal, encontro: ICONES.agenda, relato: ICONES.zap, texto: I.pena }[t] || I.doc);
const rotuloTipo = (t) => ({ pdf: "Material", audio: "Áudio", meditacao: "Meditação", video: "Vídeo", imagem: "Guia", calendario: "Calendário", encontro: "Encontro", relato: "Relato", texto: "Mensagem" }[t] || "");

/* ---------------- Estado ---------------- */
const S = { perfil: null, itens: [], prog: new Set(), diario: [], filtro: "Todas" };
const ch = (item, dia) => item + ":" + dia;
const caminho = (p) => (!p ? "" : /^(https?:|data:|\/)/.test(p) ? p : "../" + p.replace(/^\.\//, ""));
const ehAudioProprio = (u) => /\.(mp3|m4a|aac|ogg|wav)(\?|$)/i.test(u || "");
const feito = (it) => it.tipo === "calendario" ? diasFeitos(it) >= (+it.dados?.dias || 21) : S.prog.has(ch(it.id, 0));
const diasFeitos = (it) => { let n = 0; S.prog.forEach((k) => { const [a, d] = k.split(":"); if (a === it.id && +d > 0) n++; }); return n; };
const contaParaProgresso = (it) => !["relato", "texto", "encontro", "imagem"].includes(it.tipo);
const TRILHA = "Jornada dos Chakras";
/* Página "Quem sou eu" — enquanto não aprovada, aparece só para o usuário teste */
const SOBRE_LIBERADO = true;
const SOBRE_FOTO = "img/thata.jpg";

const mostraSobre = () => SOBRE_LIBERADO || S.perfil?.usuario === "teste";
/* Mensagem de acolhimento no Início — enquanto não aprovada, aparece só para o usuário teste */
const ACOLHIDA_LIBERADA = true;
/* Ajustes finais (privacidade, linguagem e identidade v2) — enquanto não aprovados: só usuário teste ou ?previa na tela de login */
const AJUSTES_LIBERADOS = false;
const PREVIA = /[?&]previa\b/.test(location.search);
const ajustes = () => AJUSTES_LIBERADOS || PREVIA || S.perfil?.usuario === "teste";
function aplicarIdentidade() {
  const on = ajustes(); document.body.classList.toggle("idv2", on);
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = on ? "#303923" : "#14291d";
}
const mostraAcolhida = () => ACOLHIDA_LIBERADA || S.perfil?.usuario === "teste";
const ehTrilha = (it) => it.secao === TRILHA;
const doPercurso = () => S.itens.filter((i) => !ehTrilha(i));
const rotFeito = (it, on) => ehTrilha(it) ? (on ? "Explorado" : "Marcar como explorado") : (on ? "Concluído" : "Marcar como concluído");
const faseDo = (it) => ehTrilha(it) ? 0 : it.fase || ({ "Investigação": 1, "Sentido Biológico": 2, "Harmonização": 3, "Integração e sustentação": 4, "Autonomia": 5 }[it.secao] || 2);

function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2200); }

/* ---------------- Autenticação ---------------- */
async function carregar() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return telaLogin();
  const uid = session.user.id;
  const [{ data: p }, { data: itens }, { data: pr }, { data: di }] = await Promise.all([
    sb.from("perfis").select("id,nome,papel,usuario").eq("id", uid).maybeSingle(),
    sb.from("itens").select("*").eq("consulente_id", uid).eq("liberado", true).order("ordem"),
    sb.from("progresso").select("item_id,dia").eq("consulente_id", uid),
    sb.from("diario").select("*").eq("consulente_id", uid).order("criado_em", { ascending: false }),
  ]);
  try { const { data: pz } = await sb.from("presentes").select("*").eq("consulente_id", uid).order("criado_em"); S.presentes = pz || []; } catch { S.presentes = []; }
  if (!p) { await sb.auth.signOut(); return telaLogin("Seu acesso ainda não está ativo. Fale com a Thata."); }
  if (p.papel === "admin") { location.href = "../admin.html"; return; }
  S.perfil = p; S.itens = itens || []; S.diario = di || []; aplicarIdentidade();
  S.prog = new Set((pr || []).map((x) => ch(x.item_id, x.dia)));
  if (!location.hash || location.hash === "#/login") location.hash = "#/inicio"; else rotear();
}

function telaLogin(msg) {
  document.body.classList.remove("app"); aplicarIdentidade();
  const nv = AJUSTES_LIBERADOS || PREVIA;
  $("#raiz").innerHTML = `<div class="wrap"><header class="hero">${FLOR}<div class="logo-arch"><div class="inner"><img src="../img/${nv ? "logo-oficial.png" : "logo.jpg"}" alt="Vivências da Thata, Terapeuta Integrativa" width="620" height="620"></div></div>
    <h1 style="margin-top:28px">Seu <em>Espaço de Vivências</em></h1><p class="lead">Entre com o usuário e a senha que você recebeu pelo WhatsApp.</p></header>
    <div class="bloco" style="margin-top:26px"><form class="form" id="f-login"><label>Usuário <input id="l-u" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required placeholder="${nv ? "Seu nome de usuário" : "ex.: marli"}"></label>
    <label>Senha <span class="senha-box"><input id="l-s" type="password" autocomplete="current-password" required><button type="button" id="l-ver">Mostrar</button></span></label>
    <p class="msg erro" id="l-e" ${msg ? "" : "hidden"}>${esc(msg || "")}</p><button class="btn" type="submit" id="l-b">Entrar</button></form>
    <p style="margin:16px 0 0;font-size:.88rem">Esqueceu a senha? <a target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá, Thata! Preciso de ajuda para entrar no meu Espaço de Vivências.")}">Fale com a Thata</a></p></div></div>`;
  $("#l-ver").onclick = () => { const i = $("#l-s"); const v = i.type === "password"; i.type = v ? "text" : "password"; $("#l-ver").textContent = v ? "Ocultar" : "Mostrar"; };
  $("#f-login").onsubmit = async (e) => {
    e.preventDefault(); const b = $("#l-b"); b.disabled = true; b.textContent = "Entrando…"; $("#l-e").hidden = true;
    const { error } = await sb.auth.signInWithPassword({ email: emailDoUsuario($("#l-u").value), password: $("#l-s").value });
    b.disabled = false; b.textContent = "Entrar";
    if (error) { $("#l-e").textContent = "Usuário ou senha não conferem. Confira e tente de novo."; $("#l-e").hidden = false; return; }
    document.body.classList.add("app"); $("#raiz").innerHTML = '<div class="carregando">Preparando o seu espaço…</div>'; carregar();
  };
}

/* ---------------- Moldura do app ---------------- */
function moldura(aba, conteudo, { voltar = null, titulo = null } = {}) {
  try { if (["inicio", "jornada", "biblioteca", "diario"].includes(aba)) sessionStorage.setItem("aba", aba); } catch {}
  document.body.classList.add("app");
  const tab = (id, ic, nome) => `<a href="#/${id}" class="${aba === id ? "on" : ""}" ${aba === id ? 'aria-current="page"' : ""}>${ic}<span>${nome}</span></a>`;
  $("#raiz").innerHTML = `
    <header class="app-top">${voltar ? `<button class="voltar" aria-label="Voltar" id="b-voltar">${I.voltar}</button>` : ""}
      <div class="marca">${voltar ? "" : '<img src="icone-192.png" alt="">'}<b>${esc(titulo || "Vivências da Thata")}</b></div>
      <button class="perfil" aria-label="Meu perfil" id="b-perfil">${esc((S.perfil?.nome || "?")[0])}</button></header>
    <main class="app-main"><div class="tela">${conteudo}</div></main>
    <nav class="tabbar" aria-label="Navegação">${tab("inicio", I.casa, "Início")}${tab("jornada", I.espiral, "Jornada")}${tab("biblioteca", I.livros, "Biblioteca")}${tab("diario", I.pena, "Diário")}</nav>`;
  if (voltar) $("#b-voltar").onclick = () => (history.length > 1 ? history.back() : (location.hash = voltar));
  $("#b-perfil").onclick = () => (location.hash = "#/perfil");
  window.scrollTo(0, 0);
}

function linhaItem(it) {
  const capa = it.capa && it.tipo !== "imagem" ? `<img src="${esc(caminho(it.capa))}" alt="" loading="lazy">` : it.tipo === "imagem" && it.capa ? `<img src="${esc(caminho(it.capa))}" alt="" loading="lazy">` : iconeTipo(it.tipo);
  const sub = it.tipo === "calendario" ? `${diasFeitos(it)} de ${it.dados?.dias || 21} dias` : it.tipo === "encontro" && it.dados?.quando ? dataBR(it.dados.quando, { weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : (it.subtitulo || "");
  return `<a class="it" href="#/item/${it.id}"><span class="mini">${capa}</span><span class="tx"><small>${esc(rotuloTipo(it.tipo))}</small><b>${esc(it.titulo)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}</span>${contaParaProgresso(it) ? `<span class="ok ${feito(it) ? "on" : ""}" aria-label="${feito(it) ? "Concluído" : "Pendente"}">${ICONES.check}</span>` : ""}</a>`;
}

/* ---------------- Fases ---------------- */
function estadoFases() {
  const liberadas = new Set(doPercurso().map(faseDo));
  const atual = Math.max(0, ...liberadas);
  return FASES.map((f) => ({ ...f, itens: S.itens.filter((i) => faseDo(i) === f.n), estado: !liberadas.has(f.n) ? (f.n < atual ? "feita" : "bloq") : f.n < atual ? "feita" : "atual" }));
}
function proximoItem() {
  const fs = estadoFases(); const atual = fs.find((f) => f.estado === "atual");
  const lista = atual ? atual.itens : doPercurso();
  const cal = lista.find((i) => i.tipo === "calendario" && !feito(i));
  const med = lista.find((i) => i.tipo === "meditacao");
  if (cal && med) return { it: med, extra: `Dia ${diasFeitos(cal) + 1} de ${cal.dados?.dias || 21}` };
  const pend = lista.find((i) => contaParaProgresso(i) && !feito(i));
  if (pend) return { it: pend };
  const enc = lista.find((i) => i.tipo === "encontro" && i.dados?.quando && new Date(i.dados.quando) > new Date());
  if (enc) return { it: enc, extra: "Seu próximo encontro" };
  const rel = lista.find((i) => i.tipo === "relato");
  return rel ? { it: rel, extra: "Compartilhe suas percepções" } : null;
}

/* ---------------- Telas ---------------- */
function telaInicio() {
  const conta = doPercurso().filter(contaParaProgresso); const ok = conta.filter(feito).length;
  const pct = conta.length ? Math.round((ok / conta.length) * 100) : 0;
  const C = 2 * Math.PI * 38;
  const prox = proximoItem(); const fs = estadoFases(); const atual = fs.find((f) => f.estado === "atual");
  const hora = new Date().getHours(); const sauda = hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";
  const enc = S.itens.find((i) => i.tipo === "encontro" && i.dados?.quando && new Date(i.dados.quando) > new Date());
  const ultimos = S.diario.slice(0, 1);
  moldura("inicio", `
    <section class="boas"><div class="anel" role="img" aria-label="${pct}% da sua jornada concluída"><svg viewBox="0 0 88 88"><circle cx="44" cy="44" r="38" fill="none" stroke="rgba(248,237,223,.12)" stroke-width="7"/><circle cx="44" cy="44" r="38" fill="none" stroke="url(#g)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}"/><defs><linearGradient id="g"><stop offset="0" stop-color="${ajustes() ? "#626E46" : "#4d6b45"}"/><stop offset="1" stop-color="${ajustes() ? "#E7D5AB" : "#e6cc85"}"/></linearGradient></defs></svg><span class="pct">${pct}%</span></div>
      <div><p style="margin:0">${sauda},</p><h1><em>${esc(S.perfil.nome)}</em></h1><p>${atual ? `Fase ${atual.n} · ${esc(atual.nome)}` : "Sua jornada está sendo preparada"}</p></div></section>
    ${mostraAcolhida() ? cartaoAcolhida() : ""}
    ${prox ? `<button class="destaque" id="b-prox">${prox.it.capa && prox.it.tipo !== "imagem" ? `<div class="capa" style="background-image:url('${esc(caminho(prox.it.capa))}')"></div>` : ""}<p class="rot">${esc(prox.extra || "Sua etapa de agora")}</p><h2>${esc(prox.it.titulo)}</h2>${prox.it.subtitulo ? `<p>${esc(prox.it.subtitulo)}</p>` : ""}<span class="ir">Continuar ${I.seta}</span></button>`
      : `<div class="vazio">Seus conteúdos aparecerão aqui assim que a Thata liberar. 💛</div>`}
    ${avisosPresente()}${cartaoTrilha()}
    ${enc ? `<div class="titulo-sec"><h3>Próximo encontro</h3></div>${linhaItem(enc)}` : ""}
    <div class="titulo-sec"><h3>Para você</h3></div>
    <div class="atalhos">
      <button class="atalho" data-ir="#/jornada">${I.espiral}<b>Minha jornada</b><small>${fs.filter((f) => f.estado === "feita").length} de 5 fases concluídas</small></button>
      <button class="atalho" data-ir="#/diario/novo">${I.pena}<b>Registrar</b><small>Anote suas percepções de hoje</small></button>
      ${mostraSobre() ? `<button class="atalho" data-ir="#/sobre"><img src="${esc(caminho(SOBRE_FOTO))}" alt="" style="width:30px;height:30px;border-radius:50%;object-fit:cover"><b>Conheça a Thata</b><small>Quem preparou o seu espaço</small></button>` : ""}
      <button class="atalho" data-ir="#/biblioteca">${I.livros}<b>Biblioteca</b><small>${S.itens.filter((i) => i.modo).length} materiais</small></button>
      <a class="atalho" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá, Thata! Aqui é ${S.perfil.nome}.`)}" style="text-decoration:none">${ICONES.zap}<b>Falar com a Thata</b><small>Pelo WhatsApp</small></a>
    </div>
    ${ultimos.length ? `<div class="titulo-sec"><h3>Seu último registro</h3><a href="#/diario">Ver diário</a></div>${cartaoRegistro(ultimos[0], false)}` : ""}
    <p class="pilares-rodape">Consciência · Percepção · Intenção · Autonomia</p>`);
  $("#b-prox") && ($("#b-prox").onclick = () => (location.hash = "#/item/" + prox.it.id));
  $("#b-trilha") && ($("#b-trilha").onclick = () => (location.hash = "#/trilha"));
  ligarAcolhida();
  mostrarPresente();
  document.querySelectorAll("[data-ir]").forEach((b) => (b.onclick = () => (location.hash = b.dataset.ir)));
}

/* ---------------- Mensagem de acolhimento (Início) ----------------
   Fixa na página (não é pop-up). Aberta na primeira visita; depois aparece recolhida, com opção de expandir. */
const ACOLHIDA_CHAVE = "vt-acolhida-vista";
/* Controle individual por consulente (chave com o usuário): no mesmo aparelho, cada pessoa tem a sua 1ª visita.
   O estado aberto/recolhido é decidido uma vez por abertura do app, também por usuário. */
const acolhidaEstado = {};
const acolhidaUsuario = () => S.perfil?.usuario || S.perfil?.id || "";
function acolhidaAberta() {
  const u = acolhidaUsuario();
  if (!(u in acolhidaEstado)) {
    try { acolhidaEstado[u] = !localStorage.getItem(ACOLHIDA_CHAVE + ":" + u); } catch (e) { acolhidaEstado[u] = true; }
  }
  return acolhidaEstado[u];
}
function cartaoAcolhida() {
  const nome = primeiroNome();
  const aberta = acolhidaAberta();
  return `<section class="acolhida${aberta ? " aberta" : ""}" aria-label="Mensagem de boas-vindas da Thata">
    <svg class="ac-folha" viewBox="0 0 120 160" aria-hidden="true"><path d="M60 156C58 110 62 60 60 6"/><path d="M60 40c-14 2-26 10-34 22M60 40c14 2 26 10 34 22M60 70c-18 2-32 12-40 26M60 70c18 2 32 12 40 26M60 102c-16 2-28 10-34 22M60 102c16 2 28 10 34 22"/></svg>
    <p class="ac-eb"><span></span>Boas-vindas</p>
    <h2>Que alegria ter você aqui${nome ? `, <em>${esc(nome)}</em>` : ""}!</h2>
    <p>Criei este espaço com muito carinho para apoiar você em sua jornada de autoconhecimento e expansão da consciência.</p>
    <div class="ac-mais" id="ac-mais">
      <p>Aqui você encontrará práticas, reflexões, conhecimentos e ferramentas que poderão apoiar seu processo de transformação e contribuir para que você cultive cada vez mais autonomia em seu autocuidado.</p>
      <p>Respeite seu tempo, acolha suas percepções e permita-se vivenciar cada experiência com presença e consciência.</p>
      <p>Este espaço é seu. 💚</p>
      <p class="ac-ass">Com carinho,<b>Thata</b></p>
    </div>
    <button class="ac-btn" id="ac-btn" type="button" aria-expanded="${aberta}" aria-controls="ac-mais">${aberta ? "Recolher mensagem" : "Ler mensagem completa"}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
  </section>`;
}
function ligarAcolhida() {
  const b = $("#ac-btn"); if (!b) return;
  acolhidaAberta();
  try { localStorage.setItem(ACOLHIDA_CHAVE + ":" + acolhidaUsuario(), "1"); } catch (e) {}
  b.onclick = () => {
    const sec = b.closest(".acolhida"); const on = !sec.classList.contains("aberta"); acolhidaEstado[acolhidaUsuario()] = on;
    sec.classList.toggle("aberta", on); b.setAttribute("aria-expanded", on);
    b.firstChild.textContent = on ? "Recolher mensagem" : "Ler mensagem completa";
  };
}

/* ---------------- Presentes (entregas especiais da Thata) ----------------
   Configurados pelo painel (tabela "presentes"). pendente → pop-up na entrada; adiado → aviso sutil no Início; aberto → não aparece mais. */
const primeiroNome = () => (S.perfil?.nome || "").trim().split(/\s+/)[0] || "";
const comNome = (t) => String(t || "").replaceAll("{nome}", primeiroNome());
const textoPresente = (t) => esc(comNome(t)).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const presentesAbertos = () => (S.presentes || []).filter((p) => p.ativo !== false && p.status !== "aberto");
function avisosPresente() {
  const l = presentesAbertos().filter((p) => p.status === "adiado");
  return l.map((p) => `<button class="pr-aviso" data-presente="${esc(p.id)}"><span class="pr-ic" aria-hidden="true">🎁</span><span class="tx"><b>Um presente está esperando por você</b><small>${esc(comNome(p.titulo))}</small></span>${I.seta}</button>`).join("");
}
function destinoPresente(p) {
  const d = (p.destino || "").trim();
  if (!d) return null;
  if (d.startsWith("item:")) { const t = d.slice(5).trim().toLowerCase(); const it = S.itens.find((i) => (i.titulo || "").trim().toLowerCase() === t); return it ? "#/item/" + it.id : null; }
  return d;
}
async function marcarPresente(p, st) {
  p.status = st;
  try { await sb.rpc("presente_marcar", { p_id: p.id, p_status: st }); } catch {}
}
function abrirPresente(p) {
  if (document.querySelector(".presente-fundo")) return;
  const img = p.imagem ? (p.imagem_estilo === "recorte"
    ? `<div class="pr-arco"><img src="${esc(caminho(p.imagem))}" alt=""></div>`
    : `<img class="pr-capa" src="${esc(caminho(p.imagem))}" alt="">`) : "";
  const el = document.createElement("div"); el.className = "presente-fundo";
  el.innerHTML = `<div class="presente" role="dialog" aria-modal="true" aria-labelledby="pr-t">
    <span class="pr-luzes" aria-hidden="true">${"<i></i>".repeat(9)}</span>${img}
    <p class="pr-ey">Um presente para você</p>
    <h2 id="pr-t">${esc(comNome(p.titulo))}</h2>
    <p>${textoPresente(p.mensagem)}</p>
    <p class="pr-ass">Com carinho, Thata</p>
    <button class="pr-abrir" type="button">${esc(p.botao || "Abrir meu presente")}</button>
    <button class="pr-depois" type="button">Ver depois</button></div>`;
  document.body.appendChild(el);
  const fechar = () => { el.classList.add("sai"); setTimeout(() => el.remove(), 300); };
  el.querySelector(".pr-abrir").onclick = async () => {
    fechar(); await marcarPresente(p, "aberto");
    const d = destinoPresente(p);
    if (d && /^https?:/.test(d)) window.open(d, "_blank", "noopener");
    else if (d) location.hash = d; else if (location.hash === "#/inicio") telaInicio();
  };
  const depois = async () => { fechar(); if (p.status === "pendente") await marcarPresente(p, "adiado"); if (location.hash === "#/inicio" || !location.hash) telaInicio(); };
  el.querySelector(".pr-depois").onclick = depois;
  el.onclick = (e) => { if (e.target === el) depois(); };
  setTimeout(() => el.querySelector(".pr-abrir").focus(), 50);
}
function mostrarPresente() {
  document.querySelectorAll("[data-presente]").forEach((b) => (b.onclick = () => { const p = (S.presentes || []).find((x) => x.id === b.dataset.presente); if (p) abrirPresente(p); }));
  const p = presentesAbertos().find((x) => x.status === "pendente");
  if (p) abrirPresente(p);
}

function cartaoTrilha() {
  const its = S.itens.filter(ehTrilha); if (!its.length) return "";
  const n = its.filter(contaParaProgresso), ok = n.filter(feito).length;
  return `<div class="titulo-sec"><h3>Um presente para você</h3></div>
    <button class="destaque" id="b-trilha"><div class="capa" style="background-image:url('${esc(caminho("img/chakras/serie-16x9.jpg"))}')"></div><p class="rot">${ok ? `Sua jornada · ${ok} de ${n.length} conteúdos explorados` : "Liberada para você"}</p><h2>${TRILHA}</h2><p>Videoaulas, práticas guiadas e materiais para cuidar dos seus chakras no dia a dia.</p><span class="ir">${ok ? "Continuar" : "Começar"} ${I.seta}</span></button>`;
}

const DIMS_TRILHA = [
  ["compreender", "Compreender", "Conhecimentos para dar sentido à prática"],
  ["vivenciar", "Vivenciar", "Práticas guiadas para sentir no corpo"],
  ["autonomia", "Cultivar autonomia", "A sua prática, no seu ritmo"],
];
const ACOLHIMENTO = [
  "Criei esta jornada para compartilhar com você uma prática que faz parte da minha vida: o alinhamento dos chakras como um caminho de autocuidado, percepção e conexão consigo.",
  "Mais do que aprender uma técnica, meu convite é para que você desenvolva consciência sobre suas sensações, emoções e necessidades, respeitando seu momento de vida.",
  "Ao longo desta jornada, você encontrará conhecimentos, práticas guiadas e recursos de apoio para experimentar e incorporar ao seu cotidiano, no seu próprio ritmo.",
  "Com o tempo, desejo que você desenvolva autonomia para conduzir sua própria prática.",
];
function telaTrilha() {
  const its = S.itens.filter(ehTrilha);
  const n = its.filter(contaParaProgresso), ok = n.filter(feito).length;
  const linha = (it) => `<a class="tj-it" href="#/item/${it.id}"><img src="${esc(caminho(it.capa || "img/chakras/serie-16x9.jpg"))}" alt="" loading="lazy"><span class="tx"><b>${esc(it.titulo)}</b><small>${esc(it.subtitulo || rotuloTipo(it.tipo))}</small></span>${contaParaProgresso(it) ? `<span class="ok ${feito(it) ? "on" : ""}" aria-label="${feito(it) ? "Explorado" : "Ainda não explorado"}">${ICONES.check}</span>` : ""}</a>`;
  const conhecidos = DIMS_TRILHA.map((d) => d[0]);
  const dims = [...DIMS_TRILHA, ["", "Outros", ""]].map(([k, nome, desc]) => {
    const l = its.filter((i) => k ? i.dados?.grupo === k : !conhecidos.includes(i.dados?.grupo));
    return l.length ? `<div class="tj-dim"><h3>${esc(nome)}</h3>${desc ? `<p class="d">${esc(desc)}</p>` : ""}${l.map(linha).join("")}</div>` : "";
  }).join("");
  moldura("inicio", `<div class="trilha-v">
    <img class="tj-hero" src="${esc(caminho("img/chakras/serie-16x9.jpg"))}" alt="">
    <div class="tj-cab"><p class="ey">Sua jornada · ${ok} de ${n.length} conteúdos explorados</p><h1>${TRILHA}</h1>
      ${ACOLHIMENTO.map((t) => `<p>${esc(t)}</p>`).join("")}
      <p class="fim">Que essa conexão consigo se torne cada vez mais natural.<br>Com carinho, Thata</p></div>
    ${mostraSobre() ? `<a class="tj-faixa" href="#/sobre"><img src="${esc(caminho(SOBRE_FOTO))}" alt=""><span>Conheça quem preparou esta jornada</span>${I.seta}</a>` : ""}
    <div class="tj-dims" id="tj-dims"><svg class="tj-fio" aria-hidden="true"></svg>${dims}</div>
    <div class="tj-lembra"><p>Os recursos são instrumentos de apoio. A consciência é o centro da prática.</p><small>Mais do que uma técnica, é uma prática de vida.</small></div>
    <p class="tj-pil">Consciência · Percepção · Intenção · Autonomia</p></div>`, { voltar: "#/inicio", titulo: TRILHA });
  $(".app-main").classList.add("sobre-main");
  const box = $("#tj-dims"), sv = box.querySelector(".tj-fio"), NS = "http://www.w3.org/2000/svg";
  const el = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); sv.appendChild(e); return e; };
  const desenha = () => {
    if (!document.body.contains(box)) { ro.disconnect(); return; }
    sv.innerHTML = ""; const H = box.offsetHeight; sv.setAttribute("viewBox", `0 0 46 ${H}`);
    const ys = [...box.querySelectorAll(".tj-dim h3")].map((h) => h.parentElement.offsetTop + 18);
    if (!ys.length) return;
    let d = "M 22 0"; ys.forEach((y, i) => { const p = i ? ys[i - 1] : 0, m = (p + y) / 2, x = i % 2 ? 26 : 18; d += ` C ${i % 2 ? 18 : 26} ${m}, ${x} ${m}, ${x} ${y}`; });
    d += ` C 22 ${ys[ys.length - 1] + 80}, 30 ${H - 30}, 34 ${H}`;
    el("path", { d, fill: "none", stroke: "#C6A66B", "stroke-width": 1.6, opacity: .8 });
    ys.forEach((y, i) => { const x = i % 2 ? 26 : 18;
      el("circle", { cx: x, cy: y, r: 11, fill: "#C6A66B", opacity: .16 }); el("circle", { cx: x, cy: y, r: 4.5, fill: "#C6A66B" });
      el("path", { d: `M ${x} ${y} q 8 14, 14 30`, fill: "none", stroke: "#A3AD89", "stroke-width": .9, opacity: .6 }); el("circle", { cx: x + 14, cy: y + 30, r: 1.8, fill: "#A3AD89" }); });
    el("circle", { cx: 34, cy: H - 4, r: 2.4, fill: "#C6A66B", opacity: .8 });
  };
  const ro = new ResizeObserver(desenha); ro.observe(box);
}

async function telaSobre() {
  if (!mostraSobre()) { location.hash = "#/inicio"; return; }
  moldura("inicio", `<div id="sobre-raiz"><div class="vazio">Carregando…</div></div>`, { voltar: "#/inicio", titulo: "Quem sou eu" });
  $(".app-main").classList.add("sobre-main");
  try { const m = await import("./sobre.js?v=13"); const r = $("#sobre-raiz"); if (r) m.montar(r, { nome: S.perfil?.nome || "", whatsapp: WHATSAPP, foto: caminho(SOBRE_FOTO) }); }
  catch (e) { console.error(e); $("#sobre-raiz") && ($("#sobre-raiz").innerHTML = `<div class="vazio">Não foi possível carregar agora. Tente novamente.</div>`); }
}

function telaJornada() {
  const fs = estadoFases();
  moldura("jornada", `<h1 class="tela-titulo">Minha jornada</h1><p class="tela-sub">Cada fase prepara a próxima. Siga no seu ritmo.</p>
    <ol class="fases">${fs.map((f) => {
      const n = f.itens.filter(contaParaProgresso), ok = n.filter(feito).length;
      const info = f.estado === "bloq" ? "Em breve" : n.length ? (f.estado === "feita" && ok === n.length ? "Concluída" : `${ok} de ${n.length} concluídos`) : f.estado === "feita" ? "Vivida nos atendimentos" : "Disponível";
      const no = f.estado === "feita" ? ICONES.check : f.estado === "bloq" ? I.cadeado : f.n;
      const tag = f.estado === "bloq" ? "div" : "button";
      return `<li class="fase ${f.estado}"><span class="no" aria-hidden="true">${no}</span><${tag} class="card-f" ${f.estado === "bloq" ? 'aria-disabled="true"' : `data-f="${f.n}"`}><small>Fase ${f.n}${f.estado === "atual" ? " · agora" : ""}</small><b>${esc(f.nome)}</b><span>${f.estado === "bloq" ? esc(f.desc) : esc(info)}</span></${tag}></li>`;
    }).join("")}</ol>`);
  document.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => (location.hash = "#/fase/" + b.dataset.f)));
}

function telaFase(n) {
  const f = FASES.find((x) => x.n === +n); if (!f) return (location.hash = "#/jornada");
  const its = S.itens.filter((i) => faseDo(i) === f.n);
  moldura("jornada", `<p class="eyebrow" style="margin:4px 0 0">Fase ${f.n}</p><h1 class="tela-titulo">${esc(f.nome)}</h1><p class="tela-sub">${esc(ajustes() && f.desc2 ? f.desc2 : f.desc)}</p>
    ${its.length ? `<div class="itens">${its.map(linhaItem).join("")}</div>` : `<div class="vazio">${ajustes() && estadoFases().find((x) => x.n === f.n)?.estado === "feita" ? "Esta fase foi vivida nos nossos atendimentos." : "Os conteúdos desta fase serão liberados em breve."}</div>`}`, { voltar: "#/jornada", titulo: "Jornada" });
}

function telaBiblioteca() {
  const its = S.itens.filter((i) => i.modo && (!MOSTRAR_DIMENSOES || S.filtro === "Todas" || (i.dimensoes || []).includes(S.filtro)));
  const dimsUsadas = MOSTRAR_DIMENSOES ? DIMENSOES.filter((d) => S.itens.some((i) => (i.dimensoes || []).includes(d))) : [];
  const icModo = { consultar: I.doc, compreender: I.olho, vivenciar: I.lotus };
  moldura("biblioteca", `<h1 class="tela-titulo">Biblioteca</h1><p class="tela-sub">O guia permite consultar; o vídeo, compreender; a meditação, vivenciar.</p>
    ${dimsUsadas.length ? `<div class="chips" role="group" aria-label="Filtrar por dimensão">${["Todas", ...dimsUsadas].map((d) => `<button class="chip ${S.filtro === d ? "on" : ""}" data-d="${esc(d)}">${esc(d)}</button>`).join("")}</div>` : ""}
    ${Object.entries(MODOS).map(([k, m]) => { const l = its.filter((i) => i.modo === k); return l.length ? `<div class="modo-h">${icModo[k]}<b>${m.nome}</b><span>· ${m.desc}</span></div><div class="itens">${l.map(linhaItem).join("")}</div>` : ""; }).join("") || '<div class="vazio">Nenhum material por aqui ainda.</div>'}`);
  document.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { S.filtro = b.dataset.d; telaBiblioteca(); }));
}

function cartaoRegistro(r, acoes = true) {
  const it = r.item_id ? S.itens.find((i) => i.id === r.item_id) : null;
  return `<article class="registro"><header><span>${r.pilar ? esc(PILARES[r.pilar]?.nome || "") : "Registro"}${it ? " · " + esc(it.titulo) : ""}</span><span>${dataBR(r.criado_em, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</span></header>
    ${r.respostas?.humor ? `<p class="reg-humor">${HUMORES[r.respostas.humor - 1][0]} ${HUMORES[r.respostas.humor - 1][1]}${r.respostas.dia ? ` · Dia ${r.respostas.dia}` : ""}</p>` : ""}
    ${r.respostas?.checklist?.length ? `<ul class="reg-check">${r.respostas.checklist.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}
    ${r.texto ? `<p>${esc(r.texto)}</p>` : ""}${acoes ? `<footer><span>${r.compartilhado ? "Compartilhado com a Thata 💛" : "Só para você 🔒"}</span><button data-apaga="${r.id}">Apagar</button></footer>` : ""}</article>`;
}

function telaDiario() {
  moldura("diario", `<h1 class="tela-titulo">Meu diário</h1><p class="tela-sub">Após cada prática, reserve alguns minutos para registrar suas percepções.</p>
    <button class="btn" id="b-novo">${I.pena} Novo registro</button>
    <div style="margin-top:18px">${S.diario.length ? S.diario.map((r) => cartaoRegistro(r)).join("") : '<div class="vazio">Seus registros aparecerão aqui. Você escolhe o que fica só para você e o que compartilha com a Thata.</div>'}</div>`);
  $("#b-novo").onclick = () => (location.hash = "#/diario/novo");
  document.querySelectorAll("[data-apaga]").forEach((b) => (b.onclick = async () => {
    if (!confirm("Apagar este registro?")) return;
    const { error } = await sb.from("diario").delete().eq("id", b.dataset.apaga);
    if (error) return toast("Não consegui apagar agora.");
    S.diario = S.diario.filter((x) => x.id !== b.dataset.apaga); telaDiario(); toast("Registro apagado");
  }));
}

function telaNovoRegistro(itemId) {
  const it = itemId ? S.itens.find((i) => i.id === itemId) : null;
  let pilar = "percepcao", compartilha = !ajustes(); // novo registro começa "Só para mim" (escolha consciente de compartilhar)
  moldura("diario", `<h1 class="tela-titulo">Novo registro</h1><p class="tela-sub">${it ? `Sobre: <b>${esc(it.titulo)}</b>` : "Escolha um olhar para guiar a escrita:"}</p>
    <div class="pilares">${Object.entries(PILARES).map(([k, p]) => `<button class="pilar ${k === pilar ? "on" : ""}" data-p="${k}"><b>${p.nome}</b><small>${p.pergunta}</small></button>`).join("")}</div>
    <form class="form" id="f-reg"><label><span id="pergunta">${PILARES[pilar].pergunta}</span><textarea id="r-txt" rows="7" required maxlength="10000" placeholder="Escreva livremente…"></textarea></label>
      <div class="switch-l"><span>Compartilhar com a Thata</span><button type="button" class="sw${compartilha ? " on" : ""}" id="r-sw" role="switch" aria-checked="${compartilha}" aria-label="Compartilhar com a Thata"></button></div>${ajustes() ? `<p class="sw-estado" id="r-sw-tx" style="margin:-4px 0 12px;font-size:.82rem;color:var(--cream-300)">${compartilha ? "Este registro será compartilhado com a Thata." : "Só para mim 🔒 · Ative acima se quiser compartilhar com a Thata."}</p>` : ""}
      <p style="font-size:.8rem;color:var(--cream-300);margin:0">Se preferir gravar um áudio, envie direto para a Thata pelo WhatsApp.</p>
      <button class="btn" type="submit" id="r-ok">Salvar registro</button></form>`, { voltar: "#/diario", titulo: "Diário" });
  document.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => { pilar = b.dataset.p; document.querySelectorAll("[data-p]").forEach((x) => x.classList.toggle("on", x === b)); $("#pergunta").textContent = PILARES[pilar].pergunta; }));
  $("#r-sw").onclick = () => { compartilha = !compartilha; $("#r-sw").classList.toggle("on", compartilha); $("#r-sw").setAttribute("aria-checked", compartilha); const tx = $("#r-sw-tx"); if (tx) tx.textContent = compartilha ? "Este registro será compartilhado com a Thata." : "Só para mim 🔒 · Ative acima se quiser compartilhar com a Thata."; };
  $("#f-reg").onsubmit = async (e) => {
    e.preventDefault(); const t = $("#r-txt").value.trim(); if (!t) return;
    const b = $("#r-ok"); b.disabled = true; b.textContent = "Salvando…";
    const { data, error } = await sb.from("diario").insert({ consulente_id: S.perfil.id, item_id: it?.id || null, pilar, texto: t, compartilhado: compartilha }).select().single();
    b.disabled = false; b.textContent = "Salvar registro";
    if (error) return toast("Não consegui salvar. Verifique a internet.");
    S.diario.unshift(data); toast("Registro salvo 💛"); location.hash = "#/diario";
  };
}

function telaPerfil() {
  moldura("", `<div style="text-align:center;margin:10px 0 22px"><div class="logo-arch mini"><div class="inner"><img src="../img/logo.jpg" alt=""></div></div><h1 class="tela-titulo" style="margin-top:14px">${esc(S.perfil.nome)}</h1><p class="tela-sub" style="margin:0">Usuário: ${esc(S.perfil.usuario || "")}</p></div>
    <div class="menu">
      <button id="m-senha">${I.chave}Trocar minha senha</button>
      <button id="m-instalar">${I.celular}Instalar no meu celular</button>
      <a target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá, Thata! Aqui é ${S.perfil.nome}.`)}">${ICONES.zap}Falar com a Thata</a>
      <button class="sair-m" id="m-sair">${I.sair}Sair</button>
    </div><p class="pilares-rodape">Vivências da Thata · Terapeuta Integrativa</p><p style="text-align:center;font-size:.7rem;color:rgba(236,220,188,.45);margin:8px 0 0">versão ${VERSAO}</p>`, { voltar: "#/inicio", titulo: "Meu perfil" });
  $("#m-senha").onclick = () => (location.hash = "#/senha");
  $("#m-instalar").onclick = () => (location.hash = "#/instalar");
  $("#m-sair").onclick = async () => { await sb.auth.signOut(); location.hash = ""; telaLogin(); };
}

function telaInstalar() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  moldura("", `<h1 class="tela-titulo">Instalar no celular</h1><p class="tela-sub">Tenha o seu Espaço de Vivências na tela inicial, como um aplicativo.</p>
    <div class="bloco" style="text-align:left">${ios ? `<p><b>No iPhone (Safari):</b></p><p>1. Toque no botão <b>Compartilhar</b> (quadrado com seta para cima).<br>2. Role e toque em <b>Adicionar à Tela de Início</b>.<br>3. Toque em <b>Adicionar</b>.</p>` : `<p><b>No Android (Chrome):</b></p><p>1. Toque nos <b>três pontinhos</b> no canto superior.<br>2. Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.<br>3. Confirme.</p>`}<p style="margin:0">Pronto! O ícone das Vivências aparece junto com seus outros apps. 🌿</p></div>`, { voltar: "#/perfil", titulo: "Instalar" });
}

function telaSenha() {
  moldura("", `<h1 class="tela-titulo">Trocar minha senha</h1><p class="tela-sub">Escolha uma senha fácil de lembrar para você e difícil de adivinhar para os outros.</p>
    <form class="form" id="f-s"><label>Senha atual <input id="s-a" type="password" autocomplete="current-password" required></label>
    <label>Nova senha (mínimo 6 caracteres) <input id="s-n" type="password" autocomplete="new-password" minlength="6" required></label>
    <label>Repita a nova senha <input id="s-n2" type="password" autocomplete="new-password" minlength="6" required></label>
    <p class="msg erro" id="s-e" hidden></p><button class="btn" type="submit" id="s-b">Salvar nova senha</button></form>`, { voltar: "#/perfil", titulo: "Minha senha" });
  $("#f-s").onsubmit = async (e) => {
    e.preventDefault(); const er = $("#s-e"), b = $("#s-b"), n = $("#s-n").value; er.hidden = true;
    if (n !== $("#s-n2").value) { er.textContent = "As duas novas senhas não estão iguais."; er.hidden = false; return; }
    b.disabled = true; b.textContent = "Salvando…";
    const { data: { user } } = await sb.auth.getUser();
    const c = await sb.auth.signInWithPassword({ email: user.email, password: $("#s-a").value });
    if (c.error) { b.disabled = false; b.textContent = "Salvar nova senha"; er.textContent = "A senha atual não confere."; er.hidden = false; return; }
    const { error } = await sb.auth.updateUser({ password: n });
    b.disabled = false; b.textContent = "Salvar nova senha";
    if (error) { er.textContent = /different|same/i.test(error.message) ? "A nova senha precisa ser diferente da atual." : "Não consegui trocar agora. Tente de novo."; er.hidden = false; return; }
    toast("Senha alterada ✓"); location.hash = "#/perfil";
  };
}

/* ---------------- Detalhe do item ---------------- */
async function alternar(itemId, dia) {
  const k = ch(itemId, dia), tinha = S.prog.has(k);
  tinha ? S.prog.delete(k) : S.prog.add(k);
  const r = tinha ? await sb.from("progresso").delete().eq("item_id", itemId).eq("dia", dia) : await sb.from("progresso").insert({ consulente_id: S.perfil.id, item_id: itemId, dia });
  if (r.error) { tinha ? S.prog.add(k) : S.prog.delete(k); toast("Não consegui salvar. Verifique a internet."); return false; }
  return true;
}

function botaoConcluir(it) {
  return `<button class="feito ${feito(it) ? "on" : ""}" id="b-feito" aria-pressed="${feito(it)}">${ICONES.check}${rotFeito(it, feito(it))}</button>`;
}

function fmtT(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }

/* Sequência de conteúdos para "Anterior / Próximo" na própria página (mesma ordem das listas) */
function sequenciaDe(it) {
  if (ehTrilha(it)) {
    const its = S.itens.filter(ehTrilha), conhecidos = DIMS_TRILHA.map((d) => d[0]);
    return [...DIMS_TRILHA.map((d) => its.filter((i) => i.dados?.grupo === d[0])).flat(), ...its.filter((i) => !conhecidos.includes(i.dados?.grupo))];
  }
  return doPercurso().filter((i) => faseDo(i) === faseDo(it));
}
function navSequencia(it) {
  const seq = sequenciaDe(it), k = seq.findIndex((i) => i.id === it.id);
  if (k < 0 || seq.length < 2) return "";
  const ant = seq[k - 1], prox = seq[k + 1];
  const fim = ehTrilha(it) ? ["#/trilha", "Voltar para a " + TRILHA] : ["#/fase/" + faseDo(it), "Voltar para a fase"];
  return `<nav class="seq" aria-label="Navegar entre os conteúdos">
    ${prox ? `<a class="seq-prox" href="#/item/${prox.id}"><span class="seq-ey">Próximo conteúdo · ${k + 2} de ${seq.length}</span><b>${esc(prox.titulo)}</b>${I.seta}</a>`
      : `<a class="seq-prox fim" href="${fim[0]}"><span class="seq-ey">Você chegou ao último conteúdo ✨</span><b>${esc(fim[1])}</b>${I.seta}</a>`}
    ${ant ? `<a class="seq-ant" href="#/item/${ant.id}">${I.voltar || "‹"}<span>Anterior: ${esc(ant.titulo)}</span></a>` : ""}
  </nav>`;
}
function telaItem(id) {
  const it = S.itens.find((i) => i.id === id); if (!it) return (location.hash = "#/inicio");
  const d = it.dados || {}, f = FASES.find((x) => x.n === faseDo(it));
  const tags = MOSTRAR_DIMENSOES ? [...(it.dimensoes || [])].map((t) => `<span class="tag">${esc(t)}</span>`).join("") : "";
  const cabec = `${it.subtitulo ? `<p class="eyebrow" style="margin:0">${esc(it.subtitulo)}</p>` : ""}<h1>${esc(it.titulo)}</h1>${tags ? `<div class="tags">${tags}</div>` : ""}`;
  const txt = it.descricao ? `<p class="txt">${esc(it.descricao)}</p>` : "";
  let corpo = "";

  if (it.tipo === "audio" || it.tipo === "meditacao" || it.tipo === "video") {
    const fonte = it.arquivo ? "cofre" : d.audio || (ehAudioProprio(it.url) ? it.url : "");
    if (fonte) {
      corpo = `${it.capa ? `<div class="det-capa${d.capa_quadrada ? " quad" : ""}" style="background-image:url('${esc(caminho(it.capa))}')"></div>` : ""}${cabec}
        <div class="player"><div class="linha"><button class="pp" id="pp" aria-label="Tocar">${ICONES.play}</button><div style="flex:1"><input type="range" id="barra" min="0" max="100" value="0" step="0.1" aria-label="Posição do áudio"><div class="tempo"><span id="t1">0:00</span><span id="t2">--:--</span></div></div></div>
        <div class="pulos"><button id="v15">↺ 15 s</button><button id="a15">15 s ↻</button></div><audio id="aud" preload="metadata" ${fonte === "cofre" ? "" : `src="${esc(caminho(fonte))}"`}></audio></div>${txt}`;
    } else {
      const yid = idYouTube(it.url);
      corpo = `${cabec}<div class="yt" id="yt"><button class="capa" id="yt-capa" aria-label="Iniciar" style="background-image:url('${esc(it.capa ? caminho(it.capa) : `https://i.ytimg.com/vi/${yid}/hqdefault.jpg`)}')"><span class="play">${ICONES.play}</span></button></div>
        <p class="dica-yt">Toca aqui mesmo, sem sair do app. 🎧</p>${txt}`;
    }
    const calM = it.tipo === "meditacao" ? S.itens.find((i) => i.tipo === "calendario" && faseDo(i) === faseDo(it)) : null;
    if (calM) {
      const tot = +calM.dados?.dias || 21, n = diasFeitos(calM);
      corpo += `<div class="bloco" id="medcal" style="margin:0 0 16px;padding:18px 16px"><p class="eyebrow" style="margin:0">Minha jornada de ${tot} dias</p>
        <h3 style="margin:4px 0 10px" id="mc-tit">${n >= tot ? "Jornada concluída ✨" : `Dia ${n + 1} de ${tot}`}</h3>
        <div class="barra"><i style="width:${(n / tot) * 100}%"></i></div>
        ${n < tot ? `<button class="btn" id="b-dia" style="margin-top:14px">${ICONES.check} Concluí a meditação de hoje</button>` : ""}
        <a href="#/item/${calM.id}" style="display:inline-block;margin-top:12px;font-size:.88rem;color:var(--gold-300)">Ver meu calendário</a></div>`;
    }
    corpo += d.guia ? `<button class="btn sec" id="b-guia" style="margin-bottom:12px">${I.img} ${esc(d.guia_titulo || "Ver guia visual")}</button>` : "";
    corpo += botaoConcluir(it) + `<button class="btn sec" id="b-reg" style="margin-top:14px">${I.pena} Registrar minhas percepções</button>`;
  } else if (it.tipo === "pdf") {
    corpo = `<div style="text-align:center;color:var(--gold-300);margin:10px 0">${ICONES.doc}</div>${cabec}${txt}<button class="btn" id="b-pdf">${esc(d.botao || "Abrir meu material")}</button><div style="margin-top:12px">${botaoConcluir(it)}</div>`;
  } else if (it.tipo === "imagem") {
    corpo = `${cabec}${txt}<button type="button" class="ampliar" id="b-amp" aria-label="Ampliar"><img src="${esc(caminho(it.capa))}" alt="${esc(it.titulo)}"><span class="lupa">Ampliar</span></button>`;
  } else if (it.tipo === "calendario") {
    const total = +d.dias || 21;
    corpo = `${cabec}${txt || '<p class="txt">A cada dia, toque no círculo para marcar. Se tocar por engano, é só tocar de novo.</p>'}<ol class="cal" id="cal">${Array.from({ length: total }, (_, i) => `<li><button type="button" class="dia" data-d="${i + 1}"><span>${i + 1}</span>${ICONES.check}</button></li>`).join("")}</ol>
      <div class="prog-txt"><span>Seu caminho</span><span><strong id="cont">0</strong> de ${total} dias</span></div><div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" id="bar"><i></i></div>
      <div class="parabens" id="parab" hidden role="status"><h4>Você completou os ${total} dias ✨</h4><p>${esc(d.mensagem_final || "Que bonito ver você chegar até aqui. Cada dia foi um gesto de cuidado e de presença consigo mesma. Celebre esse reencontro: ele é seu e continua vivo em você.")}</p></div>
      ${d.afirmacao ? `<p class="afirmacao" style="text-align:center">“${esc(d.afirmacao)}”</p>` : ""}`;
  } else if (it.tipo === "encontro") {
    const q = d.quando ? new Date(d.quando) : null; const fim = q ? new Date(q.getTime() + 3600e3) : null;
    const passou = ajustes() && q && fim < new Date(); // encontro anterior: sem botão de agenda
    const cabecE = passou ? cabec.replace(/^(<p class="eyebrow"[^>]*>)[^<]*(<\/p>)|^/, (m, a1, a2) => `${a1 || '<p class="eyebrow" style="margin:0">'}${d.realizado ? "Encontro realizado" : "Encontro anterior"}${a2 || "</p>"}`) : cabec;
    const fmt = (x) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const dia = q ? dataBR(d.quando, { weekday: "long", day: "2-digit", month: "2-digit" }) : "";
    corpo = `${cabecE}${q ? `<div style="text-align:center"><div class="quando"><span class="d">${esc(dia.charAt(0).toUpperCase() + dia.slice(1))}</span><span class="h">às ${esc(dataBR(d.quando, { hour: "2-digit", minute: "2-digit" }).replace(":00", "h").replace(":", "h"))} · horário de Brasília</span><span class="m">${esc(d.modalidade || "Videochamada")}</span></div></div>` : ""}${txt}${d.aviso ? `<p class="afirmacao" style="text-align:center;font-size:1.2rem">${esc(d.aviso)}</p>` : ""}
      ${q && !passou ? `<a class="btn sec" style="margin-top:16px" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(it.titulo + " — Vivências da Thata")}&dates=${fmt(q)}/${fmt(fim)}">${ICONES.agenda}Adicionar à minha agenda</a>` : ""}`;
  } else if (it.tipo === "relato") {
    const msg = d.mensagem || `Olá, Thata! Aqui é ${S.perfil.nome}. Concluí as vivências e quero compartilhar meu relato.`;
    corpo = `${cabec}${txt}<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}">${ICONES.zap}${esc(d.botao || "Enviar meu relato pelo WhatsApp")}</a><button class="btn sec" id="b-reg" style="margin-top:12px">${I.pena} Escrever no meu diário</button>`;
  } else {
    corpo = `${cabec}${txt}${it.url ? `<a class="btn" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(d.botao || "Abrir")}</a>` : ""}`;
  }

  moldura(sessionStorage.getItem("aba") || "jornada", `<div class="det">${corpo}${ajustes() ? navSequencia(it) : ""}</div>`, ehTrilha(it) ? { voltar: "#/trilha", titulo: TRILHA } : { voltar: "#/fase/" + faseDo(it), titulo: f ? f.nome : "Jornada" });

  // ligações
  const bf = $("#b-feito");
  if (bf) bf.onclick = async () => { if (await alternar(it.id, 0)) { const on = feito(it); bf.classList.toggle("on", on); bf.innerHTML = ICONES.check + rotFeito(it, on); if (on) toast(ehTrilha(it) ? "Conteúdo explorado ✨" : "Etapa concluída ✨"); } };
  $("#b-reg") && ($("#b-reg").onclick = () => (location.hash = "#/diario/novo/" + it.id));
  if ($("#b-dia")) $("#b-dia").onclick = async () => {
    const cal = S.itens.find((i) => i.tipo === "calendario" && faseDo(i) === faseDo(it)); const tot = +cal.dados?.dias || 21;
    let prox = 1; while (prox <= tot && S.prog.has(ch(cal.id, prox))) prox++;
    if (prox > tot) return;
    const b = $("#b-dia"); b.disabled = true;
    if (await alternar(cal.id, prox)) {
      const n = diasFeitos(cal);
      $("#mc-tit").textContent = n >= tot ? "Jornada concluída ✨" : `Dia ${prox} concluído ✓`;
      $("#medcal .barra i").style.width = (n / tot) * 100 + "%";
      b.outerHTML = `<p style="margin:14px 0 0;color:var(--cream-300)">${n >= tot ? "Você completou a jornada. Que bonito! 💛" : `Até amanhã! Amanhã será o dia ${prox + 1}. 🌿`}</p>`;
      toast(`Dia ${prox} marcado ✨`);
      abrirRegistroRapido(it, prox);
    } else b.disabled = false;
  };
  $("#b-guia") && ($("#b-guia").onclick = () => ampliar(caminho(d.guia), d.guia_titulo));
  $("#b-amp") && ($("#b-amp").onclick = () => ampliar(caminho(it.capa), it.titulo));
  const driveV = (it.url || "").match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
  if ($("#yt-capa")) $("#yt-capa").onclick = () => { $("#yt").innerHTML = driveV ? `<iframe src="https://drive.google.com/file/d/${driveV[1]}/preview" title="${esc(it.titulo)}" allow="autoplay; fullscreen" allowfullscreen></iframe>` : `<iframe src="https://www.youtube-nocookie.com/embed/${idYouTube(it.url)}?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="${esc(it.titulo)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; };
  if ($("#aud")) ligarPlayer(it);
  if ($("#b-pdf")) $("#b-pdf").onclick = () => (location.hash = "#/ler/" + it.id);
  if ($("#cal")) {
    const total = +d.dias || 21;
    const pinta = () => { let n = 0; document.querySelectorAll(".dia").forEach((b) => { const on = S.prog.has(ch(it.id, +b.dataset.d)); if (on) n++; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", `Dia ${b.dataset.d}${on ? ", concluído" : ""}`); }); $("#cont").textContent = n; $("#bar i").style.width = (n / total) * 100 + "%"; $("#bar").setAttribute("aria-valuenow", n); $("#parab").hidden = n < total; };
    $("#cal").onclick = async (e) => { const b = e.target.closest(".dia"); if (!b) return; const k = ch(it.id, +b.dataset.d); const antes = S.prog.has(k); S.prog[antes ? "delete" : "add"](k); pinta(); S.prog[antes ? "add" : "delete"](k); await alternar(it.id, +b.dataset.d); pinta(); };
    pinta();
  }
}

async function ligarPlayer(it) {
  const a = $("#aud"), pp = $("#pp"), barra = $("#barra");
  if (it.arquivo && !a.getAttribute("src")) {
    pp.disabled = true;
    const { data, error } = await sb.storage.from("materiais").createSignedUrl(it.arquivo, 6 * 3600);
    pp.disabled = false;
    if (error || !data) { toast("Não consegui carregar o áudio. Verifique a internet."); return; }
    a.src = data.signedUrl;
  }
  const atualiza = () => { pp.innerHTML = a.paused ? ICONES.play : I.pause; pp.setAttribute("aria-label", a.paused ? "Tocar" : "Pausar"); };
  pp.onclick = () => (a.paused ? a.play() : a.pause());
  a.onplay = a.onpause = atualiza;
  a.onloadedmetadata = () => ($("#t2").textContent = fmtT(a.duration));
  a.ontimeupdate = () => { if (a.duration) barra.value = (a.currentTime / a.duration) * 100; $("#t1").textContent = fmtT(a.currentTime); };
  barra.oninput = () => { if (a.duration) a.currentTime = (barra.value / 100) * a.duration; };
  $("#v15").onclick = () => (a.currentTime = Math.max(0, a.currentTime - 15));
  $("#a15").onclick = () => (a.currentTime = Math.min(a.duration || 0, a.currentTime + 15));
  a.onended = async () => {
    if (!feito(it)) { await alternar(it.id, 0); const bf = $("#b-feito"); if (bf) { bf.classList.add("on"); bf.innerHTML = ICONES.check + rotFeito(it, true); } }
    if (it.tipo === "meditacao" && $("#b-dia")) $("#b-dia").click(); else abrirRegistroRapido(it);
  };
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: it.titulo, artist: "Vivências da Thata", album: it.subtitulo || "", artwork: [{ src: new URL(it.capa ? caminho(it.capa) : "icone-512.png", location.href).href, sizes: "512x512" }] });
    navigator.mediaSession.setActionHandler("seekbackward", () => (a.currentTime = Math.max(0, a.currentTime - 15)));
    navigator.mediaSession.setActionHandler("seekforward", () => (a.currentTime = Math.min(a.duration || 0, a.currentTime + 15)));
  }
}

/* ---------------- Registro rápido pós-prática ---------------- */
function abrirRegistroRapido(it, dia) {
  const d = it.dados || {};
  const lista = Array.isArray(d.checklist) && d.checklist.length ? d.checklist : it.tipo === "meditacao" ? CHECK_PADRAO : [];
  let humor = null, compartilha = true;
  const fundo = document.createElement("div"); fundo.className = "folha-fundo";
  fundo.innerHTML = `<section class="folha" role="dialog" aria-modal="true" aria-labelledby="fr-t">
    <span class="alca" aria-hidden="true"></span>
    <p class="eyebrow" style="margin:0">${dia ? `Dia ${dia}` : "Registro da jornada"}</p>
    <h2 id="fr-t">Como foi a sua prática de hoje?</h2>
    <p class="fr-sub">Como você se sente agora?</p>
    <div class="humores" role="radiogroup" aria-label="Como você se sente">${HUMORES.map(([e, n], i) => `<button type="button" class="humor" role="radio" aria-checked="false" data-h="${i + 1}"><span>${e}</span><small>${n}</small></button>`).join("")}</div>
    ${lista.length ? `<p class="fr-sub">Hoje eu…</p><div class="checks">${lista.map((q, i) => `<label class="check"><input type="checkbox" value="${i}"><span>${esc(q)}</span></label>`).join("")}</div>` : ""}
    <label class="fr-sub" for="fr-txt">Quer escrever algo? <small>(opcional)</small></label>
    <textarea id="fr-txt" rows="3" placeholder="O que percebi, senti ou descobri hoje…"></textarea>
    <div class="switch-l"><span>Compartilhar com a Thata</span><button type="button" class="sw on" id="fr-sw" role="switch" aria-checked="true" aria-label="Compartilhar com a Thata"></button></div>
    <button class="btn" id="fr-ok">Salvar meu registro</button>
    <button class="link" id="fr-x" style="display:block;margin:8px auto 0">Agora não</button></section>`;
  document.body.appendChild(fundo); document.body.style.overflow = "hidden";
  requestAnimationFrame(() => fundo.classList.add("on"));
  const fechar = () => { fundo.classList.remove("on"); document.body.style.overflow = ""; setTimeout(() => fundo.remove(), 250); };
  fundo.addEventListener("click", (e) => { if (e.target === fundo) fechar(); });
  fundo.querySelector("#fr-x").onclick = fechar;
  fundo.querySelectorAll(".humor").forEach((b) => (b.onclick = () => { humor = +b.dataset.h; fundo.querySelectorAll(".humor").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); }); }));
  fundo.querySelector("#fr-sw").onclick = (e) => { compartilha = !compartilha; e.currentTarget.classList.toggle("on", compartilha); e.currentTarget.setAttribute("aria-checked", compartilha); };
  fundo.querySelector("#fr-ok").onclick = async (e) => {
    const marcados = [...fundo.querySelectorAll(".check input:checked")].map((x) => lista[+x.value]);
    const texto = fundo.querySelector("#fr-txt").value.trim();
    if (!humor && !marcados.length && !texto) return toast("Escolha ao menos uma opção 💛");
    e.currentTarget.disabled = true;
    const respostas = { ...(humor ? { humor } : {}), ...(marcados.length ? { checklist: marcados } : {}), ...(dia ? { dia } : {}) };
    const { data, error } = await sb.from("diario").insert({ consulente_id: S.perfil.id, item_id: it.id, pilar: "percepcao", texto: texto || null, respostas, compartilhado: compartilha }).select().single();
    if (error) { e.currentTarget.disabled = false; return toast("Não consegui salvar. Verifique a internet."); }
    S.diario.unshift(data); fechar(); toast("Registro salvo no seu diário 💛");
  };
}

/* ---------------- Leitor de PDF interno ---------------- */
async function telaLer(id) {
  const it = S.itens.find((i) => i.id === id); if (!it) return (location.hash = "#/inicio");
  moldura(sessionStorage.getItem("aba") || "jornada", `<div id="leitor"><div class="carregando">Abrindo o seu material…</div></div>`, { voltar: "#/item/" + id, titulo: it.titulo });
  const box = $("#leitor");
  const drive = (it.url || "").match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
  if (!it.arquivo && drive) {
    box.innerHTML = `<iframe src="https://drive.google.com/file/d/${drive[1]}/preview" title="${esc(it.titulo)}" style="width:100%;height:calc(100dvh - 190px);border:0;border-radius:14px;background:#fff" allow="autoplay"></iframe>`;
    return;
  }
  const pdfProprio = !it.arquivo && /\.pdf(\?|$)/i.test(it.url || "");
  if (!it.arquivo && !pdfProprio) { if (it.url) box.innerHTML = `<a class="btn" href="${esc(it.url)}" target="_blank" rel="noopener">Abrir material</a>`; return; }
  try {
    const { data, error } = pdfProprio ? { data: { signedUrl: new URL(caminho(it.url), location.href).href } } : await sb.storage.from("materiais").createSignedUrl(it.arquivo, 3600);
    if (error || !data) throw error || new Error("sem url");
    const pdfjs = await import(PDFJS); pdfjs.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    const doc = await pdfjs.getDocument({ url: data.signedUrl }).promise;
    box.innerHTML = `<p class="dica-yt" style="margin:0 0 10px">Use dois dedos para aproximar. 🔍</p><div class="paginas"></div>
      <a class="link" style="display:block;text-align:center;margin-top:6px" href="${esc(data.signedUrl)}" target="_blank" rel="noopener">Abrir em tela cheia / salvar</a>`;
    const cont = box.querySelector(".paginas"), larg = cont.clientWidth || 360, dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    for (let n = 1; n <= doc.numPages; n++) {
      if (location.hash !== "#/ler/" + id) return; // saiu da tela
      const pg = await doc.getPage(n); const v1 = pg.getViewport({ scale: 1 }); const vp = pg.getViewport({ scale: (larg / v1.width) * dpr });
      const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height; c.setAttribute("aria-label", `Página ${n} de ${doc.numPages}`);
      cont.appendChild(c); await pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
    }
    if (!feito(it)) { await alternar(it.id, 0); }
  } catch (e) {
    box.innerHTML = '<div class="vazio">Não consegui abrir o material agora. Verifique a internet e tente de novo.</div>';
  }
}

/* ---------------- Rotas ---------------- */
function rotear() {
  if (!S.perfil) return;
  document.querySelectorAll("audio").forEach((a) => a.pause());
  const [, rota, a, b] = (location.hash || "#/inicio").split("/");
  ({
    inicio: telaInicio, jornada: telaJornada, biblioteca: telaBiblioteca, perfil: telaPerfil, senha: telaSenha, instalar: telaInstalar,
    fase: () => telaFase(a), trilha: telaTrilha, sobre: telaSobre, item: () => telaItem(a), ler: () => telaLer(a),
    diario: () => (a === "novo" ? telaNovoRegistro(b) : telaDiario()),
  }[rota] || telaInicio)();
}
window.addEventListener("hashchange", rotear);
sb.auth.onAuthStateChange((ev) => { if (ev === "SIGNED_OUT") { S.perfil = null; telaLogin(); } });
aplicarIdentidade();
carregar();
