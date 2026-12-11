import "server-only";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { rateLimits } from "@/db/schema";

// Rate limiting por janela fixa, guardado no próprio banco (Turso) — as
// funções do Vercel são stateless e podem rodar em instâncias/regiões
// diferentes a cada chamada, então um contador em memória do processo não
// serviria. Mesmo padrão de auto-migração usado em src/lib/settings.ts e
// src/lib/api-key-auth.ts: cria a tabela sob demanda, sem exigir
// `drizzle-kit push` manual contra o banco de produção.
let tableEnsured: Promise<void> | null = null;
async function ensureTable() {
  if (!tableEnsured) {
    tableEnsured = db
      .run(
        sql`CREATE TABLE IF NOT EXISTS rate_limits (
          key TEXT PRIMARY KEY,
          window_start INTEGER NOT NULL,
          count INTEGER NOT NULL
        )`
      )
      .then(() => undefined);
  }
  return tableEnsured;
}

export type RateLimitResult = { allowed: boolean; retryAfterSeconds: number };

/**
 * Limite simples de janela fixa: no máximo `limit` chamadas por `windowSeconds`
 * para a mesma `key`. Pensado como proteção contra abuso (chamadas em
 * sequência rápida), não como controle fino de billing — o limite de minutos
 * por plano (src/lib/minutes.ts) continua sendo o controle de custo real.
 */
export async function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  await ensureTable();

  const now = Date.now();
  const windowStart = Math.floor(now / (windowSeconds * 1000)) * (windowSeconds * 1000);

  // Usa o query builder do Drizzle (mesmo padrão comprovado em
  // src/lib/settings.ts), não SQL cru com db.get(): com o driver libSQL em
  // uso, db.get() quebrava com "Cannot convert undefined or null to object"
  // sempre que a busca não encontrava nenhuma linha — ou seja, em toda
  // primeira chamada para uma key nova (praticamente sempre), derrubando
  // rate limiting em qualquer rota que o usasse (login e transcrição).
  const row = await db.query.rateLimits.findFirst({ where: eq(rateLimits.key, key) });

  if (!row || row.windowStart !== windowStart) {
    await db
      .insert(rateLimits)
      .values({ key, windowStart, count: 1 })
      .onConflictDoUpdate({ target: rateLimits.key, set: { windowStart, count: 1 } });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (row.count >= limit) {
    const retryAfterSeconds = Math.ceil((windowStart + windowSeconds * 1000 - now) / 1000);
    return { allowed: false, retryAfterSeconds: Math.max(1, retryAfterSeconds) };
  }

  await db
    .update(rateLimits)
    .set({ count: row.count + 1 })
    .where(eq(rateLimits.key, key));
  return { allowed: true, retryAfterSeconds: 0 };
}

/** IP do cliente, a partir dos cabeçalhos que a Vercel injeta. */
export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}
