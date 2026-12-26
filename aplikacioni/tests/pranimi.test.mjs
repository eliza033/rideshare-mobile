import test from "node:test";
import assert from "node:assert/strict";
import {
  kerkesaIdELejuar,
  perktheRezultatinPranimit,
} from "../src/lib/pranimi-rezultati.mjs";

test("pranimi i vlefshëm kthen sukses dhe zero vende pas konsumimit të vendit të fundit", () => {
  const result = perktheRezultatinPranimit({
    rezultati: "e_pranuar",
    vende_mbetura: 0,
  });

  assert.deepEqual(result, { kind: "accepted", vende: 0 });
});

test("kërkesa e dytë refuzohet kur vendi i fundit është zënë", () => {
  const result = perktheRezultatinPranimit({
    rezultati: "pa_vende",
    vende_mbetura: 0,
  });

  assert.deepEqual(result, { kind: "no_seats" });
});

test("shoferi që nuk është pronar refuzohet", () => {
  const result = perktheRezultatinPranimit({
    rezultati: "nuk_lejohet",
    vende_mbetura: 1,
  });

  assert.deepEqual(result, { kind: "forbidden" });
});

test("ID-ja e kërkesës kontrollohet para thirrjes së databazës", () => {
  assert.equal(kerkesaIdELejuar("6"), true);
  assert.equal(kerkesaIdELejuar("9223372036854775808"), false);
  assert.equal(kerkesaIdELejuar("abc"), false);
});
