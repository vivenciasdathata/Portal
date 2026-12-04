// Vivências da Thata — ações administrativas (só a terapeuta pode chamar)
// Ações: criar | senha | ativar | apagar
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const DOMINIO = "consulentes.vivenciasdathata.app"; // e-mail interno; nunca recebe mensagens

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });

function limparUsuario(u: string) {
  return (u || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9._-]/g, "");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ erro: "Método não permitido" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const admin = createClient(url, service, { auth: { persistSession: false } });

  // Quem está chamando?
  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: u, error: eu } = await admin.auth.getUser(token);
  if (eu || !u?.user) return json({ erro: "Sessão inválida" }, 401);
  const { data: perfil } = await admin.from("perfis").select("papel").eq("id", u.user.id).maybeSingle();
  if (perfil?.papel !== "admin") return json({ erro: "Acesso permitido só à terapeuta" }, 403);

  let corpo: any = {};
  try { corpo = await req.json(); } catch { return json({ erro: "Pedido inválido" }, 400); }
  const acao = corpo.acao;

  if (acao === "criar") {
    const usuario = limparUsuario(corpo.usuario);
    const nome = String(corpo.nome || "").trim();
    const senha = String(corpo.senha || "");
    if (!usuario || usuario.length < 3) return json({ erro: "Usuário precisa ter pelo menos 3 letras ou números" }, 400);
    if (!nome) return json({ erro: "Informe o primeiro nome" }, 400);
    if (senha.length < 6) return json({ erro: "A senha precisa ter pelo menos 6 caracteres" }, 400);

    const { data: existe } = await admin.from("perfis").select("id").eq("usuario", usuario).maybeSingle();
    if (existe) return json({ erro: "Esse usuário já existe" }, 409);

    const { data: novo, error: ec } = await admin.auth.admin.createUser({
      email: `${usuario}@${DOMINIO}`, password: senha, email_confirm: true,
      user_metadata: { nome, usuario },
    });
    if (ec || !novo?.user) return json({ erro: "Não foi possível criar o acesso: " + (ec?.message || "") }, 400);

    const id = novo.user.id;
    const { error: ep } = await admin.from("perfis").insert({ id, papel: "consulente", nome, usuario });
    if (ep) { await admin.auth.admin.deleteUser(id); return json({ erro: "Erro ao salvar perfil: " + ep.message }, 400); }

    const f = corpo.ficha || {};
    await admin.from("fichas").insert({
      consulente_id: id,
      nome_completo: f.nome_completo || null,
      data_nascimento: f.data_nascimento || null,
      queixa: f.queixa || null,
      fase: f.fase || null,
      observacoes: f.observacoes || null,
    });
    return json({ ok: true, id, usuario });
  }

  if (acao === "senha") {
    const senha = String(corpo.senha || "");
    if (!corpo.id || senha.length < 6) return json({ erro: "Senha precisa ter pelo menos 6 caracteres" }, 400);
    const { data: alvo } = await admin.from("perfis").select("papel").eq("id", corpo.id).maybeSingle();
    if (alvo?.papel !== "consulente") return json({ erro: "Consulente não encontrada" }, 404);
    const { error } = await admin.auth.admin.updateUserById(corpo.id, { password: senha });
    if (error) return json({ erro: error.message }, 400);
    return json({ ok: true });
  }

  if (acao === "ativar") {
    const { data: alvo } = await admin.from("perfis").select("papel").eq("id", corpo.id).maybeSingle();
    if (alvo?.papel !== "consulente") return json({ erro: "Consulente não encontrada" }, 404);
    const ativo = !!corpo.ativo;
    const { error } = await admin.auth.admin.updateUserById(corpo.id, { ban_duration: ativo ? "none" : "876000h" });
    if (error) return json({ erro: error.message }, 400);
    await admin.from("perfis").update({ ativo }).eq("id", corpo.id);
    return json({ ok: true });
  }

  if (acao === "apagar") {
    const { data: alvo } = await admin.from("perfis").select("papel").eq("id", corpo.id).maybeSingle();
    if (alvo?.papel !== "consulente") return json({ erro: "Consulente não encontrada" }, 404);
    const { data: arqs } = await admin.storage.from("materiais").list(corpo.id);
    if (arqs?.length) await admin.storage.from("materiais").remove(arqs.map((a) => `${corpo.id}/${a.name}`));
    const { error } = await admin.auth.admin.deleteUser(corpo.id);
    if (error) return json({ erro: error.message }, 400);
    return json({ ok: true });
  }

  return json({ erro: "Ação desconhecida" }, 400);
});
