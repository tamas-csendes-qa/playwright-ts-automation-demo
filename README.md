Playwright + TypeScript Automation
Projekt cél:

A projekt célja egy strukturált felépítésű automatizált tesztkörnyezet bemutatása Playwright és TypeScript használatával. A repository tartalmaz UI és REST API teszteket.

UI tesztek:

A UI tesztek a saucedemo.com webalkalmazáson futnak, és tartalmazzák:

- Sikeres bejelentkezés
- Sikertelen bejelentkezés
- Teljes vásárlási folyamatot (login → kosár → checkout → visszaigazolás)

API tesztek:

Az API tesztek a dummyjson.com nyilvános API-ján futnak:

- Termék keresést query paraméterrel
- Új termék létrehozását
- Negatív tesztesetet a hibás bejelentkezési kísérletre

A teszt futtatása:
- npm install
- npx playwright test
