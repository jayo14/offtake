"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MaterialIcon } from "@/components/material-icon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export default function LoginPage() {
  const router = useRouter();
  const authReady = useOfftakeStore((s) => s.authReady);
  const authUser = useOfftakeStore((s) => s.authUser);
  const hydrateAuth = useOfftakeStore((s) => s.hydrateAuth);
  const signIn = useOfftakeStore((s) => s.signIn);

  const [email, setEmail] = useState("ops@ikorodupolymer.ng");
  const [password, setPassword] = useState("offtake2026");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    hydrateAuth();
  }, [hydrateAuth]);

  useEffect(() => {
    if (authReady && authUser) {
      router.replace("/app");
    }
  }, [authReady, authUser, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = signIn(email, password);
    if (!res.ok) {
      setError(res.error ?? "Unable to sign in. Check your details.");
      return;
    }
    router.push("/app");
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-2">
      {/* Left Split: Brand & Programme Context */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-[#0a1a14] p-8 text-white sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_360px_at_30%_85%,rgba(126,224,184,0.18),transparent_70%)]"
        />
        <div className="relative flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-[#7ee0b8] font-display text-xs font-bold text-[#0a1a14]">
              OT
            </div>
            <span className="font-display text-xl font-semibold tracking-tight">
              offtake
            </span>
          </Link>
          <Badge className="bg-[#163026] font-mono text-[10px] text-[#7ee0b8] hover:bg-[#163026]">
            LRIDF 2026
          </Badge>
        </div>

        <div className="relative my-12 max-w-lg space-y-5">
          <div className="font-mono text-xs tracking-widest text-[#7ee0b8] uppercase">
            MAN × LASUSTECH MoU Workspace
          </div>
          <h1 className="font-display text-4xl leading-[0.98] font-semibold tracking-tight sm:text-5xl">
            From campus prototype to{" "}
            <span className="font-serif-accent text-[#7ee0b8]">signed</span>{" "}
            factory pilot.
          </h1>
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            Quantify annual diesel, grid, and scrap losses with deterministic ISO
            50001 / RECP math, match ethics-cleared university prototypes, and
            export a 30-day pilot Scope of Work.
          </p>
        </div>

        <div className="relative flex flex-wrap items-center gap-4 border-t border-white/10 pt-6 font-mono text-[11px] text-zinc-400">
          <span>ISO 50001 RECP</span>
          <span>·</span>
          <span>TRL ≥ 4 &amp; ETHICS GATE</span>
          <span>·</span>
          <span>OFFLINE RESILIENT</span>
        </div>
      </div>

      {/* Right Split: Sign-in Form */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <Card className="w-full max-w-md border-border bg-card shadow-sm">
          <CardHeader className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-2xl font-semibold">
                Sign in to Offtake
              </CardTitle>
              <Badge
                variant="outline"
                className="border-primary/30 bg-mint-surface font-mono text-[10px] font-semibold text-primary"
              >
                DEMO READY
              </Badge>
            </div>
            <CardDescription className="text-sm">
              Demo credentials are pre-filled below. Click{" "}
              <strong className="text-foreground">Open workspace</strong> to
              launch the live walkthrough immediately.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="login-email" className="text-xs font-medium">
                  Work email
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="operations@plant-nigeria.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="min-h-[44px]"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="login-password" className="text-xs font-medium">
                  Password
                </Label>
                <Input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-h-[44px]"
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <MaterialIcon name="error" size={18} />
                  <AlertTitle className="text-xs font-semibold">
                    Could not sign in
                  </AlertTitle>
                  <AlertDescription className="text-xs">{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="min-h-[44px] w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <span>Open workspace</span>
                <MaterialIcon name="arrow_forward" size={18} />
              </Button>
            </form>

            <div className="mt-6 border-t border-border pt-4 text-center text-xs text-muted-foreground">
              <Link
                href="/"
                className="inline-flex items-center gap-1 font-medium text-foreground hover:underline"
              >
                <MaterialIcon name="arrow_back" size={14} />
                Back to overview
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
