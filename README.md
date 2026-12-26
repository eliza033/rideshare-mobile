# RideShare

Projekt ushtrimor për Programimin për Pajisje Mobile. Aplikacioni Next.js lexon udhëtimet nga Neon dhe përdor hyrjen me GitHub për panelin e shoferit.

## Nisja lokale

```sh
cd aplikacioni
npm install
npm run dev
```

Hape `http://localhost:3000`. Krijo `aplikacioni/.env.local` me `DATABASE_URL`, `GITHUB_ID`, `GITHUB_SECRET` dhe `NEXTAUTH_SECRET`. Mos i publiko vlerat e këtyre sekreteve.

## Java 14 · Testet dhe publikimi

Nga rrënja e repository-t, ekzekuto testet dhe build-in:

```sh
cd aplikacioni
npm ci
npm test
npm run build
```

Për ta nisur build-in lokalisht:

```sh
cd aplikacioni
npm run start
```

Testet automatike përdorin rezultate të simuluara të funksionit atomik; ato nuk shkruajnë në Neon. Pranimi real dhe pronësia kontrollohen veçmas me të dhëna fiktive në Neon.

Në Vercel cakto `aplikacioni/` si Root Directory dhe vendos `DATABASE_URL`, `GITHUB_ID`, `GITHUB_SECRET` dhe `NEXTAUTH_SECRET` te Environment Variables. Mos i shkruaj vlerat private në README ose në Git.

## Java 15 · Demo Day

Raporti `java-15.md` përmbledh demonstrimin, rezultatet e vëzhguara dhe kufizimet. Aplikacioni i demos është `https://rideshare-mobile-mu.vercel.app/`.

## Skedarët e ushtrimeve

- Java 3–15: raportet javore `java-03.md` deri `java-15.md`
- Java 4: `aplikacioni/schema.sql`, `aplikacioni/src/lib/db.ts`, `java-04.md`
- Java 5: `aplikacioni/schema-java05.sql`, `aplikacioni/src/lib/auth.ts`, `aplikacioni/src/lib/lejet.ts`, `java-05.md`
- Java 14: `aplikacioni/src/lib/pranimi.ts`, `aplikacioni/src/lib/pranimi-rezultati.mjs`, `aplikacioni/tests/pranimi.test.mjs`, `java-14.md`

Raportet javore janë në rrënjën e repository-t; kodi dhe skemat e databazës janë te `aplikacioni/`.
