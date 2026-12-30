import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { Navbar } from "@/components/navbar";
import { authOptions } from "@/lib/auth";
import { CalendarBoard } from "@/components/calendar-board";

async function UserGreeting() {
  const session = await getServerSession(authOptions);

  return <h1 className="text-3xl font-bold">Hola {session?.user?.name}</h1>;
}

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 p-6">
        <Suspense fallback={<p>Cargando...</p>}>
        <UserGreeting />
        <CalendarBoard />
      </Suspense>
      </main>
    </>
  );
}