import "server-only";
import crypto from "node:crypto";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

// A própria chave de API nunca é gravada no banco — só o HMAC-SHA256 dela,
// com o AUTH_SECRET do projeto como segredo do HMAC. Isso evita que um
// vazamento do banco (dump de backup, acesso indevido ao Turso, etc.) exponha
// chaves utilizáveis diretamente: o hash não pode ser revertido para a chave
// original, e nem precisa de hash lento (bcrypt/argon2) porque a chave já tem
// entropia alta o bastante (gerada por crypto.randomUUID x2) para tornar
// força bruta inviável mesmo com um hash rápido.
function hashApiKey(apiKey: string): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET não configurado.");
  return crypto.createHmac("sha256", secret).update(apiKey).digest("hex");
}

// Garante as colunas novas em bancos que já existiam antes desta auditoria,
// sem depender de rodar `drizzle-kit push` manualmente contra o Turso de
// produção — mesmo padrão usado em src/lib/settings.ts para app_settings.
let columnsEnsured: Promise<void> | null = null;
export async function ensureApiKeyColumns() {
  if (!columnsEnsured) {
    columnsEnsured = (async () => {
      for (const statement of [
        sql`ALTER TABLE users ADD COLUMN api_key_hash TEXT`,
        sql`ALTER TABLE users ADD COLUMN api_key_last_four TEXT`,
      ]) {
        try {
          await db.run(statement);
        } catch {
          // Coluna já existe (banco migrado via drizzle-kit push, ou
          // chamada repetida) — ignorar.
        }
      }
      try {
        await db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS users_api_key_hash_unique ON users (api_key_hash)`);
      } catch {
        // já existe.
      }
    })();
  }
  return columnsEnsured;
}

export async function getUserByApiKey(request: Request) {
  const header = request.headers.get("authorization") ?? "";
  const apiKey = header.startsWith("Bearer ") ? header.slice(7).trim() : null;
  if (!apiKey) return null;

  await ensureApiKeyColumns();

  const hash = hashApiKey(apiKey);
  const byHash = await db.query.users.findFirst({
    where: eq(users.apiKeyHash, hash),
  });
  if (byHash) return byHash;

  // Compatibilidade com chaves geradas antes desta auditoria, ainda guardadas
  // em texto plano: continuam funcionando até o usuário regenerar a chave
  // (o que passa a gravar só o hash e apaga o texto plano — ver
  // regenerateApiKeyAction). Isso evita derrubar a extensão/app de quem já
  // configurou a chave antiga.
  const byLegacyPlaintext = await db.query.users.findFirst({
    where: eq(users.apiKey, apiKey),
  });
  return byLegacyPlaintext ?? null;
}

export function generateApiKey(): string {
  return `ovy_${crypto.randomUUID().replace(/-/g, "")}`;
}

/**
 * Gera e grava uma nova chave para o usuário. Só o hash (e os últimos 4
 * caracteres, para exibição) é persistido — a chave em texto plano é
 * retornada aqui para ser mostrada UMA VEZ na tela, e não pode mais ser
 * recuperada depois. Também limpa qualquer chave legada em texto plano.
 */
export async function regenerateApiKeyForUser(userId: string): Promise<string> {
  await ensureApiKeyColumns();
  const apiKey = generateApiKey();
  await db
    .update(users)
    .set({
      apiKey: null,
      apiKeyHash: hashApiKey(apiKey),
      apiKeyLastFour: apiKey.slice(-4),
    })
    .where(eq(users.id, userId));
  return apiKey;
}
