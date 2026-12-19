import React from "react";
import {
  BOOKING_URL,
  CALL_HOURS,
  TRACK,
  formatTime,
  formatWindow,
  trackPosition,
} from "../callHours";
import { SectionHeading } from "./StudioPrimitives";
import VisitorCallTime from "./VisitorCallTime";

/** Cal.com and Calendly show their slots in the visitor's own time zone. */
function embedSrc(bookingUrl: string) {
  const url = new URL(bookingUrl);
  if (url.hostname !== "calendly.com") url.searchParams.set("theme", "light");
  return url.toString();
}

/**
 * Call hours by region and, once a booking link is configured, the calendar.
 * Each bar is the client's own day, with the hours we can be on a call filled.
 */
export default function BookingSection() {
  return (
    <section id="book" aria-label="Call hours and booking">
      <SectionHeading
        heading="Call hours, in your local time"
        intro="Monday to Friday. Between calls, we reply in writing within one working day."
      />

      <dl className="mt-7">
        {CALL_HOURS.map((window) => {
          const { left, width } = trackPosition(window);
          return (
            <div
              key={window.region}
              className="grid gap-x-8 gap-y-2 border-t border-ink/15 py-4 last:border-b sm:grid-cols-[11rem_10rem_1fr] sm:items-center"
            >
              <dt className="text-[15px] font-semibold">{window.region}</dt>
              <dd className="text-[15px] tabular-nums text-graphite">
                {formatWindow(window)}
              </dd>
              <dd aria-hidden="true" className="relative h-2.5 rounded-full bg-ink/10">
                <span
                  className="absolute inset-y-0 rounded-full bg-brand-blue"
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
              </dd>
            </div>
          );
        })}
      </dl>
      <p aria-hidden="true" className="mt-2 flex justify-between text-xs text-graphite sm:pl-[25rem]">
        <span>{formatTime(TRACK.from)}</span>
        <span>{formatTime(TRACK.to)}</span>
      </p>

      <VisitorCallTime />

      {BOOKING_URL && (
        <div className="mt-10">
          <h2 className="font-display text-2xl">Pick a time</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-graphite">
            The calendar detects your time zone, and you can change it there.{" "}
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              Open the calendar in a new tab
            </a>
          </p>
          <div className="mt-5 overflow-hidden rounded-[20px] border border-ink/15 bg-white">
            <iframe
              src={embedSrc(BOOKING_URL)}
              title="Book a discovery call"
              className="block h-[760px] w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </section>
  );
}
