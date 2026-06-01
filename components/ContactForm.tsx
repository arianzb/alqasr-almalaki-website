"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { mailtoHref } from "@/lib/site";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  message: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none";
const labelClass = "mb-2 block text-sm font-medium text-ink";
const errorClass = "mt-1.5 text-sm text-accent";

export function ContactForm({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.contact.form;
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<FormValues>({ defaultValues: { eventType: t.eventTypeOptions[0] } });

  async function onSubmit(values: FormValues) {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function mailtoFallback() {
    const v = getValues();
    const subject = encodeURIComponent(`Event enquiry from ${v.name || "website"}`);
    const body = encodeURIComponent(
      `Name: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone}\nEvent type: ${v.eventType}\n\n${v.message}`,
    );
    return `${mailtoHref}?subject=${subject}&body=${body}`;
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 border border-accent bg-accent-soft p-8">
        <CheckCircle size={40} weight="light" className="text-accent" />
        <h3 className="font-display text-2xl">{t.successTitle}</h3>
        <p className="text-muted">{t.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div>
        <label htmlFor="name" className={labelClass}>
          {t.name}
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder={t.namePlaceholder}
          aria-invalid={!!errors.name}
          className={fieldClass}
          {...register("name", { required: t.required })}
        />
        {errors.name && <p className={errorClass}>{errors.name.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelClass}>
            {t.email}
          </label>
          <input
            id="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            aria-invalid={!!errors.email}
            className={fieldClass}
            {...register("email", {
              required: t.required,
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: t.invalidEmail },
            })}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            {t.phone}
          </label>
          <input
            id="phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder={t.phonePlaceholder}
            className={fieldClass}
            {...register("phone")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="eventType" className={labelClass}>
          {t.eventType}
        </label>
        <select id="eventType" className={fieldClass} {...register("eventType")}>
          {t.eventTypeOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          {t.message}
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder={t.messagePlaceholder}
          aria-invalid={!!errors.message}
          className={`${fieldClass} resize-y`}
          {...register("message", { required: t.required })}
        />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>

      {status === "error" && (
        <div className="flex items-start gap-3 border border-accent/40 bg-accent-soft p-4">
          <WarningCircle size={24} weight="light" className="mt-0.5 shrink-0 text-accent" />
          <div className="text-sm">
            <p className="font-medium text-ink">{t.errorTitle}</p>
            <p className="text-muted">{t.errorBody}</p>
            <a href={mailtoFallback()} className="mt-1 inline-block font-medium text-accent underline">
              {t.mailtoFallback}
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-1 inline-flex items-center justify-center gap-2 bg-accent px-7 py-3.5 text-sm font-medium uppercase tracking-wide text-accent-ink transition-transform duration-200 hover:opacity-90 active:translate-y-px disabled:opacity-60"
      >
        {status === "submitting" ? t.submitting : t.submit}
      </button>
    </form>
  );
}
