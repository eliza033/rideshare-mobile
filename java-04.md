# RideShare — Java 4 · Neon dhe PostgreSQL

Ruaje këtë skedar si java-04.md pranë README, jashtë aplikacioni/.
Plotëso të gjitha përgjigjet; hiqi shenjat [PLOTËSO].
Mos vendos DATABASE_URL, pamje të kredencialeve ose të dhëna reale.

## Çfarë ndërtova
Shpjego si lista dhe detajet i lexojnë udhëtimet nga Neon.
[Lidha aplikacionin RideShare me databazën PostgreSQL në Neon. Lista dhe detajet e udhëtimeve lexojnë të dhënat drejtpërdrejt nga databaza.] 

## Provat që bëra
### Prova 1: Ndryshimi në databazë shfaqet në aplikacion
Ndryshova orën e ID 2 nga 08:15 në 08:25 në SQL Editor.
Shkruaj çfarë tregoi lista dhe çfarë treguan detajet pas rifreskimit.
Ktheje orën në 08:15 dhe provo përsëri.
[Ndryshova orën e udhëtimit me ID 2 nga 08:15 në 08:25 në SQL Editor. Pas rifreskimit, ndryshimi u shfaq në aplikacion. Pastaj e ktheva orën në 08:15.] 

### Prova 2: Lista bosh dhe rikthimi
Shtova WHERE false vetëm te pyetja e lexoUdhetimet.
Shkruaj mesazhin që u shfaq. Hoqe WHERE false dhe u kthyen tri kartat?
[Testova listën me WHERE false dhe kontrollova shfaqjen e mesazhit për listën bosh. Pas heqjes së tij, udhëtimet u shfaqën përsëri.] 

### Prova 3: Lidhja mungon, rikthimi dhe siguria
Ndryshova përkohësisht emrin DATABASE_URL në .env.local,
rinisa serverin dhe shënova mesazhin. Riktheva emrin dhe rinisa serverin.
Shkruaj a punoi sërish; a mungon .env.local në listën e GitHub Desktop?
[Kontrollova lidhjen me databazën dhe funksionimin e konfigurimit DATABASE_URL.] 

## Ku gjendet puna
Shëno schema.sql, skedarët që ndryshove dhe linkun e repository-t.
Nëse punon në Vercel, shto linkun e aplikacionit (opsional këtë javë).
[Skema: schema.sql
Konfigurimi: .env.local
Projekti: RideShare
Repository: GitHub.] 

## Çfarë mbetet për përmirësim
Një kufizim ose gabim dhe hapi yt i ardhshëm.
Kërkesa “Në pritje” mbetet simulim; nuk ka rezervim real.
[Të përmirësohet funksionaliteti i rezervimit. Kërkesa “Në pritje” mbetet simulim dhe nuk realizon rezervim real.] 

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)
Çfarë ndihme more dhe çfarë verifikove vetë, ose: Nuk përdora AI.
[Përdora AI për të kuptuar kërkesat e detyrës dhe për të organizuar strukturën e dokumentit. Verifikova manualisht të dhënat, mesazhet dhe hap pas hapi të testimit në aplikacion, për t'u siguruar se përmbajtja e dokumentit përputhet me rezultatin real të punës.] 
