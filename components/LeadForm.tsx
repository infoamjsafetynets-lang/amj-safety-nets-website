"use client";
import { useState, FormEvent } from "react";
import { SERVICES } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { OFFER, isOfferActive, getOfferEndDateDisplay } from "@/lib/data/offers";
import { trackFormSubmit } from "@/lib/tracking";
import {
  ALLOWED_LOCALITIES,
  INDIA_MOBILE_REGEX,
  validateLeadInput,
  type LeadFieldKey,
} from "@/lib/validation";

type InquiryFormProps = {
  defaultService?: string;
  defaultLocality?: string;
};

export default function LeadForm({ defaultService = "", defaultLocality = "" }: InquiryFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [mobileNum, setMobileNum] = useState("");
  const [chosenService, setChosenService] = useState(defaultService);
  const [chosenArea, setChosenArea] = useState(defaultLocality);
  const [buildingName, setBuildingName] = useState("");
  const [trapField, setTrapField] = useState("");

  const [inputErrors, setInputErrors] = useState<{ [K in LeadFieldKey]?: string }>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const promoOn = isOfferActive();
  const promoDate = getOfferEndDateDisplay();

  if (!SITE.email || SITE.email.trim().length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-[#E8F3F6] border border-[#0B4F6C]/20 space-y-4">
        <h3 className="font-heading text-xl font-extrabold text-[#1F2933]">
          Reach Us Directly by Phone or WhatsApp
        </h3>
        <p className="text-sm text-[#1F2933]">
          Speak with {SITE.proprietor} directly to schedule an opening measurement and compare sample nets or SS316 wires.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={SITE.phoneHref}
            data-track-source="lead_fallback"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#0B4F6C] text-white font-bold text-sm"
          >
            Dial {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-track-source="lead_fallback"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#25D366] text-[#141920] font-bold text-sm"
          >
            WhatsApp {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    );
  }

  async function onSubmitInquiry(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (busy) return;

    setApiError(null);

    const check = validateLeadInput({
      name: customerName,
      phone: mobileNum,
      service: chosenService,
      locality: chosenArea,
      apartment: buildingName,
      website: trapField,
    });

    if (!check.valid) {
      setInputErrors(check.fieldErrors);
      return;
    }

    setInputErrors({});
    setBusy(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: customerName.trim(),
          phone: mobileNum.trim(),
          service: chosenService,
          locality: chosenArea,
          apartment: buildingName.trim(),
          website: trapField,
        }),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: { [K in LeadFieldKey]?: string };
      };

      if (!res.ok || !json.ok) {
        if (json.fieldErrors) setInputErrors(json.fieldErrors);
        setApiError(
          json.error ||
            `Please call or WhatsApp ${SITE.phoneDisplay} directly to confirm your slot.`
        );
        return;
      }

      setDone(true);
      trackFormSubmit({
        page: typeof window !== "undefined" ? window.location.pathname : "/contact",
        service: check.data?.serviceSlug || chosenService,
        locality: check.data?.locality || chosenArea,
      });
    } catch {
      setApiError(
        `Connection error. Please call or WhatsApp ${SITE.phoneDisplay} directly.`
      );
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="p-6 rounded-2xl bg-[#E8F3F6] border border-[#0B4F6C]/25 space-y-3">
        <span className="inline-block px-3 py-1 rounded-full bg-[#0B4F6C] text-white text-xs font-bold uppercase tracking-wider">
          Inquiry Logged
        </span>
        <h3 className="font-heading text-xl font-extrabold text-[#1F2933]">
          Thanks, {customerName.trim()}
        </h3>
        <p className="text-sm text-[#1F2933] leading-relaxed">
          We received your measurement inquiry for <strong>{chosenArea}</strong>. {SITE.proprietor} or our team will follow up on{" "}
          <strong>+91 {mobileNum.trim()}</strong>, or you can dial{" "}
          <a href={SITE.phoneHref} className="text-[#0B4F6C] font-bold underline">
            {SITE.phoneDisplay}
          </a>{" "}
          /{" "}
          <a href={SITE.secondaryPhoneHref} className="text-[#0B4F6C] font-bold underline">
            {SITE.secondaryPhoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setBuildingName("");
          }}
          className="text-xs font-bold text-[#0B4F6C] underline cursor-pointer"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {promoOn ? (
        <div className="p-4 rounded-2xl bg-[#E8F3F6] border border-[#0B4F6C]/20">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-[#F26B5B] text-[#1F2933] text-xs font-extrabold">
              {OFFER.title}
            </span>
            <span className="text-sm font-bold text-[#1F2933]">
              {OFFER.subtitle}
              {promoDate ? ` (until ${promoDate})` : ""}
            </span>
          </div>
          <p className="text-xs text-[#4B5563]">{OFFER.terms}</p>
        </div>
      ) : null}

      <form onSubmit={onSubmitInquiry} noValidate className="space-y-4">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="lead-website">Leave empty</label>
          <input
            id="lead-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={trapField}
            onChange={(ev) => setTrapField(ev.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="lead-name" className="block text-xs font-bold uppercase tracking-wide text-[#1F2933] mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              id="lead-name"
              name="name"
              required
              minLength={2}
              maxLength={100}
              value={customerName}
              onChange={(ev) => setCustomerName(ev.target.value)}
              placeholder="Enter full name"
              aria-invalid={Boolean(inputErrors.name)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1F2933] placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#0B4F6C] text-sm"
            />
            {inputErrors.name ? (
              <p className="mt-1 text-xs font-semibold text-red-700">{inputErrors.name}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="lead-phone" className="block text-xs font-bold uppercase tracking-wide text-[#1F2933] mb-1.5">
              Mobile Number *
            </label>
            <input
              type="tel"
              id="lead-phone"
              name="phone"
              required
              inputMode="numeric"
              maxLength={10}
              pattern={INDIA_MOBILE_REGEX.source}
              value={mobileNum}
              onChange={(ev) => setMobileNum(ev.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder="10-digit mobile"
              aria-invalid={Boolean(inputErrors.phone)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1F2933] placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#0B4F6C] text-sm"
            />
            {inputErrors.phone ? (
              <p className="mt-1 text-xs font-semibold text-red-700">{inputErrors.phone}</p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="lead-service" className="block text-xs font-bold uppercase tracking-wide text-[#1F2933] mb-1.5">
              Required Option *
            </label>
            <select
              id="lead-service"
              name="service"
              required
              value={chosenService}
              onChange={(ev) => setChosenService(ev.target.value)}
              aria-invalid={Boolean(inputErrors.service)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#0B4F6C] text-sm"
            >
              <option value="">Select requirement</option>
              {SERVICES.map((svc) => (
                <option key={svc.slug} value={svc.slug}>
                  {svc.title}
                </option>
              ))}
            </select>
            {inputErrors.service ? (
              <p className="mt-1 text-xs font-semibold text-red-700">{inputErrors.service}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="lead-locality" className="block text-xs font-bold uppercase tracking-wide text-[#1F2933] mb-1.5">
              Neighborhood *
            </label>
            <select
              id="lead-locality"
              name="locality"
              required
              value={chosenArea}
              onChange={(ev) => setChosenArea(ev.target.value)}
              aria-invalid={Boolean(inputErrors.locality)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#0B4F6C] text-sm"
            >
              <option value="">Select area</option>
              {ALLOWED_LOCALITIES.map((entry) => (
                <option key={entry} value={entry}>
                  {entry}
                </option>
              ))}
            </select>
            {inputErrors.locality ? (
              <p className="mt-1 text-xs font-semibold text-red-700">{inputErrors.locality}</p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="lead-apartment" className="block text-xs font-bold uppercase tracking-wide text-[#1F2933] mb-1.5">
            Building / Street (Optional)
          </label>
          <input
            type="text"
            id="lead-apartment"
            name="apartment"
            maxLength={120}
            value={buildingName}
            onChange={(ev) => setBuildingName(ev.target.value)}
            placeholder="Optional apartment or street name"
            aria-invalid={Boolean(inputErrors.apartment)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1F2933] placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#0B4F6C] text-sm"
          />
          {inputErrors.apartment ? (
            <p className="mt-1 text-xs font-semibold text-red-700">{inputErrors.apartment}</p>
          ) : null}
        </div>

        {apiError ? (
          <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-900 space-y-2.5">
            <p className="font-bold">Please call or WhatsApp us</p>
            <p>{apiError}</p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={SITE.phoneHref}
                data-track-source="lead_error"
                className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#0B4F6C] text-white font-bold text-xs"
              >
                Call {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-track-source="lead_error"
                className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#25D366] text-[#141920] font-bold text-xs"
              >
                WhatsApp {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="w-full py-3.5 px-6 bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold text-base rounded-xl transition-transform shadow-sm hover:scale-[1.01] disabled:opacity-60 cursor-pointer"
        >
          {busy ? "Sending..." : "Book Free Visit"}
        </button>
      </form>
    </div>
  );
}
