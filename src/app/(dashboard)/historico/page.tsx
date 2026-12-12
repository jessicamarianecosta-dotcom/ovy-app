import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { requireUser } from "@/lib/current-user";
import { db } from "@/db";
import { transcriptions } from "@/db/schema";
import { InfoTooltip } from "@/components/info-tooltip";

export default async function HistoricoPage() {
  const user = await requireUser();
  const rows = await db.query.transcriptions.findMany({
    where: eq(transcriptions.userId, user.id),
    orderBy: [desc(transcriptions.createdAt)],
  });

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-extrabold text-ovy-navy">Histórico sincronizado</h1>
        <InfoTooltip text="Suas transcrições salvas ficam disponíveis em todos os seus dispositivos. Basta entrar na mesma conta para acessar seu histórico." />
      </div>
      <p className="mt-1 text-sm text-neutral-500">
        Suas transcrições salvas, sincronizadas em todos os dispositivos.
      </p>

      {rows.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-ovy-violet-light/50 bg-violet-50/40 p-10 text-center text-sm text-neutral-500">
          Você ainda não salvou nenhuma transcrição.{" "}
          <Link href="/app" className="font-medium text-ovy-violet underline">
            Transcrever agora
          </Link>
        </div>
      ) : (
        <ul className="ovy-card mt-6 divide-y divide-neutral-100 overflow-hidden">
          {rows.map((row) => (
            <li key={row.id}>
              <Link
                href={`/historico/${row.id}`}
                className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-violet-50/60"
              >
                <div>
                  <p className="font-medium text-ovy-navy">{row.title}</p>
                  <p className="text-xs text-neutral-500">
                    {Math.ceil(row.durationSeconds / 60)} min ·{" "}
                    {formatDistanceToNow(row.createdAt, { addSuffix: true, locale: ptBR })}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
