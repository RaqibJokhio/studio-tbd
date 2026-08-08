"use client";

import { useEffect, useState } from "react";
import { WORDMARK } from "@/lib/brand";

const PLACEHOLDER = "ISB — --:-- PKT";

/**
 * Pakistan Standard Time is a flat UTC+5 with no daylight saving, so shifting
 * the UTC clock by five hours and reading the UTC fields gives the right time
 * no matter where the visitor is.
 */
function pktLabel(date = new Date()) {
  const shifted = new Date(date.getTime() + 5 * 60 * 60 * 1000);
  const hours = String(shifted.getUTCHours()).padStart(2, "0");
  const minutes = String(shifted.getUTCMinutes()).padStart(2, "0");
  return `ISB — ${hours}:${minutes} PKT`;
}

export default function Footer() {
  // Starts as the placeholder so server and first client render agree; the real
  // time only appears after mount.
  const [clock, setClock] = useState(PLACEHOLDER);

  useEffect(() => {
    // The synchronous setState here is deliberate: the first client render must
    // match the server's placeholder to hydrate cleanly, so the real time can
    // only be filled in after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setClock(pktLabel());
    const timer = setInterval(() => setClock(pktLabel()), 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="border-t border-line bg-paper px-6 py-8 md:px-10 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[10px] tracking-[0.12em] text-muted sm:text-xs">
          © 2026 {WORDMARK}
        </span>
        <span className="font-mono text-[10px] tracking-[0.12em] text-muted sm:text-xs">
          {clock}
        </span>
      </div>
    </footer>
  );
}
