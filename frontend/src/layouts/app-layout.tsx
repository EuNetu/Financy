import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { Header } from "@/components/domain/header";

export function AppLayout({ children }: { children?: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
