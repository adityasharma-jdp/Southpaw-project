import { NextRequest, NextResponse } from "next/server";
import { submitLeadToGoogleSheets } from "@/lib/google-sheets";
import { validateInquiry, type InquiryPayload } from "@/lib/validation";

interface RateLimitEntry {
  count: number;
  windowStart: number;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRateMap = new Map<string, RateLimitEntry>();
const recentSubmissions = new Map<string, number>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRateMap.get(ip);

  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    ipRateMap.set(ip, { count: 1, windowStart: now });
    return false;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  entry.count += 1;
  return false;
}

function isDuplicateSubmission(phone: string, membership: string, program: string): boolean {
  const now = Date.now();
  const key = `${phone.replace(/\D/g, "")}|${membership}|${program}`;
  const lastAt = recentSubmissions.get(key);
  if (lastAt && now - lastAt < 2 * 60 * 1000) {
    return true;
  }
  return false;
}

function markSubmission(phone: string, membership: string, program: string): void {
  const key = `${phone.replace(/\D/g, "")}|${membership}|${program}`;
  recentSubmissions.set(key, Date.now());
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiry attempts. Please wait a few minutes or message us directly on WhatsApp.",
      },
      { status: 429 }
    );
  }

  let body: Partial<InquiryPayload>;
  try {
    body = (await request.json()) as Partial<InquiryPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validateInquiry(body);

  // Honeypot anti-spam check: do not forward automated bot submissions
  if (validation.sanitized.honeypot) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields.",
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const { fullName, phone, email, membership, program, message } =
    validation.sanitized;

  if (isDuplicateSubmission(phone, membership, program)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "A matching enquiry was just submitted. Please wait a moment before sending again.",
      },
      { status: 409 }
    );
  }

  const result = await submitLeadToGoogleSheets({
    fullName,
    phone,
    email,
    membership,
    program,
    message,
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          result.error ||
          "Unable to save your enquiry right now. Please contact us on WhatsApp.",
      },
      { status: result.statusCode || 502 }
    );
  }

  markSubmission(phone, membership, program);

  return NextResponse.json(
    {
      ok: true,
      inquiryId: result.inquiryId,
      timestamp: result.timestamp,
    },
    { status: 200 }
  );
}
