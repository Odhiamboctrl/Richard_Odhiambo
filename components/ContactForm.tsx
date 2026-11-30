"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { contact, site } from "@/content/site";

const copy = contact.form;
const label = "flex flex-col gap-1.5 text-[15px] font-medium";
const field =
  "min-h-12 rounded-xl border border-border-strong bg-white px-3.5 text-[16px] font-normal focus-visible:border-z-dark-teal";

type Status = "idle" | "sending" | "sent" | "error";

/** Posts to Formspree. Rendered only when NEXT_PUBLIC_FORMSPREE_ID is set at build time. */
export default function ContactForm({ formId }: { formId: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const sentHeading = useRef<HTMLHeadingElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const returning = useRef(false);

  useEffect(() => {
    if (status === "sent") sentHeading.current?.focus();
    else if (status === "idle" && returning.current) {
      returning.current = false;
      nameField.current?.focus();
    }
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`Formspree ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex min-h-[380px] flex-col justify-center gap-3">
        {/* Focus moves here on success so keyboard users don't land at the top of the page,
            and screen readers read the confirmation. */}
        <h3 ref={sentHeading} tabIndex={-1} className="m-0 text-[26px] font-medium focus:outline-none">
          {copy.sentTitle}
        </h3>
        <p className="m-0 text-ink-700">{copy.sentBody}</p>
        <button
          type="button"
          onClick={() => {
            returning.current = true;
            setStatus("idle");
          }}
          className="min-h-11 self-start rounded-full border border-border-strong bg-white px-5 font-medium hover:bg-z-surface-tint"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <label className={label}>
        {copy.name}
        <input ref={nameField} type="text" name="name" autoComplete="name" required className={field} />
      </label>
      <label className={label}>
        {copy.email}
        <input type="email" name="email" autoComplete="email" required className={field} />
      </label>
      <label className={label}>
        {copy.topic}
        <select name="topic" defaultValue="" className={`${field} px-3`}>
          {copy.topics.map((t, i) => (
            <option key={t} value={i === 0 ? "" : t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className={label}>
        {copy.message}
        <textarea name="message" rows={4} required className={`${field} resize-y py-3`} />
      </label>
      {/* Honeypot: hidden from people and assistive tech; Formspree drops submissions that fill it. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      {status === "error" && (
        <p role="alert" className="m-0 rounded-xl bg-z-white-purple px-3.5 py-3 text-[15px]">
          Your message didn’t send. Please email me at{" "}
          <a href={`mailto:${site.email}`} className="font-medium break-all">
            {site.email}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        aria-busy={status === "sending"}
        className="min-h-[50px] rounded-full border-0 bg-z-dark-green text-[16px] font-medium text-white hover:bg-z-dark-teal disabled:opacity-70"
      >
        {copy.submit}
      </button>
    </form>
  );
}
