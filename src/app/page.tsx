import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-muted p-4 text-center">
      <h1 className="text-5xl font-bold">CalendarTop</h1>
      <p className="max-w-md text-lg text-muted-foreground">
        Tu calendario personal. Apunta tus notas en cada día y consúltalas
        cuando quieras. Solo tú puedes verlas.
      </p>
      <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
        Entrar en mi calendario
      </Link>
    </main>
  );
}