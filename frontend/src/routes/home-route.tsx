import { useAuth } from "@/lib/auth";
import { AppLayout } from "@/layouts/app-layout";
import { LoginPage } from "@/pages/login";
import { DashboardPage } from "@/pages/dashboard";

/**
 * Rota raiz (/): exibe a tela de login para usuários deslogados
 * e o dashboard para usuários logados (requisito do desafio).
 */
export function HomeRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <AppLayout>
      <DashboardPage />
    </AppLayout>
  );
}
