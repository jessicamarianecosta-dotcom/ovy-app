import { ensureApiKeyColumns } from "@/lib/api-key-auth";

// O Next.js chama isto uma vez por instância do servidor, e espera terminar
// antes de atender qualquer requisição. É o lugar certo para a migração
// automática das colunas novas (api_key_hash/api_key_last_four): antes disso,
// ela só rodava dentro de getUserByApiKey (chamado só pela extensão/app
// Android), então em produção, até a primeira chamada à API da extensão
// acontecer, o DrizzleAdapter (usado por qualquer login — senha ou link por
// e-mail) tentava selecionar colunas que ainda não existiam no banco e
// quebrava com SQL_INPUT_ERROR, derrubando o login de todo mundo.
export async function register() {
  await ensureApiKeyColumns();
}
