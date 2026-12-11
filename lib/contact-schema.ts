import { z } from "zod";

export const CONTACT_SERVICES = [
  "Performance Marketing",
  "Web Development",
  "Social Media Marketing",
  "Content Marketing",
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(30).optional(),
  service: z.enum(CONTACT_SERVICES),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more about your goals (at least 10 characters).")
    .max(2500),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
