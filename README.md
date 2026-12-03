Demolinkki:
https://tuurausvuorot-minidemo.netlify.app/

# Siivouskäyntien sijaisjärjestelyt

Minidemo siivousyrityksen työnjohtoon: työntekijä ilmoittaa
poissaolosta, ja hänen käynneilleen pitää löytää sijaiset.
Jos sopivaa tekijää ei löydy, käynnin voi merkitä odottamaan
yhteydenottoa asiakkaaseen.

Kaikki tiedot ovat kuvitteellisia.

## Käynnistys

Tarvitset projektin Vite-version kanssa yhteensopivan Node.js:n
ja npm:n. Aja seuraavat komennot terminaalissa projektikansiossa:

```
npm ci
npm run dev

```

Avaa terminaalin näyttämä osoite selaimessa.
Palvelin pysähtyy näppäimillä Ctrl+C.

## Kokeile näin

1. Merkitse Kerttu poissaolevaksi.
2. Avaa Koti A:n aamukäynti ja vahvista Helmi tai Otso sijaiseksi.
   Helmiä suositellaan, koska hän tuntee kohteen ennestään.
3. Avaa Koti B:n iltapäiväkäynti. Sopivaa sijaista ei löydy,
   joten merkitse käynti odottamaan yhteydenottoa.
4. Palauta esimerkkipäivä, jos haluat kokeilla uudelleen.

## Toteutus ja rajaukset

Sovellus käyttää Reactia, JavaScriptiä, Viteä ja tavallista CSS:ää.
App.jsx hallitsee tilaa, ja käyttöliittymä on jaettu työntekijälistaan,
käyntilistaan ja sijaispaneeliin. Esimerkkidata ja saatavuuslogiikka
ovat omissa tiedostoissaan.

Sijaisen valinnassa tarkistetaan poissaolo, työvuoro ja päällekkäiset
käynnit. Siirtymäaikoja, taukoja tai osaamisvaatimuksia ei huomioida.
Asiakkaalle ei lähetetä viestejä.

Tiedot ovat vain selaimen muistissa: sivun päivittäminen palauttaa
esimerkkipäivän alkutilaan.

## Testaus ja tuotantoversio

Automaattiset testit ajetaan projektikansion terminaalissa:

```
npm test

```

Yhdeksän testiä kattaa saatavuuden, suositukset, poissaolon,
päällekkäisyydet ja työvuoron rajat. Työnkulku on kokeiltu myös
selaimessa kehitys- ja tuotantoversiolla. Käyttöliittymä on
tarkistettu myös kapeassa selainikkunassa.

Julkaistavan version rakentaminen ja paikallinen esikatselu:

```
npm run build
npm run preview

```

Build-komento luo julkaistavat tiedostot dist-kansioon.
Preview-komennolla niitä voi kokeilla paikallisesti.