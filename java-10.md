# RideShare · Java 10 · Dy ekrane, një gjendje

## Përgatitja

Udhëtimi i provës: ID 2. Provat 1 dhe 2 u kryen me sesione të ndara: llogaria e shoferit pronar dhe llogaria e udhëtarit.

## Çfarë ndërtova

Kërkesa ruhet në Neon me identitetin e udhëtarit të marrë nga sesioni. Shoferi pronar e sheh kërkesën në panel. Të dy ekranet lexojnë gjendjen nga serveri çdo 5 sekonda; endpoint-i personal nuk ruhet në cache. Kur leximi dështon, ndërfaqja ruan vlerat e fundit, tregon “Po rilidhemi” dhe bllokon veprimet derisa leximi të ketë sukses.

Pranimi bëhet në funksionin SQL me rreshtat e kërkesës dhe udhëtimit të kyçur. Statusi bëhet `e_pranuar` dhe vendet ulen së bashku. Pranimi i përsëritur nuk i ul përsëri vendet; çelësi unik lejon vetëm një kërkesë për çiftin udhëtar–udhëtim.

## Skedarët

- `aplikacioni/schema-java10.sql` — tabela e kërkesave dhe funksioni atomik i pranimit.
- `aplikacioni/src/app/actions.ts` — ruajtja e kërkesës dhe pranimi nga serveri.
- `aplikacioni/src/app/api/udhetimet/[id]/gjendja/route.ts` — leximi personal pa cache.
- `aplikacioni/src/lib/kerkesat.ts` — gjendja që secili rol lejohet të lexojë.
- `aplikacioni/src/lib/lejet.ts` — lexim i sesionit dhe profilit pa shkrim gjatë poll-it.
- `aplikacioni/src/components/GjendjaUdhetimit.tsx` — poll çdo 5 sekonda dhe pamjet për udhëtarin/shoferin.
- `aplikacioni/src/app/udhetimi/[id]/kerkesa/page.tsx` — pamja e kërkesës së udhëtarit.
- `aplikacioni/src/app/panel/page.tsx` — pamja e kërkesave për shoferin.
- `aplikacioni/src/app/globals.css` — paraqitja e gjendjes live dhe paralajmërimit të rilidhjes.

## Provat

### Prova 1 · Kërkesa mbërrin te shoferi

Hapat: Me dy sesione, udhëtari kërkon një vend te udhëtimi me 2 vende; shoferi pret poll-in pa rifreskuar faqen.  
Pritshmëria: Kërkesa ruhet në Neon; shoferi e sheh “Në pritje”; vendet mbeten 2.  
Vëzhgimi: Udhëtari dërgoi kërkesën. Pa rifreskuar panelin, shoferi e pa “Në pritje”; vendet mbetën 2.

### Prova 2 · Pranimi dhe përsëritja

Hapat: Shoferi pronar pranon kërkesën. Provo të njëjtin pranim përsëri dhe kontrollo vendet në të dy ekranet.  
Pritshmëria: Të dy ekranet tregojnë “U pranua” dhe 1 vend. Pranimi i përsëritur nuk e ul numrin përsëri.  
Vëzhgimi: Pas pranimit, të dy ekranet treguan “U pranua” dhe 1 vend. Thirrja e dytë e funksionit në Neon ktheu `e_pranuar` dhe `1`; vendet nuk ranë përsëri.

### Prova 3 · Offline dhe rilidhja

Hapat: Me një kërkesë në pritje, vendose vetëm dritaren e udhëtarit Offline në DevTools. Shoferi pranon online; pastaj rilidhe dritaren e udhëtarit.  
Pritshmëria: Udhëtari mban pamjen e fundit dhe sheh paralajmërimin; pas rilidhjes merr statusin e ri dhe vendet pa Refresh manual.  
Vëzhgimi: Udhëtari ishte Offline kur shoferi pranoi K-3. Ekrani mbajti “Në pritje” dhe tregoi “Po rilidhemi”. Pas kthimit në No throttling, pa rifreskim, statusi u bë “U pranua” dhe vendet u bënë 1.

## Kufizimet dhe ndihma

Provat 1–3 u kryen në aplikacion me dy sesione. Përsëritja e pranimit u kontrollua duke thirrur të njëjtin funksion në Neon. AI ndihmoi në strukturimin e poll-it, kontrollit të sesionit dhe transaksionit SQL.
