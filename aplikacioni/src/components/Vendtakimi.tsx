"use client";

import { useState } from "react";

type GjendjaVendndodhjes =
  | "idle"
  | "loading"
  | "success"
  | "denied"
  | "timeout"
  | "unavailable";

export default function Vendtakimi() {
  const [teksti, setTeksti] = useState("");
  const [vendtakimi, setVendtakimi] = useState("");
  const [gabimTakimi, setGabimTakimi] = useState("");
  const [gjendja, setGjendja] = useState<GjendjaVendndodhjes>("idle");
  const [mesazhi, setMesazhi] = useState("");
  const [saktesia, setSaktesia] = useState<number | null>(null);

  function konfirmoVendtakimin() {
    const vendi = teksti.trim();
    if (!vendi) {
      setGabimTakimi("Shkruaj vendtakimin para se ta konfirmosh.");
      return;
    }

    setVendtakimi(vendi);
    setGabimTakimi("");
  }

  function trajtoGabiminVendndodhjes(gabimi: Pick<GeolocationPositionError, "code">) {
    if (gabimi.code === 1) {
      setGjendja("denied");
      setMesazhi("Leja u refuzua. Shkruaj vendtakimin vetë.");
    } else if (gabimi.code === 3) {
      setGjendja("timeout");
      setMesazhi("Koha mbaroi. Provo sërish ose shkruaj vendtakimin vetë.");
    } else {
      setGjendja("unavailable");
      setMesazhi("Vendndodhja nuk është e disponueshme. Shkruaj vendtakimin vetë.");
    }
  }

  function perdorVendndodhjen() {
    setSaktesia(null);

    if (!navigator.geolocation) {
      setGjendja("unavailable");
      setMesazhi("Ky shfletues nuk mbështet vendndodhjen. Shkruaj vendtakimin vetë.");
      return;
    }

    setGjendja("loading");
    setMesazhi("Po kërkojmë vendndodhjen…");
    navigator.geolocation.getCurrentPosition(
      (pozicioni) => {
        setGjendja("success");
        setMesazhi("Pozicioni u mor. Shkruaj vendtakimin që njeh, p.sh. Biblioteka.");
        setSaktesia(Math.round(pozicioni.coords.accuracy));
      },
      trajtoGabiminVendndodhjes,
      { timeout: 10000 },
    );
  }

  return (
    <section className="meeting-picker" aria-labelledby="meeting-heading">
      <h2 id="meeting-heading">Vendtakimi i Artës</h2>
      <label htmlFor="meeting-input">Shkruaj vendtakimin</label>
      <input
        id="meeting-input"
        data-testid="meeting-input"
        value={teksti}
        onChange={(event) => setTeksti(event.target.value)}
        placeholder="p.sh. Biblioteka"
        aria-describedby="meeting-error"
      />
      <p id="meeting-error" data-testid="meeting-error" role="alert">
        {gabimTakimi}
      </p>
      <button className="action" data-testid="confirm-meeting" onClick={konfirmoVendtakimin}>
        Konfirmo në telefon
      </button>
      <p>
        Vendtakimi i konfirmuar: <strong data-testid="confirmed-meeting">{vendtakimi}</strong>
      </p>

      <button
        className="action"
        data-testid="locate-me"
        onClick={perdorVendndodhjen}
        disabled={gjendja === "loading"}
      >
        {gjendja === "loading" ? "Po kërkojmë vendndodhjen…" : "Përdor vendndodhjen time"}
      </button>
      <p data-testid="location-status" data-state={gjendja} role="status" aria-live="polite">
        {mesazhi}
      </p>
      <p data-testid="location-accuracy">
        {saktesia === null ? "" : `Saktësia: ${saktesia} m`}
      </p>
      <p className="meeting-note">
        Zgjedhja ruhet vetëm në këtë ekran. Nuk i dërgohet shoferit dhe mund të humbasë pas rifreskimit.
      </p>
    </section>
  );
}
