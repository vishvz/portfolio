"use client";

import { useState } from "react";

/** Copies `value` to the clipboard and briefly confirms. */
export default function CopyButton({
  value,
  label = "Copy",
  track,
}: {
  value: string;
  label?: string;
  /** Analytics event name, picked up by TrackClicks */
  track?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable: the value is still visible to select by hand.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      data-track={track}
      className="press min-h-11 px-3 text-sm text-fg-2 border border-line hover:text-fg hover:border-fg-2"
    >
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}
