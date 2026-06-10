"use client";

import dynamic from "next/dynamic";

/**
 * Non-critical global chrome, split out of the initial bundle.
 *
 * Neither the command palette (cmdk) nor the custom cursor is needed for first
 * paint or for the page to be usable — so they are dynamically imported with
 * ssr:false. This keeps their JS off the critical download/hydration path
 * (faster FCP/LCP/TBT) while still mounting them moments after hydration:
 *  - CommandPalette registers its ⌘K / Ctrl-K window listener on mount, so the
 *    header trigger and shortcut keep working (a user can't press it in the
 *    first few ms anyway).
 *  - Cursor only enhances pointer devices and degrades to the native cursor.
 */
const CommandPalette = dynamic(
  () => import("@/components/layout/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false },
);

const Cursor = dynamic(() => import("@/components/layout/Cursor").then((m) => m.Cursor), {
  ssr: false,
});

export function DeferredChrome() {
  return (
    <>
      <Cursor />
      <CommandPalette />
    </>
  );
}
