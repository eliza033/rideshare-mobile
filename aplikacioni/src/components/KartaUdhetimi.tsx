import Link from "next/link";
import type { Udhetim } from "@/lib/udhetimet";

export function KartaUdhetimi({
  udhetim,
  favorizuar = false,
  nePritje = false,
  hyrje,
  preferimetDisponueshme = true,
  onRuaj,
}: {
  udhetim: Udhetim;
  favorizuar?: boolean;
  nePritje?: boolean;
  hyrje: boolean;
  preferimetDisponueshme?: boolean;
  onRuaj?: () => void;
}) {
  return (
    <article className="trip-card">
      <h2>{udhetim.nisja} – {udhetim.destinacioni}</h2>
      <p>ID e udhëtimit: {udhetim.id}</p>
      <p>Ora: {udhetim.ora} · Vende të lira: {udhetim.vende}</p>
      {hyrje ? (
        <button
          type="button"
          className="favorite-action"
          aria-pressed={favorizuar}
          disabled={nePritje || favorizuar || !preferimetDisponueshme}
          onClick={onRuaj}
        >
          {nePritje ? "★ Po ruhet…" : favorizuar ? "★ I ruajtur" : "☆ Ruaj udhëtimin"}
        </button>
      ) : (
        <Link className="favorite-action" href="/panel">
          ☆ Hyr për ta ruajtur
        </Link>
      )}
      <p>{favorizuar ? "Është te të preferuarat." : "Nuk është te të preferuarat."}</p>
      <p className="favorite-note">Preferim personal · jo rezervim</p>
      <Link className="action" href={`/udhetimi/${udhetim.id}`}>
        Shiko detajet
      </Link>
    </article>
  );
}
