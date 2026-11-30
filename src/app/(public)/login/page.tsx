import { CodeXmlIcon } from "lucide-react";
import type { Metadata } from "next";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginBackground } from "@/components/ui/login-background";
import { LoginForm } from "@/features/auth/login-form";

export const metadata: Metadata = {
  title: "Entrar",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden p-6">
      <LoginBackground />

      <div className="pointer-events-none absolute inset-0 bg-black/40" />

      <Card className="relative z-10 w-full max-w-sm animate-in bg-card/95 fade-in backdrop-blur duration-500 motion-safe:slide-in-from-bottom-2">
        <div className="flex items-center justify-center gap-3 px-(--card-spacing) pt-6">
          <CodeXmlIcon aria-hidden className="size-6 text-primary" />
          <span className="font-heading font-medium">Demo Workspace</span>
        </div>

        <CardHeader className="text-center">
          <CardTitle>
            <h1 className="font-heading text-xl font-medium text-balance">
              Explore o protótipo
            </h1>
          </CardTitle>
          <CardDescription>
            Esta tela é demonstrativa e não usa autenticação real.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <LoginForm />
        </CardContent>

        <CardFooter className="justify-center">
          <p className="text-xs text-muted-foreground">Portfolio demonstration</p>
        </CardFooter>
      </Card>
    </main>
  );
}
