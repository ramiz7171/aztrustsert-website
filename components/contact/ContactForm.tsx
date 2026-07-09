"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

// =============================================================================
// TODO (client): replace FORM_ID_PLACEHOLDER with your real Formspree form ID.
// 1. Create a form at https://formspree.io
// 2. Copy the form ID (the part after /f/ in the endpoint URL)
// 3. Replace FORM_ID_PLACEHOLDER below.
// =============================================================================
const FORMSPREE_ENDPOINT = "https://formspree.io/f/FORM_ID_PLACEHOLDER";

type ServiceOption = { id: string; title: string };

type ContactFormProps = {
  serviceOptions: ServiceOption[];
};

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ serviceOptions }: ContactFormProps) {
  const t = useTranslations("contact.form");
  const reduceMotion = useReducedMotion();
  const searchParams = useSearchParams();

  // Pre-select the service passed via ?service=<id> (from "Request this service")
  const preselected = searchParams.get("service") ?? "";
  const validPreselected = serviceOptions.some((s) => s.id === preselected)
    ? preselected
    : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(validPreselected);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = t("required");
    if (!email.trim()) next.email = t("required");
    else if (!EMAIL_RE.test(email.trim())) next.email = t("invalidEmail");
    if (!message.trim()) next.message = t("required");
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Honeypot: bots fill hidden fields — silently drop the submission.
    if (honeypot) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const serviceTitle =
        serviceOptions.find((s) => s.id === service)?.title ?? "";
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service: serviceTitle,
          message: message.trim(),
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setService("");
    setMessage("");
    setErrors({});
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex h-full min-h-96 flex-col items-center justify-center rounded-2xl border border-teal/30 bg-teal/5 p-10 text-center"
        role="status"
      >
        <motion.div
          initial={reduceMotion ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 240, damping: 16 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-teal text-white"
        >
          <Icon name="check" className="h-8 w-8" strokeWidth={2.5} />
        </motion.div>
        <h3 className="mt-6 font-heading text-2xl font-bold text-ink">
          {t("successTitle")}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-body">
          {t("successText")}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-7 inline-flex min-h-11 items-center rounded-lg border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
        >
          {t("sendAnother")}
        </button>
      </motion.div>
    );
  }

  const inputClass = (hasError: boolean) =>
    `h-12 w-full rounded-xl border bg-white px-4 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-body/60 focus:border-primary ${
      hasError ? "border-red-500" : "border-ink/15"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <h2 className="font-heading text-xl font-semibold text-ink">{t("title")}</h2>

      {/* Honeypot — hidden from real users, attracts bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-ink">
            {t("name")} <span className="text-red-500">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("namePlaceholder")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
            className={inputClass(Boolean(errors.name))}
          />
          {errors.name && (
            <p id="cf-name-error" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium text-ink">
            {t("email")} <span className="text-red-500">*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("emailPlaceholder")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "cf-email-error" : undefined}
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="cf-email-error" className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-sm font-medium text-ink">
            {t("phone")}
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t("phonePlaceholder")}
            className={inputClass(false)}
          />
        </div>
        <div>
          <label htmlFor="cf-service" className="mb-1.5 block text-sm font-medium text-ink">
            {t("service")}
          </label>
          <select
            id="cf-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`${inputClass(false)} appearance-none pr-10`}
          >
            <option value="">{t("servicePlaceholder")}</option>
            {serviceOptions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-ink">
          {t("message")} <span className="text-red-500">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t("messagePlaceholder")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-body/60 focus:border-primary ${
            errors.message ? "border-red-500" : "border-ink/15"
          }`}
        />
        {errors.message && (
          <p id="cf-message-error" className="mt-1.5 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <p className="font-semibold">{t("errorTitle")}</p>
          <p className="mt-1">
            {t("errorText")}{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline">
              {site.email}
            </a>
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-deep hover:shadow-lift disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              aria-hidden="true"
            />
            {t("sending")}
          </>
        ) : (
          <>
            {t("submit")}
            <Icon name="arrowRight" className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
