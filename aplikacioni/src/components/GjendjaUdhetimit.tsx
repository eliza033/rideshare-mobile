"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { kerkoVend, pranoKerkesen } from "@/app/actions";

type KerkesaPamje = {
  id: string;
  status: "ne_pritje" | "e_pranuar";
  emri: string;
};

type Pamja = {
  roli: "shofer" | "udhetar";
  udhetim: {
    id: string;
    nisja: string;
    destinacioni: string;
    ora: string;
    vende: number;
  };
  kerkesaIme: KerkesaPamje | null;
  kerkesat: KerkesaPamje[];
};

type Lidhja = "loading" | "connected" | "reconnecting";

export default function GjendjaUdhetimit({
  id,
  roli,
}: {
  id: string;
  roli: "shofer" | "udhetar";
}) {
  const [pamja, vendosPamjen] = useState<Pamja | null>(null);
  const [lidhja, vendosLidhjen] = useState<Lidhja>("loading");
  const [online, vendosOnline] = useState(true);
  const [gabim, vendosGabimin] = useState("");
  const [mesazhi, vendosMesazhin] = useState("");
  const [nePritje, filloVeprimin] = useTransition();
  const poLexon = useRef(false);
  const kerkoRilexim = useRef(false);
  const lexoGjendjenRef = useRef<() => Promise<void>>(async () => {});
  const kontrolliLeximit = useRef<AbortController | null>(null);

  const lexoGjendjen = useCallback(async () => {
    if (poLexon.current) {
      kerkoRilexim.current = true;
      return;
    }
    if (!navigator.onLine) {
      vendosOnline(false);
      vendosLidhjen("reconnecting");
      return;
    }

    poLexon.current = true;
    const kontrolluesi = new AbortController();
    kontrolliLeximit.current = kontrolluesi;
    try {
      const response = await fetch(`/api/udhetimet/${encodeURIComponent(id)}/gjendja`, {
        cache: "no-store",
        signal: kontrolluesi.signal,
      });
      if (response.status === 401) {
        vendosGabimin("Hyr në llogari për të parë gjendjen e udhëtimit.");
        return;
      }
      if (response.status === 403) {
        vendosGabimin("Kjo llogari nuk ka leje për këtë udhëtim.");
        return;
      }
      if (response.status === 404) {
        vendosGabimin("Udhëtimi nuk u gjet.");
        return;
      }
      if (!response.ok) throw new Error("Leximi dështoi.");

      const eRe = (await response.json()) as Pamja;
      if (eRe.roli !== roli) {
        vendosGabimin(roli === "shofer"
          ? "Kjo llogari nuk është shoferi pronar i udhëtimit."
          : "Hape këtë faqe me llogarinë e udhëtarit.");
        return;
      }
      vendosPamjen(eRe);
      vendosGabimin("");
      vendosLidhjen("connected");
    } catch {
      if (!kontrolluesi.signal.aborted) vendosLidhjen("reconnecting");
    } finally {
      if (kontrolliLeximit.current === kontrolluesi) kontrolliLeximit.current = null;
      poLexon.current = false;
      if (kerkoRilexim.current && navigator.onLine) {
        kerkoRilexim.current = false;
        window.setTimeout(() => void lexoGjendjenRef.current(), 0);
      }
    }
  }, [id, roli]);
  lexoGjendjenRef.current = lexoGjendjen;

  useEffect(() => {
    const kurOffline = () => {
      vendosOnline(false);
      vendosLidhjen("reconnecting");
    };
    const kurOnline = () => {
      vendosOnline(true);
      vendosLidhjen("reconnecting");
      void lexoGjendjen();
    };

    vendosOnline(navigator.onLine);
    if (navigator.onLine) void lexoGjendjen();
    else vendosLidhjen("reconnecting");

    const timer = window.setInterval(() => void lexoGjendjen(), 5000);
    window.addEventListener("offline", kurOffline);
    window.addEventListener("online", kurOnline);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("offline", kurOffline);
      window.removeEventListener("online", kurOnline);
      kontrolliLeximit.current?.abort();
    };
  }, [lexoGjendjen]);

  function dergoKerkesen() {
    if (!mundTeVeproje) return;
    filloVeprimin(async () => {
      vendosMesazhin("Po dërgohet kërkesa…");
      const rezultati = await kerkoVend(id);
      vendosMesazhin(rezultati.mesazhi);
      await lexoGjendjen();
    });
  }

  function prano(idKerkese: string) {
    if (!mundTeVeproje) return;
    filloVeprimin(async () => {
      vendosMesazhin("Po ruhet pranimi…");
      const rezultati = await pranoKerkesen(idKerkese);
      vendosMesazhin(rezultati.mesazhi);
      await lexoGjendjen();
    });
  }

  const mundTeVeproje = online && lidhja === "connected" && !nePritje;
  const request = pamja?.kerkesaIme;
  const statusText = lidhja === "connected"
    ? "Gjendja u lexua nga serveri · Përditësim automatik çdo 5 sekonda."
    : lidhja === "loading"
      ? "Po lexojmë gjendjen nga serveri…"
      : "Po rilidhemi · të dhënat mund të jenë të vjetra. Veprimet që kërkojnë rrjet janë të bllokuara.";

  return (
    <section className="live-trip" aria-live="polite">
      <h2>{roli === "shofer" ? "Kërkesat për udhëtimin" : "Kërkesa ime"}</h2>
      {gabim && <p role="alert">{gabim}</p>}
      {pamja && !gabim && (
        <>
          <p>{pamja.udhetim.nisja} → {pamja.udhetim.destinacioni} · Nisja {pamja.udhetim.ora}</p>
          <p>Vende të lira: <strong>{pamja.udhetim.vende}</strong></p>
          {roli === "udhetar" ? (
            <>
              <p>
                Statusi: {request?.status === "e_pranuar"
                  ? "U pranua"
                  : request?.status === "ne_pritje"
                    ? "Në pritje"
                    : "Pa kërkesë"}
              </p>
              {!request && (
                <button
                  className="action"
                  type="button"
                  onClick={dergoKerkesen}
                  disabled={!mundTeVeproje || pamja.udhetim.vende < 1}
                >
                  {nePritje ? "Po dërgohet…" : pamja.udhetim.vende > 0 ? "Kërko një vend" : "Nuk ka vende të lira"}
                </button>
              )}
              {request?.status === "ne_pritje" && <p>Kërkesa u dërgua; vendet nuk u ulën ende.</p>}
              {request?.status === "e_pranuar" && <p>Vendi u konfirmua.</p>}
            </>
          ) : (
            <div className="live-requests">
              {pamja.kerkesat.length === 0 ? <p>Ende pa kërkesë.</p> : pamja.kerkesat.map((kerkesa) => (
                <article className="live-request" key={kerkesa.id}>
                  <p>Kërkesa K-{kerkesa.id} · {kerkesa.emri} · {kerkesa.status === "e_pranuar" ? "U pranua" : "Në pritje"}</p>
                  {(kerkesa.status === "ne_pritje" || kerkesa.status === "e_pranuar") && (
                    <button
                      className="action"
                      type="button"
                      onClick={() => prano(kerkesa.id)}
                      disabled={!mundTeVeproje || (kerkesa.status === "ne_pritje" && pamja.udhetim.vende < 1)}
                    >
                      {nePritje
                        ? "Po ruhet…"
                        : kerkesa.status === "e_pranuar"
                          ? "Provo përsëritjen e pranimit"
                          : pamja.udhetim.vende > 0
                            ? "Prano kërkesën"
                            : "Nuk ka vende të lira"}
                    </button>
                  )}
                </article>
              ))}
            </div>
          )}
        </>
      )}
      {!gabim && (
        <p className={lidhja === "reconnecting" ? "live-warning" : "live-status"} role="status">
          {statusText}
        </p>
      )}
      {mesazhi && <p role="status">{mesazhi}</p>}
    </section>
  );
}
