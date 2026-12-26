# Java 12 · Një vend, një pranim i sigurt

## Çfarë përdor projekti

Java 12 vazhdon funksionin atomik të pranimit nga Java 10 dhe Java 11. Serveri merr identitetin nga sesioni dhe ia kalon funksionit të databazës ID-në e kërkesës dhe identitetin e shoferit. Funksioni kontrollon pronësinë, statusin dhe vendet nën kyçje të rreshtave; statusi, vendet dhe njoftimi ruhen së bashku. Përsëritja e së njëjtës kërkesë kthen rezultatin ekzistues pa ulur vendet sërish.

Nuk u shtua skemë e re për Java 12. Migrimi i Javës 11 e kishte përditësuar funksionin atomik dhe kufizimi i tabelës së udhëtimeve ndalon vende negative.

## Skedarët

- `aplikacioni/src/lib/pranimi.ts` — validimi i ID-së dhe thirrja e vetme e funksionit atomik me ID-në e shoferit nga sesioni.
- `aplikacioni/src/app/actions.ts` — veprimi i përdorur nga butoni i shoferit, me mesazhe të dallueshme për hyrje të pavlefshme, mungesë vendesh dhe ndalim.
- `aplikacioni/src/app/api/kerkesat/[id]/prano/route.ts` — endpoint i autentikuar me përgjigje HTTP 400/401/403/409 dhe kontroll të origjinës; shërben edhe për provën e refuzimit nga serveri.
- `aplikacioni/src/components/GjendjaUdhetimit.tsx` — ID e dukshme e kërkesës dhe buton për të provuar pranimin e përsëritur.

## Provat

Provat e Javës 12 u kryen me të dhëna fiktive në projektin lokal dhe Neon.

1. **Pranim i vlefshëm dhe përsëritje:** K-3 u pranua më herët kur kishte 2 vende, të cilat u bënë 1. Në Java 12, butoni i përsëritjes thirri të njëjtin funksion; përgjigjja ishte “Pranimi u ruajt” dhe vendet mbetën 1.
2. **Veprim i palejuar:** si shofer, endpoint-i ktheu HTTP 400 për ID `abc`. Nga sesioni i udhëtarit, thirrja për ID `3` ktheu HTTP 403 me mesazhin “Pranimi lejohet vetëm për shoferin pronar.” Kërkesa 3 ishte tashmë e pranuar dhe udhëtimi 2 mbeti me 1 vend.
3. **Gara për vendin e fundit:** në Neon, udhëtimi fiktiv 1 u përgatit me 1 vend dhe dy kërkesa në pritje (ID 4 dhe 5). ID 5 ishte për profilin fiktiv `DEMO-UDHETAR-JAVA12`, të shtuar vetëm për këtë provë, sepse ishin në dispozicion vetëm dy llogari. Dy thirrjet e shoferit u nisën së bashku me `Promise.all`: ID 5 mori HTTP 200, ID 4 mori HTTP 409. Neon tregoi 0 vende, ID 5 `e_pranuar` dhe ID 4 `ne_pritje`.

Rasti 3 provoi konkurrencën e dy kërkesave me identitete të ndryshme në databazë; kërkesa e dytë u krijua si të dhënë prove në Neon dhe nuk u testua me një sesion të tretë të kyçur.

## Kufizimet dhe ndihma e AI

Endpoint-i i provës përdor të njëjtin funksion PostgreSQL si veprimi i aplikacionit. AI ndihmoi me shqyrtimin e kërkesave, validimin e hyrjes dhe endpoint-in. Provat u kryen me të dhëna fiktive; rasti i garës përdori një profil të krijuar manualisht në Neon.
