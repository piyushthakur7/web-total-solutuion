import React from "react";
import { Check } from "lucide-react";
import { CLIENT_COMMITMENTS, GOOGLE_REVIEWS_URL } from "../siteContent";
import { SectionHeading, TextLink } from "./StudioPrimitives";
import { WORK_CASE_STUDIES } from "../work";

/** Real client quotes, added to their case study in src/work.ts. */
const testimonials = WORK_CASE_STUDIES.flatMap((study) =>
  study.testimonial ? [{ ...study.testimonial, slug: study.slug }] : [],
);

/**
 * Written commitments and the public review listing.
 *
 * A named quote appears only when a client has supplied one. No rating or
 * review count is printed: it would go stale.
 */
export default function ProofSection({
  heading = "What you get in writing",
  intro = "These are the terms every project runs on. Hold us to them.",
}: {
  heading?: string;
  intro?: string;
}) {
  return (
    <section className="studio-section bg-paper">
      <div className="studio-container grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading heading={heading} intro={intro} />
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-graphite">
            Client reviews are public on our Google Business listing. Read them
            there, where they cannot be edited by us.
          </p>
          <div className="mt-3">
            <TextLink href={GOOGLE_REVIEWS_URL}>Read reviews on Google</TextLink>
          </div>
        </div>
        <ul className="lg:col-span-7">
          {CLIENT_COMMITMENTS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-4 border-t border-ink/15 py-4 text-[15px] leading-relaxed last:border-b"
            >
              <Check
                className="mt-1 size-4 shrink-0 text-brand-blue"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
      {testimonials.length > 0 && (
        <div className="studio-container mt-14 grid gap-10 md:grid-cols-2">
          {testimonials.map((item) => (
            <figure key={item.slug} className="border-t border-ink/15 pt-6">
              <blockquote className="font-display text-2xl leading-snug">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-graphite">
                <span className="font-semibold text-ink">{item.name}</span>, {item.role}
                <span className="block">
                  <TextLink href={`/work/${item.slug}`}>See the project</TextLink>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
