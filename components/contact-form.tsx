"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactFormState } from "@/app/actions";
import { Button } from "@/components/ui/button";

const initialState: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} className="space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" required />
        <Field label="E-Mail" name="email" type="email" autoComplete="email" required />
      </div>
      <Field label="Telefon (optional)" name="phone" type="tel" autoComplete="tel" />
      <div>
        <label htmlFor="message" className="text-sm text-ink-light">
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Ich interessiere mich für eine Probestunde am Reformer …"
          className="mt-2 w-full rounded-xl border border-ink/20 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-light/60 focus:border-accent focus:outline-none"
        />
      </div>

      <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={pending}>
        {pending ? "Wird gesendet …" : "Nachricht senden"}
      </Button>

      {state.status !== "idle" && (
        <p
          role="status"
          className={
            state.status === "success"
              ? "text-sm text-ink"
              : "text-sm text-rose-400"
          }
        >
          {state.message}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm text-ink-light">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="mt-2 w-full rounded-xl border border-ink/20 bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
      />
    </div>
  );
}
