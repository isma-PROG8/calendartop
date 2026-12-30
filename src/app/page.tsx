import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-muted p-4 text-center">
      <div className="rounded-2xl bg-primary p-4 text-primary-foreground">
        <CalendarDays className="size-12" aria-hidden="true" />
      </div>
      <h1 className="text-5xl font-bold">CalendarTop</h1>
      <p className="max-w-md text-lg text-muted-foreground">
        Tu calendario personal. Inicia sesión, elige un día y apunta tus notas.
      </p>
      <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
        Entrar en mi calendario
      </Link>
    </main>
  );
}