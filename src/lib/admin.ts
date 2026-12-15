import "server-only";

// Painel admin é restrito a esta conta — checagem por e-mail, independente
// da flag `isAdmin` no banco, pra garantir que não apareça em nenhuma outra
// conta mesmo que essa flag seja alterada por engano.
const ADMIN_EMAIL = "jessicamarianecosta@gmail.com";

export function isAdminEmail(email: string | null | undefined) {
  return email?.toLowerCase() === ADMIN_EMAIL;
}
