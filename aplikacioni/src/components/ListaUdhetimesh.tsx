"use client";

import { useOptimistic, useState, useTransition } from "react";
import { KartaUdhetimi } from "@/components/KartaUdhetimi";
import { ruajPreferimin } from "@/app/actions";
import type { Udhetim } from "@/lib/udhetimet";

type NdryshimPreferimi = { id: string; ruajtur: boolean };

function zbatoNdryshimin(ids: string[], ndryshimi: NdryshimPreferimi) {
  if (ndryshimi.ruajtur) {
    return ids.includes(ndryshimi.id) ? ids : [...ids, ndryshimi.id];
  }
  return ids.filter((id) => id !== ndryshimi.id);
}

export default function ListaUdhetimesh({
  udhetimet,
  preferimetFillestare,
  hyrje,
  preferimetDisponueshme,
}: {
  udhetimet: Udhetim[];
  preferimetFillestare: string[];
  hyrje: boolean;
  preferimetDisponueshme: boolean;
}) {
  const [preferimet, ndryshoOptimistisht] = useOptimistic(preferimetFillestare, zbatoNdryshimin);
  const [nePritje, filloKalimin] = useTransition();
  const [mesazhi, vendosMesazhin] = useState("");

  function ruaj(id: string) {
    if (nePritje || preferimet.includes(id)) return;

    filloKalimin(async () => {
      ndryshoOptimistisht({ id, ruajtur: true });
      vendosMesazhin("Po presim konfirmimin e serverit.");
      const rezultati = await ruajPreferimin(id);

      if (!rezultati.ok) {
        ndryshoOptimistisht({ id, ruajtur: false });
      }
      vendosMesazhin(rezultati.mesazhi);
    });
  }

  return (
    <>
      <h2>Të preferuarat {preferimet.length}</h2>
      {mesazhi && <p role="status" aria-live="polite">{mesazhi}</p>}
      {!preferimetDisponueshme && (
        <p role="alert">Skema e preferimeve nuk u lexua. Kontrollo skedarin `schema-java09.sql` në Neon.</p>
      )}
      <div className="trip-list">
        {udhetimet.map((udhetim) => (
          <KartaUdhetimi
            key={udhetim.id}
            udhetim={udhetim}
            favorizuar={preferimet.includes(udhetim.id)}
            nePritje={nePritje}
            hyrje={hyrje}
            preferimetDisponueshme={preferimetDisponueshme}
            onRuaj={() => ruaj(udhetim.id)}
          />
        ))}
      </div>
    </>
  );
}
