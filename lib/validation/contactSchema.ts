import { z } from "zod";

type ErrorMessages = {
  nameRequired: string;
  nameMin: string;
  emailRequired: string;
  emailInvalid: string;
  phoneRequired: string;
  phoneInvalid: string;
  subjectRequired: string;
  messageRequired: string;
  messageMin: string;
};

const saudiPhoneRegex = /^(?:\+966|966|0)?5\d{8}$/;

export function buildContactSchema(errors: ErrorMessages) {
  return z.object({
    name: z
      .string()
      .min(1, errors.nameRequired)
      .min(2, errors.nameMin),
    email: z
      .string()
      .min(1, errors.emailRequired)
      .email(errors.emailInvalid),
    phone: z
      .string()
      .min(1, errors.phoneRequired)
      .regex(saudiPhoneRegex, errors.phoneInvalid),
    subject: z.string().min(1, errors.subjectRequired),
    message: z
      .string()
      .min(1, errors.messageRequired)
      .min(10, errors.messageMin),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof buildContactSchema>>;
