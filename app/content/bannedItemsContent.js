const bannedItemsContent = `
<div style="font-family: Lato, sans-serif;">
<p><strong>Załącznik nr 3 – Przedmioty Zakazane</strong></p>
<p>Zabronione jest zamieszczanie w Serwisie Leasy Ogłoszeń dotyczących wynajmu następujących Przedmiotów (przedmioty zakazane) oraz dołączanie do nich zdjęć związanych z następującymi Przedmiotami:</p>
<br/>

<p><strong>1. Treści nielegalne, nieetyczne i naruszające prawo</strong></p>
<ul>
  <li><strong>1.1</strong> Treści pornograficzne, w tym:
    <ul>
      <li>1.1.1 Materiały z udziałem osób poniżej 15 roku życia.</li>
      <li>1.1.2 Treści z udziałem zwierząt, przemocą, torturami.</li>
      <li>1.1.3 Gadżety erotyczne (np. wibratory, lalki erotyczne, akcesoria BDSM).</li>
      <li>1.1.4 Super Dragon Spray – spray opóźniający wytrysk zawierający lidokainę.</li>
    </ul>
  </li>
  <li><strong>1.2</strong> Przedmioty nawołujące do nienawiści, np.:
    <ul>
      <li>1.2.1 Symbole nazistowskie, faszystowskie i inne promujące ekstremizm.</li>
      <li>1.2.2 Przedmioty z hasłami rasistowskimi, ksenofobicznymi.</li>
    </ul>
  </li>
  <li><strong>1.3</strong> Przedmioty służące do oszustwa i wyłudzania danych, np.:
    <ul>
      <li>1.3.1 Klonery kart bankomatowych, skanery RFID/NFC.</li>
      <li>1.3.2 Fałszywe dokumenty tożsamości i certyfikaty.</li>
    </ul>
  </li>
</ul>

<p><strong>2. Substancje zakazane i niebezpieczne</strong></p>
<ul>
  <li><strong>2.1</strong> Substancje psychotropowe i odurzające, np.:
    <ul>
      <li>2.1.1 Narkotyki, dopalacze, środki odurzające.</li>
      <li>2.1.2 3MMC (metafedron), kokaina syntetyczna, crack.</li>
      <li>2.1.3 Urządzenia przeznaczone do zażywania narkotyków (bonga, fifki, shishe).</li>
    </ul>
  </li>
  <li><strong>2.2</strong> Niebezpieczne substancje chemiczne, np.:
    <ul>
      <li>2.2.1 Kwas siarkowy, chlor, amoniak, rtęć.</li>
      <li>2.2.2 Substancje łatwopalne, żrące, radioaktywne.</li>
    </ul>
  </li>
  <li><strong>2.3</strong> Materiały pirotechniczne i wybuchowe, np.:
    <ul>
      <li>2.3.1 Fajerwerki, granaty hukowe, świece dymne.</li>
      <li>2.3.2 Elementy bomb i improwizowanych urządzeń wybuchowych.</li>
    </ul>
  </li>
  <li><strong>2.4</strong> Sprzęt radiowy do zagłuszania sygnału GPS, GSM, Wi-Fi („jammery”).</li>
</ul>

<p><strong>3. Broń, amunicja i przedmioty niebezpieczne</strong></p>
<ul>
  <li><strong>3.1</strong> Broń palna i biała, np.:
    <ul>
      <li>3.1.1 Pistolety, karabiny, strzelby, rewolwery.</li>
      <li>3.1.2 Noże myśliwskie, maczety, kastety, sztylety.</li>
      <li>3.1.3 Kusze, łuki bojowe, paralizatory.</li>
    </ul>
  </li>
  <li><strong>3.2</strong> Amunicja i materiały militarne, np.:
    <ul>
      <li>3.2.1 Pociski, naboje, granaty, miny.</li>
      <li>3.2.2 Kamizelki kuloodporne, hełmy wojskowe.</li>
    </ul>
  </li>
  <li><strong>3.3</strong> Gazy obezwładniające i inne środki przymusu bezpośredniego, np.:
    <ul>
      <li>3.3.1 Gazy pieprzowe, pałki teleskopowe.</li>
      <li>3.3.2 Kubotan (broń biała do samoobrony).</li>
    </ul>
  </li>
</ul>

<p><strong>4. Produkty lecznicze i farmaceutyczne</strong></p>
<ul>
  <li>4.1 Leki na receptę (Tantum Rosa, Femibion, Sab Simplex, Escitalopram Actavis).</li>
  <li>4.2 Suplementy diety (MagnetON Max Energy, Enterosgel, Hemofer).</li>
  <li>4.3 Tabletki antykoncepcyjne, plastry i gumy na rzucanie palenia.</li>
  <li>4.4 Pozytywny test ciążowy, mleko matki, jajeczka, nasienie, szpik.</li>
  <li>4.5 Roztwory do wlewów dożylnych (np. glukoza, NaCl).</li>
  <li>4.6 Leki dla zwierząt, lecznicze obroże, szczepionki, paski na warrozę dla pszczół.</li>
</ul>

<p><strong>5. Używki i substancje pobudzające</strong></p>
<ul>
  <li>5.1 Crack, penthedron, pentedron, bezkokaina, susz HHC, marihuana lecznicza.</li>
  <li>5.2 Alkohol, wyroby tytoniowe, tytoń nieprzetworzony.</li>
  <li>5.3 Napoje energetyczne zawierające powyżej 150 mg kofeiny.</li>
</ul>

<p><strong>6. Pojazdy i dokumenty motoryzacyjne</strong></p>
<ul>
  <li>6.1 Dowody rejestracyjne, tablice rejestracyjne, karty pojazdu oferowane bez pojazdu.</li>
  <li>6.2 Pojazdy bez wymaganych dokumentów (samochody bez VIN, brak karty pojazdu).</li>
  <li>6.3 Używane zbiorniki LPG oraz dokumenty homologacyjne i legalizacyjne zbiorników.</li>
</ul>

<p><strong>7. Zwierzęta i produkty pochodzenia zwierzęcego</strong></p>
<ul>
  <li>7.1 Żywe zwierzęta (z wyjątkiem pszczół i ptaków ozdobnych).</li>
  <li>7.2 Okazy zagrożonych gatunków (kości słoniowe, skóry egzotyczne).</li>
  <li>7.3 Martwe zwierzęta, rogi, kły, wypchane zwierzęta.</li>
</ul>

<p><strong>8. Dokumenty, konta i produkty podrobione</strong></p>
<ul>
  <li>8.1 Fałszywe zegarki, torby, ubrania znanych marek.</li>
  <li>8.2 Podróbki sprzętu elektronicznego.</li>
  <li>8.3 Fałszywe dokumenty: paszporty, prawa jazdy, świadectwa pracy.</li>
  <li>8.4 Konta w serwisach: Uber, Glovo, Allegro, Facebook, Fortnite itp.</li>
</ul>

<p><strong>9. Produkty, którymi obrót jest ograniczony prawem</strong></p>
<ul>
  <li>9.1 Eternit, azbest, materiały szkodliwe.</li>
  <li>9.2 Sprzedaż kosztów VAT, faktur celem wyłudzenia.</li>
  <li>9.3 Usługi wystawiania dokumentów kościelnych.</li>
  <li>9.4 Botoks, kwas hialuronowy, toksyna botulinowa.</li>
  <li>9.5 Kotły na paliwo stałe nie spełniające norm.</li>
</ul>
</div>
`;

export default bannedItemsContent;
