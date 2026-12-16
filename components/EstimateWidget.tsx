"use client";
import { useState } from "react";
import { SERVICES, LOCATIONS } from "@/lib/constants";
import { buildWhatsAppUrl, SITE } from "@/lib/data/site";
import {
  PRICING_CONFIRMED,
  ESTIMATE_DISCLAIMER,
  calculateEstimateRange,
} from "@/lib/data/pricing";
import { OFFER, isOfferActive, getOfferEndDateDisplay } from "@/lib/data/offers";
import { OTHER_LOCALITY_OPTION } from "@/lib/validation";

export default function EstimateWidget() {
  const [chosenServiceSlug, setChosenServiceSlug] = useState(SERVICES[0].slug as string);
  const [chosenLocality, setChosenLocality] = useState(LOCATIONS[0].area as string);
  const [balconyNote, setBalconyNote] = useState("");
  const [sqftValue, setSqftValue] = useState(100);

  const promoActive = isOfferActive();
  const promoEnds = getOfferEndDateDisplay();
  const activeSvc = SERVICES.find((entry) => entry.slug === chosenServiceSlug) ?? SERVICES[0];

  const rangeOut = PRICING_CONFIRMED
    ? calculateEstimateRange(chosenServiceSlug, sqftValue, promoActive ? OFFER.discountPercent : 0)
    : null;

  const waBody = [
    `Hi ${SITE.name}, please share an estimate in ${SITE.city}.`,
    `Option: ${activeSvc.title}`,
    `Neighborhood: ${chosenLocality}`,
    balconyNote.trim() ? `Notes: ${balconyNote.trim()}` : null,
    PRICING_CONFIRMED && rangeOut ? `Area: ${sqftValue} sq.ft` : null,
    promoActive ? `Promo: ${OFFER.title} (${OFFER.subtitle})` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#0B4F6C]/15 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
          Quick WhatsApp Estimate
        </span>
        <span className="text-xs font-semibold text-[#4B5563]">
          Free measurement before booking
        </span>
      </div>

      <div>
        <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-1.5 tracking-tight">
          Pick Your Service &amp; Neighborhood
        </h2>
        <p className="text-sm text-[#4B5563]">
          Select what needs netting or cable grills in {SITE.serviceRegion} to open a pre-filled WhatsApp quote request or call {SITE.proprietor}.
        </p>
      </div>

      {promoActive ? (
        <div className="p-4 rounded-2xl bg-[#E8F3F6] border border-[#0B4F6C]/20">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-[#F26B5B] text-[#1F2933] text-xs font-extrabold">
              {OFFER.title}
            </span>
            <span className="text-sm font-bold text-[#1F2933]">
              {OFFER.subtitle}
              {promoEnds ? ` (until ${promoEnds})` : ""}
            </span>
          </div>
          <p className="text-xs text-[#4B5563]">{OFFER.terms}</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="estimate-service"
            className="block text-xs font-bold uppercase tracking-wide text-[#1F2933] mb-1.5"
          >
            Protection System
          </label>
          <select
            id="estimate-service"
            value={chosenServiceSlug}
            onChange={(ev) => setChosenServiceSlug(ev.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#0B4F6C] transition-all text-sm"
          >
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.slug}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="estimate-area"
            className="block text-xs font-bold uppercase tracking-wide text-[#1F2933] mb-1.5"
          >
            Locality in {SITE.city}
          </label>
          <select
            id="estimate-area"
            value={chosenLocality}
            onChange={(ev) => setChosenLocality(ev.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#0B4F6C] transition-all text-sm"
          >
            {LOCATIONS.map((zone) => (
              <option key={zone.slug} value={zone.area}>
                {zone.area}
              </option>
            ))}
            <option value={OTHER_LOCALITY_OPTION}>{OTHER_LOCALITY_OPTION}</option>
          </select>
        </div>
      </div>

      {!PRICING_CONFIRMED ? (
        <div>
          <label
            htmlFor="estimate-note"
            className="block text-xs font-bold uppercase tracking-wide text-[#1F2933] mb-1.5"
          >
            Optional Opening Notes
          </label>
          <input
            id="estimate-note"
            type="text"
            value={balconyNote}
            onChange={(ev) => setBalconyNote(ev.target.value)}
            placeholder="e.g. 1 main balcony + 2 bedroom windows"
            maxLength={140}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1F2933] placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#0B4F6C] text-sm"
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label
              htmlFor="estimate-sqft"
              className="block text-xs font-bold uppercase tracking-wide text-[#1F2933] mb-1.5"
            >
              Opening Area (sq.ft)
            </label>
            <input
              id="estimate-sqft"
              type="number"
              min={10}
              max={10000}
              value={sqftValue}
              onChange={(ev) => setSqftValue(Math.max(10, Number(ev.target.value) || 10))}
              className="w-full sm:w-48 px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#0B4F6C] text-sm"
            />
          </div>

          {rangeOut ? (
            <div className="bg-[#FAFAFA] rounded-2xl p-4 border border-gray-200 space-y-2">
              <p className="text-sm font-bold text-[#1F2933]">
                Indicative Total: ₹{rangeOut.baseMin.toLocaleString("en-IN")} – ₹
                {rangeOut.baseMax.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-[#4B5563]">{ESTIMATE_DISCLAIMER}</p>
            </div>
          ) : null}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <a
          href={buildWhatsAppUrl(waBody)}
          target="_blank"
          rel="noopener noreferrer"
          data-track-service={activeSvc.slug}
          data-track-locality={chosenLocality}
          data-track-source="estimate_widget"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-extrabold rounded-xl shadow-sm transition-all text-sm sm:text-base"
        >
          Message on WhatsApp
        </a>

        <a
          href={SITE.phoneHref}
          data-track-service={activeSvc.slug}
          data-track-locality={chosenLocality}
          data-track-source="estimate_widget"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0B4F6C] hover:bg-[#07384D] text-white font-bold rounded-xl shadow-sm transition-all text-sm sm:text-base"
        >
          Dial {SITE.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
