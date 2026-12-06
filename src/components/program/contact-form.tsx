"use client";

import { useActionState } from "react";
import { submitContactForm } from "@/lib/contact-action";

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContactForm, {
    success: false,
  });

  return (
    <form className="contact-form" action={action}>
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor="name">
        Name
        <input id="name" name="name" type="text" required maxLength={80} autoComplete="name" />
      </label>
      <label htmlFor="email">
        Email
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
        />
      </label>
      <label htmlFor="message">
        Message
        <textarea id="message" name="message" required maxLength={1500} rows={6} />
      </label>
      <button className="plate-button" type="submit" disabled={pending}>
        {pending ? "Sending message" : "Send message"}
      </button>
      {state.success ? (
        <p className="form-success" role="status">
          Message sent.
        </p>
      ) : null}
      {state.error ? (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
