"use client";

import { useState } from "react";
import { CATEGORY_LABELS } from "@/content/items";

const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ACCEPTED = ".jpg,.jpeg,.png,.webp,.heic,.heif";

type Status = "idle" | "submitting" | "success" | "error";

type UploadOutcome =
  | { status: "ok"; photos: { url: string; name?: string }[] }
  | { status: "not-configured" }
  | { status: "failed" };

// Upload photos directly to Vercel Blob using short-lived tokens minted by
// /api/consign/upload. The @vercel/blob client is dynamically imported so it
// isn't pulled into the initial bundle.
//
// We distinguish two failure modes:
//   - "not-configured": the upload endpoint reports Blob isn't set up (503).
//     This is expected pre-launch — the caller submits field data without
//     photos, silently. No partial set is involved.
//   - "failed": an upload errored mid-batch after the endpoint was reachable.
//     The caller must warn the user rather than silently sending a partial
//     (or empty) photo set as if it were complete.
async function uploadPhotos(files: File[]): Promise<UploadOutcome> {
  let upload: typeof import("@vercel/blob/client").upload;
  try {
    ({ upload } = await import("@vercel/blob/client"));
  } catch {
    return { status: "not-configured" };
  }

  // Probe the token endpoint once. A 503 means Blob isn't configured yet, so we
  // skip uploads silently. Any other reachability is treated as "configured".
  try {
    const probe = await fetch("/api/consign/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "blob.generate-client-token" }),
    });
    if (probe.status === 503) return { status: "not-configured" };
  } catch {
    // Network error reaching our own endpoint — treat as a real failure.
    return { status: "failed" };
  }

  const photos: { url: string; name?: string }[] = [];
  for (const file of files) {
    try {
      const blob = await upload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/consign/upload",
      });
      photos.push({ url: blob.url, name: file.name });
    } catch {
      // Endpoint was reachable but an upload failed — surface, don't drop.
      return { status: "failed" };
    }
  }
  return { status: "ok", photos };
}

export default function ConsignForm({ formToken }: { formToken: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const [fileError, setFileError] = useState<string>("");
  const [consentError, setConsentError] = useState<string>("");

  function validateFiles(list: FileList | null): boolean {
    setFileError("");
    if (!list || list.length === 0) return true;
    if (list.length > MAX_FILES) {
      setFileError(`Please attach at most ${MAX_FILES} photos.`);
      return false;
    }
    for (const file of Array.from(list)) {
      if (file.size > MAX_FILE_BYTES) {
        setFileError(`"${file.name}" is larger than 10 MB.`);
        return false;
      }
    }
    return true;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Friendly client-side consent enforcement (the server still enforces it).
    const consentChecked = formData.get("consent") === "on";
    if (!consentChecked) {
      setConsentError("Please confirm you agree to the consignment terms.");
      return;
    }
    setConsentError("");

    const files = (form.elements.namedItem("photos") as HTMLInputElement)?.files;
    if (!validateFiles(files ?? null)) return;

    setStatus("submitting");
    setMessage("");

    // Photo upload to Vercel Blob happens client-side first when configured
    // (see /api/consign/upload). If Blob isn't configured the upload step is
    // skipped silently and we send field data only. If uploads were attempted
    // but failed mid-batch, we STOP and warn rather than sending a partial set.
    let photos: { url: string; name?: string }[] = [];
    if (files && files.length > 0) {
      const outcome = await uploadPhotos(Array.from(files));
      if (outcome.status === "failed") {
        setStatus("error");
        setMessage(
          "We couldn't upload your photos. Please try again, or submit without photos and email them to us directly."
        );
        return;
      }
      if (outcome.status === "ok") {
        photos = outcome.photos;
      }
      // "not-configured": proceed with no photos (expected pre-launch).
    }

    try {
      const payload = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone") || "",
        category: formData.get("category"),
        description: formData.get("description"),
        originalCost: formData.get("originalCost") || "",
        notes: formData.get("notes") || "",
        heardAbout: formData.get("heardAbout") || undefined,
        consent: consentChecked,
        company: formData.get("company") || "",
        formToken,
        photos,
      };

      const res = await fetch("/api/consign", {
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
        data?.error ??
          "Something went wrong. Please try again, or email us directly."
      );
    } catch {
      setStatus("error");
      setMessage(
        "We couldn't submit your form. Please try again, or email us directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-sage-50 p-8 text-center" role="status">
        <h3 className="font-heading text-2xl text-charcoal">Thank you!</h3>
        <p className="mt-3 text-taupe">
          Your item details are on their way to Erica. She&apos;ll review your
          submission and get back to you. Items are reviewed and not guaranteed to
          be accepted.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-secondary mt-6"
        >
          Submit another item
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Honeypot — visually hidden, off the tab order. Bots fill it; humans don't. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company (leave blank)</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name" required>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <Field label="Email" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Phone (optional)" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            className={inputClass}
          />
        </Field>
        <Field label="Item category" htmlFor="category" required>
          <select id="category" name="category" required className={inputClass}>
            <option value="">Choose a category…</option>
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Item description"
        htmlFor="description"
        required
        hint="What it is, approximate dimensions, age, and condition."
      >
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          maxLength={5000}
          className={inputClass}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Approximate original cost (optional)"
          htmlFor="originalCost"
          hint="Helps us price collaboratively."
        >
          <input
            id="originalCost"
            name="originalCost"
            type="text"
            maxLength={60}
            className={inputClass}
          />
        </Field>
        <Field label="How did you hear about us? (optional)" htmlFor="heardAbout">
          <select id="heardAbout" name="heardAbout" className={inputClass}>
            <option value="">Select…</option>
            <option value="instagram">Instagram</option>
            <option value="facebook">Facebook</option>
            <option value="friend">Friend or family</option>
            <option value="walk-in">Walked by the shop</option>
            <option value="search">Search engine</option>
            <option value="other">Other</option>
          </select>
        </Field>
      </div>

      <Field label="Notes (optional)" htmlFor="notes">
        <textarea
          id="notes"
          name="notes"
          rows={3}
          maxLength={5000}
          className={inputClass}
        />
      </Field>

      <Field
        label="Photos (recommended)"
        htmlFor="photos"
        hint="Up to 5 images, 10 MB each (JPG, PNG, WebP, or HEIC). A clear photo helps Erica evaluate large furniture before you bring it in."
      >
        <input
          id="photos"
          name="photos"
          type="file"
          multiple
          accept={ACCEPTED}
          onChange={(e) => validateFiles(e.currentTarget.files)}
          className="block w-full text-sm text-taupe file:mr-4 file:rounded-full file:border-0 file:bg-sage file:px-4 file:py-2 file:font-heading file:text-charcoal hover:file:bg-[#b6d3b8]"
        />
        {fileError ? (
          <p className="mt-2 text-sm text-red-700">{fileError}</p>
        ) : null}
      </Field>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            aria-invalid={consentError ? true : undefined}
            aria-describedby={consentError ? "consent-error" : undefined}
            onChange={(e) => {
              if (e.currentTarget.checked) setConsentError("");
            }}
            className="mt-1 h-5 w-5 rounded border-taupe/40 text-charcoal focus-visible:outline-charcoal"
          />
          <label htmlFor="consent" className="text-sm text-taupe">
            I understand items are reviewed and not guaranteed to be accepted, and
            that a 50/50 split applies. <span className="text-red-700">*</span>
          </label>
        </div>
        {consentError ? (
          <p id="consent-error" className="mt-2 text-sm text-red-700">
            {consentError}
          </p>
        ) : null}
      </div>

      <p className="text-xs text-taupe">
        We use your details only to evaluate your consignment and contact you. We
        don&apos;t share them.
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
        {status === "submitting" ? "Sending…" : "Submit my item"}
      </button>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-taupe/30 bg-white px-4 py-3 text-charcoal placeholder:text-taupe/60 focus:border-charcoal focus:outline-none focus-visible:outline-charcoal";

function Field({
  label,
  htmlFor,
  required,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block font-heading text-sm text-charcoal">
        {label}
        {required ? <span className="text-red-700"> *</span> : null}
      </label>
      {hint ? <p className="mt-1 text-xs text-taupe">{hint}</p> : null}
      <div className="mt-2">{children}</div>
    </div>
  );
}
