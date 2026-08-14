"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { buildContactSchema, type ContactFormValues } from "@/lib/validation/contactSchema";
import { submitContactForm } from "@/lib/contact/submitContactForm";
import { cn } from "@/lib/cn";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [submitted, setSubmitted] = useState(false);

  const schema = buildContactSchema({
    nameRequired: t("errors.nameRequired"),
    nameMin: t("errors.nameMin"),
    emailRequired: t("errors.emailRequired"),
    emailInvalid: t("errors.emailInvalid"),
    phoneRequired: t("errors.phoneRequired"),
    phoneInvalid: t("errors.phoneInvalid"),
    subjectRequired: t("errors.subjectRequired"),
    messageRequired: t("errors.messageRequired"),
    messageMin: t("errors.messageMin"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(schema) });

  const onSubmit = (values: ContactFormValues) => {
    submitContactForm(values);
    setSubmitted(true);
    reset();
  };

  const fieldClass = (hasError: boolean) =>
    cn(
      "w-full rounded-xl border bg-white px-4 py-3 text-sm text-eqnaa-ink outline-none transition-colors focus:border-eqnaa-teal",
      hasError ? "border-red-400" : "border-eqnaa-teal/20",
    );

  return (
    <div className="rounded-2xl border border-eqnaa-teal/10 bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-eqnaa-teal">{t("title")}</h2>
      <p className="mt-1 text-sm text-eqnaa-ink/85">{t("subtitle")}</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium text-eqnaa-ink/90">
              {t("name")}
            </label>
            <input
              id="name"
              type="text"
              placeholder={t("namePlaceholder")}
              className={fieldClass(!!errors.name)}
              {...register("name")}
            />
            {errors.name ? (
              <span className="text-xs text-red-500">{errors.name.message}</span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-sm font-medium text-eqnaa-ink/90">
              {t("phone")}
            </label>
            <input
              id="phone"
              type="tel"
              placeholder={t("phonePlaceholder")}
              className={fieldClass(!!errors.phone)}
              {...register("phone")}
            />
            {errors.phone ? (
              <span className="text-xs text-red-500">{errors.phone.message}</span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-eqnaa-ink/90">
            {t("email")}
          </label>
          <input
            id="email"
            type="email"
            placeholder={t("emailPlaceholder")}
            className={fieldClass(!!errors.email)}
            {...register("email")}
          />
          {errors.email ? (
            <span className="text-xs text-red-500">{errors.email.message}</span>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="subject" className="text-sm font-medium text-eqnaa-ink/90">
            {t("subject")}
          </label>
          <input
            id="subject"
            type="text"
            placeholder={t("subjectPlaceholder")}
            className={fieldClass(!!errors.subject)}
            {...register("subject")}
          />
          {errors.subject ? (
            <span className="text-xs text-red-500">{errors.subject.message}</span>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-sm font-medium text-eqnaa-ink/90">
            {t("message")}
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder={t("messagePlaceholder")}
            className={fieldClass(!!errors.message)}
            {...register("message")}
          />
          {errors.message ? (
            <span className="text-xs text-red-500">{errors.message.message}</span>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-eqnaa-teal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-eqnaa-teal-dark disabled:opacity-60"
        >
          {isSubmitting ? t("submitting") : t("submit")}
        </button>

        {submitted ? (
          <p className="text-sm text-eqnaa-gold">{t("successNotice")}</p>
        ) : null}
      </form>
    </div>
  );
}
