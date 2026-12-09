"use client";

import { useEffect, useState } from "react";
import { ConnectionErrorExperience } from "@/components/errors/ConnectionErrorExperience";

export function dispatchNetworkInterruption() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("gs:network-error"));
}

export function ConnectionMonitor() {
  const [offlineActive, setOfflineActive] = useState(false);

  useEffect(() => {
    const syncInitial = () => {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        setOfflineActive(true);
      }
    };

    const handleOffline = () => setOfflineActive(true);
    const handleOnline = () => setOfflineActive(false);
    const handleNetworkError = () => setOfflineActive(true);

    const timerId = window.setTimeout(syncInitial, 0);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    window.addEventListener("gs:network-error", handleNetworkError);

    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("gs:network-error", handleNetworkError);
    };
  }, []);

  if (!offlineActive) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Connection Interrupted"
      className="fixed inset-0 z-[95] bg-[#040714]/94 backdrop-blur-md overflow-y-auto"
    >
      <ConnectionErrorExperience
        onRecovered={() => setOfflineActive(false)}
        onDismiss={() => setOfflineActive(false)}
      />
    </div>
  );
}
