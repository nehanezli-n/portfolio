"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import {
  CONTACT_SERVICES,
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "Performance Marketing",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("submitting");
    setServerError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setServerError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setServerError("Network error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-coral/50 bg-surface p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-coral" />
        <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-tight text-bone">
          Message received.
        </h2>
        <p className="mt-2 text-sm text-muted">
          Thanks for reaching out. I&apos;ll review your note and reply within
          one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-hairline px-5 py-2 text-sm font-semibold text-bone hover:border-coral"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
    >
      <p className="text-sm leading-relaxed text-muted">
        Feel free to reach out using the contact form below. Just pop in your
        details and what you&apos;d like to talk about — I&apos;ll be in touch
        shortly.
      </p>

      <div>
        <label htmlFor="name" className="sr-only">
          Name
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Name"
          {...register("name")}
          className="min-h-[46px] w-full rounded-xl border border-hairline bg-ink px-4 py-3 text-sm text-bone placeholder:text-muted/60 focus:border-coral focus:outline-none"
        />
        {errors.name && (
          <p className="mt-1.5 text-xs text-coral">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="Email"
          {...register("email")}
          className="min-h-[46px] w-full rounded-xl border border-hairline bg-ink px-4 py-3 text-sm text-bone placeholder:text-muted/60 focus:border-coral focus:outline-none"
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-coral">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="sr-only">
          Contact Number
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Contact Number"
          {...register("phone")}
          className="min-h-[46px] w-full rounded-xl border border-hairline bg-ink px-4 py-3 text-sm text-bone placeholder:text-muted/60 focus:border-coral focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="service"
          className="block text-xs font-medium text-bone/85"
        >
          Service needed
        </label>
        <select
          id="service"
          {...register("service")}
          className="mt-2 min-h-[46px] w-full rounded-xl border border-hairline bg-ink px-4 py-3 text-sm text-bone focus:border-coral focus:outline-none"
        >
          {CONTACT_SERVICES.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="mt-1.5 text-xs text-coral">
            {errors.service.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium text-bone/85"
        >
          Enter Your Message:
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Message"
          {...register("message")}
          className="mt-2 w-full rounded-xl border border-hairline bg-ink px-4 py-3 text-sm text-bone placeholder:text-muted/60 focus:border-coral focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-coral">{errors.message.message}</p>
        )}
      </div>

      {status === "error" && serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-coral/50 bg-coral/10 p-3.5 text-xs text-bone"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
          <span>{serverError}</span>
        </div>
      )}

      <MagneticButton
        type="submit"
        variant="coral"
        disabled={status === "submitting"}
        className="w-full"
      >
        {status === "submitting" ? "Sending..." : "Submit"}
        <ArrowUpRight className="h-4 w-4" />
      </MagneticButton>
    </form>
  );
}
