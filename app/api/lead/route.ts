import { NextRequest, NextResponse } from "next/server";
import { SITE } from "@/lib/data/site";
import { validateLeadInput } from "@/lib/validation";

const WINDOW_LIMIT = 5;
const WINDOW_DURATION_MS = 600_000;
const requestLog = new Map<string, number[]>();

function resolveIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const firstHop = xff.split(",")[0]?.trim();
    if (firstHop) return firstHop;
  }
  const real = req.headers.get("x-real-ip")?.trim();
  return real || "local";
}

function checkRateCap(ip: string, ts: number): { blocked: boolean; waitSec: number } {
  const cutoff = ts - WINDOW_DURATION_MS;
  const activeTimestamps = (requestLog.get(ip) || []).filter((t) => t > cutoff);

  if (activeTimestamps.length >= WINDOW_LIMIT) {
    const earliest = activeTimestamps[0] ?? ts;
    const waitSec = Math.max(1, Math.ceil((earliest + WINDOW_DURATION_MS - ts) / 1000));
    requestLog.set(ip, activeTimestamps);
    return { blocked: true, waitSec };
  }

  activeTimestamps.push(ts);
  requestLog.set(ip, activeTimestamps);
  return { blocked: false, waitSec: 0 };
}

function encodeEntity(val: string): string {
  return val
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type MailPayload = {
  recipient: string;
  sender: string;
  token: string;
  customer: string;
  mobile: string;
  serviceLabel: string;
  areaLabel: string;
  building: string;
};

async function dispatchResendMail(mail: MailPayload) {
  const mailSubject = `AMJ Survey Lead: ${mail.serviceLabel} — ${mail.areaLabel}`;
  const rows = [
    ["Customer", encodeEntity(mail.customer)],
    ["Phone", encodeEntity(mail.mobile)],
    ["Requirement", encodeEntity(mail.serviceLabel)],
    ["Area", encodeEntity(mail.areaLabel)],
    ["Building", encodeEntity(mail.building || "Not given")],
  ]
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${v}</td></tr>`)
    .join("");

  const markup = `<div><p><b>${encodeEntity(SITE.name)}</b> — Website Visit Inquiry</p><table border="1" cellpadding="6" cellspacing="0">${rows}</table></div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${mail.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: mail.sender,
      to: [mail.recipient],
      subject: mailSubject,
      html: markup,
    }),
  });

  if (!res.ok) {
    throw new Error(`Provider status ${res.status}`);
  }
}

export async function POST(req: NextRequest) {
  const clientIp = resolveIp(req);
  const cap = checkRateCap(clientIp, Date.now());
  if (cap.blocked) {
    return NextResponse.json(
      {
        ok: false,
        error: `Request limit reached. Reach ${SITE.proprietor} directly on ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay}.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(cap.waitSec) },
      }
    );
  }

  let parsedBody: { [key: string]: unknown };
  try {
    parsedBody = (await req.json()) as { [key: string]: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON body." },
      { status: 400 }
    );
  }

  const check = validateLeadInput(parsedBody);

  if (check.honeypotTriggered) {
    return NextResponse.json({ ok: true, status: "accepted" }, { status: 200 });
  }

  if (!check.valid || !check.data) {
    return NextResponse.json(
      {
        ok: false,
        error: check.error || "Check form fields.",
        fieldErrors: check.fieldErrors,
      },
      { status: 400 }
    );
  }

  const destination = (process.env.LEAD_TO_EMAIL || SITE.email).trim();
  const apiToken = (process.env.RESEND_API_KEY || "").trim();
  const senderHeader = (process.env.LEAD_FROM_EMAIL || `${SITE.name} <onboarding@resend.dev>`).trim();
  const prodEnv = process.env.NODE_ENV === "production";

  if (apiToken && destination) {
    try {
      await dispatchResendMail({
        recipient: destination,
        sender: senderHeader,
        token: apiToken,
        customer: check.data.name,
        mobile: check.data.phone,
        serviceLabel: check.data.serviceTitle,
        areaLabel: check.data.locality,
        building: check.data.apartment,
      });
      return NextResponse.json({ ok: true, delivered: true }, { status: 200 });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: `Delivery failed temporarily. Please call or WhatsApp ${SITE.phoneDisplay}.`,
        },
        { status: 502 }
      );
    }
  }

  if (!prodEnv) {
    console.info(
      `[AMJ Dev Lead] target=${destination || "none"} svc=${check.data.serviceSlug} area=${check.data.locality}`
    );
    return NextResponse.json({ ok: true, mode: "dev_log" }, { status: 200 });
  }

  return NextResponse.json(
    {
      ok: false,
      error: `Please call or WhatsApp us on ${SITE.phoneDisplay} (alt ${SITE.secondaryPhoneDisplay}).`,
    },
    { status: 503 }
  );
}
