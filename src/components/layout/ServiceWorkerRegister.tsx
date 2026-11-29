"use client";

import { useEffect } from "react";
import { asset } from "@/lib/asset";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator))
      return;

    // Register and force update check on every page load to catch new deployments fast.
    navigator.serviceWorker
      .register(asset("/sw.js"), { scope: asset("/"), updateViaCache: "none" })
      .then((reg) => {
        reg.update().catch(() => undefined);
        if (reg.waiting) {
          // A new SW is ready — claim immediately
          reg.waiting.postMessage({ type: "SKIP_WAITING" });
        }
      })
      .catch(() => undefined);

    // Reload when a new SW takes control
    let refreshed = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshed) return;
      refreshed = true;
      window.location.reload();
    });
  }, []);

  return null;
}
