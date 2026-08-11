# Playwright + TypeScript – Helper-alapú tesztautomatizálás

Playwright + TypeScript alapú UI és REST API tesztprojekt, **helper-függvényes architektúrával**.

Ez a repó a [playwright-ts-automation-demo-pom](https://github.com/tamas-csendes-qa/playwright-ts-automation-demo-pom)
párja: ugyanazt a tesztkészletet valósítja meg, de Page Object Model helyett újrahasznosítható
helper-függvényekkel. A két repó célja a két megközelítés összehasonlítása.

## Architektúra

Helper-alapú felépítés: a közös lépések (bejelentkezés, kosárkezelés, checkout) külön
helper-függvényekben élnek, a tesztek ezeket hívják.

**Miért ez, és mikor:**

|                 | Helper-alapú                       | Page Object Model                |
| --------------- | ---------------------------------- | -------------------------------- |
| Kód mennyisége  | Kevesebb boilerplate               | Több osztály, több fájl          |
| Belépési korlát | Alacsony                           | Magasabb                         |
| Skálázódás      | Sok oldal esetén szétesik          | Sok oldal esetén átlátható marad |
| Alkalmas        | Kis tesztkészlet, gyors prototípus | Nagy, hosszú életű suite         |

## Technológiák

- [Playwright](https://playwright.dev/) – tesztautomatizálási keretrendszer
- [TypeScript](https://www.typescriptlang.org/) – programozási nyelv
- [Node.js](https://nodejs.org/) – futtatókörnyezet

## Tesztek

### UI tesztek – saucedemo.com

- Sikeres bejelentkezés
- Sikertelen bejelentkezés
- Teljes vásárlási folyamat (login → kosár → checkout → visszaigazolás)

### API tesztek – dummyjson.com

- Termékkeresés query paraméterrel
- Új termék létrehozása
- Negatív teszteset hibás bejelentkezési kísérletre

## Telepítés és futtatás

```bash
git clone https://github.com/tamas-csendes-qa/playwright-ts-automation-demo.git
cd playwright-ts-automation-demo

npm install
npx playwright install
```

```bash
# Összes teszt futtatása
npx playwright test

# UI módban
npx
```
