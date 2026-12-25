"use client";

import { useEffect, useState } from "react";

export default function Pwa() {
  const [status, setStatus] = useState("Po përgatitet kopja publike për lexim offline.");

  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      setStatus("Ky shfletues nuk mbështet service worker.");
      return;
    }

    let cancelled = false;
    const warmSnapshot = async () => {
      if (cancelled || !navigator.serviceWorker.controller) return;
      try {
        const response = await fetch("/api/udhetimet", { cache: "no-store" });
        if (!cancelled) {
          setStatus(response.ok
            ? "Lista publike u kërkua për ruajtje offline."
            : "Serveri nuk e dha listën; prova offline s’është gati.");
        }
      } catch {
        if (!cancelled) setStatus("Serveri nuk u arrit; provo sërish kur të kesh internet.");
      }
    };

    const onControllerChange = () => void warmSnapshot();
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then(() => navigator.serviceWorker.ready)
      .then(() => warmSnapshot())
      .catch(() => {
        if (!cancelled) setStatus("Service worker nuk u regjistrua. Hape aplikacionin me localhost ose HTTPS.");
      });

    return () => {
      cancelled = true;
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
    };
  }, []);

  return (
    <aside className="pwa-note">
      <a href="/offline.html">Lista për lexim pa internet</a>
      <p>Kopja mund të jetë e vjetër; kjo faqe nuk konfirmon rezervime.</p>
      <p role="status" aria-live="polite">{status}</p>
    </aside>
  );
}
