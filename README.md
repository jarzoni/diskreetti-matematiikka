# DiskreettiLab

DiskreettiLab on suomenkielinen, interaktiivinen harjoittelusivusto AMK:n ensimmäisen vuoden diskreetin matematiikan kurssille.

## Käynnistäminen

Helpoin tapa Windowsissa on kaksoisnapsauttaa `KÄYNNISTÄ_SIVUSTO.bat`-tiedostoa.

Vaihtoehtoisesti avaa PowerShell projektikansiossa ja suorita:

```powershell
npm start
```

Avaa sitten selaimessa `http://127.0.0.1:4173`.

Sivusto ei tarvitse asennettavia npm-paketteja. Node.js riittää. Google-kirjasimet ladataan verkosta, jos verkkoyhteys on saatavilla; ilman verkkoyhteyttä käytetään laitteen järjestelmäfonttia.

## Sisältö

- Yhtälönratkaisu: 1. ja 2. asteen yhtälöt, sanalliset ongelmat ja interaktiivinen ratkaisin
- Lukujärjestelmät: binääri, kantamuunnokset, heksadesimaali ja liukulukujen epätarkkuus
- Joukko-oppi: alkio, joukko, kardinaliteetti, Venn-diagrammi, yhdiste, leikkaus ja erotus
- Logiikka: Boolen logiikka, propositiot, implikaatio, päättelyn pätevyys, predikaatit ja kvanttorit
- Tilastonlukutaito: otanta, muuttujatyypit, asteikot, tunnusluvut, kuvaajat ja luotettavuuden arviointi

Harjoituksissa on 58 valmista tehtäväpohjaa sekä jokaiseen uuteen tehtäväsarjaan arvottavia tehtäviä. Vastaukset tarkistetaan heti, ja käyttäjä saa vihjeen sekä perustellun ratkaisun. Edistyminen tallentuu selaimen paikalliseen tallennustilaan.

Lukujärjestelmien syventävä teoria ja harjoitukset pohjautuvat käyttäjän toimittamaan 17-sivuiseen luentomateriaaliin `Luento_lukujarjestelmat.pdf` (Lisbeth Smolander, 2025). Sisältö on muotoiltu uudelleen interaktiiviseen opiskeluun; PDF:ää ei kopioida projektiin.

## Testit

```powershell
npm test
```

Testit tarkistavat vastausten normalisoinnin, yhtälöt, kantamuunnokset, joukko-operaatiot, implikaation ja tilastolaskennan.

## Rakenne

- `index.html` — sovelluksen semanttinen HTML-runko
- `styles.css` — responsiivinen käyttöliittymä ja visuaalinen järjestelmä
- `js/data.js` — kurssisisällöt ja tehtäväpankki
- `js/quiz-engine.js` — testattu laskenta- ja tarkistuslogiikka
- `js/app.js` — näkymät, työkalut, harjoitukset ja edistymisen tallennus
- `server.mjs` — pieni paikallinen verkkopalvelin
- `PROMPT.md` — alkuperäisestä toiveesta jalostettu toteutusbriefi
