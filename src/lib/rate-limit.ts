import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";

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

  const row = await db.get<{ window_start: number; count: number }>(
    sql`SELECT window_start, count FROM rate_limits WHERE key = ${key}`
  );

  if (!row || row.window_start !== windowStart) {
    await db.run(
      sql`INSERT INTO rate_limits (key, window_start, count) VALUES (${key}, ${windowStart}, 1)
          ON CONFLICT(key) DO UPDATE SET window_start = ${windowStart}, count = 1`
    );
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (row.count >= limit) {
    const retryAfterSeconds = Math.ceil((windowStart + windowSeconds * 1000 - now) / 1000);
    return { allowed: false, retryAfterSeconds: Math.max(1, retryAfterSeconds) };
  }

  await db.run(sql`UPDATE rate_limits SET count = count + 1 WHERE key = ${key}`);
  return { allowed: true, retryAfterSeconds: 0 };
}

/** IP do cliente, a partir dos cabeçalhos que a Vercel injeta. */
export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}
