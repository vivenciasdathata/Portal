import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_KEY, DOMINIO_CONSULENTE, WHATSAPP } from "./config.js?v=6";

export const sb = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, storageKey: "vivencias-portal" },
});
export { WHATSAPP, DOMINIO_CONSULENTE };

export const $ = (s, el = document) => el.querySelector(s);
export const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function emailDoUsuario(u) {
  u = (u || "").trim().toLowerCase();
  if (u.includes("@")) return u; // a terapeuta entra com o e-mail dela
  u = u.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9._-]/g, "");
  return `${u}@${DOMINIO_CONSULENTE}`;
}

export function idYouTube(url) {
  const m = String(url || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : "";
}

export const ICONES = {
  doc: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 5h16l8 8v28a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M29 5v8h8"/><path d="M17 24h14M17 30h14M17 36h9"/></svg>',
  fone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z"/></svg>',
  agenda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>',
};

export const FLOR = `<div class="flower-bg" aria-hidden="true"><svg viewBox="-170 -170 340 340" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#e6cc85" stroke-width="1.2"><circle cx="0.000" cy="0.000" r="40.0"/><circle cx="40.000" cy="0.000" r="40.0"/><circle cx="20.000" cy="34.641" r="40.0"/><circle cx="-20.000" cy="34.641" r="40.0"/><circle cx="-40.000" cy="0.000" r="40.0"/><circle cx="-20.000" cy="-34.641" r="40.0"/><circle cx="20.000" cy="-34.641" r="40.0"/><circle cx="80.000" cy="0.000" r="40.0"/><circle cx="40.000" cy="69.282" r="40.0"/><circle cx="-40.000" cy="69.282" r="40.0"/><circle cx="-80.000" cy="0.000" r="40.0"/><circle cx="-40.000" cy="-69.282" r="40.0"/><circle cx="40.000" cy="-69.282" r="40.0"/><circle cx="60.000" cy="34.641" r="40.0"/><circle cx="0.000" cy="69.282" r="40.0"/><circle cx="-60.000" cy="34.641" r="40.0"/><circle cx="-60.000" cy="-34.641" r="40.0"/><circle cx="-0.000" cy="-69.282" r="40.0"/><circle cx="60.000" cy="-34.641" r="40.0"/><circle cx="0" cy="0" r="120"/><circle cx="0" cy="0" r="160"/></g></svg></div>`;

/* Lightbox para imagens */
let zoomEl;
export function ampliar(src, alt) {
  if (!zoomEl) {
    zoomEl = document.createElement("div");
    zoomEl.className = "zoom"; zoomEl.setAttribute("role", "dialog"); zoomEl.setAttribute("aria-label", "Imagem ampliada");
    zoomEl.innerHTML = '<img alt=""><button type="button" class="fechar" aria-label="Fechar">×</button>';
    document.body.appendChild(zoomEl);
    zoomEl.querySelector("img").addEventListener("click", () => zoomEl.classList.toggle("grande"));
    zoomEl.querySelector(".fechar").addEventListener("click", fecharZoom);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharZoom(); });
  }
  const im = zoomEl.querySelector("img"); im.src = src; im.alt = alt || "";
  zoomEl.classList.add("on"); document.body.style.overflow = "hidden"; zoomEl.querySelector(".fechar").focus();
}
function fecharZoom() { if (!zoomEl) return; zoomEl.classList.remove("on", "grande"); document.body.style.overflow = ""; }

export function dataBR(iso, opts) {
  try { return new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", ...opts }); } catch { return ""; }
}
