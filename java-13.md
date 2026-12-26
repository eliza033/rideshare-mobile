# RideShare · Java 13

## Pika e nisjes

- Faqja dhe skenari fiktiv: `http://localhost:3000/` · lista publike e udhëtimeve.
- Pajisja ose emulimi, gjerësia, shfletuesi dhe versioni: emulimi Moto G Power; Incognito me një skedë; Chromium 159.0.0.0, Lighthouse 13.6.0.
- Mënyra e nisjes, profili i rrjetit dhe gjendja e cache-it: production me `npm run build` dhe `npm run start`; Lighthouse Navigation · Mobile · Performance, Slow 4G. U mbajtën të njëjtat cilësime para dhe pas.
- Problemi që pashë dhe çfarë parashikova: të tria raportet shënuan se ngarkimi zgjati mbi afatin e Lighthouse, edhe pse faqja u shfaq. Diagnostics tregoi 29 KB JavaScript të papërdorur dhe 150 ms kursim të mundshëm nga kërkesa render-blocking. Parashikova se heqja e hidratimit të listës për vizitorin pa hyrje mund të ulë ngarkesën e klientit.

## Matjet

Metrika e zgjedhur: LCP, në sekonda. Tri matjet fillestare bëhen para ndryshimit të kodit.

| Versioni | Commit | Metrika / njësia | Matja 1 | Matja 2 | Matja 3 | Mediana |
| --- | --- | --- | --- | --- | --- | --- |
| Para | | LCP / s | 1.1 | 1.1 | 0.6 | 1.1 |
| Pas | | LCP / s | 0.6 | 0.6 | 0.6 | 0.6 |

## Ndryshimi

- Çfarë ndryshova dhe në cilin skedar: te `aplikacioni/src/app/page.tsx`, lista publike për vizitorin pa hyrje tani paraqitet drejtpërdrejt në server. Komponenti interaktiv i të preferuarave renderohet vetëm për profilin e kyçur. `aplikacioni/src/components/KartaUdhetimi.tsx` tani e lejon pa callback-un e ruajtjes kur është pamje vetëm për lexim.
- Çfarë tregojnë matjet dhe çfarë mund të ketë ndikuar në to: mediana e LCP-së ra nga 1.1 s në 0.6 s në këto gjashtë auditime. Të gjitha auditimet dhanë paralajmërim për afatin; Lighthouse vetë thotë se rezultatet mund të jenë jo të plota, ndaj ndryshimi është vëzhgim i këtyre matjeve dhe jo garanci.
- Lidhja e provës ose e pamjes pa të dhëna personale: rezultatet e gjashtë raporteve Lighthouse u regjistruan në këtë tabelë; nuk u ruajt skedar i veçantë screenshot-i.

## Rasti 1 · Lista mbërrin më shpejt

- Filtri nuk ekziston në listën aktuale. Në Incognito lista u shfaq dhe lidhja e udhëtimit 1 hapi detajet Prishtinë – AAB (08:00, 2 vende).

## Rasti 2 · Pamja mbetet e qëndrueshme

- Pamja në telefon dhe çfarë ndodhi me butonin gjatë ngarkimit: CLS ishte 0 në të gjashtë auditimet. Pas hapjes së detajeve, lidhja “Kërko vend” hapi faqen e kërkesës; ajo kërkoi hyrje sepse Incognito nuk kishte sesion.

## Rasti 3 · Optimizimi ruan saktësinë

- Kërkesa fiktive dhe numri i vendeve para/pas pranimit: udhëtimi 1 kishte 1 vend; kërkesa 6 e udhëtarit `191693252` ishte në pritje. Shoferi pronar e pranoi përmes endpoint-it dhe mori HTTP 200 me `vende: 0`. Përsëritja e së njëjtës thirrje ktheu sërish HTTP 200 me `vende: 0`, pa ulje tjetër. Udhëtari pastaj pa statusin “U pranua”, 0 vende dhe njoftimin K-6.
- Çfarë ndodhi kur riprovova veprimin dhe kur hapa një llogari tjetër: riprovimi si shofer ktheu HTTP 200 me 0 vende; nuk u përdor një llogari e tretë për të provuar fshehjen private.
- Çfarë dështoi ose mbeti pa provuar: filtri mungon në faqen aktuale; nuk u testua fshehja e kërkesës nga një udhëtar i tretë, sepse ishin në dispozicion vetëm dy llogari.

## Dorëzimi

- Lidhja e Issue-t, pasi ta hapësh:
- Çfarë korrigjova, nëse kërkoi korrigjim kontrolli:
