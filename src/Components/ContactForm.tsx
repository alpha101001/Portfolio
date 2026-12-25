"use client";

import { type ReactNode, useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { type ContactFormData, sendContactMessage } from "@/Utils/Email";
import { buttonClass } from "./UI/Primitives";

const inputClass =
  "w-full rounded-control border border-line-strong bg-background/60 px-4 py-3 text-base text-text transition-colors hover:border-accent aria-invalid:border-danger";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

const Field = ({ id, label, error, children }: FieldProps) => (
  <div className="grid content-start gap-2">
    <label htmlFor={id} className="font-semibold">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="text-sm text-danger">
        {error}
      </p>
    )}
  </div>
);

type Status =
  | { type: "idle" }
  | { type: "success" }
  // Keeps the message, so nobody has to type it again in their email app.
  | { type: "error"; mailto: string };

const ContactForm = ({ email }: { email: string }) => {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<ContactFormData>({ mode: "onBlur" });

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    setStatus({ type: "idle" });

    try {
      await sendContactMessage(data);
      setStatus({ type: "success" });
      reset();
    } catch {
      const subject = encodeURIComponent(data.subject);
      const body = encodeURIComponent(`${data.message}\n\n${data.from_name}`);
      setStatus({ type: "error", mailto: `mailto:${email}?subject=${subject}&body=${body}` });
    }
  };

  const fieldProps = (id: keyof ContactFormData) => ({
    id,
    className: inputClass,
    "aria-invalid": Boolean(errors[id]),
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });

  return (
    // "dialog" makes the browser do nothing if someone submits before JavaScript loads. The default
    // would put the message in the page address, and Chrome warns about mailto forms on HTTPS.
    <form method="dialog" onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 md:gap-5">
      <noscript>
        <p>
          This form needs JavaScript. Please{" "}
          <a href={`mailto:${email}`} className="text-primary underline underline-offset-4">
            send an email
          </a>{" "}
          instead.
        </p>
      </noscript>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <Field id="from_name" label="Name" error={errors.from_name?.message}>
          <input
            {...fieldProps("from_name")}
            autoComplete="name"
            {...register("from_name", { required: "Enter your name" })}
          />
        </Field>
        <Field id="from_email" label="Email" error={errors.from_email?.message}>
          <input
            {...fieldProps("from_email")}
            type="email"
            autoComplete="email"
            spellCheck={false}
            {...register("from_email", {
              required: "Enter your email address",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
          />
        </Field>
      </div>
      <Field id="subject" label="Subject" error={errors.subject?.message}>
        <input
          {...fieldProps("subject")}
          autoComplete="off"
          {...register("subject", { required: "Enter a subject" })}
        />
      </Field>
      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea
          {...fieldProps("message")}
          rows={5}
          {...register("message", {
            required: "Enter a message",
            minLength: { value: 12, message: "Write at least 12 characters" },
          })}
        />
      </Field>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`${buttonClass()} disabled:cursor-not-allowed disabled:opacity-60 sm:justify-self-start`}
      >
        {isSubmitting ? "Sending…" : "Send message"}
      </button>

      <div aria-live="polite" className="font-semibold">
        {status.type === "success" && (
          <p className="flex items-center gap-3 text-success">
            <span aria-hidden="true" className="light" />
            Message sent. I&apos;ll reply by email.
          </p>
        )}
        {status.type === "error" && (
          <p className="text-danger">
            The message could not be sent.{" "}
            <a href={status.mailto} className="text-text underline underline-offset-4">
              Send it by email instead
            </a>
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
