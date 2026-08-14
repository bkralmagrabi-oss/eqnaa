import { contact } from "@/data/contact";
import type { ContactFormValues } from "@/lib/validation/contactSchema";

/**
 * No backend/email service exists yet, so submission opens a pre-filled
 * mailto: draft. Swap this implementation for a real API route / email
 * service call later without touching ContactForm.tsx.
 */
export function submitContactForm(values: ContactFormValues) {
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    "",
    values.message,
  ].join("\n");

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    values.subject,
  )}&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
}
