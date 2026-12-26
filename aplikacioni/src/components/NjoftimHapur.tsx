"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function NjoftimHapur({
  id,
  readAtFillestar,
}: {
  id: string;
  readAtFillestar: string | null;
}) {
  const [readAt, vendosReadAt] = useState(readAtFillestar);
  const [gabim, vendosGabimin] = useState("");
  const [poRuhet, vendosPoRuhet] = useState(false);
  const kaProvuar = useRef(false);

  const shenoSiLexuar = useCallback(async () => {
    if (readAt || poRuhet) return;
    vendosPoRuhet(true);
    vendosGabimin("");
    try {
      const response = await fetch(`/api/njoftimet/${encodeURIComponent(id)}/lexo`, {
        method: "POST",
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Ruajtja dështoi.");
      const result = (await response.json()) as { readAt: string };
      vendosReadAt(result.readAt);
    } catch {
      vendosGabimin("Nuk u ruajt si i lexuar. Njoftimi mbetet i palexuar; provo sërish.");
    } finally {
      vendosPoRuhet(false);
    }
  }, [id, poRuhet, readAt]);

  useEffect(() => {
    if (!kaProvuar.current) {
      kaProvuar.current = true;
      void shenoSiLexuar();
    }
  }, [shenoSiLexuar]);

  return (
    <div className="notification-read-state" aria-live="polite">
      {readAt
        ? <p>Njoftimi u shënua si i lexuar nga serveri.</p>
        : poRuhet
          ? <p>Po ruhet leximi…</p>
          : <p>Njoftimi është ende i palexuar.</p>}
      {gabim && <p role="alert">{gabim}</p>}
      {!readAt && !poRuhet && <button className="action" type="button" onClick={() => void shenoSiLexuar()}>Provo sërish</button>}
    </div>
  );
}
