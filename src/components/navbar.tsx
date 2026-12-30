"use client";

import { signOut, useSession } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { data: session } = useSession();
  const name = session?.user?.name ?? "";
  const image = session?.user?.image ?? "";
  const email = session?.user?.email ?? "";

  function handleSignOut() {
    signOut({ callbackUrl: "/" });
  }

  return (
    <header className="flex items-center justify-between border-b px-6 py-3">
      <span className="text-lg font-bold">CalendarTop</span>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={image} alt="" />
          <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="hidden text-sm sm:block">
  <p className="font-medium">{name}</p>
  <p className="text-xs text-muted-foreground">{email}</p>
</div>
        <Button variant="outline" onClick={handleSignOut}>
          Cerrar sesión
        </Button>
      </div>
    </header>
  );
}