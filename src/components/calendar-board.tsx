"use client";

import { useState } from "react";
import { format } from "date-fns";
import { es } from "react-day-picker/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Note = {
  id: string;
  date: string;
  text: string;
};

export function CalendarBoard() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");

  const title = selectedDate.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const dateKey = format(selectedDate, "yyyy-MM-dd");
  const dayNotes = notes.filter(function (note) {
    return note.date === dateKey;
  });

  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
    if (text.trim() === "") {
      return;
    }
    const newNote = { id: crypto.randomUUID(), date: dateKey, text: text.trim() };
    setNotes([...notes, newNote]);
    setText("");
  }

  return (
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      <Card>
        <CardContent>
          <Calendar
            mode="single"
            required
            locale={es}
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="w-full"
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="first-letter:uppercase">{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={text}
              onChange={function (event) {
                setText(event.target.value);
              }}
              placeholder="Escribe una nota..."
              aria-label="Nueva nota"
            />
            <Button type="submit">Añadir</Button>
          </form>
          {dayNotes.length === 0 && (
            <p className="text-muted-foreground">No hay notas para este día.</p>
          )}
          <ul className="flex flex-col gap-2">
            {dayNotes.map(function (note) {
              return (
                <li key={note.id} className="rounded-lg bg-muted px-3 py-2">
                  {note.text}
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}