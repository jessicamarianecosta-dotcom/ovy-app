import Link from "next/link";
import { redirect } from "next/navigation";
import { Mic, History, CreditCard, Settings, ShieldCheck, LogOut, BookOpen } from "lucide-react";
import { getCurrentUser } from "@/lib/current-user";
import { isAdminEmail } from "@/lib/admin";
import { FloatingRecordButton } from "@/components/floating-record-button";
import { InstallAppBanner } from "@/components/install-app-banner";
import { PwaRegister } from "@/components/pwa-register";
import { OvyLogo } from "@/components/ovy-logo";
import { MobileNav } from "@/components/mobile-nav";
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
  const userIsAdmin = isAdminEmail(user.email);

  return (
    <div className="flex flex-1 bg-ovy-surface">
      <aside className="hidden w-64 flex-col bg-ovy-navy p-4 sm:flex">
        <Link href="/app" className="flex items-center px-2">
          <OvyLogo textClassName="text-white" barClassName="bg-gradient-to-b from-white/60 to-ovy-violet-light" textSize="text-xl" />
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
          {userIsAdmin && (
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
          <Link href="/app" className="flex items-center">
            <OvyLogo textClassName="text-white" barClassName="bg-gradient-to-b from-white/60 to-ovy-violet-light" />
          </Link>
          <MobileNav isAdmin={userIsAdmin} onSignOut={signOutAction} />
        </header>
        <InstallAppBanner />
        <main className="flex-1 bg-ovy-surface p-4 sm:p-8">{children}</main>
      </div>
      <FloatingRecordButton />
      <PwaRegister />
    </div>
  );
}
