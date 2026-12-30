// Card to create session for use in session/page.tsx

"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const MAX_STUDENTS = 5;

// Test data, replace with json later
const STUDENTS_BY_UNIT: Record<string, string[]> = {
  "Unit 1": [
    "Student 1",
    "Student 2",
    "Student 3",
    "Student 4",
    "Student 5",
    "Student 6",
  ],
  "Unit 2": ["Student 2", "Student 4", "Student 5", "Student 7", "Student 8"],
  "Unit 3": [
    "Student 1",
    "Student 4",
    "Student 6",
    "Student 9",
    "Student 10",
    "Student 11",
  ],
};
const UNITS = Object.keys(STUDENTS_BY_UNIT);

const labelClass = "text-sm font-medium text-ink";

const inputClass =
  "w-full rounded-xl border border-line bg-header px-4 py-3 text-sm text-ink " +
  "focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/30";

export type Session = {
  unit: string;
  date: string;
  time: string;
  location: string;
  students: string[];
};

export default function CreateSessionCard({
  onCreate,
}: {
  onCreate?: (session: Session) => void;
}) {
  const [unit, setUnit] = React.useState("");
  const [students, setStudents] = React.useState<string[]>([]);
  const [created, setCreated] = React.useState(false);
  const [error, setError] = React.useState("");
  const isFull = students.length >= MAX_STUDENTS;
  const classmates = STUDENTS_BY_UNIT[unit] ?? [];

  function toggleStudent(name: string) {
    setStudents((current) => {
      if (current.includes(name)) return current.filter((s) => s !== name);
      return current.length < MAX_STUDENTS ? [...current, name] : current;
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const session: Session = {
      unit: String(data.get("unit")),
      date: String(data.get("date")),
      time: String(data.get("time")),
      location: String(data.get("location")),
      students,
    };
    const missing = Object.entries(session)
      .filter(([, value]) => value.length === 0 || value === "null")
      .map(([key]) => key);
    if (missing.length > 0) {
      setError(`Please complete: ${missing.join(", ")}`);
      return;
    }

    setError("");
    onCreate?.(session);
    setCreated(true);
  }

  return (
    <Card className="mx-auto w-[95%] max-w-7xl border-0 bg-header shadow-none">
      <form
        noValidate
        onSubmit={handleSubmit}
        onChange={() => {
          setCreated(false);
          setError("");
        }}
      >
        <CardContent className="grid gap-6 pt-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="unit" className={labelClass}>
                Unit
              </label>
              <select
                id="unit"
                name="unit"
                required
                value={unit}
                onChange={(e) => {
                  setUnit(e.target.value);
                  setStudents([]);
                }}
                className={inputClass}
              >
                <option value="" disabled>
                  Select a unit
                </option>
                {UNITS.map((unit) => (
                  <option key={unit}>{unit}</option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="date" className={labelClass}>
                  Date
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  required
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="time" className={labelClass}>
                  Time
                </label>
                <input
                  id="time"
                  name="time"
                  type="time"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="location" className={labelClass}>
                Location
              </label>
              <input
                id="location"
                name="location"
                type="text"
                required
                placeholder="e.g. Reid Library"
                className={inputClass}
              />
            </div>
          </div>

          <fieldset>
            <legend className={`${labelClass} mb-2`}>Invite students</legend>
            <p className="mb-3 text-sm text-ink-muted" aria-live="polite">
              {unit
                ? `${students.length} of ${MAX_STUDENTS} selected`
                : "Select a unit to invite other students to your session"}
            </p>
            <div className="max-h-96 space-y-2 overflow-y-auto pr-1">
              {classmates.map((name) => {
                const checked = students.includes(name);
                const disabled = !checked && isFull;
                return (
                  <label
                    key={name}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm text-ink ${
                      checked ? "border-brand bg-brand-light" : "border-line"
                    } ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => toggleStudent(name)}
                      className="size-4 accent-brand"
                    />
                    {name}
                  </label>
                );
              })}
            </div>
          </fieldset>
        </CardContent>

        <CardFooter className="flex-col items-stretch gap-2">
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          {created && (
            <p role="status" className="text-sm text-ink-muted">
              Session created
            </p>
          )}
          <Button
            type="submit"
            className="h-auto w-full rounded-[14px] bg-brand px-4 py-3 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Create session
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
