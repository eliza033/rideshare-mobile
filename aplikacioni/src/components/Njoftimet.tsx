"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type Njoftim = {
  id: string;
  kerkesaId: string;
  udhetimId: string;
  lloji: "kerkesa_pranuar";
  createdAt: string;
  readAt: string | null;
  status: "ne_pritje" | "e_pranuar";
  nisja: string;
  destinacioni: string;
  ora: string;
};

export default function Njoftimet() {
  const [njoftimet, vendosNjoftimet] = useState<Njoftim[]>([]);
  const [status, vendosStatus] = useState<"loading" | "connected" | "reconnecting" | "unauthorized">("loading");
  const [toast, vendosToast] = useState("");
  const idsTeNjohura = useRef<Set<string> | null>(null);
  const toastTimer = useRef<number | null>(null);
  const leximAktiv = useRef(false);
  const rilexoPas = useRef(false);
  const lexoRef = useRef<() => Promise<void>>(async () => {});

  const lexo = useCallback(async () => {
    if (leximAktiv.current) {
      rilexoPas.current = true;
      return;
    }
    if (!navigator.onLine) {
      vendosStatus("reconnecting");
      return;
    }
    leximAktiv.current = true;
    try {
      const response = await fetch("/api/njoftimet", { cache: "no-store" });
      if (response.status === 401) {
        vendosStatus("unauthorized");
        return;
      }
      if (!response.ok) throw new Error("Leximi dështoi.");
      const eRe = (await response.json()) as Njoftim[];
      const ids = new Set(eRe.map((item) => item.id));
      const teNjohuraMePare = idsTeNjohura.current;
      if (teNjohuraMePare === null) {
        idsTeNjohura.current = ids;
      } else {
        const iRi = eRe.find((item) => !teNjohuraMePare.has(item.id));
        if (iRi) {
          vendosToast(iRi.lloji === "kerkesa_pranuar" ? "Shoferi e pranoi kërkesën tënde." : "Ke një njoftim të ri.");
          if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
          toastTimer.current = window.setTimeout(() => vendosToast(""), 5000);
        }
        idsTeNjohura.current = new Set([...teNjohuraMePare, ...ids]);
      }
      vendosNjoftimet(eRe);
      vendosStatus("connected");
    } catch {
      vendosStatus("reconnecting");
    } finally {
      leximAktiv.current = false;
      if (rilexoPas.current && navigator.onLine) {
        rilexoPas.current = false;
        window.setTimeout(() => void lexoRef.current(), 0);
      }
    }
  }, []);
  lexoRef.current = lexo;

  useEffect(() => {
    void lexo();
    const timer = window.setInterval(() => void lexo(), 5000);
    const online = () => void lexo();
    const offline = () => vendosStatus("reconnecting");
    window.addEventListener("online", online);
    window.addEventListener("offline", offline);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("online", online);
      window.removeEventListener("offline", offline);
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    };
  }, [lexo]);

  const tePalexuara = njoftimet.filter((item) => !item.readAt).length;
  return (
    <section className="notifications" aria-live="polite">
      <h2>🔔 Njoftimet · {tePalexuara} të palexuara</h2>
      {toast && <p className="notification-toast" role="status">{toast}</p>}
      {status === "loading" && <p>Po lexojmë njoftimet…</p>}
      {status === "unauthorized" && <p role="alert">Hyr në llogari për të parë njoftimet personale.</p>}
      {status === "reconnecting" && <p className="live-warning" role="status">Po rilidhemi · lista e fundit ruhet derisa të rikthehet lidhja.</p>}
      {status === "connected" && njoftimet.length === 0 && <p>Ende pa njoftime.</p>}
      <div className="notification-list">
        {njoftimet.map((njoftim) => (
          <article className="notification-card" key={njoftim.id}>
            <p><strong>{njoftim.readAt ? "I lexuar" : "I palexuar"}</strong> · {njoftim.lloji === "kerkesa_pranuar" ? "Shoferi e pranoi kërkesën" : "Përgjigje e re"}</p>
            <p>Kërkesa K-{njoftim.kerkesaId} · udhëtimi {njoftim.udhetimId}</p>
            <p>{njoftim.nisja} → {njoftim.destinacioni} · {njoftim.ora}</p>
            <Link className="action" href={`/njoftimet/${njoftim.id}`}>
              {njoftim.readAt ? "Hap sërish kërkesën" : `Hap kërkesën K-${njoftim.kerkesaId}`}
            </Link>
          </article>
        ))}
      </div>
      {status === "connected" && <p className="live-status">Gjendja u lexua nga serveri · përditësim automatik çdo 5 sekonda.</p>}
    </section>
  );
}
