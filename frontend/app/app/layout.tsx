"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/shell/app-shell";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export default function AppWorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const authReady = useOfftakeStore((s) => s.authReady);
  const authUser = useOfftakeStore((s) => s.authUser);
  const hydrateAuth = useOfftakeStore((s) => s.hydrateAuth);
  const initialize = useOfftakeStore((s) => s.initialize);

  useEffect(() => {
    hydrateAuth();
    void initialize();
  }, [hydrateAuth, initialize]);

  useEffect(() => {
    if (authReady && !authUser) {
      router.replace("/login");
    }
  }, [authReady, authUser, router]);

  if (!authReady || !authUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Checking workspace session...
      </div>
    );
  }

  return <AppShell>{children}</AppShell>;
}
