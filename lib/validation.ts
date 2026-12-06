export const MEMBERSHIP_OPTIONS = [
  "Monthly Membership ₹700",
  "Yearly Membership ₹8,200",
] as const;

export const PROGRAM_OPTIONS = [
  "Boxing Training",
  "Weight Training",
  "Personal Training",
  "Strength & Conditioning",
] as const;

export type MembershipOption = (typeof MEMBERSHIP_OPTIONS)[number];
export type ProgramOption = (typeof PROGRAM_OPTIONS)[number];

export interface InquiryPayload {
  fullName: string;
  phone: string;
  email?: string;
  membership: string;
  program: string;
  message?: string;
  consent: boolean;
  companyWebsite?: string; // Honeypot field
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  sanitized: {
    fullName: string;
    phone: string;
    email: string;
    membership: string;
    program: string;
    message: string;
    consent: boolean;
    honeypot: string;
  };
}

const PHONE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{9}$|^\+?[0-9\s()-]{8,18}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function cleanText(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function validateInquiry(input: Partial<InquiryPayload>): ValidationResult {
  const fullName = cleanText(input.fullName, 100);
  const phoneRaw = cleanText(input.phone, 24);
  const phoneDigits = phoneRaw.replace(/[^\d+]/g, "");
  const email = cleanText(input.email, 140);
  const membership = cleanText(input.membership, 80);
  const program = cleanText(input.program, 80);
  const message = cleanText(input.message, 1000);
  const consent = Boolean(input.consent);
  const honeypot = cleanText(input.companyWebsite, 120);

  const errors: Record<string, string> = {};

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!phoneRaw || !PHONE_REGEX.test(phoneRaw) || phoneDigits.replace(/\D/g, "").length < 10) {
    errors.phone = "Please enter a valid 10-digit mobile number.";
  }

  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address or leave it blank.";
  }

  if (!MEMBERSHIP_OPTIONS.includes(membership as MembershipOption)) {
    errors.membership = "Please select an official membership plan.";
  }

  if (!PROGRAM_OPTIONS.includes(program as ProgramOption)) {
    errors.program = "Please select a training program.";
  }

  if (!consent) {
    errors.consent =
      "Please confirm consent so Southpaw Fight Club can contact you regarding your enquiry.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      phone: phoneRaw,
      email,
      membership,
      program,
      message,
      consent,
      honeypot,
    },
  };
}
