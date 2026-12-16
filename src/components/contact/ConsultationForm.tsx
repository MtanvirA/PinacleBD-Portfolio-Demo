"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  INQUIRY_TYPE_OPTIONS,
  MARKETPLACE_OPTIONS,
  type InquiryTypeOption,
  type MarketplaceOption,
} from "@/content/contact";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  marketplace: MarketplaceOption;
  inquiryType: InquiryTypeOption;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface PreparedInquiry {
  subject: string;
  body: string;
  mailtoHref: string;
  fullText: string;
}

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 150;
const MAX_PHONE_LENGTH = 30;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 2000;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d()\s.-]{6,30}$/;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  marketplace: "Amazon FBA",
  inquiryType: "General consultation",
  message: "",
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.fullName = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Name must be at least 2 characters.";
  } else if (trimmedName.length > MAX_NAME_LENGTH) {
    errors.fullName = `Name cannot exceed ${MAX_NAME_LENGTH} characters.`;
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (trimmedEmail.length > MAX_EMAIL_LENGTH) {
    errors.email = `Email cannot exceed ${MAX_EMAIL_LENGTH} characters.`;
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address (for example, name@company.com).";
  }

  if (trimmedPhone && !PHONE_REGEX.test(trimmedPhone)) {
    errors.phone = "Please enter a valid phone number or leave this field blank.";
  }

  if (!MARKETPLACE_OPTIONS.includes(values.marketplace)) {
    errors.marketplace = "Please select a preferred marketplace.";
  }

  if (!INQUIRY_TYPE_OPTIONS.includes(values.inquiryType)) {
    errors.inquiryType = "Please select an inquiry type.";
  }

  if (!trimmedMessage) {
    errors.message = "Please describe your goals, capital range, or questions.";
  } else if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please provide at least ${MIN_MESSAGE_LENGTH} characters so we can prepare for your call.`;
  } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`;
  }

  return errors;
}

function buildPreparedInquiry(values: FormValues): PreparedInquiry {
  const name = values.fullName.trim();
  const email = values.email.trim();
  const phone = values.phone.trim() || "Not provided";
  const message = values.message.trim();

  const subject = `[Pinnacle BD Inquiry] ${values.inquiryType} — ${values.marketplace} (${name})`;
  const bodyLines = [
    "Hello Pinnacle BD team,",
    "",
    "I would like to request a consultation with the details below:",
    "",
    `Full Name: ${name}`,
    `Email Address: ${email}`,
    `Phone Number: ${phone}`,
    `Preferred Marketplace: ${values.marketplace}`,
    `Inquiry Type: ${values.inquiryType}`,
    "",
    "Message:",
    message,
  ];
  const body = bodyLines.join("\n");
  const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
  const fullText = `To: ${siteConfig.contact.email}\nSubject: ${subject}\n\n${body}`;

  return { subject, body, mailtoHref, fullText };
}

export function ConsultationForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<PreparedInquiry | null>(null);
  const [copiedState, setCopiedState] = useState<"idle" | "copied" | "error">("idle");
  const [isSubmittingGuard, setIsSubmittingGuard] = useState(false);
  const mailtoTriggerRef = useRef<HTMLAnchorElement | null>(null);

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (copiedState !== "idle") {
      setCopiedState("idle");
    }
  };

  const runValidation = (): PreparedInquiry | null => {
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return null;
    }
    const nextPrepared = buildPreparedInquiry(values);
    setPrepared(nextPrepared);
    return nextPrepared;
  };

  const handlePrepareSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmittingGuard) return;

    const nextPrepared = runValidation();
    if (!nextPrepared) return;

    setIsSubmittingGuard(true);
    setCopiedState("idle");

    // Trigger the visitor's default email client via a hidden anchor element
    // without disturbing the React state or navigating away in headless checks.
    window.setTimeout(() => {
      if (mailtoTriggerRef.current) {
        mailtoTriggerRef.current.href = nextPrepared.mailtoHref;
        mailtoTriggerRef.current.click();
      }
      setIsSubmittingGuard(false);
    }, 50);
  };

  const copyTextToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        setCopiedState("copied");
        return;
      }
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedState(ok ? "copied" : "error");
    } catch {
      setCopiedState("error");
    }
  };

  const handleCopyInquiryClick = async () => {
    const targetPrepared = prepared ?? runValidation();
    if (!targetPrepared) return;
    await copyTextToClipboard(targetPrepared.fullText);
  };

  const inputBaseClass =
    "w-full rounded-[var(--radius-sm)] border bg-[var(--bg-main)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-forest)]";

  return (
    <div
      id="consultation-form"
      data-cursor-effect="off"
      className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8 lg:p-10"
    >
      <div className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-orange)]">
          Consultation Intake
        </p>
        <h2
          className="type-card text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Prepare your consultation inquiry
        </h2>
        <p className="text-sm leading-relaxed text-[var(--text-muted)]">
          Fill in the details below and choose <strong>Prepare inquiry</strong>{" "}
          to open your email app addressed to{" "}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="font-medium text-[var(--color-forest)] underline underline-offset-4 hover:text-[var(--color-orange)]"
          >
            {siteConfig.contact.email}
          </a>
          , or copy the formatted inquiry text directly.
        </p>
      </div>

      <form onSubmit={handlePrepareSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-full-name"
              className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
            >
              Full name <span className="text-[var(--color-orange)]">*</span>
            </label>
            <input
              id="contact-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              maxLength={MAX_NAME_LENGTH}
              value={values.fullName}
              onChange={(e) => handleFieldChange("fullName", e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "error-full-name" : undefined}
              placeholder="Your full name"
              className={cn(
                inputBaseClass,
                errors.fullName
                  ? "border-[var(--color-orange)]"
                  : "border-[var(--border-subtle)]",
              )}
            />
            {errors.fullName ? (
              <p
                id="error-full-name"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[var(--color-orange)]"
              >
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
            >
              Email address <span className="text-[var(--color-orange)]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={MAX_EMAIL_LENGTH}
              value={values.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "error-email" : undefined}
              placeholder="you@company.com"
              className={cn(
                inputBaseClass,
                errors.email
                  ? "border-[var(--color-orange)]"
                  : "border-[var(--border-subtle)]",
              )}
            />
            {errors.email ? (
              <p
                id="error-email"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[var(--color-orange)]"
              >
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
            >
              Phone number{" "}
              <span className="font-normal text-[var(--text-muted)]">
                (optional)
              </span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={MAX_PHONE_LENGTH}
              value={values.phone}
              onChange={(e) => handleFieldChange("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
              placeholder="+1 555 000 0000"
              className={cn(
                inputBaseClass,
                errors.phone
                  ? "border-[var(--color-orange)]"
                  : "border-[var(--border-subtle)]",
              )}
            />
            {errors.phone ? (
              <p
                id="error-phone"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[var(--color-orange)]"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-marketplace"
              className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
            >
              Preferred marketplace{" "}
              <span className="text-[var(--color-orange)]">*</span>
            </label>
            <select
              id="contact-marketplace"
              name="marketplace"
              value={values.marketplace}
              onChange={(e) =>
                handleFieldChange(
                  "marketplace",
                  e.target.value as MarketplaceOption,
                )
              }
              aria-invalid={Boolean(errors.marketplace)}
              aria-describedby={
                errors.marketplace ? "error-marketplace" : undefined
              }
              className={cn(
                inputBaseClass,
                errors.marketplace
                  ? "border-[var(--color-orange)]"
                  : "border-[var(--border-subtle)]",
              )}
            >
              {MARKETPLACE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.marketplace ? (
              <p
                id="error-marketplace"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[var(--color-orange)]"
              >
                {errors.marketplace}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-inquiry-type"
            className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
          >
            Type of inquiry <span className="text-[var(--color-orange)]">*</span>
          </label>
          <select
            id="contact-inquiry-type"
            name="inquiryType"
            value={values.inquiryType}
            onChange={(e) =>
              handleFieldChange(
                "inquiryType",
                e.target.value as InquiryTypeOption,
              )
            }
            aria-invalid={Boolean(errors.inquiryType)}
            aria-describedby={
              errors.inquiryType ? "error-inquiry-type" : undefined
            }
            className={cn(
              inputBaseClass,
              errors.inquiryType
                ? "border-[var(--color-orange)]"
                : "border-[var(--border-subtle)]",
            )}
          >
            {INQUIRY_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.inquiryType ? (
            <p
              id="error-inquiry-type"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[var(--color-orange)]"
            >
              {errors.inquiryType}
            </p>
          ) : null}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-[var(--text-primary)]"
            >
              Message <span className="text-[var(--color-orange)]">*</span>
            </label>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {values.message.length}/{MAX_MESSAGE_LENGTH}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={MAX_MESSAGE_LENGTH}
            value={values.message}
            onChange={(e) => handleFieldChange("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "error-message" : undefined}
            placeholder="Share your target marketplace, whether you are starting fresh or bringing an existing store, and any questions for the consultation."
            className={cn(
              inputBaseClass,
              "min-h-[132px] resize-y",
              errors.message
                ? "border-[var(--color-orange)]"
                : "border-[var(--border-subtle)]",
            )}
          />
          {errors.message ? (
            <p
              id="error-message"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[var(--color-orange)]"
            >
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            type="submit"
            size="lg"
            withArrow
            disabled={isSubmittingGuard}
          >
            {isSubmittingGuard ? "Preparing inquiry..." : "Prepare inquiry"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={handleCopyInquiryClick}
          >
            Copy inquiry
          </Button>
        </div>

        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          This website does not transmit or store form entries in a database.
          Your inquiry is formatted locally so you can review and send it from
          your own email client.
        </p>

        {/* Hidden anchor used to hand off mailto: cleanly */}
        <a
          ref={mailtoTriggerRef}
          href={`mailto:${siteConfig.contact.email}`}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
        >
          Open email client
        </a>
      </form>

      {prepared ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 space-y-4 rounded-[var(--radius-md)] border border-[var(--color-forest)] bg-[var(--bg-main)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-forest)]">
                Email Handoff Ready
              </p>
              <h3
                className="mt-1 text-base font-semibold text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Your email application has been prompted to open.
              </h3>
            </div>
            <span className="rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--color-forest)]">
              Not sent automatically
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            Please review the pre-filled message in your email client and click
            send to deliver it to{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-[var(--color-forest)] underline underline-offset-4"
            >
              {siteConfig.contact.email}
            </a>
            . If your email app did not open, copy the prepared inquiry below and
            send it manually.
          </p>

          <pre className="max-h-48 overflow-auto rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[var(--text-primary)]">
            {prepared.fullText}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => copyTextToClipboard(prepared.fullText)}
            >
              {copiedState === "copied"
                ? "Copied to clipboard"
                : "Copy inquiry text"}
            </Button>
            <a
              href={prepared.mailtoHref}
              className="text-sm font-semibold text-[var(--color-forest)] underline underline-offset-4 hover:text-[var(--color-orange)]"
            >
              Open email app again -&gt;
            </a>
            {copiedState === "copied" ? (
              <span className="font-mono text-xs text-[var(--color-forest)]">
                Inquiry text copied.
              </span>
            ) : null}
            {copiedState === "error" ? (
              <span className="font-mono text-xs text-[var(--color-orange)]">
                Clipboard access unavailable; select and copy the text above.
              </span>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
