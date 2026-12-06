"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import {
  MEMBERSHIP_OPTIONS,
  PROGRAM_OPTIONS,
  validateInquiry,
  type MembershipOption,
  type ProgramOption,
} from "@/lib/validation";

interface InquiryFormProps {
  membership: MembershipOption;
  onMembershipChange: (membership: MembershipOption) => void;
  program: ProgramOption;
  onProgramChange: (program: ProgramOption) => void;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

export function InquiryForm({
  membership,
  onMembershipChange,
  program,
  onProgramChange,
}: InquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState(""); // Honeypot

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [submittedInquiryId, setSubmittedInquiryId] = useState<string | null>(
    null
  );

  const lastSubmitSignatureRef = useRef<string>("");
  const inFlightRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inFlightRef.current) return;

    const payload = {
      fullName,
      phone,
      email,
      membership,
      program,
      message,
      consent,
      companyWebsite,
    };

    const validation = validateInquiry(payload);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before submitting.");
      return;
    }

    const signature = `${validation.sanitized.phone}|${validation.sanitized.membership}|${validation.sanitized.program}`;
    if (
      lastSubmitSignatureRef.current === signature &&
      status === "success"
    ) {
      setFeedback(
        "Your enquiry with these details has already been submitted."
      );
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setFeedback("");
    inFlightRef.current = true;

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        errors?: Record<string, string>;
        inquiryId?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        if (data?.errors) {
          setFieldErrors(data.errors);
        }
        setStatus("error");
        setFeedback(
          data?.error ||
            "Unable to submit your enquiry right now. Please try again or reach us directly on WhatsApp."
        );
        return;
      }

      lastSubmitSignatureRef.current = signature;
      setSubmittedInquiryId(data.inquiryId || null);
      setStatus("success");
      setFeedback(
        "Thank you. Your enquiry has been recorded by Southpaw Fight Club. Our team will contact you shortly."
      );
      setFullName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting your enquiry. Please check your connection or message us on WhatsApp."
      );
    } finally {
      inFlightRef.current = false;
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Southpaw Fight Club Membership and Training Inquiry Form"
      className="border border-[#292929] bg-[#171717] p-7 sm:p-10"
    >
      <div className="border-b border-[#292929] pb-6">
        <span className="font-alt text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FF2020]">
          DIRECT ENQUIRY
        </span>
        <h3 className="mt-2 font-display text-3xl tracking-[0.04em] text-white sm:text-4xl">
          START YOUR TRAINING
        </h3>
        <p className="mt-2 font-sans text-sm text-[#A0A0A0]">
          Submit your details below and Southpaw Fight Club will connect with
          you regarding memberships or training sessions.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="inquiry-fullName"
            className="block font-alt text-xs font-semibold uppercase tracking-[0.18em] text-white"
          >
            Full Name <span className="text-[#FF2020]">*</span>
          </label>
          <input
            id="inquiry-fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (fieldErrors.fullName) {
                setFieldErrors((prev) => ({ ...prev, fullName: "" }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "error-fullName" : undefined
            }
            className="mt-2 w-full border border-[#292929] bg-[#080808] px-4 py-3.5 font-sans text-sm text-white placeholder-[#A0A0A0]/50 transition-colors focus:border-[#FF2020] focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p
              id="error-fullName"
              role="alert"
              className="mt-1.5 text-xs text-[#FF2020]"
            >
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="inquiry-phone"
            className="block font-alt text-xs font-semibold uppercase tracking-[0.18em] text-white"
          >
            Phone Number <span className="text-[#FF2020]">*</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldErrors.phone) {
                setFieldErrors((prev) => ({ ...prev, phone: "" }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "error-phone" : undefined}
            className="mt-2 w-full border border-[#292929] bg-[#080808] px-4 py-3.5 font-sans text-sm text-white placeholder-[#A0A0A0]/50 transition-colors focus:border-[#FF2020] focus:outline-none"
          />
          {fieldErrors.phone && (
            <p
              id="error-phone"
              role="alert"
              className="mt-1.5 text-xs text-[#FF2020]"
            >
              {fieldErrors.phone}
            </p>
          )}
        </div>

        {/* Email Address (Optional) */}
        <div>
          <label
            htmlFor="inquiry-email"
            className="block font-alt text-xs font-semibold uppercase tracking-[0.18em] text-white"
          >
            Email Address{" "}
            <span className="font-normal text-[#A0A0A0]">(Optional)</span>
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: "" }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "error-email" : undefined}
            className="mt-2 w-full border border-[#292929] bg-[#080808] px-4 py-3.5 font-sans text-sm text-white placeholder-[#A0A0A0]/50 transition-colors focus:border-[#FF2020] focus:outline-none"
          />
          {fieldErrors.email && (
            <p
              id="error-email"
              role="alert"
              className="mt-1.5 text-xs text-[#FF2020]"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Interested Membership */}
        <div>
          <label
            htmlFor="inquiry-membership"
            className="block font-alt text-xs font-semibold uppercase tracking-[0.18em] text-white"
          >
            Interested Membership <span className="text-[#FF2020]">*</span>
          </label>
          <select
            id="inquiry-membership"
            name="membership"
            required
            value={membership}
            onChange={(e) =>
              onMembershipChange(e.target.value as MembershipOption)
            }
            aria-invalid={Boolean(fieldErrors.membership)}
            className="mt-2 w-full border border-[#292929] bg-[#080808] px-4 py-3.5 font-sans text-sm text-white transition-colors focus:border-[#FF2020] focus:outline-none"
          >
            {MEMBERSHIP_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#080808] text-white">
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.membership && (
            <p role="alert" className="mt-1.5 text-xs text-[#FF2020]">
              {fieldErrors.membership}
            </p>
          )}
        </div>

        {/* Interested Training Program */}
        <div>
          <label
            htmlFor="inquiry-program"
            className="block font-alt text-xs font-semibold uppercase tracking-[0.18em] text-white"
          >
            Interested Training Program{" "}
            <span className="text-[#FF2020]">*</span>
          </label>
          <select
            id="inquiry-program"
            name="program"
            required
            value={program}
            onChange={(e) => onProgramChange(e.target.value as ProgramOption)}
            aria-invalid={Boolean(fieldErrors.program)}
            className="mt-2 w-full border border-[#292929] bg-[#080808] px-4 py-3.5 font-sans text-sm text-white transition-colors focus:border-[#FF2020] focus:outline-none"
          >
            {PROGRAM_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#080808] text-white">
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.program && (
            <p role="alert" className="mt-1.5 text-xs text-[#FF2020]">
              {fieldErrors.program}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="inquiry-message"
            className="block font-alt text-xs font-semibold uppercase tracking-[0.18em] text-white"
          >
            Message
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            rows={4}
            placeholder="Share your fitness goals or any questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 w-full resize-none border border-[#292929] bg-[#080808] px-4 py-3.5 font-sans text-sm text-white placeholder-[#A0A0A0]/50 transition-colors focus:border-[#FF2020] focus:outline-none"
          />
        </div>

        {/* Consent Checkbox */}
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              id="inquiry-consent"
              name="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (fieldErrors.consent) {
                  setFieldErrors((prev) => ({ ...prev, consent: "" }));
                }
              }}
              aria-invalid={Boolean(fieldErrors.consent)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#FF2020]"
            />
            <span className="font-sans text-xs leading-relaxed text-[#A0A0A0]">
              I consent to Southpaw Fight Club contacting me by phone or
              WhatsApp regarding my membership and training enquiry.{" "}
              <span className="text-[#FF2020]">*</span>
            </span>
          </label>
          {fieldErrors.consent && (
            <p role="alert" className="mt-1.5 text-xs text-[#FF2020]">
              {fieldErrors.consent}
            </p>
          )}
        </div>
      </div>

      {/* Status Feedback */}
      {status === "success" && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div>
            <p className="font-medium">{feedback}</p>
            {submittedInquiryId && (
              <p className="mt-1 font-alt text-xs uppercase tracking-[0.15em] text-emerald-300/80">
                Reference ID: {submittedInquiryId}
              </p>
            )}
          </div>
        </div>
      )}

      {status === "error" && feedback && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-[#FF2020]/50 bg-[#FF2020]/10 p-4 text-sm text-white"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF2020]" />
          <p>{feedback}</p>
        </div>
      )}

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={status === "submitting"}
        whileHover={status === "submitting" ? undefined : { scale: 1.01 }}
        whileTap={status === "submitting" ? undefined : { scale: 0.99 }}
        className="mt-7 flex w-full items-center justify-center gap-3 bg-[#FF2020] px-6 py-4 font-heading text-sm font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#E60019] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            SUBMITTING ENQUIRY...
          </>
        ) : (
          <>
            SUBMIT ENQUIRY
            <Send className="h-4 w-4" />
          </>
        )}
      </motion.button>
    </form>
  );
}
