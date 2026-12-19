import React from "react";
<<<<<<< HEAD
=======
import { getPricingMarket } from "../pricing.server";
import { formatPackagePrice, pricingCurrency, websitePackagesForMarket } from "../pricing";
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import {
  CTA,
  SUPPORT_TERM,
<<<<<<< HEAD
  WEBSITE_PACKAGES,
  WEBSITE_STARTING_PRICE,
=======
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
  revisionLabel,
} from "../siteContent";
import { contactHref } from "../lead";

/**
 * The three website packages for the visitor’s pricing market.
 * `detailed` (the pricing page) lists every inclusion; the summary version
 * shows the audience, scope and starting price.
 */
export default function PackageCards({
  detailed = false,
  only,
}: {
  detailed?: boolean;
  /** Show a single package by slug, e.g. on a service page. */
  only?: string;
}) {
<<<<<<< HEAD
  const packages = only
    ? WEBSITE_PACKAGES.filter((pkg) => pkg.slug === only)
    : WEBSITE_PACKAGES;
=======
  const market = await getPricingMarket();
  const available = websitePackagesForMarket(market);
  const packages = only ? available.filter((pkg) => pkg.slug === only) : available;
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
  return (
    <div
      className={`grid items-stretch gap-5 ${packages.length > 1 ? "lg:grid-cols-3" : "max-w-xl"}`}
    >
      {packages.map((pkg) => {
        const dark = pkg.highlight && packages.length > 1;
        const muted = dark ? "text-white/70" : "text-graphite";
        const rule = dark ? "border-white/20" : "border-ink/15";
        return (
          <article
            key={pkg.slug}
            className={`flex flex-col rounded-[20px] border p-6 sm:p-8 ${dark ? "border-deep bg-deep text-paper" : "border-ink/15 bg-white"}`}
          >
            <h3 className="font-display text-[26px] leading-tight">
              {pkg.name}
            </h3>
            <p className={`mt-3 text-[15px] leading-relaxed ${muted}`}>
              {pkg.audience}
            </p>
            <p className="mt-6">
              <span className={`text-sm ${muted}`}>From </span>
              <span className="font-display text-[2.6rem] leading-none tracking-[-0.04em]">
                {WEBSITE_STARTING_PRICE}
              </span>
            </p>
            <p className={`mt-4 border-t pt-4 text-sm leading-relaxed ${rule}`}>
              {pkg.scope}
            </p>
            {detailed && (
              <>
                <ul className="mt-5 space-y-3 text-sm">
                  {[
                    ...pkg.includes,
                    revisionLabel(pkg),
                    SUPPORT_TERM,
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        className={`mt-0.5 size-4 shrink-0 ${dark ? "text-marker" : "text-brand-blue"}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className={`mt-5 text-sm leading-relaxed ${muted}`}>
                  <span className={dark ? "text-white" : "text-ink"}>
                    What raises the quote:{" "}
                  </span>
                  {pkg.quoteDrivers}
                </p>
              </>
            )}
            {!detailed && (
              <p className={`mt-3 text-sm ${muted}`}>
                {revisionLabel(pkg)}. {SUPPORT_TERM}.
              </p>
            )}
            <div className="mt-auto pt-7">
              <Link
                href={contactHref({ package: pkg.slug })}
                className={`btn w-full ${dark ? "btn-accent" : "btn-ink"}`}
              >
                {CTA.primary}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        );
      })}
      {market === "india" && !only && (
        <article className="flex flex-col gap-5 rounded-[20px] border border-ink/15 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:col-span-3">
          <div>
            <h3 className="font-display text-[26px] leading-tight">Custom Project</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite">
              For larger sites, online stores, booking systems and custom integrations. We discuss the scope with you and send a written quote.
            </p>
          </div>
          <Link
            href={contactHref({ details: "I'd like to discuss a custom project and get a quote." })}
            className="btn btn-ink shrink-0 self-start sm:self-auto"
          >
            Discuss a custom project
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </article>
      )}
    </div>
  );
}
