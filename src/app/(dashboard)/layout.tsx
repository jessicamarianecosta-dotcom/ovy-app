import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Mic, History, CreditCard, Settings, ShieldCheck, LogOut, BookOpen } from "lucide-react";
import { getCurrentUser } from "@/lib/current-user";
import { FloatingRecordButton } from "@/components/floating-record-button";
import { InstallAppBanner } from "@/components/install-app-banner";
import { signOutAction } from "./actions";

const NAV_ITEMS = [
  { href: "/app", label: "Início", icon: Mic },
  { href: "/comecar", label: "Como usar", icon: BookOpen },
  { href: "/historico", label: "Histórico", icon: History },
  { href: "/plano", label: "Meu plano", icon: CreditCard },
  { href: "/configuracoes", label: "Configurações", icon: Settings },
] as const;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  return (
    <div className="flex flex-1 bg-ovy-surface">
      <aside className="hidden w-64 flex-col bg-ovy-navy p-4 sm:flex">
        <Link href="/app" className="flex items-center gap-2 px-2">
          <Image src="/brand/ovy-logo.png" alt="Ovy" width={1181} height={1181} className="h-8 w-8" />
          <span className="text-lg font-extrabold text-white">Ovy</span>
        </Link>
        <nav className="mt-8 flex flex-col gap-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
          {user.isAdmin && (
            <Link
              href="/admin"
              className="flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <ShieldCheck className="h-4 w-4" />
              Admin
            </Link>
          )}
        </nav>
        <form action={signOutAction} className="mt-auto">
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-full px-3 py-2 text-sm font-medium text-white/50 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </form>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between bg-ovy-navy px-4 py-3 sm:hidden">
          <Link href="/app" className="flex items-center gap-2">
            <Image src="/brand/ovy-logo.png" alt="Ovy" width={1181} height={1181} className="h-7 w-7" />
            <span className="font-extrabold text-white">Ovy</span>
          </Link>
          <nav className="flex items-center gap-3 text-xs font-medium">
            {NAV_ITEMS.map(({ href, label }) => (
              <Link key={href} href={href} className="text-white/70">
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <InstallAppBanner />
        <main className="flex-1 bg-ovy-surface p-4 sm:p-8">{children}</main>
      </div>
      <FloatingRecordButton />
    </div>
  );
}
