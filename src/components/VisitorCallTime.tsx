"use client";

import React, { useEffect, useState } from "react";
import { callWindowIn } from "../callHours";

/**
 * The call window in the visitor's detected time zone. Rendered after mount:
 * the server cannot know the zone.
 */
export default function VisitorCallTime() {
  const [text, setText] = useState("");

  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!zone) return;
    const { from, to, startsPreviousDay } = callWindowIn(zone, new Date());
    setText(
      `Your time zone is ${zone.replace(/_/g, " ")}. There, our call day currently runs from ${from}${startsPreviousDay ? " the evening before" : ""} to ${to}.`,
    );
  }, []);

  // The line keeps its height so the page does not jump when the text arrives.
  return (
    <p className="mt-5 min-h-12 text-[15px] font-semibold leading-6 text-ink sm:min-h-6">
      {text}
    </p>
  );
}
