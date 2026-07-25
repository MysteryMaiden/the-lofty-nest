"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-taupe/30 bg-white px-4 py-3 text-charcoal placeholder:text-taupe/60 focus:border-charcoal focus:outline-none focus-visible:outline-charcoal";

export default function ContactForm({ formToken }: { formToken: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("submitting");
    setMessage("");

    try {
      const payload = {
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
        company: formData.get("company") || "",
        formToken,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      const data = await res.json().catch(() => ({}));
      setStatus("error");
      setMessage(
        data?.error ?? "Something went wrong. Please try again or email us."
      );
    } catch {
      setStatus("error");
      setMessage("We couldn't send your message. Please try again or email us.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-sage-50 p-8 text-center" role="status">
        <h3 className="font-heading text-2xl text-charcoal">Thanks for saying hello!</h3>
        <p className="mt-3 text-taupe">
          We received your message and will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company-contact">Company (leave blank)</label>
        <input
          id="company-contact"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="name" className="block font-heading text-sm text-charcoal">
          Your name <span className="text-red-700">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={120}
          autoComplete="name"
          className={`mt-2 ${inputClass}`}
        />
      </div>

      <div>
        <label htmlFor="email" className="block font-heading text-sm text-charcoal">
          Email <span className="text-red-700">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          className={`mt-2 ${inputClass}`}
        />
      </div>

      <div>
        <label htmlFor="message" className="block font-heading text-sm text-charcoal">
          Message <span className="text-red-700">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={5000}
          className={`mt-2 ${inputClass}`}
        />
      </div>

      <p className="text-xs text-taupe">
        We use your details only to reply to you. We don&apos;t share them.
      </p>

      {status === "error" && message ? (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
