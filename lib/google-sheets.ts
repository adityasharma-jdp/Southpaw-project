export interface LeadSubmissionPayload {
  fullName: string;
  phone: string;
  email: string;
  membership: string;
  program: string;
  message: string;
}

export interface GoogleSheetsResult {
  ok: boolean;
  inquiryId?: string;
  timestamp?: string;
  error?: string;
  statusCode?: number;
}

export async function submitLeadToGoogleSheets(
  lead: LeadSubmissionPayload
): Promise<GoogleSheetsResult> {
  const endpointUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();

  if (!endpointUrl) {
    return {
      ok: false,
      statusCode: 503,
      error:
        "Inquiry submission service is not configured yet. Please reach us directly on WhatsApp (+91 9424284503).",
    };
  }

  if (!endpointUrl.startsWith("https://")) {
    return {
      ok: false,
      statusCode: 500,
      error:
        "Invalid GOOGLE_APPS_SCRIPT_URL configuration. Expected an HTTPS Google Apps Script Web App URL.",
    };
  }

  const secretToken = process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(endpointUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...lead,
        ...(secretToken ? { secret: secretToken } : {}),
        source: "southpaw-fight-club-website",
      }),
      redirect: "follow",
      cache: "no-store",
      signal: controller.signal,
    });

    const rawText = await response.text();
    let parsed: {
      ok?: boolean;
      inquiryId?: string;
      timestamp?: string;
      error?: string;
    } | null = null;

    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    if (!response.ok || !parsed?.ok) {
      const isHtmlAuthPage =
        rawText.trimStart().startsWith("<") ||
        response.headers.get("content-type")?.includes("text/html");

      return {
        ok: false,
        statusCode: 502,
        error: isHtmlAuthPage
          ? "Google Apps Script returned an HTML page instead of JSON. Please ensure Web App access is set to 'Anyone' and re-deploy."
          : parsed?.error ||
            "Unable to confirm enquiry storage with Google Sheets. Please try again or contact us on WhatsApp.",
      };
    }

    return {
      ok: true,
      inquiryId: parsed.inquiryId,
      timestamp: parsed.timestamp,
      statusCode: 200,
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      statusCode: 504,
      error: isAbort
        ? "The inquiry service timed out. Please try again or reach us directly on WhatsApp."
        : "Failed to reach the inquiry service. Please try again or reach us directly on WhatsApp.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
