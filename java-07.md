# RideShare · Java 7

Pas Commit dhe Push, hap formularin e lëndës për **Java 7** dhe vendos linkun kryesor të repository-t. Rezultati vjen te komenti **Kontrolli automatik i dorëzimit**, nga github-actions[bot], në Issue-n tënd. Lexo 5/5 dhe çdo ✅/❌; nëse korrigjon, bëj Push dhe komento **rikontrollo** te i njëjti Issue. 5/5 është kontroll teknik, jo notë.

## Rasti im
GitHub: eliza033
Kodi: P7-663
Skenari i zgjedhur (numri dhe titulli, nga Rastet 1–5): Rasti 1 · Lista dhe detajet
ID i udhëtimit në projektin tim: 2
Të dhënat fiktive të rastit: Pejë → AAB, 10:15, 1 vend. Ora për provën e re: 10:20.

## Parashikimi
Para se të bëj ndryshime në kod, pres që udhëtimet të shfaqen në listë me informacionet përkatëse, si vendnisja, destinacioni, ora dhe numri i vendeve të lira.
Kur përdoruesi zgjedh një udhëtim, pres që të hapen detajet e udhëtimit të zgjedhur dhe që ID-ja të jetë e njëjtë në listë dhe në faqen e detajeve.
Nëse përdoruesi kërkon një ID që nuk ekziston, aplikacioni duhet të shfaqë një mesazh që udhëtimi nuk u gjet.

## Dy probleme
1. Problemi: karta e listës nuk e shfaqte ID-në. Hapat: hape listën, zgjidh një kartë dhe krahasoje me faqen e detajeve; ID-ja nuk shihej në kartë.
2. Paqartësia: faqja për ID që mungon thotë se udhëtimi nuk u gjet, por nuk tregon cilin ID kërkova. Hapat: hape `/udhetimi/99` dhe lexo mesazhin.

## Korrigjimi
Skedari: `aplikacioni/src/components/KartaUdhetimi.tsx`
Ky komponent paraqet kartën e një udhëtimi. Shtova ID-në e udhëtimit në kartë që përdoruesi ta krahasojë me detajet që hap; ID-ja dhe lidhja përdorin të njëjtin `udhetim.id`.

## Versionet
Para: https://github.com/eliza033/rideshare-mobile/commit/85c62b1b587aa4829caefa46fc3240c5c6081084
Pas: https://github.com/eliza033/rideshare-mobile/commit/a874f023c9beadffc4c394e9a78e8533b58bbf39

## Provat që bëra
### Prova 1
Hapat: Hapa listën, zgjodha kartën me ID 2 dhe hapa detajet.
Pritshmëria: Udhëtimi i zgjedhur të kishte të njëjtin ID dhe të njëjtat të dhëna si në listë.
Vëzhgimi: Detajet e ID 2 treguan Pejë → AAB, orën 10:15, vendtakimin “Te stacioni kryesor” dhe 1 vend.

### Prova 2
Hapat: Rifreskova listën pas korrigjimit dhe kontrollova kartën e udhëtimit 2.
Pritshmëria: ID-ja të ishte e dukshme në kartë dhe lidhja të hapte detajet e të njëjtit udhëtim.
Vëzhgimi: Karta shfaqi “ID e udhëtimit: 2”; detajet treguan të njëjtin udhëtim Pejë → AAB.

### Prova 3
Hapat: Hapa adresën `/udhetimi/99`.
Pritshmëria: Të shfaqej mesazhi që udhëtimi nuk u gjet dhe një lidhje për t'u kthyer te lista.
Vëzhgimi: U shfaq “Udhëtimi nuk u gjet”, shpjegimi se adresa nuk përputhet me një udhëtim dhe lidhja “Kthehu te lista”.

## Ndryshimi i ri
Kolegu ndryshoi orën e ID 2 nga 10:15 në 10:20. Parashikova që rifreskimi do të tregonte 10:20; pas rifreskimit, lista dhe detajet e treguan orën e re. Të dyja faqet lexojnë të njëjtin udhëtim nga databaza.

## Ndihma nga AI
AI më ndihmoi të shqyrtoja rrjedhën e ID-së dhe të shtoja ID-në në kartën e listës. Vetë hapa detajet e ID 2 dhe adresën `/udhetimi/99` për të kontrolluar rezultatet.

