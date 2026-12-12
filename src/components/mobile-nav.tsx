"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Mic, History, CreditCard, Settings, BookOpen, ShieldCheck, LogOut } from "lucide-react";

// Definido aqui (não recebido via prop do server component) porque ícones do
// lucide-react são componentes/funções — não dá para passá-los de um Server
// Component para um Client Component, só dados serializáveis. Mantenha em
// sincronia com NAV_ITEMS em (dashboard)/layout.tsx.
const NAV_ITEMS = [
  { href: "/app", label: "Início", icon: Mic },
  { href: "/comecar", label: "Como usar", icon: BookOpen },
  { href: "/historico", label: "Histórico", icon: History },
  { href: "/plano", label: "Meu plano", icon: CreditCard },
  { href: "/configuracoes", label: "Configurações", icon: Settings },
] as const;

export function MobileNav({
  isAdmin,
  onSignOut,
}: {
  isAdmin: boolean;
  onSignOut: () => void | Promise<void>;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative sm:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        className="flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <>
          {/* clique fora fecha o menu */}
          <button
            type="button"
            aria-hidden
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-30 cursor-default"
          />
          <nav className="ovy-dropdown absolute right-0 top-11 z-40 flex w-56 flex-col gap-1 rounded-2xl bg-ovy-navy p-2 shadow-xl ring-1 ring-white/10">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <Icon className="h-4 w-4 flex-none" />
                {label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <ShieldCheck className="h-4 w-4 flex-none" />
                Admin
              </Link>
            )}
            <div className="my-1 h-px bg-white/10" />
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onSignOut();
              }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4 flex-none" />
              Sair
            </button>
          </nav>
        </>
      )}
    </div>
  );
}
