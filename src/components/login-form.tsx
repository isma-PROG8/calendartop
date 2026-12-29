"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function LoginForm() {
  function handleGithubLogin() {
    signIn("github", { callbackUrl: "/dashboard" });
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">CalendarTop</CardTitle>
        <CardDescription>Inicia sesión para ver tu calendario</CardDescription>
      </CardHeader>
      <CardContent>
        <Button className="w-full" onClick={handleGithubLogin}>
          Continuar con GitHub
        </Button>
      </CardContent>
    </Card>
  );
}