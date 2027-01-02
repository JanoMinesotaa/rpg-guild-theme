## 2027-01-02 - Brama partnerów: Crippled God Foundry odłączony [poza repo]

- **Co:** z bramy `gateway.rpgguild.shop` usunięte oba połączenia Crippled God: Order Desk (Shopify + Etsy, adresy z Shippo) i aplikacja Shopify `cgshop`. Nowe zamówienia CG nie wchodzą już do Base, numery przesyłek nie wracają do Order Desk. `rpg-gateway` `main` = `f512f2a`.
- **Dlaczego:** współpraca zakończona 28.12.2026, polecenie Jana.
- **Sprawdzone:** testy 73/73; przebieg 2.01 06:18 CET na nowej wersji obsłużył tylko sklep testowy i Tistę, 0 błędów; `/status` wszystkich bram `on`; adres webhooków CG zwraca 404.
- **Klucze:** z Vercela usunięte 5 zmiennych CG (`CG_SHIPPO_TOKEN`, `APP_CGSHOP_CLIENT_ID`, `APP_CGSHOP_CLIENT_SECRET`, `ORDERDESK_STORE_ID`, `ORDERDESK_API_KEY`), po „tak” Jana. Brama wdrożona ponownie z tym samym kodem. Unieważnienie kluczy po stronie partnera jeszcze przed nami.
- **Zostaje:** statusy i zamówienia CG w Base (bez zmian), moduły Order Desk i Shippo w kodzie jako wzór. Nowe pliki w repo wiedzy: `przewodnik/nowy-partner.md`, `przewodnik/nowy-partner-order-desk.md`.
- **Jak cofnąć:** najpierw dodać z powrotem 5 zmiennych w Vercelu, potem `git revert f512f2a` i push w `Partner-App/gateway-vercel` (stan sprzed zmiany: tag `przed-wylaczeniem-cg-20270102`).

## 2026-12-26 - Automat draftów maili (rpg-mail) włączony: tryb on [poza repo]

- 26.12 20:27 CET, po „tak” Jana: tryb `shadow` → `on`. Bez zmian w kodzie (`main` = `bd7418a`). Pierwszy przebieg po włączeniu: 0 błędów.
- Od teraz automat zapisuje w skrzynce contact@ szkice odpowiedzi w wątkach klientów i etykietę „Do decyzji” (tworzy ją sam przy pierwszym użyciu). Niczego nie wysyła, niczego nie oznacza jako przeczytane.
- Maile z okresu próby (24.12 01:50 - 26.12 20:27) automat zaliczył bez szkicu. Na prośbę Jana 26.12 ok. 20:39 dorobione jednorazowo szkice do nieodpisanych maili klientów od 22.12: 8 sztuk, tym samym kodem. Sprawdzone w Gmailu: adresat, wątek, podpis, stopka, etykieta, mail klienta dalej nieprzeczytany.
- Wyłączenie natychmiast: w `mail-drafty/app` `node --env-file="$HOME/.secrets/rpg-mail.env" tools/mode.ts off`.

## 2026-12-24 - Automat draftów maili (rpg-mail) na produkcji, tryb cienia [poza repo]

- Repo `JanoMinesotaa/rpg-mail`: `main` = `bd7418a` (wcześniej tylko `etap1`), wdrożone na Vercel (projekt `rpg-mail`, cron co minutę). Punkt cofnięcia: tag `przed-wdrozeniem-etap1` (`5236c0d`).
- Tryb `shadow`: automat czyta skrzynkę contact@, klasyfikuje i pisze drafty, ale niczego nie zapisuje w Gmailu (bez szkiców, bez etykiet). Po 24 h przegląd liczników i błędów, potem `on` dopiero po „tak” Jana.
- Zasady z `rpg-guild-wiedza/przewodnik/obsluga-maili*` idą od teraz do `main` automatu (workflow `obsluga-maili-do-rpg-mail.yml`, `GALAZ: main`, commit `e592cd5`); bramka akceptacji Jana bez zmian.
- Wyłączenie natychmiast: w `mail-drafty/app` `node --env-file="$HOME/.secrets/rpg-mail.env" tools/mode.ts off`. Stan: `GET https://rpg-mail.vercel.app/api/status?key=<STATUS_KEY>`.

## 2026-12-24 - Koniec monthly sale styczeń uzbrojony [poza repo]

- Zadanie 17 „Koniec stycznia: Monstrosity 5e ceny regularne” (live, 1.02.2027 00:00 CET): 203 produkty, 3365 wariantów wracają do ceny regularnej, przekreślenie czyszczone. Zapis tylko tam, gdzie cena = dokładnie -15% z zadania 12; ręcznie zmienione zostają i trafią do raportu.
- Plan: `automation/plan-koniec-monstrosity-2027-01.jsonl` (z zadania 12). Cofnięcie: `node tools/ceny.ts off 17`.

## 2026-12-24 - Sprzątanie po The Long Night (część 2)

- rpg-gateway `main` = `ec3c522` (krok `sale`), wdrożone na Vercel. Próba na sucho z crona: zadanie 14 - 20 produktów do zapisu, 183 dziś przekreślone (Akt III), wejdą po cenach regularnych z zadania 8.
- Nocne kroki: + usunięcie `hero_longNightBundle` z `page.bundle` (strona Custom Guild's Bundles zostaje), + nowy opis kolekcji Sale („Fresh miniatures land in our sale every month…”). Zadanie 11 wyłączone, nowe zadanie 15 (live, 31.12 23:59:50 CET, przed cenami). Próba: zadanie 13, 79 plików, 0 błędów. Kopia: `automation/kopie-noc-1-01/noc-1-01-kroki-przed-bundle-sale.json`.
- Pliki: skasowane 8 starych filmów banera (10_2026 ×3, Nov 2026 ×3, Jul 2026 ×2), wideo 970/1000.
- Tłumaczenia nowego opisu Sale (DE per du, FR per vous) dopisane do nocy; zadanie 15 wyłączone, nowe zadanie 16 (live, 31.12 23:59:50 CET). Kopia: `automation/kopie-noc-1-01/noc-1-01-kroki-przed-sale-defr.json`.

## 2026-12-24 - Sprzątanie po The Long Night (część 1) [LIVE + panel]

- `templates/collection.spooky-collection.json` (kolekcja Spooky Miniatures): usunięta sekcja `ln_col_hero` (baner „Act I · Blood Moon Rising”, nieaktualne „October Exclusive”). Kopia: `automation/kopie-noc-1-01/collection.spooky-collection-przed-24-12.json`. Sprawdzone na żywo: banera brak, strona 200.
- Kod `SUBSCRIBER TROPHY` (18 USD na Character Sheets, 0 użyć od 2024): wyłączony (`discountCodeDeactivate`, status EXPIRED). Konfiguracja została, można włączyć z powrotem.
- Todoist 2.01 10:30: osobne zadanie na usunięcie księżyca w Globo i sekcji `noc_ln_menu`.

## 2026-12-24 - Monthly sale styczeń: Monstrosity 5e -15% uzbrojone [poza repo]

- Bramka cen (`rpg-gateway`, gałąź `promocja-kolekcji`, `ec3c522`): nowy krok `sale` - cena -pct%, regularna jako compare-at; zapis tylko, gdy wariant stoi w cenie regularnej bez przekreślenia.
- Zadanie 12 „Styczeń: Monstrosity 5e -15%” (live, 1.01 00:00, po zadaniu 8): 203 produkty, 3365 wariantów. Cofnięcie przed startem: `node tools/ceny.ts off 12`.
- Koniec promocji (31.01) jeszcze nie uzbrojony.

## 2026-12-23 - Mail MOTM styczeń: medalion v2 i mapa do maili [poza repo]

- **Pliki sklepu (nowe, nic na stronie się nie zmienia):** `motm-2027-01-kobold-v2.png` (pieczęć FREE o 30% mniejsza, figurka wyżej i w prawo) i `treasure-map-mail-en.png` (mapa skarbów bez pieczęci lakowej, tylko do maili). Mapa na stronach produktów bez zmian.
- **Mail:** `maile-edrone/styczen-2027/motm-styczen-2027.html` używa nowych obrazów; większe odstępy wokół przycisku „View Miniature” i nagłówka „For even more extra value”, wpisane inline (nie tylko w `@media`).
- Zasady: `Free-Mini-of-the-Month/MAIL-MOTM-zasady.md`, nowa sekcja „Odstępy”.

## 2026-12-23 - Noc 1.01: księżyc w menu Globo i mapy FR/DE w euro [poza repo]

- **Stopka LIVE (motyw 182160195850):** w `sections/footer-group.json` dodana pusta sekcja `noc_ln_menu` (custom-liquid, treść `<!-- noc-1-01 menu -->`, 0 px). Kopia sprzed zmiany: `automation/kopie-noc-1-01/footer-group-przed.json`.
- **Księżyc:** o 00:00 automat podmienia treść tej sekcji na CSS ukrywający pozycje menu Globo z linkiem do `/pages/the-long-night-rpg-guild-sale-season` (4 pozycje, komputer i telefon; sprawdzone na żywej stronie). Po nocy w motywie nie zostaje żaden link do tej strony; sama strona działa dalej pod adresem.
- **Mapy FR/DE w euro:** zaakceptowane wersje z wyciętym tłem (911×898) wgrane do plików sklepu jako `Mapa_FR_EUR.png` i `Mapa_DE_EUR.png`; w `automation/noc-1-01-kroki.json` podpięte w 18 tłumaczeniach (9 szablonów produktu × DE/FR). Pliki: `automation/mapy-skarbow-stare/euro-final/`.
- **Zadania:** job 7 i 9 wyłączone; uzbrojony job 11 „Noc 1.01: motyw, księżyc, mapy EUR, zdjęcie” (start 2026-12-31T23:00:00Z) + job 8 (ceny). Próba na sucho z crona Vercela (job 10): 78 plików do zmiany, 0 błędów.
- Styczeń: sekcję `noc_ln_menu` ze stopki można usunąć, gdy Globo nie ma już pozycji z księżycem.

## 2026-12-23 - Noc 1.01: zadania uzbrojone na żywo [poza repo]

- Na prośbę Jana uzbrojone w bazie automatu (Vercel `rpg-gateway`, cron co 5 min) dwa zadania `live` ze startem 2026-12-31T23:00:00Z (1.01.2027 00:00 czasu polskiego): job 7 „Noc 1.01: motyw i zdjęcie” (kroki z `automation/noc-1-01-kroki.json`: motyw LIVE + zdjęcie Mini of the Month) i job 8 „Noc 1.01: ceny regularne” (cały katalog, bez compare-at).
- Kroki job 7 zapisały się w bazie przy uzbrojeniu: zmiana `noc-1-01-kroki.json` (np. mapy FR/DE w euro) wymaga ponownego uzbrojenia.
- Cofnięcie przed startem: `node tools/ceny.ts off` w `Partner-App/gateway-vercel`. Punkt cofnięcia kodu: tag `przed-nocą-1-01`.
- Drugi mail porzuconego koszyka w edrone: 2.01.2027 ręcznie (Todoist `6jFf649GGP3r2FQ9`).

## 2026-12-23 - Noc 1.01: automat na produkcji Vercela, mail Mini of the Month [poza repo]

- **Automat nocy 1.01 wgrany na produkcję** (`gateway.rpgguild.shop`, repo rpg-gateway, main = `66b5023`; punkt cofnięcia: tag `przed-nocą-1-01` = `87024b4`). Na Vercelu doszły 2 ustawienia: `MOVIE_CLIENT_ID`, `MOVIE_CLIENT_SECRET`.
- **Próba na sucho przez prawdziwy harmonogram**, bez laptopa: motyw 77 plików do zmiany, zdjęcie Mini of the Month 1 do dodania i 1 do zdjęcia, ceny 5550 produktów. Nic nie zapisano na sklepie. Błędy: 0.
- **Strażnik** (rpg-gateway-watchdog, `9ad6ae6`) pilnuje teraz także automatu `ceny`.
- **Zadania na żywo NIE są jeszcze uzbrojone** - czekają na zgodę Jana.
- **Pliki sklepu:** dodane `motm-2027-01-hero-v3.jpg` (w mailu, pionowy napis „Painted example”), `motm-2027-01-kobold.png` oraz nieużywane już `motm-2027-01-hero.jpg` i `motm-2027-01-hero-v2.jpg` (do usunięcia przy okazji).
- Mail: `maile-edrone/styczen-2027/motm-styczen-2027.html`, zasady: `Free-Mini-of-the-Month/MAIL-MOTM-zasady.md`. Do edrone jeszcze nie wgrany.

## 2026-12-23 - Noc 1.01: kody i gratis ustawione z góry, mapa skarbów w automacie [API, panel]

**Zmienione na żywo (przełączy się samo, bez naszych serwerów):**
- Kod `NAT20` (`gid://shopify/DiscountCodeNode/1577499164938`): start 1.01.2027 00:00 czasu polskiego, bez końca. Status „zaplanowany”. Było: wygasły 25.11.2026.
- Kod `FREECS` (`gid://shopify/DiscountCodeNode/1576211022090`): koniec 31.12.2026 23:59:59. Było: bez końca.
- Aplikacja EG Auto Add to Cart, reguły „FREE CS” i „FREE CS - logged in (not B2B)”: harmonogram do 1.01.2027 00:00 (CET). Aplikacja daje godziny tylko co 30 minut. Było: „Run this rule continuously”.

**Jak cofnąć:** NAT20 - ustawić datę końca w przeszłości; FREECS - usunąć datę końca; EG - w obu regułach wrócić do „Run this rule continuously”.

**Przygotowane, jeszcze nie na żywo:** automat nocy 1.01 podmienia też mapę skarbów na 9 szablonach produktu z wersji „100 $/€ = Free Character Sheet” na podstawową (`Obszar_roboczy_14_od_Janek_via_Slack_1.webp`, DE `Mapa_DE.png`, FR `Mapa_FR.png`). Sprawdzone na kopii #198424887562: strona produktu EN, DE, FR pokazuje właściwą mapę. Kopie plików: `automation/mapy-skarbow-stare/`.

## 2026-12-23 - Noc 1.01: automat motywu i zdjęcia sprawdzony na kopii [API, kopia]

**Co:** kopia LIVE „Podgląd 1.01.2027 (test automatu)” #198424887562 (niepublikowana). Automat z repo bramy (gałąź `ceny-noworoczne`, uruchomiony lokalnie, aplikacja /rpg-movie) zapisał na niej 77 plików: usunął sekcję sezonu z 75 szablonów, przycisk „The Long Night (Season SALE)” i komunikat „100 $/€ = Free Character Sheets” ze strony głównej, pozycję „Explore The Long Night Season” z paska ogłoszeń, podmienił film banera na styczniowy (EN w szablonie, DE i FR w tłumaczeniach). Podmiana zdjęcia produktu sprawdzona na tymczasowym produkcie-szkicu (utworzony i usunięty). Ceny: próba na sucho całego katalogu na podglądzie Vercela - 5550 produktów (101 187 wariantów) do wyrównania.

**Sprawdzone na kopii:** strona główna EN i DE, produkt Tiamat - 0 linków do landingu, brak sekcji sezonu, nowe filmy. Zrzut: `automation/preview/noc-1-01-kopia-strona-glowna.png`.

**LIVE:** bez zmian. **Jak cofnąć:** usunąć kopię #198424887562. Plan: `automation/NOC-1-01-PLAN.md`.

## 2026-12-23 - Pliki na styczeń: 3 filmy banera i zdjęcie Mini of the Month [API]

**Co:** do Plików sklepu wgrane (aplikacja /rpg-movie, `stagedUploadsCreate` + `fileCreate`) i czekają w stanie READY, nigdzie nieużyte: `Stronka RPG Banner film 01_2027_ENG.mp4` (Video 52024738906378), `..._DE.mp4` (52024739004682), `..._FR.mp4` (52024739365130) oraz `BadgeStyczen2027.webp` (MediaImage 52024739561738). Motyw i produkt bez zmian. Przełączenie zrobi automat na Vercelu 1.01 00:00 - specyfikacja: `automation/NOC-1-01-filmy-i-zdjecie.md`. Filmy w Plikach: 975 → 978 (limit Grow 1000).

**Sprawdzone na LIVE:** strona główna dalej pokazuje film grudniowy, produkt FREE Mini of the Month ma dalej 4 zdjęcia z grudniowym jako głównym.

**Jak cofnąć:** usunąć te 4 pliki w Content > Files.

## 2026-12-23 - Ceny: cofnięcie aktu III przygotowane na Vercelu, test zapisu [API]

**Co:** w repo bramy (`Partner-App/gateway-vercel`, gałąź `ceny-noworoczne`, jeszcze nie na produkcji) nowy moduł `ceny/`: zadanie cenowe leży w bazie i jest wykonywane przez harmonogram Vercela co 5 minut, porcjami, wznawialnie, bez laptopa. Zapis tylko tam, gdzie sklep ma nadal dokładnie cenę z kampanii; produkty zmienione ręcznie zostają i trafiają do raportu na Slacku.
- Próba na sucho na podglądzie Vercela: 5271 produktów (95 770 wariantów) w 161 s, 5270 do cofnięcia, 1 pominięty (`custom-print-service-rpg-guild`, cena zmieniona ręcznie).
- Test zapisu z Vercela (aplikacja Price Manager): 20 produktów (374 warianty) dostało z powrotem te same wartości, które miały - ceny bez zmian, potwierdzone kontrolą po teście. Efekt uboczny: zmieniona data modyfikacji tych 20 produktów.

**Sprawdzone na LIVE:** po teście zapisu 20 z 20 produktów ma nadal cenę aktu III i przekreśloną cenę regularną.

**Jak cofnąć:** nic do cofania, ceny nie zostały zmienione. Zadania testowe w bazie mają status `done`.

## 2026-12-22 - Logowanie klientów przez Google [panel]

**Co:** Ustawienia > Customer accounts > Authentication > Google: włączone („On”). Aplikacja Google Cloud: projekt „RPG Guild Customer Login” (`rpg-guild-customer-login`, organizacja rpgguild.shop, konto contact@rpgguild.shop), ekran zgody „RPG Guild”, External, status „In production”, bez logo (logo wymagałoby weryfikacji Google). Klient OAuth „Shopify customer accounts” (Web) z 2 originami i 2 redirectami podanymi przez Shopify. Domeny autoryzowane: rpgguild.shop, shopify.com (myshopify.com Google odrzuca - publiczny sufiks). Client ID i sekret: `~/.secrets/rpg_google_customer_login_client_id` / `_client_secret` (sekret Google pokazuje tylko raz; nowy można dodać w Clients).

**Sprawdzone na LIVE:** strona logowania klienta pokazuje „Continue with Google”, klik prowadzi do ekranu logowania Google bez błędu. Pełne logowanie prawdziwym kontem - do testu Jana.

**Jak cofnąć:** w Shopify Authentication > Google > Turn off; w Google Cloud usunąć klienta albo projekt.

## 2026-12-22 - LCP strony produktu: test aplikacji na kopii (LIVE bez zmian)

**Co:** kopia LIVE #198386286858 (usunięta po teście), PageSpeed telefon, Tiamat. Kolejno wyłączane osadzenia: Progressify (A), + Easy Bundle (B), + Molin AI (C).
- LIVE bez Clarity: LCP 7,3 s, wynik 59-67
- A: LCP 7,4 s, wynik 61 | B: LCP 6,7 s, wynik 52 | C: LCP 6,8 s, wynik 52
- Rozkład LCP (C): TTFB 800 ms, opóźnienie 100 ms, ładowanie 210 ms, render 220 ms.

**Wniosek:** aplikacje nie są przyczyną LCP w laboratorium; 6,7-7,4 s to symulacja wolnego 4G przy stronie 4,3 MB (21 arkuszy CSS, ok. 1 s blokady stylów, 388 KB skryptu płatności Shopify, Molin 313 KB, Common Ninja 167 KB). U klientów LCP 1,9 s - zaliczony. Synchroniczne skrypty w head: Easy Bundle (gift-box-builder, 3 szt.) i Swym (swym-consent-manager) - wstawiają je osadzenia aplikacji, nie motyw.

**Jak cofnąć:** nic do cofania, LIVE nie był zmieniany.

## 2026-12-22 - Clarity: sprzątanie śladów + usunięta kopia testowa [CLI]

**Co:** z `config/settings_data.json` (LIVE #182160195850) usunięte 2 martwe bloki osadzeń Microsoft Clarity (clarity_js, brandAgents_js) - zostały po odinstalowaniu jako wyłączone. Wgrane `--only config/settings_data.json`. Usunięta kopia motywu „Clarity test 2026-12-22” (#198381043978). W motywie nie ma już żadnego odwołania do Clarity (słowo „clarity” w opisach kolekcji mind-flayer, lizardfolk, demon to zwykły tekst).

**Sprawdzone na LIVE:** settings_data z LIVE identyczny z repo, 0 wystąpień clarity; strona działa, 0 clarity.ms w HTML.

**Jak cofnąć:** wgrać `automation/backups/clarity-slady-20261222-2057/config/settings_data.json` (bez sensu, póki aplikacja jest odinstalowana).

## 2026-12-22 - EG Auto Add to Cart: gratisy bez klientów B2B [panel]

**Co:** w EG (panel aplikacji) 4 reguły gratisów rozdzielone wg rady wsparcia EG (Stephanie, 506 Support, 12.12):
- nowe kopie, aktywne, celowanie „Existing customers who are logged in” + „Not B2B customers”: FREE Potion - logged in (not B2B), Bonus mini 1 - logged in (not B2B), FREE CS - logged in (not B2B), monthly in cart - logged in (not B2B),
- oryginały (FREE Potion, Bonus mini 1, FREE CS, monthly in cart): celowanie z „All store visitors” na „Visitors who are not logged in customers”.
Progi i produkty bez zmian. EG przy zapisie wymusił „Do not apply any discounts” w 3 oryginałach (gratisy kosztują 0 USD, więc rabaty EG FREE Potion / FREE Monthly / BONUS RANDOM MINI nic nie robiły). CHONK DICE i Woreczki (wstrzymane) nietknięte.

**Sprawdzone na LIVE:** gość w czystej przeglądarce, koszyk 128,25 USD (15 figurek) - EG dodał 4 gratisy po 0 USD (Character Sheets, Random Free Miniature, Free Potion, FREE Mini of the Month). Do zrobienia: test Jana na koncie B2B Janotest (12 dodań, bez gratisów i bez blokady) i na zwykłym zalogowanym koncie (gratisy są).

**Jak cofnąć:** w 4 oryginałach celowanie z powrotem na „All store visitors”, 4 kopie „- logged in (not B2B)” wstrzymać albo usunąć.

## 2026-12-22 - Microsoft Clarity odinstalowany ze sklepu [panel]

**Co:** Ustawienia > Aplikacje > Microsoft Clarity > Uninstall (decyzja Jana). Razem z aplikacją zniknął jej piksel z Customer events. Przed odinstalowaniem pobrany panel Clarity z 30 dni: `automation/backups/clarity-eksport-20261222/` (PDF + CSV). Projekt Clarity y7fbxwg35x zostaje na koncie contact@rpgguild.shop (clarity.microsoft.com); Shopify w ciągu 48 h prosi Microsoft o usunięcie danych osobowych klientów, więc stare nagrania mogą zniknąć.

**Sprawdzone na LIVE:** w HTML 0 wystąpień clarity.ms i y7fbxwg35x. PageSpeed, telefon, Tiamat, 2 przebiegi: wynik 59 / 67 (przed: 34-44), TBT 400 / 130 ms (przed: 750-2260), Speed Index 4,8 s (przed: 16-19 s), Style & Layout 7,3 s (przed: 18-22 s). LCP bez zmian 7,3 s - ma inną przyczynę.

**Jak cofnąć:** zainstalować Microsoft Clarity z App Store, podłączyć istniejący projekt y7fbxwg35x, włączyć oba osadzenia w edytorze motywu.

## 2026-12-22 - Microsoft Clarity: osadzenia wyłączone na LIVE [panel]

**Co:** w edytorze LIVE (#182160195850) wyłączone oba osadzenia Clarity (Clarity JS, Clarity Agents JS). Powód: test na kopii #198381043978 - Clarity robił 13-16 s wymuszonego przeliczania układu na stronie produktu (słaba reakcja na kliknięcia, INP u klientów 362 ms). Lokalny `config/settings_data.json` podmieniony na wersję z LIVE.

**Sprawdzone na LIVE:** w HTML brak bloków i skryptu clarity.ms.

**Zostaje:** piksel Clarity w Ustawienia > Customer events (tryb „Always on”, projekt y7fbxwg35x) dalej ładuje Clarity. Panel nie ma opcji odłączenia piksela, aplikacja Clarity też nie - wyłączy go tylko odinstalowanie aplikacji (czeka na decyzję Jana).

**Jak cofnąć:** włączyć oba przełączniki w Edytor motywu > App embeds > Microsoft Clarity i zapisać; kopia sprzed zmiany: `automation/backups/clarity-off-20261222-1928/config/settings_data.json`.

## 2026-12-22 - Szybkość strony produktu: test Clarity na kopii motywu (LIVE bez zmian)

**Co:** kopia LIVE „Clarity test 2026-12-22 (kopia LIVE)” (#198381043978), na niej wyłączone osadzenia Microsoft Clarity (clarity_js, brandAgents_js) w `config/settings_data.json`. Pomiar: Google PageSpeed, telefon, Tiamat, po 3 przebiegi.

**Wynik:**
- z Clarity: wynik 40 / 44 / 36, TBT 1060 / 750 / 1480 ms, LCP 7,2-7,4 s
- bez osadzeń Clarity: wynik 57 / 50 / 35, TBT 270 / 490 / 2140 ms, LCP 6,7-7,4 s
- Clarity ładuje się dalej przez piksel w Customer Events (ustawienie sklepu, nie motywu) - w 2 z 3 przebiegów „bez” nadal 8,6-13,6 s wymuszonego przeliczania układu. Jedyny przebieg całkiem bez Clarity: wynik 50, TBT 490 ms.
- Wniosek: Clarity spowalnia reakcję strony (TBT, u klientów INP 362 ms), nie LCP. LCP w pomiarze Google ok. 7 s ma inną przyczynę (u klientów LCP 1,9 s).

**Jak cofnąć:** usunąć motyw #198381043978.

## 2026-12-22 - edrone: śledzenie przez osadzenie aplikacji (App embed) [panel]

**Co:** w edytorze LIVE (#182160195850) włączone osadzenie „Tracking and onsite (edrone)” (`shopify://apps/edrone/blocks/edrone-embed/...`), ustawienie „Wait for cookie consent” zostało domyślne (ładuje od razu, jak dotąd). Powód: Shopify od 1.03.2027 przestaje ładować skrypty dodane przez ScriptTag (`asyncLoad`), a edrone ładował się tylko tak (2 wpisy `edrone_shopify.js`). Lokalny `config/settings_data.json` podmieniony na wersję z LIVE po zmianie.

**Do dokończenia:** ekran nowych uprawnień edrone zniknął przy ponownym otwarciu aplikacji (nikt w tej sesji nie kliknął Update). Aplikacja pokazuje „Could not complete the on-site configuration”, a „Try again” kończy się 404 wewnątrz aplikacji. Osadzenie jest zapisane w motywie, ale nie renderuje się na stronie (22.12, strona koszyka i wyszukiwarki). Stary ScriptTag nadal działa, więc śledzenie nie jest przerwane. Sprawa po stronie edrone - zgłosić do supportu, potem sprawdzić, że skrypt idzie z osadzenia i że stare wpisy ScriptTag zniknęły.

**Inne skrypty ScriptTag (bez działań):** `fera.placeholder.js` - pusty plik, Fera działa już z rozszerzenia; `cloudwaysapps.com/js/storefront.js` - pusty plik (sam komentarz) po nieznanej aplikacji.

**Jak cofnąć:** wyłączyć przełącznik w Edytor motywu > App embeds > Tracking and onsite (edrone) i zapisać; kopia sprzed zmiany: `automation/backups/edrone-embed-20261222-1846/config/settings_data.json`.

## 2026-12-17 - Szybkość stron produktu: wdrożone na LIVE

**Co:** na LIVE (#182160195850) wgrane `blocks/_product-media-gallery.liquid` i `snippets/product-media.liquid` w wersji przetestowanej na kopii (commit `c19daf6`): pierwsze zdjęcie galerii z wysokim priorytetem, zamknięte okno powiększenia nie pobiera zdjęć. Ikona d20 `icon-footer-asset.svg` (MediaImage 46068764246282) podmieniona w miejscu przez `fileUpdate` na wersję 6 KB - ta sama nazwa pliku, więc stopka i ok. 104 szablony dostały ją bez zmian w szablonach.

**Sprawdzone na LIVE:** ikona 5 KB zamiast 637 KB (dwa razy na stronie), okno powiększenia pobiera 1 z 16 zdjęć zamiast 8, główne zdjęcie ma `fetchpriority=high`, strona 7,0 MB zamiast ok. 8,2 MB.

**Jak cofnąć:**
- pliki Liquid: `git checkout przed-lcp-galeria-2026-12-17 -- blocks/_product-media-gallery.liquid snippets/product-media.liquid` i push `--only` tych dwóch plików (kopie też w `automation/backups/2026-12-17-lcp/live-przed-wdrozeniem/`),
- ikona: `fileUpdate` na MediaImage 46068764246282 ze staged uploadem pliku `automation/backups/2026-12-17-lcp/live-przed-wdrozeniem/icon-footer-asset.svg` (1,76 MB), nazwa `icon-footer-asset.svg`.

**Posprzątane (17.12, OK Jana):** motyw testowy #198190891274 usunięty, plik `icon-footer-asset-lite.svg` (MediaImage 51971721527562) usunięty.

## 2026-12-17 - Szybkość stron produktu: test na kopii motywu (LIVE bez zmian)

**Co:** nowa kopia LIVE „LCP test 2026-12-17 (kopia LIVE)” (#198190891274), na niej:
- `blocks/_product-media-gallery.liquid`: pierwsze zdjęcie galerii `loading: eager` + `fetchpriority: high`; zdjęcia w zamkniętym oknie powiększenia `loading: lazy` (wcześniej pobierały się od razu, drugi komplet zdjęć).
- `snippets/product-media.liquid`: nowy parametr `fetchpriority` dla głównego zdjęcia.
- Ikona d20 `icon-footer-asset.svg` (1,76 MB, 2741 ścieżek, 637 KB po kompresji) - nowy plik `icon-footer-asset-lite.svg` (6 KB, ten sam rysunek jako obraz w SVG, MediaImage 51971721527562). Na kopii podpięty w `sections/footer-group.json` i `templates/product.json`. Oryginalny plik bez zmian.
- Próbowane i cofnięte: leniwe ładowanie dalszych slajdów galerii - w Safari na iPhonie drugi slajd się nie wczytywał.

**Wynik (General Skeleton, komputer, łącze 12 Mb/s, 3 pomiary):** LCP 1,5-2,4 s zamiast 3,1-3,7 s; strona 2,8-6,5 MB zamiast 8,1-8,3 MB. Powiększenie, galeria i ikony działają (Chromium i WebKit iPhone 15).

**Pliki:** `automation/backups/2026-12-17-lcp/` (przed/, po/, ikona, zrzuty).

**Na LIVE (po zgodzie):** pliki Liquid jak w po/; ikonę lepiej podmienić w samym pliku `icon-footer-asset.svg` (używa go stopka i ok. 104 szablony), zamiast zmieniać odwołania w szablonach.

**Jak cofnąć:** usunąć motyw #198190891274 i plik icon-footer-asset-lite.svg w Ustawienia > Pliki.

## 2026-12-17 - Brama partnerów na GitHubie, spięta z Vercelem [poza repo]

**Co:** kod bramy (`Partner-App/gateway-vercel`) jest w prywatnym repo `JanoMinesotaa/rpg-gateway` razem z historią i tagami cofnięcia. Projekt Vercela `rpg-gateway` jest połączony z tym repo: push na `main` wdraża produkcję, każda inna gałąź daje podgląd na osobnym adresie. Aplikacja Vercela na GitHubie dostała dostęp do tego repo (Settings → Installations → Vercel). Autor commitów w repo ustawiony na adres konta Vercela, bo inaczej Vercel blokuje wdrożenie.

**Test:** gałąź `test-polaczenia-vercel` (pusty commit) zbudowała podgląd `rpg-gateway-dsyedxxw9` (Ready). Produkcja bez zmian (`rpg-gateway-hfkjo7ue9`). Gałąź testowa została na GitHubie do usunięcia ręcznie.

**Jak cofnąć:** Vercel → rpg-gateway → Settings → Git → Disconnect; wdrażanie dalej działa z Maca przez `vercel deploy --prod`.

## 2026-12-16 - Plik ln-hero-xmas5.png w Plikach sklepu [poza repo]

- Co: hero maila 23 ze śniegiem o połowę bardziej przezroczystym (MediaImage 51953042718986). ln-hero-xmas4.png już nieużywane.
- Jak cofnąć: usunąć plik w Ustawienia > Pliki.

## 2026-12-16 - Plik ln-hero-xmas4.png w Plikach sklepu [poza repo]

- Co: hero maila 23 - większa figurka, większy tekst, mocniejszy śnieg (MediaImage 51953002217738). ln-hero-xmas3.png już nieużywane.
- Jak cofnąć: usunąć plik w Ustawienia > Pliki.

## 2026-12-16 - Plik ln-hero-xmas3.png w Plikach sklepu [poza repo]

- Co: hero maila 23 na szablonie hero Mini of the Month (tytuł i podtytuł od lewej, linie X, tarcza i pieczęć w rogu, goblin zamiast wilka, śnieg). MediaImage 51952976363786. ln-hero-xmas.png, ln-hero-xmas-d.png i ln-hero-xmas2.png już nieużywane.
- Jak cofnąć: usunąć plik w Ustawienia > Pliki.

## 2026-12-16 - Pliki ln-hero-xmas.png i ln-hero-xmas-d.png w Plikach sklepu [poza repo]

- Co: nowe hero maila 23 (pion na telefon, poziom na szeroki ekran; MediaImage 51952949002506, 51952949166346): napisy i figurka na środku, śnieg na całej powierzchni, tarcza i pieczęć na dolnej krawędzi. xmas-hero-body2.png już nieużywane.
- Jak cofnąć: usunąć pliki w Ustawienia > Pliki.

## 2026-12-16 - Plik xmas-hero-body2.png w Plikach sklepu [poza repo]

- Co: hero maila 23 złożone od nowa na jednolitym bordo #570E0E (MediaImage 51952931832074), żeby nie było widać prostokąta na szerokim ekranie. xmas-hero-body.jpg i xmas-hero.png już nieużywane.
- Jak cofnąć: usunąć plik w Ustawienia > Pliki.

## 2026-12-16 - Pliki xmas-torn-top-cr.png i xmas-torn-bottom-cr.png w Plikach sklepu [poza repo]

- Co: darte krawędzie maila 23 z pełnym kremowym tłem zamiast przezroczystego (MediaImage 51952827957514, 51952829563146). Stare xmas-torn-top/bottom.png już nieużywane.
- Jak cofnąć: usunąć pliki w Ustawienia > Pliki.

## 2026-12-16 - Plik xmas-hero-body.jpg w Plikach sklepu [poza repo]

- Co: hero maila 23 bez dartych krawędzi (MediaImage 51952774152458), żeby hero i darcia szły na całą szerokość okna.
- Jak cofnąć: usunąć plik w Ustawienia > Pliki (mail po wysyłce straci wtedy obrazek).

## 2026-12-16 - 5 plików do maila świątecznego 23 w Plikach sklepu [poza repo]

- Co: wgrane grafiki do maila 23 (życzenia świąteczne, edrone): xmas-hero.png (malowany goblin, MediaImage 51952660250890), xmas-torn-top.png (51952660381962), xmas-torn-bottom.png (51952661430538), xmas-team-a2.jpg (51952661463306), xmas-team-b2.jpg (51952661528842).
- Jak cofnąć: usunąć pliki w Ustawienia > Pliki (mail po wysyłce straci wtedy obrazki).

## 2026-12-16 - Plik ln-hero-misprints-gift-b2.jpg w Plikach sklepu [poza repo]

- Co: wgrane zdjęcie hero do maila 22 (Box of Misprints, edrone), gid://shopify/MediaImage/51952243671306.
- Jak cofnąć: usunąć plik w Ustawienia > Pliki (mail po wysyłce straci wtedy obrazek).

## 2026-12-16 - Kod rabatowy MISPRINTS: darmowy Box of Misprints dla subskrybentów [poza repo]

**Co:** nowy kod `MISPRINTS` (rabat z kodem, ID `gid://shopify/DiscountCodeNode/1646366294282`). Daje 50 USD zniżki na Box of Misprints, naliczane raz na zamówienie i tylko na to pudełko. Kwota pokrywa jedno pudełko na każdym rynku (najdroższe PL: 167 zł, ok. 46 USD), więc jedno pudełko jest za darmo. Przy dwóch pudełkach płaci się za drugie pomniejszone o resztę. Jedno użycie na klienta, dla wszystkich kupujących, łączy się z rabatami na produkty, na zamówienie i na wysyłkę. Ważny od 16.12.2026 00:00 do 01.01.2027 14:00 (czas polski). Wysyłkę klient płaci, chyba że dobije próg darmowej dostawy innymi produktami (pudełko po rabacie nie wlicza się do progu). Kod pod maile edrone Act III (#3 i #5 z planu grudnia). Decyzja Jana 16.12.

**Pułapka:** zwykły rabat na kwotę nie ma limitu „1 sztuka” (`discountOnQuantity` jest tylko w rabatach „kup X, dostań Y”), a 100% bez limitu dawałoby dowolną liczbę darmowych pudełek. Dlatego stała kwota naliczana raz na zamówienie.

**Test:** kasa 16.12: USD 2 pudełka + figurka: -50 USD raz; PLN 1 pudełko: 0,00 zł; EUR (DE) 1 pudełko: kostenlos.

**Jak cofnąć:** Rabaty > MISPRINTS > dezaktywuj albo usuń.

## 2026-12-15 - Pliki Shopify: 2 obrazy do maili Custom Bundle (edrone) [poza repo]

**Co:** do Plikow sklepu wgrane `ln-hero-bundle-dec2.jpg` (hero maila 21 „Build your party”) i `ln-party-young-red-dragon.jpg` (smok w mailu 20). Tylko pliki w Content > Files, nic na stronie sie nie zmienia. Maile wyeksportowane do `Black Friday 2026/11-edrone/maile/akt3-grudzien/`.

**Jak cofnac:** usunac oba pliki w Content > Files (maile przestana pokazywac te obrazy).

## 2026-12-14 - Brama CG: „MINI OF THE MONTH” bez SKU przechodzi jako BONUS [poza repo]

**Co:** zamówienie CG z pozycją bez SKU o nazwie dokładnie „MINI OF THE MONTH” (płatna dokładka z koszyka w sklepie CG, ich produkt, nie nasz) wchodzi do Base. Pozycja dostaje SKU `CG-MOTM`, nazwę „MINI OF THE MONTH (BONUS)”, cenę z zamówienia, a komentarz zamówienia dopisek „| BONUS: Mini of the Month”. Figurkę wybiera magazyn. Każda inna pozycja bez SKU (także „FREE Mini of the Month” czy „MINI OF THE MONTH - Wolf”) dalej zatrzymuje zamówienie z alarmem `missing_sku`. Decyzja Jana 14.12. Kod `Partner-App/gateway-vercel/partner/cg.ts`, commity `171d069`, `87024b4`, testy 48/48.

**Powód:** #6054 (Hiszpania, 10.12) stało od 4 dni na `missing_sku` przez tę jedną pozycję.

**Test:** wdrożenie `rpg-gateway-hfkjo7ue9` 16:15; przebieg 16:18 wpuścił #6054 do Base (168277508, status CG New), pozycja BONUS i dopisek w komentarzu na miejscu.

**Jak cofnąć:** `vercel promote https://rpg-gateway-a5kmr6wvv-jano-minesota.vercel.app`; tag `przed-motm-bonus-20261214`.

## 2026-12-14 - Zamowiona zmiana planu Advanced -> Grow (od 10.01.2027) [poza repo]

**Co:** Jan w panelu dodal konto wyplat Shopify Payments w EUR (dotad jedno konto w USD)
i zamowil zmiane planu na Grow, platnosc miesieczna. Plan zmienia sie z koncem okresu
rozliczeniowego, 10.01.2027; do tego dnia sklep dziala na Advanced.

**Dlaczego EUR:** Grow pozwala na jedno konto wyplat w walucie lokalnej (EUR albo PLN),
bez USD. Sprzedaz 12 mies.: ok. 44% USD, 37% EUR, 16% inne, 3% PLN; oplata za
przeliczenie 2% -> EUR ok. 1040 USD/rok, PLN ok. 1580 USD/rok.

**Po 10.01:** znikaja Paczkomaty InPost z kasy (swiadomie), limit 1000 wideo (jest 975).

## 2026-12-12 - Limit Grow: kolejne 80 wideo na animowany WebP (zrodlo: wideo z Shopify) [poza repo]

**Co:** 80 produktow z grupy BRAK_MASTERA (0-1 sprzedanych sztuk, najnizszy przychod,
tylko 5-sekundowe obroty) - wideo zastapione animowanym WebP tym samym procesem co 3935
wczesniej (WebP na pozycje wideo, dopiero potem fileDelete). Zrodlem jest wlasne wideo
produktu pobrane z Shopify (1080x1080), bo mastera na BigDaddy brak.

**Dlaczego:** limit planu Grow = 1000 wideo. Bylo 1055. Decyzja Jana 12.12: 78 wideo
bez produktu (banery, rolki, UGC) ZOSTAJA, zamiast tego 80 kolejnych produktow na WebP.
Cel: ok. 975 wideo, zapas ok. 25.

**Pominiete:** 15-sekundowe filmy reklamowe (np. Dungeon Blocks) - to nie obroty, ciecie
zepsuloby przekaz.

**Gdzie:** `gify/z-shopify-80/` (`przerob_80.py`, `kolejka.json`, `przebieg.log`),
arkusz `gify/KONWERSJA-wideo-na-webp.csv` (uwagi: "Grow 12.12"). Pobrane MP4 zostaja
w `gify/z-shopify-80/mp4/` jako kopia skasowanych wideo.

---

## 2026-12-12 - Wideo produktowe wymienione na animowany WebP: 3935 produktow [poza repo]

**Co zrobione:** na 3935 produktach wideo zastapione animowanym WebP (511x511,
120 klatek, 24 fps, petla). Plik wgrany na pozycje wideo, wideo skasowane
z produktu i z Plikow sklepu. Przebieg: 20 tur po 200 produktow, 11-12.12,
ok. 7 s na produkt. Zostaje 233 produkty ze statusem BRAK_MASTERA - nie bylo
z czego zrobic animacji, maja swoje wideo dalej i nikt ich nie ruszal.

**Sprawdzenie koncowe (pytany Shopify, nie dziennik skryptu):**
- 3935 / 3935 produktow: zero wideo w mediach, nasz WebP na produkcie,
- 0 skasowanych wideo wciaz istniejacych (sprawdzane po ID, nie po nazwie),
- 19 produktow mialo animacje poza pozycja 2 (tam stalo wideo) - wszystkie
  wyrownane na pozycje 2, potwierdzone po przestawieniu,
- cztery strony na zywo w Chromium i WebKit (iPhone 15): animacja laduje sie
  (naturalna szerokosc 484, na ekranie 576), zero tagow `video`.

**Pulapki, ktore kosztowaly czas - zeby nie szukac drugi raz:**

1. `socket.timeout` w Pythonie 3.9 NIE jest `TimeoutError`. Lapanka na
   `(URLError, TimeoutError)` go przepuszczala i zerwane polaczenie ubijalo
   caly przebieg zamiast odlozyc jeden produkt. Teraz lapane razem z `OSError`.
2. Po zerwaniu w polowie produktu plik bywa juz wgrany, a arkusz jeszcze nie
   zapisany (zapis co 10). Skrypt sprawdza teraz, czy nasz WebP juz jest na
   produkcie, i uzywa go zamiast wgrywac druga kopie.
3. `fileDelete` kasuje plik ze WSZYSTKICH produktow, ktore go uzywaja. Dwa
   filmy byly wspoldzielone przez produkt zwykly i jego blizniaka B2B - po
   skasowaniu przy pierwszym drugi zostawal bez wideo i bez animacji. Oba
   (Eryial-b2b, Giant Infernal Skull) wgrane recznie.
4. `fileDelete` z komunikatem "does not exist" to nie blad: lista mediow
   produktu bywa o sekunde starsza niz stan Plikow. Liczone jako sukces.
5. `productReorderMedia` dziala asynchronicznie - odczyt zaraz po przestawieniu
   pokazuje stara pozycje. Sprawdzac po kilkunastu sekundach.
6. Wyszukiwanie w Plikach po nazwie lapie obce pliki ze wspolnym slowem
   (np. `converted`). Do weryfikacji kasowania uzywac ID, nie nazwy.

**Narzedzia:** `gify/wgraj_na_shopify.py` (wgrywanie i kasowanie),
`gify/sprawdz_partie.py` (audyt - pyta Shopify o kazdy produkt osobno),
`gify/KONWERSJA-wideo-na-webp.csv` (wykaz, kolumna `wideo_usuniete`).

**Jak cofnac:** nijak. Kasowanie pliku w Shopify jest nieodwracalne, a mastery
mp4 leza na BigDaddy (dyskow na komputerze w tym projekcie nie ruszamy).

## 2026-12-11 - Partia 20: wideo wymienione na animowany WebP [poza repo]

**Co:** 20 produktow przeszlo pelna podmiane - WebP wgrany na pozycje wideo,
wideo skasowane z produktu i z Plikow sklepu. 20 z 20, zero bledow, 2,3 minuty.
Razem z proba na jednym produkcie zrobione 21, zostaje 3914.

**Sprawdzenie (nie z dziennika skryptu, tylko z API i ze strony):**
- 21 z 21 produktow: zero wideo w mediach, nasz WebP na pozycji 2,
- 21 skasowanych wideo sprawdzone po ID - zadne juz nie istnieje,
- trzy losowe strony na zywo: WebP jest, zadnego tagu `video` nie ma.

**Falszywy alarm, zeby nie szukac drugi raz:** wyszukiwanie w Plikach po
nazwie `Mattias_converted` oddaje dwa inne wideo. To nie resztka po
kasowaniu - Shopify szuka po slowach, wiec lapie wszystkie pliki z czlonem
`converted` (tu: Fighter Human Cavalier i Paladin bust, oba dalej na swoich
produktach, czekaja w kolejce). Sprawdzanie po ID jest wiarygodne, po nazwie nie.

**Podobnie z miniaturkami:** na stronie produktu zostaja adresy
`*.thumbnail.0000000000.jpg`, ale naleza do karuzeli „You may also like",
czyli do innych produktow, ktore wciaz maja wideo. W galerii produktu ich nie ma.

**Tempo:** ok. 7 s na produkt. Dla 3914 pozostalych to ok. 7-8 godzin.

**Jak cofnac:** nijak, kasowanie pliku jest nieodwracalne. Wykaz zrobionych
produktow: `gify/KONWERSJA-wideo-na-webp.csv`, kolumna `wideo_usuniete`.

## 2026-12-11 - Kasowanie wideo: fileDelete zamiast productDeleteMedia, uprawnienie write_files [poza repo]

**Co:** wideo produktowe kasujemy teraz komenda `fileDelete`, a nie
`productDeleteMedia`. Powod: `productDeleteMedia` zdejmowalo wideo tylko
z produktu, a plik zostawal w Plikach sklepu (Content > Files) i dalej
zajmowal miejsce. `fileDelete` kasuje plik i sam czysci wszystkie odwolania
do niego, wiec z produktu znika przy okazji. Jedna komenda zamiast dwoch.

**Uprawnienia:** aplikacja **Price Manager** (`gid://shopify/App/429956104193`,
handle `price-manager-42`) dostala `read_files` i `write_files`. Wersja
`price-manager-3` wydana 11.12 w Dev Dashboard. UWAGA na przyszlosc: samo
wydanie wersji NIE wystarcza - sklep dalej mial stare uprawnienia. Trzeba
otworzyc aplikacje w panelu (Ustawienia > Aplikacje > Price Manager >
Open app) i na ekranie „needs access to: Files" kliknac **Update**. Dopiero
wtedy `access_scopes.json` pokazuje nowe zakresy. Kod SMS wpisuje Jan.

**Pierwsze kasowanie na zywo:** produkt 9691090747658 (`Sunrise Maidens_E`).
Wideo `gid://shopify/Video/42615944282378` skasowane. Produkt mial 9 media,
ma 8; WebP zostal na pozycji 2, dokladnie tam, gdzie bylo wideo. Wyszukanie
pliku w Plikach po nazwie: 0 wynikow. Na zywej stronie WebP jest, zadnego
tagu `video` nie ma. Arkusz: `wideo_usuniete=tak`, zostaje 3934 produkty.

**Jak cofnac:** nijak. Skasowanie pliku w Shopify jest nieodwracalne, a po
ponownym wgraniu master dostaje nowe media ID i nowy adres CDN. Masterem
tego wideo jest mp4 na BigDaddy - dyskow na komputerze nie ruszamy.

## 2026-12-11 - Alarmy na Slacku: wyjaśnienie „Po ludzku” w wątku [poza repo]

**Co:** pod każdym alarmem bramy na #rpg-os aplikacja odpisuje w wątku trzema prostymi zdaniami: co się stało, czym grozi, co zrobić. 12 rodzajów alarmów, teksty stałe (bez AI) w `Partner-App/gateway-vercel/partner/explain.ts`, test pilnuje, że każdy alarm ma wyjaśnienie z 3 zdań. Commit `dd1423e`.

**Slack:** aplikacja „RPG Gateway Alarmy” dostała uprawnienie `chat:write`, ponownie zainstalowana na #rpg-os i dodana do kanału (kanał prywatny, `/invite` było zablokowane, poszło przez Szczegóły kanału → Agents & apps). Klucz bota w `~/.secrets/rpg-gateway-slack-bot.env` i w Vercel (`SLACK_BOT_TOKEN`, `SLACK_ALARM_CHANNEL`). Gdy bot zawiedzie, alarm idzie starym webhookiem.

**Test:** alarm testowy „TEST - Zamówienie #1010 (tista) …” 11.12 11:08 na #rpg-os, wątek z wyjaśnieniem się pojawił.

**Jak cofnąć:** `vercel promote https://rpg-gateway-6t135985i-jano-minesota.vercel.app`; tag `przed-alarmy-po-ludzku-20261211`.

## 2026-12-11 - Proba na jednym produkcie: animowany WebP obok wideo [poza repo]

**Co:** `Sunrise Maidens_E` (5e Paladin | DnD Female Paladin Oath of Devotion
Miniature, produkt 9691090747658) dostal animowany WebP
`5e-paladin-dnd-female-paladin-oath-of-devotion-miniature.webp` (media
51889117856010) na pozycji 2, czyli dokladnie tam, gdzie stalo wideo. Wideo
42615944282378 ZOSTALO - zjechalo na pozycje 3. Tryb `--bez-usuwania`, wiec
na produkcie sa teraz oba.

**Dlaczego:** pierwsza proba calego mechanizmu na zywym sklepie przed masowa
podmiana 3935 produktow. Usuniecie wideo jest nieodwracalne, wiec najpierw
sprawdzamy sam przebieg: wgranie, status READY, przestawienie pozycji.

**Pliki zrodlowe:** `output animated webp` w folderze projektu (iCloud),
3935 plikow, 6,12 GB, nazwa w nazwe zgodne z arkuszem
`gify/KONWERSJA-wideo-na-webp.csv` - zero brakow, zero nadmiarowych.
Kazdy 511x511, 120 klatek, mediana 1,56 MB.

**Test (playwright-cli, Chromium 1280 i WebKit iPhone 15):** WebP stoi na
pozycji 2 galerii, animacja gra w obu silnikach, obraz ostry. Shopify nie
przekodowuje animowanego WebP - przy naglowku `Accept: image/webp` oddaje
oryginal 1,50 MB ze 120 klatkami, niezaleznie od `&width=720/1350`.
Klientom bez obslugi WebP CDN podaje animowanego GIF-a 3,04 MB
(`source-type: image/webp`, `content-type: image/gif`) - dotyczy to tylko
bardzo starych przegladarek.

**Jak cofnac:** skasowac media 51889117856010 z produktu 9691090747658
(`productDeleteMedia`). Wideo nietkniete, wiec nie ma czego odtwarzac.
Zrzuty: `gify/proba-1-produkt/live-webp.png` (desktop),
`live-strona-iphone.png` (iPhone).

## 2026-12-11 - Tista: zamówienia prosto do grupy TistaMinis, alarm „zwykłe Wysłane” [poza repo]

**Co:**
- Base, grupa TistaMinis: statusy przemianowane na `Tista New` (384299), `Tista In progress` (384300), `Tista Shipped` (384301), dodane `Tista Braki` (388827), `Tista Ready` (388828), `Tista Spakowane` (388829). Nazwa pełna (dla kupującego) bez zmian.
- Brama (`Partner-App/gateway-vercel`, commity `c1a05f0`, `a0b5fa7`): nowe zamówienia Tisty trafiają od razu do `Tista New` zamiast do „Nowe zamówienia”. Tracking wraca do Tisty po `Tista Shipped`, jak dotąd.
- Nowy alarm na Slacku: zamówienie partnera (Tista, CG) w zwykłym „Wysłane” (143850) - numer przesyłki wtedy nie wraca do partnera.

**Dlaczego:** zamówienie Tisty #285920 (Base 165863165) szło zwykłą ścieżką produkcji i 10.12 Dymitr ręcznie przeniósł je do grupy TistaMinis (historia statusów w Base: API → Nowe zamówienia 28.11, potem tylko Dymitr; żadnej automatyzacji). Decyzja Jana: Tista ma działać jak CG, z własną grupą od pierwszej minuty.

**Test:** 5 symulacji na sklepie testowym podpiętym na chwilę pod statusy Tisty (#1009, #1010): wejście do Tista New, przejście przez statusy produkcji bez zmian w Shopify, Tista Shipped → tracking w Shopify (Fulfilled), zwykłe Wysłane → alarm i brak trackingu, dwa zamówienia naraz bez duplikatów. Kopie testowe w koszu Base, w bramie `cancelled`. Testy 44/44.

**Jak cofnąć:** `vercel promote https://rpg-gateway-36wgg8xg9-jano-minesota.vercel.app` (stan przed zmianą Tisty, z alarmem) albo `https://rpg-gateway-7i6heh0ru-jano-minesota.vercel.app` (sprzed całej zmiany); tag `przed-tista-grupa-20261211`. Stare nazwy statusów: `~/.secrets/rpg-gateway-backup/base-statusy-tista-przed-20261211.txt`.

## 2026-12-10 - Folder mp4_2_webp: 3935 gotowych plikow na BigDaddy [poza repo]

**Co:** na BigDaddy powstal folder `mp4_2_webp` z 3935 realnymi plikami mp4 do
przerobienia (44 GB). Kazdy master skopiowany z `Rendery_RPG` od razu pod
DOCELOWA nazwa - ta sama, pod ktora ma wyjsc WebP, tylko z koncowka .mp4.
Dzieki temu drugi komputer przerabia caly folder jedna komenda, a nazwy
wychodza same.

**Dlaczego tak, a nie manifestem:** manifest kazal szukac plikow po calym
drzewie `Rendery_RPG` i dopasowywac nazwy - to byl ten sam mechanizm, ktory
wczesniej wysypal sie na polskich znakach (NFD kontra NFC). Zebranie plikow
w jednym folderze usuwa caly ten problem: nazwy sa teraz czystym ASCII,
nie ma czego dopasowywac. Manifest skasowany, nie jest juz potrzebny.

**Skrypt przerobiony na tryb folderowy** (`konwertuj-na-webp.ps1`): bierze
wszystko z `-Zrodlo`, zapisuje pod ta sama nazwa do `-Wyjscie`, pomija to,
co juz jest. Domyslnie `\\BigDaddyDATA\RPG Guild\mp4_2_webp` ->
`\\BigDaddyDATA\RPG Guild\_webp-out`.

**Hamulec w skrypcie:** po 20 plikach liczy srednia wage. Ponizej 0,3 MB
zatrzymuje sie z komunikatem - bez tego nocna konwersja moglaby zrobic 3900
plikow bez animacji i wyszloby to dopiero rano.

**Sprawdzone:** 3935 plikow w folderze, zero brakow, zero nadmiarowych, zero
pustych, zero niedokonczonych; trzy losowe pliki przez ffprobe - 1080x1080,
30 fps, 299 klatek, czyli prawidlowe mastery.

**Niesprawdzone:** skladni PowerShell dalej nie da sie zweryfikowac - na Macu
nie ma `pwsh`. Stad hamulec po 20 plikach i kontrola wagi.

**Skrypt pomocniczy:** `gify/kopiuj_do_mp4_2_webp.py` (wznawialny, kopiuje pod
nazwa tymczasowa i zmienia ja dopiero po udanym zapisie).

**Jak cofnac:** usunac z BigDaddy folder `mp4_2_webp`. W sklepie zadnej zmiany.

---

## 2026-12-10 - Paczka konwersji na BigDaddy, poprawka zapisu polskich znakow [poza repo]

**Co:** paczka dla drugiego komputera lezy na BigDaddy w `_KONWERSJA-WEBP`
(obok `Rendery_RPG`). Dograne 173 mastery, ktorych na dysku nie bylo,
do `Rendery_RPG/_mastery-dogrywka` (4,2 GB). Zakres manifestu: pelne 3935
plikow - drugi komputer robi 100%, na Macu nic sie nie konwertuje.

**Znaleziony blad, ktory by to wysypal:** 3709 z 3935 sciezek w manifescie bylo
zapisanych w rozlozonej formie Unicode (NFD) - "Zwazone" jako "z" + osobny znak
kropki, bo tak macOS oddaje nazwy z udzialu SMB. Windows oczekuje formy zlozonej
(NFC) i nie dopasowalby tych folderow. Bez poprawki Janek dostalby ok. 3709
bledow "brak mastera" po kilku godzinach pracy.

Poprawione na trzy sposoby, zeby to nie wrocilo:
1. wszystkie sciezki w manifescie zlozone do NFC
2. nazwy 173 dogranych masterow zamienione na czysty ASCII (dwa pliki mialy
   znaki spoza ASCII, m.in. "Aidin")
3. skrypt PowerShell dostal funkcje `Znajdz-Plik`, ktora przy nietrafionej
   sciezce dopasowuje nazwy katalog po katalogu, porownujac po normalizacji

**Proba wstepna w skrypcie:** przed cala robota skrypt sprawdza piec pierwszych
wierszy manifestu i zatrzymuje sie z czytelnym komunikatem, jesli ktorys master
jest niewidoczny. Lepiej stanac na starcie niz po kilku godzinach.

**Niesprawdzone:** skladni skryptu PowerShell nie udalo sie zweryfikowac -
na Macu nie ma `pwsh`. Pierwsze uruchomienie u Janka jest jednoczesnie
sprawdzeniem skryptu; dlatego proba wstepna na pieciu plikach.

**Dubel w manifescie, prawidlowy:** produkt 9574295175434 ma DWA wideo z tego
samego mastera (`TemplarKing_Bear`), wiec manifest ma 3935 wierszy przy 3934
unikalnych plikach zrodlowych. Oba wideo dostana wlasny WebP.

**Sciezka do BigDaddy w tej sesji:** powloka nie widzi `/Volumes/RPG Guild`,
ale ten sam dysk jest dostepny pod `/System/Volumes/Data/Volumes/RPG Guild`.
Skrypt `gify/dograj-mastery-na-bigdaddy.sh` probuje obu.

**Jak cofnac:** usunac z BigDaddy foldery `_KONWERSJA-WEBP`
i `Rendery_RPG/_mastery-dogrywka`. W sklepie zadnej zmiany.

---

## 2026-12-10 - Faza 2: decyzja WebP zamiast GIF, narzedzia i podzial pracy [poza repo]

**Co:** zmiana kierunku calej operacji - zamiast GIF-ow robimy animowane WebP.
Zbudowane narzedzia, rozpisany podzial pracy na dwa komputery. W sklepie nic
nie zmienione poza testem na produkcie Aura (wpis wyzej).

**Decyzje Jana, 10.12.2026:**
- format: animowany WebP (zastepuje wczesniejsza regule "zawsze GIF, nigdy WebP")
- 511 px, 24 fps, quality 70, metoda kompresji 5, 5 sekund, petla bez konca
- 44 osierocone obrotowki (filmy niepodpiete do zadnego produktu): do usuniecia
- 3 darmowe gratisy (Free Potion, Random Free Miniature, FREE Mini of the Month):
  zostaja na wideo mimo zerowego przychodu
- 233 produkty bez rozpoznanego mastera: pomijamy, zostaja na wideo

**Rachunek limitu po tych decyzjach:** 747 (sprzedaz 4+) + 34 marketingowe
+ 233 pominiete = 1014 przy limicie 1000. Czternascie za duzo. Do zamkniecia
przed przelaczeniem planu: podniesienie progu z 4 na 5 sztuk. Zrzucenie calego
poziomu "4 sztuki" daje 847 z 1000, zapas 153.

**Zakres konwersji:** 3935 plikow (3911 DO_ZROBIENIA + 24 DO_SPRAWDZENIA).
Srednia waga wyjscia zmierzona na 210 plikach: 1,41 MB (od 0,95 do 2,35).
Calosc ok. 5,4 GB.

**Podzial pracy (decyzja Jana):**
- drugi komputer (Windows, dostep do BigDaddy): 3581 plikow, paczka
  `gify/do-konwersji-na-drugim-kompie/` - skrypt PowerShell, manifest, instrukcja
- ten Mac: 144 pliki, ktorych master jest tylko w kopii lokalnej
- zrobione przed podzialem: 210 plikow

**Nowe narzedzia:**
- `gify/mp4_na_webp.py` - konwersja na Macu, pamieta postep w arkuszu,
  pliki powstaja pod nazwa tymczasowa (przerwanie nie zostawia pliku udajacego
  gotowy)
- `gify/wgraj_na_shopify.py` - masowa podmiana na sklepie. Kolejnosc wymuszona
  w kodzie: wgraj WebP -> czekaj na READY -> przestaw na pozycje wideo ->
  DOPIERO wtedy usun wideo. Blad na dowolnym z pierwszych trzech krokow zostawia
  wideo nietkniete. Tryb `--bez-usuwania` na pierwsza partie, `--partia N`
  na porcje, obsluga limitu zapytan Shopify (THROTTLED) z odczekaniem.
- `gify/KONWERSJA-wideo-na-webp.csv` - arkusz sledzenia, kolumny `gif_*`
  przemianowane na `webp_*`, 4168 wierszy, nazwy plikow wyjsciowych nadane
  z gory wszystkim 3935 wierszom (Shopify bierze nazwe z pliku i pokazuje ja
  w adresie CDN, wiec musi byc ustalona po obu stronach)

**Nazewnictwo plikow:** z tytulu produktu, np.
`artificer-5e-dnd-artificer-human-miniature.webp`. Przy powtorzeniu tytulu
doklejane szesc ostatnich cyfr product_id.

**Jak cofnac:** nic do cofania - zadnej zmiany w sklepie. Pliki robocze
w `/Users/janstarosta/Downloads/mp4 to gif converter/webp-out/` (230 plikow,
325 MB) do skasowania po zakonczeniu calej operacji.

---

## 2026-12-10 - TEST animowany WebP zamiast GIF-a, produkt Aura `[poza repo]`

**Co:** na produkcie *5e Rogue | DnD Rogue Assasin Ranger Miniature*
(`gid://shopify/Product/8580401103114`, `/products/5e-rogue-assasin-ranger-miniature`)
DODANY animowany WebP jako dziewiate medium. Nic nie usuniete, wideo
`Aura_converted.mp4` (`39802641449226`) zostaje na pozycji 2.

- dodane: `aura-test-511px.webp`, media ID `51879053459722`, 511x511, 120 klatek,
  24 fps, 42 ms na klatke, petla bez konca, 1,20 MB, mimeType `image/webp`
- stan sprzed testu: `gify/test-shopify/aura-przed-testem.txt`

**Dlaczego:** decyzja Jana z 10.12.2026 - zamiast GIF-ow robimy animowane WebP.
Trzeba bylo sprawdzic, czy Shopify w ogole przyjmuje animowany WebP jako medium
produktu i co z nim robi CDN.

**Co pokazal test:**
1. Shopify przyjmuje animowany WebP jako `MediaImage`. Status READY, animacja
   w calosci (120 klatek, petla 0).
2. **Przegladarka dostaje plik 1:1, bez przeliczenia** - 1 261 690 B wobec
   1 261 646 B zrodla. Dla GIF-a Shopify przeliczal (2,97 MB -> 0,55 MB WebP);
   dla WebP przepuszcza zrodlo.
3. **Shopify nigdy nie powieksza.** Motyw prosi w `srcset` o `width=1350`
   i `width=1024` - oba zwracaja zrodlowe 511 px. Czyli szerokosc pliku
   zrodlowego decyduje o tym, co widzi klient.
4. **Zmniejszanie pogarsza wage.** `width=450` zwraca 1,78 MB, czyli WIECEJ niz
   zrodlo 511 px. Przeliczanie animacji przez CDN Shopify jest nieoplacalne -
   lepiej wgrywac dokladnie te szerokosc, ktora ma trafic do klienta.
5. **Przegladarka bez WebP dostaje GIF 4,61 MB** (Shopify konwertuje w locie).
   Dotyczy tylko bardzo starych przegladarek.
6. **Strona pobiera plik DWA razy** - `width=1350` dla galerii glownej
   i `width=1024` dla miniatury, to dwa rozne adresy, wiec 2 x 1,20 MB
   na jedno wejscie na karte produktu. To samo dzialo sie przy GIF-ie,
   ale przy ciezszym pliku kosztuje wiecej.

**Krzywa wagi** (Aura, 511 px, quality 70, 5 s): 8 fps 0,41 MB · 12 fps 0,60 MB ·
16 fps 0,80 MB · 20 fps 1,00 MB · 24 fps 1,20 MB. Liniowo, ok. 10 kB na klatke.
Dla porownania GIF 511 px 8 fps 256 kolorow wazyl 3,6-3,9 MB w zrodle
i 0,55 MB po przeliczeniu przez Shopify - czyli WebP przy 8 fps jest lzejszy
NA STRONIE i ma pelna palete zamiast 256 kolorow.

**Dlugosc 5 s potwierdzona:** master z BigDaddy ma 9,97 s i 299 klatek, ale to
DWA pelne obroty - klatka z 0 s i z 5 s sa takie same. Ciecie do 5 s nie gubi nic.

**Narzedzie:** `gify/test-shopify/shopify_media.py` (dopisana obsluga zmiennej
`RPG_PID`, zeby dalo sie wskazac inny produkt niz Oliphant). Konwersja:
ffmpeg wyciaga klatki PNG, `img2webp -lossy -q 70 -m 6 -d 42 -loop 0` sklada
animacje. Uwaga: ffmpeg z Homebrew na tym Macu NIE ma kodera `libwebp`,
wiec skrypt Jana w PowerShellu (`-c:v libwebp`) nie zadziala tu bez przebudowy
ffmpega - stad droga przez `img2webp` z pakietu `webp`.

**Jak cofnac:** usunac medium `51879053459722`
(`RPG_PID="gid://shopify/Product/8580401103114" python3 gify/test-shopify/shopify_media.py usun gid://shopify/MediaImage/51879053459722`).
Zdjecia i wideo produktu nietkniete, wiec po usunieciu produkt wraca do stanu
z `aura-przed-testem.txt`.

---

## 2026-12-10 - Faza 2 wideo→GIF: listy produktów i arkusz śledzenia [poza repo]

**Co:** Przygotowane listy do masowej konwersji filmów produktowych na GIF-y
(zejście z planu Advanced na Grow). Żadna zmiana w sklepie nie została wykonana -
to na razie tylko odczyty i pliki CSV w `gify/`.

**Gdzie:** `gify/wideo-ZOSTAJE-2026-12-10.csv`, `gify/wideo-DO-KONWERSJI-2026-12-10.csv`,
`gify/KONWERSJA-wideo-na-gif.csv` (arkusz śledzenia), `gify/KONWERSJA-brak-masterow.csv`,
`gify/wideo-nieproduktowe-2026-12-09.csv`.

**Dlaczego:** Limit planu Grow to 1000 filmów i modeli 3D razem. Stan sklepu:
4988 filmów w Plikach, z czego 4910 wisi na produktach (4920 odwołań na 4915
produktach; 10 plików współdzielonych) i 78 nieproduktowych (34 marketingowe
+ 44 osierocone obrotówki).

**Przyjęty próg (decyzja Jana, 10.12.2026):** film zostaje na produktach, które
sprzedały **4 lub więcej sztuk**. Rankowanie po sztukach, nie po przychodzie.
Powód progu, nie liczby: sprzedaż jest skrajnie płaska (pozycja 900 rankingu =
3 sztuki, pozycja 1500 = 2 sztuki), więc cięcie na konkretnej liczbie byłoby losowe.
- zostaje: 749 produktów = 747 plików
- do konwersji: 4166 produktów = 4163 pliki
- po akcji: 747 + 34 marketingowe = 781 przy limicie 1000, zapas 219

**Dopasowanie do masterów MP4** (BigDaddy `/Volumes/RPG Guild/Rendery_RPG`, 5548 plików
+ lokalna kopia 2209): 3911 DO_ZROBIENIA, 24 DO_SPRAWDZENIA (kilka masterów pod tą samą
nazwą, np. `Krasnoludy_3` vs `Krasnoludy_3_V2`), 233 BRAK_MASTERA (157 z nazwą
z masowego importu `107811_db5_33878_<uuid>`, 76 z czytelną nazwą bez pliku na dysku).
Dopasowanie trójstopniowe: nazwa pliku → SKU → SKU wariantu. Skrypt:
`/private/tmp/.../scratchpad/dopasuj.py` (do przeniesienia do repo przed startem konwersji).

**Jak cofnąć:** nic do cofania - same pliki CSV, zero zmian w sklepie.

**Uwaga na przyszłość:** usunięcie wideo produktowego jest nieodwracalne (po ponownym
wgraniu nowe media ID i nowe adresy CDN). Kolejność na każdym produkcie musi być:
wgraj GIF → sprawdź → dopiero usuń wideo. Mastery trzymamy do końca całej operacji.
Po akcji obowiązuje reguła: nowy produkt domyślnie dostaje GIF, film tylko gdy wypycha
z listy słabiej sprzedający się produkt.

# Dziennik zmian - motyw RPG Guild

Motyw `RPG GUILD theme 2025`, ID `182160195850`, sklep `rpg-guild.myshopify.com`.

Zapis prowadzony dla dewelopera. Każdy wpis mówi **co**, **gdzie**, **dlaczego**
i **jak cofnąć**. Zmiany wykonane poza repozytorium - przez Admin API, MCP albo
ręcznie w panelu Shopify - są oznaczone `[poza repo]`, bo nie ma po nich commita.

Konwencja: najnowsze na górze.

---

## 2026-12-09 - TEST GIF zamiast wideo, produkt Oliphant `[poza repo]`

**Co:** na produkcie *Oliphant 5e | DnD Elephant Gladiator* (`gid://shopify/Product/9694385537290`,
`/products/gladiator-oliphant-5e-warrior-miniature`) zdjęte wideo, w jego miejsce
wgrany animowany GIF.

- usunięte: wideo `Achilles_converted.mp4`, media ID `42729622438154`, było na pozycji 2
- dodane: `oliphant-test-511px.gif`, media ID `51872374259978`, 511x511, 40 klatek, 5 s, 2,97 MB
- GIF ustawiony na pozycję 2, alt przeniesiony z wideo bez zmian
- pozostałe 7 obrazów i ich kolejność nietknięte

**Dlaczego:** test przed projektem podmiany wideo na GIF-y. Sklep przekroczył limit
5000 wideo na Shopify, co trzyma go na planie Advanced; animowane obrazy zwalniają ten limit.
Test sprawdza, jak GIF wygląda i waży na żywej karcie produktu.

**Co pokazał test:** animacja przechodzi przez CDN Shopify bez szwanku (40 klatek,
120-130 ms, pętla bez końca). Shopify sam serwuje ten GIF przeglądarkom jako
**animowany WebP o wadze 0,55 MB** zamiast 2,97 MB - czyli lżej niż wideo, które
zastąpił (1,59 MB). Plik GIF zostaje tylko plikiem źródłowym w Shopify.

**Jak cofnąć:** wgrać `gify/test-shopify/PRZYWROC-oliphant-original.mp4` jako wideo
produktu, przestawić na pozycję 2, usunąć medium `51872374259978`. Stan sprzed zmiany
w `gify/test-shopify/oliphant-przed-testem.json`. Narzędzie: `gify/test-shopify/shopify_media.py`.
Uwaga: ponowne wgranie tworzy NOWE media ID i nowe adresy CDN - stare nie wracają.

**Status:** ZAKOŃCZONE I COFNIĘTE 2026-12-09. Wideo wróciło na produkt
(`gid://shopify/Video/51872579944714`, plik `Achilles_converted.mp4`), GIF testowy usunięty,
kolejność mediów jak przed testem. Sprawdzone pole po polu: długość 5,010 s, 1080x1080,
1,45 MB, 4 wersje odtwarzania, alt i nazwa pliku identyczne.

Uwaga dla dewelopera: wideo ma NOWE media ID i nowe adresy CDN - stare
(`42729622438154`) nie wróciło i nie wróci. Jeśli gdziekolwiek w motywie, metapolach
albo integracjach było zapisane na sztywno stare ID wideo, trzeba je podmienić.
Przy okazji: aplikacja client_credentials nie ma `write_files`, więc nazwy pliku nie
da się poprawić przez `fileUpdate` - nazwę ustawia się nazwą wysyłanego pliku.

---

## 2026-12-09

### [poza repo] LIVE: usunięte 8 szablonów kontekstowych (faza 3, próba generalna Grow)
Za zgodą Jana usunięte z motywu LIVE: `templates/index.context.b2b.json`, `templates/index.context.france.json`,
`templates/cart.context.b2b.json`, `templates/collection.all-miniatures.context.b2b.json`,
`sections/footer-group.context.b2b.json`, `templates/page.about-us.context.{germany,austria,france}.json`.
Ich rolę przejęły łatki w zwykłych szablonach (wpis wyżej). Sprawdzone publicznie: sekcje strony głównej FR
i „O nas” DE/AT/FR bez zmian, widżet mapy ma te same ID co przed (DE/AT 5931706a, FR 20987516);
strona główna, all-miniatures, koszyk na komputerze i iPhone Safari OK.
Kopia: `grow-b2b/backup/182160195850_kontekstowe_20261209-133539/`. Cofnięcie: wgrać te pliki z kopii
(`themeFilesUpsert`, te same nazwy).

### [poza repo] Usunięte 3 nieużywane motywy testowe
`ED preview 2026-11-30` (197440471306), `ALPHA 2026-09-17 - backup przed naprawa linkow` (194190704906),
`Copy of RPG GUILD theme 2025` (193425342730). Na prośbę Jana, wybór Claude'a. Nieodwracalne.
Zostają: LIVE, Bloggle (NEVER DELETE), Główny, Główny Redesign 1.0, Horizon, GROW test (do usunięcia po zmianie planu).

### [poza repo] LIVE: paczka B2B pod Grow wgrana (faza 2)
Wgrane `grow-b2b/deploy_b2b.py 182160195850 --live` po akcepcie fazy 1 na teście (Jan, 09.12.2026):
sekcje `product-list`, `collection-selector`, `header-announcements` (pasek powitalny B2B EN/DE/FR),
szablony `index`, `cart`, `collection.all-miniatures`, `page.about-us` (łatki B2B), nowe `blocks/b2b-seal.liquid`
i `assets/b2b-seal.webp`, tłumaczenia DE/FR. Odczyt kontrolny wszystkich plików OK. Widok publiczny bez zmian
(komputer + iPhone Safari). Na Advanced klient B2B nadal dostaje szablony kontekstowe, więc pieczęć, ukryta karuzela
i zakładki ras B2B zadziałają po ich usunięciu (próba generalna); pasek B2B działa od razu.
Cofnięcie: `python3 deploy_b2b.py 182160195850 --live --rollback backup/182160195850_20261209-132829`.

### [poza repo] Motyw testowy GROW (196657512714): pasek „B2B” i pieczęć B2B
Tylko motyw testowy, LIVE bez zmian. Wgrane `grow-b2b/deploy_b2b.py`, źródła w `grow-b2b/` (`build_deploy.py`,
`patch_templates.py`, `theme-new/`).
- `sections/header-announcements.liquid`: klient B2B widzi w pasku ogłoszeń stały napis „Welcome, partner! You've entered the Guild's B2B armory” (EN; DE i FR tłumaczone w kodzie po `request.locale.iso_code`) zamiast przewijanych ogłoszeń.
- Nowy blok `blocks/b2b-seal.liquid` + `assets/b2b-seal.webp`: pieczęć B2B tylko dla B2B i tylko na komputerze,
  w sekcji z nagłówkiem „The Guild's most marvelous equipment” (`section_UFRUHm`), zaraz za nagłówkiem;
  grupa z nagłówkiem ma szerokość „dopasuj”. Położenie i wielkość z edytora.
  Poprawka tego samego dnia: środek pieczęci jak moneta (otok, wytłoczony napis „B2B” „B” przy otoku, „2” trochę większa, wg szkicu Jana, generator `grow-b2b/seal_b2b_center.py`), 75 px, 30 px niżej, środek monety na wysokości środka nagłówka.
Dlaczego: oznaczenie strony dla klientów hurtowych po przejściu na Grow (bez szablonów kontekstowych).
Cofnięcie: `python3 deploy_b2b.py 196657512714 --rollback backup/196657512714_20261209-114731` (stan przed paskiem B2B; blok pieczęci zostaje na motywie, ale nic go nie używa).

## 2026-12-08

### [poza repo] Kolekcje ras B2B dla zakładek strony głównej
Nowe kolekcje ręczne, tylko produkty z tagiem `B2B` skopiowane z kolekcji ras:
`elf-5e-b2b` (239), `goblin-5e-b2b` (30), `wizard-5e-b2b` (84), `tiefling-5e-b2b` (32).
Sortowanie: bestsellery. Opublikowane w sklepie internetowym, ukryte przed wyszukiwarkami (`seo.hidden`).
Dlaczego: zakładki B2B brały pierwsze 8 produktów ze wspólnych kolekcji, gdzie wersje B2B stoją na końcu,
więc klient B2B widział 1-2 figurki. Wspólne kolekcje bez zmian.
Zakładki B2B wskażą na nie po wgraniu paczki Grow (`grow-b2b/patch_templates.py`); na teście 196657512714 od 08.12.
Nowe produkty B2B trzeba dodawać też do tych kolekcji (są ręczne, produkty B2B nie mają tagu rasy).
Cofnięcie: usunąć 4 kolekcje, ID w `grow-b2b/b2b_collections_rollback.json`.
Zmiana 08.12 (wieczór): sortowanie przestawione na ręczne. Na początku produkty z GIF-em lub wideo (GIF to drugie zdjęcie,
widoczne po najechaniu na kartę), w dotychczasowej kolejności bestsellerów, potem reszta. Pierwsze 8 w każdej kolekcji ma GIF.
Nowy produkt B2B z GIF-em trzeba wstawić ręcznie wyżej. Cofnięcie: sortowanie z powrotem na „Bestsellery”.

### [poza repo] Brama CG: adresy zamówień Etsy z Shippo
- **Co:** zamówienie z Etsy, które przychodzi do Order Desk bez adresu, dostaje adres z Shippo (Nick podłączył tam Etsy 6.12). Adres wpisany ręcznie w Order Desk ma pierwszeństwo; gdy Shippo nie odpowie, zamówienie czeka jak dotąd. Kod `Partner-App/gateway-vercel/partner/shippo.ts` (commit `6519622`), token w Vercel `CG_SHIPPO_TOKEN`, lokalnie `~/.secrets/cg_shippo.key`.
- **Dlaczego:** od 1.12 Nick nie dopisywał adresów ręcznie; 17 zamówień Etsy z naszych krajów stało w Order Desk do tygodnia.
- **Sprawdzone:** testy 44/44, próba na sucho 17 do Base i 12 US/GR pominiętych; przebieg 15:33 utworzył 17 zamówień (Base 167289113-167289130), wszystkie CG New z pełnym adresem.
- **Jak cofnąć:** `vercel rollback https://rpg-gateway-cm83ajas9-jano-minesota.vercel.app` albo usunąć `shippoTokenEnv` z `partners.ts` i wdrożyć (tag `przed-shippo-20261208`). Utworzone zamówienia zostają w Base.

### [poza repo] Bramy partnerów przełączone z Val Town na Vercel
- **Co:** CG (Order Desk), Tista (aplikacja Shopify) i Model-Creator (API) obsługuje od 12:20-12:32 nowa brama `https://gateway.rpgguild.shop` (Vercel `rpg-gateway` + Turso, repo `Partner-App/gateway-vercel`).
  - stara brama partnerów (`janstarosta/rpg-partner-gateway`) przełącznik `off` od 12:20; jej baza (77 zamówień, 3 sklepy) przeniesiona do nowej.
  - webhooki Shopify Tisty i sklepu testowego (po 5) przepięte na `gateway.rpgguild.shop/webhooks/<partner>` (`tools/repoint-webhooks.ts`).
  - stara brama MC (`janstarosta/model-creator-gateway`) w trybie `forward`: `/v1/*` idzie 1:1 do nowej; baza (65 zamówień) przeniesiona.
  - alarmy na Slacku #rpg-os; strażnik GitHub Actions `JanoMinesotaa/rpg-gateway-watchdog` co 20 min czyta `/status`.
- **Dlaczego:** Val Town od 10.12 tylko do odczytu, 10.01.2027 wyłączenie. Przed przełączeniem 48 h trybu cień bez różnic (3 nowe zamówienia, 8 wysyłek, 0 błędów).
- **Sprawdzone:** pierwszy przebieg 12:33 bez błędów; webhook z poprawnym podpisem 200, ze złym 401; zamówienie T1042-1 identyczne spod starego i nowego adresu MC.
- **Otwarte:** sklep CG (`cgshop`, kopia testowa) zwraca 403 spoza listy IP aplikacji; od 1.01.2027 lista IP obowiązuje też Tistę i CG, a Vercel nie ma stałego IP - do rozwiązania przed 1.01. Model-Creator zmienia adres do 5.01 (mail po akcepcie Jana).
- **Jak cofnąć (do 10.01):** nowa brama `tools/admin.sh partner /admin/mode '{"mode":"off"}'`, stara `/admin/mode` `on`; webhooki z powrotem na stary adres tym samym narzędziem (adres w kodzie); MC: stara `on`, nowa `off`. Kopie baz: `~/.secrets/rpg-gateway-backup/`.

## 2026-12-04

### [poza repo] Odinstalowana aplikacja Delivery Timer (LAUNCHTIP)
- **Co:** aplikacja Delivery Timer odinstalowana w panelu (Ustawienia > Aplikacje), powód „Not using app now”.
- **Dlaczego:** od 1.12 szacowaną dostawę pokazuje własny blok motywu `blocks/estimated-delivery.liquid`; osadzenie aplikacji było już wyłączone. Jan 4.12 kazał usunąć aplikację. Stary widżet („Crafting”) był widoczny tylko w motywach podglądowych.
- **Uwaga:** opłaty za użycie z tego okresu mogą jeszcze pojawić się na rachunku 11.12 (komunikat Shopify przy odinstalowaniu).
- **Jak cofnąć:** zainstalować Delivery Timer ponownie z App Store - ustawienia aplikacji przepadły.

### [poza repo] Bramy partnerów: wyłącznik i eksport bazy (Etap 0 migracji z Val Town)
- **Co:** w obu bramach na Val Town (`janstarosta/rpg-partner-gateway`, `janstarosta/model-creator-gateway`) wyłącznik w SQLite (fail closed: nieczytelny = brama nic nie robi), sprawdzany na starcie przebiegu i przy każdym zamówieniu oraz numerze przesyłki. Chronione adresy `/admin/state`, `/admin/mode`, `/admin/export`, zapis startu i końca przebiegu. W MC tryb `forward`: `/v1/*` 1:1 na `gateway.rpgguild.shop`, odpytywanie Base stoi.
  - kod: `Partner-App/gateway` commit b8f0f4e, `Model-Creator/gateway` commit 61cdadb.
  - token adresów admin wyliczany z istniejącego sekretu (`TOKEN_KEY` / `CALLBACK_SECRET`), bez nowych zmiennych.
- **Dlaczego:** od 10.12 Val Town tylko do odczytu; wszystko, co stara brama ma umieć przy przełączeniu na Vercel, musi być wgrane wcześniej (`Partner-App/PLAN-migracja-vercel-2026-12.md`).
- **Sprawdzone 4.12 19:40-19:43:** obie bramy `/health` 200, ręczny przebieg na nowym kodzie normalny (CG 40/41, Tista 1, 0 błędów), MC przebieg bez błędów, eksport pełny (brama partnerów 74 zamówienia, 3 sklepy; MC 65 zamówień), bez tokenu 401. Test wyłączenia 20:10 (zgoda Jana): off → przebieg „run skipped”, instalacja 503, API MC 503; on → przebieg normalny w obu bramach. Każda brama stała ok. 10 s.
- **Jak cofnąć:** historia wersji vali - brama partnerów v115, MC v53 (stan sprzed zmiany). Wyłącznik domyślnie `on`.

### Custom Miniatures: hero i opis v2 - „od zera, na Twoje życzenie” (EN, DE, FR)
- **Co:** hero (`text_cp_hero` w `templates/product.custom-print.json`) zaczyna się od „Your miniature, made from scratch”; [poza repo] opis produktu przepisany na 4 nagłówki H2 w jednym stylu (Made from scratch / Already have an STL? / What arrives at your door / Price and timing), mniej technicznie. Tłumaczenia DE/FR hero i opisu przez `translationsRegister`. SEO bez zmian (zapis tylko `descriptionHtml`).
- **Dlaczego:** Jan 4.12 - ma wybrzmieć, że tworzymy figurki od zera na życzenie klienta; nagłówki w opisie były niespójne (H2 + pogrubione wstawki).
- **Uwaga:** zrzuty Jana ze starym tekstem („40 microns”) i starym widżetem dostawy („Crafting”) były z motywów podglądowych „ED preview 2026-11-30” / „GROW test”, nie z LIVE.
- **Jak cofnąć:** szablon - `git checkout przed-custom-print-hero-v2-2026-12-04 -- templates/product.custom-print.json` + push `--only`; opis - wersja v1 z wpisu poniżej.

### Custom Miniatures: nowa komunikacja na stronie produktu (EN, DE, FR)
- **Co:** strona `custom-dnd-minis-printed-to-order` (szablon `product.custom-print`) mówi teraz o dwóch drogach: masz STL = wycena prawie od razu i wysyłka w 5-7 dni roboczych; nie masz pliku = opis + kilka referencji, modelujemy, akceptujesz projekt, drukujemy i wysyłamy.
  - w repo: `templates/product.custom-print.json` - tekst hero (`text_cp_hero`) i odpowiedź FAQ „Can I request custom miniatures…” (`text_3bfwTT`), push `--only` na LIVE.
  - [poza repo] opis produktu (body_html) i opis SEO przez `productUpdate`; tłumaczenia DE/FR opisu, SEO i dwóch pól szablonu przez `translationsRegister`.
- **Dlaczego:** Jan 4.12 - przyjmujemy też zamówienia bez pliku STL (modelujemy po opisie i referencjach). Stary tekst mówił „STL to jedyne, bez czego nie zadziałamy”.
- **Pułapka:** `productUpdate` z samym `seo.description` wyczyścił `seo.title` (jak `collectionUpdate`). Tytuł przywrócony od razu tym samym brzmieniem, tłumaczenia tytułu DE/FR zarejestrowane ponownie.
- **Sprawdzone:** strona EN (bez logowania) pokazuje nowy hero, opis, FAQ i SEO; tłumaczenia DE/FR `outdated: false`. Zalogowane konto B2B dostaje 404 na produktach spoza katalogu B2B - to nie błąd tej zmiany.
- **Jak cofnąć:** szablon - `git checkout przed-custom-print-copy-2026-12-04 -- templates/product.custom-print.json` + push `--only`; produkt - `rollback/custom-print-copy-przed-2026-12-04.json` w folderze projektu (EN/DE/FR stare treści).

---

## 2026-12-01

### [poza repo] Brama partnerów: numer przesyłki CG już w Order Desk nie blokuje reszty (4.12, 12:37 CET)
- **Co:** w `janstarosta/rpg-partner-gateway` (Val Town) `orderdesk.ts`: `addShipment` najpierw czyta numery zamówienia i pomija numer, który już jest. `cgSync.ts`: błąd przy jednym zamówieniu to alarm o tym zamówieniu, pętla idzie dalej. Commit `d361185` w `Partner-App/gateway`.
- **Dlaczego:** numer Etsy 4236091548 (NZ) wpisany ręcznie w Order Desk 1.12 dawał 400 „Shipment Not Added” i od 3.12 17:39 przerywał cały przebieg. 24 zamówienia w CG Shipped (m.in. Burandt, Base 164720349) stały bez numeru w Order Desk. Jan 4.12: zamówienie z numerem pomijamy i jedziemy dalej.
- **Sprawdzone:** przebieg 12:38: shipped=25, 0 błędów. Burandt ma `09447563087235`, NZ ma jeden numer, oba w folderze „Closed”.
- **Jak cofnąć:** na Val Town przywrócić `cgSync.ts` v105 i `orderdesk.ts` v51.

### [poza repo] Brama partnerów: Crippled God przyjmuje zamówienia z UK (1.12, 17:30 CET)
- **Co:** w `janstarosta/rpg-partner-gateway` (Val Town), plik `partners.ts`: `skipCountries` dla `cg` i `cgshop` zmienione z `["GR", "GB", "US"]` na `["GR", "US"]`. Commit `6899027` w `Partner-App/gateway`.
- **Dlaczego:** mail Nicka z 30.11: 25.11 Maciej zgodził się tymczasowo robić zamówienia do UK. Wcześniej to ustalenie do nas nie dotarło.
- **Sprawdzone:** testy 28/28. Przebieg bramy o 16:37 UTC: do CG New weszły Etsy 4250881298, 4256482518 i 4257238440 (Base 166327717, 166327719, 166327723), 0 błędów. Pozostałe 3 zamówienia z UK (Base 165367220, 165367221, 165367223) stoją w statusie „Inne” od 28.11.
- **Jak cofnąć:** na Val Town przywrócić poprzednią wersję `partners.ts` (wersja 103) albo dopisać z powrotem `"GB"`.

### [poza repo] Filtry na „Miniatures on sale” - 750 produktów ukrytych z kolekcji (1.12, 11:05-11:13 CET)

- **Co:** 750 produktów dostało tag `sale-page-hidden`; smart kolekcja `miniatures-on-sale` dostała drugi warunek (AND) „Product tag is not equal to `sale-page-hidden`”. Kolekcja: 5551 → 4801 produktów. Ceny bez zmian - te produkty dalej mają przecenę -10% i są w innych kolekcjach i wyszukiwarce.
- **Dlaczego:** Shopify nie pokazuje filtrów w kolekcji powyżej 5000 produktów. Po Akcie III na wyprzedaży było 5551 i filtry zniknęły (pusta ramka po lewej). Wybrane: najstarsze aktywne produkty z -10%, które nigdy się nie sprzedały (dane ShopifyQL, `automation/backups/sprzedane-produkty-2026-12-01.json`), utworzone 30.04-03.10.2024.
- **Sprawdzone:** EN 4780 produktów i 10 pól filtrów, DE i FR filtry są; tytuł SEO kolekcji nienaruszony.
- **Jak cofnąć (planowo w styczniu 2027, razem z cenami Aktu III):** `node automation/sale-ukryj.ts --cofnij` (zdejmuje tag z listy `automation/backups/sale-ukryj-lista.json`, przywraca reguły z `automation/backups/sale-ukryj-kolekcja-przed.json`).

### [poza repo] Ceny aktu III The Long Night (1.12, 00:32-01:26 CET)
- **Co:** 5531 produktów / 96 244 wariantów przez Admin API (`productVariantsBulkUpdate` produkt po produkcie): -20% kolekcje Wizard 5e, Mystery Box, Terrain (272), -10% figurki i popiersia bez bundli (4999), Elf 5e i Gifts do ceny regularnej (21), produkty B2B ze zdjętą przeceną (239). Rabat liczony od ceny regularnej (`compareAtPrice`). Wynik: 5531 ok, 0 błędów, kontrola 40 losowych produktów zgodna.
- **Dlaczego lokalnie, a nie Val Town:** zadanie `rpg-guild-ceny-1-11/akt3.ts` o 00:00 dostało `ACCESS_DENIED` na `bulkOperationRunMutation` (token client_credentials nie ma dostępu do masowych mutacji; próba na sucho tego kroku nie testowała). Nic nie zmieniło. Val wyłączony linijką w kodzie, zmianę wykonał `automation/akt3-lokalnie.ts` z identyczną funkcją `plan()` (plan na sucho zgodny co do sztuki).
- **Jak cofnąć:** `automation/backups/akt3-snap.json` (ceny i compareAt sprzed zmiany, per wariant) wgrać z powrotem przez `productVariantsBulkUpdate`. Plan: `automation/backups/akt3-plan.jsonl`.

### Estimated delivery: własny blok z regionami zamiast aplikacji Delivery Timer
- **Co:** nowy blok motywu `blocks/estimated-delivery.liquid` + `assets/estimated-delivery.js` + `snippets/estimated-delivery-data.liquid`. Pokazuje datę doręczenia dla regionu (USA & Canada, European Union, UK & Switzerland, Rest of the world): region z kraju klienta (`localization.country`), ręczny wybór zapamiętany w `localStorage` (`rpg-ed-region`). Czasy w dniach roboczych w ustawieniach motywu, grupa "Estimated delivery" (`config/settings_schema.json`): produkcja 5-7, EU 3-6, US 10-14, UK 7-10, reszta 10-20. Linia z datą w koszyku (`snippets/cart-summary.liquid`), zakres zapisywany jako atrybut koszyka `Estimated delivery`. Teksty w `locales/en.default.json`, `de.json`, `fr.json`. Commity `a1a32b2` do `cd7fecb`.
- **Szablony:** blok aplikacji zamieniony na nowy w `product.json`, `product.custom-print.json`, `product.dnd-terrain.json`, `product.pre-made-terrain-sets.json`, `product.starter-set-terrains.json`, `product.dnd-tiles.json`, `product.mystery-box-product-page.json`, `product.dnd-dice.json`; usunięty bez zamiany w `product.gift-card.json`, `product.gift-card-2.json`, `product.character-sheet.json`.
- **Osadzenie aplikacji:** w `config/settings_data.json` na LIVE osadzenie `delivery-timer/blocks/global_deliverytimer` przełączone na `"disabled": true` (jedna linia, plik pobrany z LIVE tuż przed zmianą). Bez tego aplikacja sama wstawiała stary licznik pod przycisk Add to cart.
- **Dlaczego:** stary licznik liczył jedną datę dla wszystkich krajów, a czasy przewozu różnią się o ponad tydzień między regionami.
- **Znane ograniczenia:** po dodaniu do koszyka ze strony innej niż produkt (quick add) linia z datą w szufladzie pojawia się dopiero po przeładowaniu; języki inne niż EN/DE/FR widzą teksty angielskie.
- **Jak cofnąć:** wgrać na LIVE pliki z kopii `rollback/estimated-delivery-live-2026-12-01/` (18 plików pobranych z LIVE przed zmianą: 11 szablonów produktów, `settings_data.json`, `settings_schema.json`, `cart-summary.liquid`, 3 locale). Nowe pliki bloku mogą zostać, bez szablonów nic ich nie renderuje.

### Telefon, strony produktów: ukryte pływające serduszko Swym
- **Co:** `assets/base.css`, zaraz pod regułą `.swym-heart` (safe-area): `@media (max-width: 767px) { body:has(.product-information) .swym-heart { display: none !important } }`. Commit `a231217`, punkt cofnięcia: tag `przed-swym-heart-mobile-pdp`.
- **Dlaczego:** na telefonie serduszko (`#swym-anchor`, 40x40, lewy dolny róg) zasłaniało lewy brzeg przycisku CTA na karcie produktu. Karta ma własne serduszko pod tytułem.
- **Sprawdzenie:** LIVE, iPhone 15 WebKit: ukryte na 2 produktach, widoczne na stronie głównej; desktop: widoczne. Odczyt kontrolny pliku: 0 różnic z repo.
- **Jak cofnąć:** usunąć ten blok z `base.css` i wgrać plik (albo `git checkout przed-swym-heart-mobile-pdp -- assets/base.css`).

## 2026-11-30

### Custom DnD Miniatures | Printed to Order: przycisk do strony Contact, prostszy tekst (23:33)
- **Co:** decyzja Jana - bez okienka i bez wgrywania plików. `blocks/custom-print-contact.liquid` to teraz sam link w stylu CTA (`add-to-cart-button`, do 28 rem) z ustawieniem `link` = `shopify://pages/contact`. Hero: tekst dla zwykłego klienta zamiast technicznego (EN w szablonie, DE i FR przez `translationsRegister`). Commit `4051753`.
- **Uwaga:** lokalny `templates/product.custom-print.json` zawiera też blok `estimated_delivery_main` z równoległej pracy (commit `72c4635`, jeszcze nie na LIVE). Pierwsze wgranie odrzucił Shopify (brak bloku na LIVE), przez ok. 1 min przycisk nie był widoczny. Na LIVE poszedł szablon z LIVE + tylko te zmiany, bez `estimated_delivery_main`.
- **Sprawdzenie:** LIVE EN/DE/FR: przycisk prowadzi do `/<język>/pages/contact`, brak ceny, Add to cart i okienka, hero przetłumaczony.
- **Jak cofnąć:** wgrać oba pliki z commitu `670fc87` (wersja z okienkiem).

### Custom DnD Miniatures | Printed to Order: poprawki wyglądu (23:12)
- **Co:** commit `670fc87`. Przycisk „Write to us” ma klasę produktowego CTA `add-to-cart-button` (Rosarivo, róg 4 px, beżowa krawędź jak „Add to cart”) i szerokość do 28 rem. Pod tytułem hero: lead i 4 hasła z opisu (blok tekstu `text_cp_hero`). Okienko jasne (`scheme-1`), nagłówek w Rosarivo jako ustawienie bloku, formularz motywu renderowany snippetem `contact-form` z własnymi przyciskami (Upload + Send w stylu CTA). Widać tylko e-mail, wiadomość i zgodę (imię i telefon ukryte CSS-em w okienku). Kolory etykiet i linku polityki ze schematu zamiast zaszytego #F0E7D3, nadpisane globalne `!important` z `base.css` (wcięcie `.contact-form`, padding pól) tylko w okienku. Okienko bez przewijania: limit wysokości od całego ekranu, niższe pole wiadomości; na telefonie wysokość według treści, ciemniejsze tło (`color-mix` z tokenów schematu), przyciski jeden pod drugim.
- **Sprawdzenie:** najpierw kopia motywu 196657512714 (6 podejść), potem LIVE: desktop 1440x900 (okienko 510 px, bez przewijania), iPhone 15 WebKit (581 px na 659, bez przewijania), DE i FR (12 tłumaczeń `translationsRegister`, nowe klucze, bo zmieniły się teksty).
- **Jak cofnąć:** wgrać `blocks/custom-print-contact.liquid` i `templates/product.custom-print.json` z commitu `3bc6a70`.

### Custom DnD Miniatures | Printed to Order: „Write to us” zamiast „Add to cart”
- **Co:** nowy szablon `templates/product.custom-print.json` (kopia `product.json` z LIVE z 3.11) i nowy blok `blocks/custom-print-contact.liquid` (commity `416abbf`, `3bc6a70`). W szablonie ukryte (`disabled`) cena i blok „buy buttons” (ilość, Add to cart, szybka płatność). Na ich miejscu przycisk „Write to us”, który otwiera okienko (`dialog.js` motywu) z formularzem kontaktowym motywu i przyciskiem „Upload your files” do folderu Google Drive. Okienko ma schemat `scheme-2` (na jasnym etykiety formularza, zapisane w `contact-form.liquid` na sztywno jako #F0E7D3, były niewidoczne). Po wysłaniu formularza okienko otwiera się samo (adres strony kończy się `#ContactForm-…`), żeby było widać komunikat.
- **Gdzie:** tylko produkt `custom-dnd-minis-printed-to-order`. Miał przypisany szablon `custom-print`, którego plik nie istniał, więc wyświetlał zwykły szablon. Skan 6628 produktów: żaden inny nie używa `custom-print`. Produkt `custom-print-service-rpg-guild` bez zmian.
- **Tłumaczenia `[poza repo]`:** `translationsRegister` DE/FR dla przycisku, tekstu w okienku i przycisku wgrania (6 tłumaczeń).
- **Dlaczego:** prośba Jana - zamówienie na wydruk ma iść przez kontakt i pliki, nie przez koszyk za 0 USD.
- **Sprawdzenie:** LIVE, EN desktop (Chromium) i iPhone 15 (WebKit), DE i FR: przycisk, okienko, formularz, link do Drive w nowej karcie, brak ceny i Add to cart, samo otwarcie okienka po wysłaniu. Theme check: bez nowych uwag poza fałszywymi alarmami bloków aplikacji (jak w `product.json`).
- **Jak cofnąć:** usunąć `templates/product.custom-print.json` z motywu (produkt wraca do zwykłego szablonu), potem `blocks/custom-print-contact.liquid`.

### Brama partnerów (Val Town): kraj z Etsy zamieniany na kod ISO `[poza repo]`
- **Co:** `cg.ts` w `janstarosta/rpg-partner-gateway` wgrany z commitu `6c6a135` (wersja vala 111, 30.11 21:33). Pełna nazwa kraju („THE NETHERLANDS”, „Germany”, „Scotland”) idzie do Base jako kod ISO. Nieznanej nazwy brama nie wysyła, tylko zgłasza alarm `unknown_country`.
- **Dlaczego:** Base obcina pełną nazwę do 2 liter, więc „THE NETHERLANDS” trafiało jako TH (Tajlandia). Dwa takie zamówienia poprawione ręcznie (wpis niżej).
- **Sprawdzenie:** testy 28/28. Diff w Val Town zgadza się z commitem. Przebieg crona 30.11 21:37 bez błędów (Deno ładuje nowy kod, 54 zamówienia sprawdzone, jedyny odrzut to Etsy 4254780337 bez kraju).
- **Jak cofnąć:** Val Town, historia vala, powrót do wersji 110 (albo `cg.ts` z tagu `valtown-v110-przed-countrycode` w `Partner-App/gateway`).

### Base: zamówienia Crippled God - kraj NL zamiast TH i 3 zamówienia do UK wyłączone `[poza repo]`
- **Co:** w panelu Base kraj dostawy zmieniony z Tajlandii (TH) na Holandię (NL) w zamówieniach 166153711 (Etsy 4255303790, Utrecht) i 165340957 (Etsy 4240497728, Wierden). Zamówienia 165367220, 165367221 i 165367223 (Etsy do UK) przeniesione z CG New do statusu „Inne” (grupa Crippled God, ID 388289) opcją „Przenieś bez uruchamiania akcji automatycznych”.
- **Dlaczego:** Etsy podaje kraj pełną nazwą („THE NETHERLANDS”), a Base obcina ją do dwóch liter, czyli TH. Zamówienia do UK weszły 25.11, zanim filtr krajów działał na torze Order Desk (UK Nick wysyła sam, ustalenie z 17.11). Poprawka bramy (nazwa kraju na kod ISO) to commit `6c6a135` w `Partner-App/gateway`, czeka na wgranie.
- **Sprawdzenie:** `getOrders` po zmianie: oba zamówienia mają NL, trzy zamówienia do UK mają status 388289. Brama nie wysyła alarmów, bo zamówienia nie zniknęły z Base.
- **Jak cofnąć:** w panelu przywrócić kraj TH albo status CG New (387993).

### [poza repo] Pliki do maila Mini of the Month (grudzien) w Content > Files
- `motm-2026-12-hero.png` (1050x1500, 174 KB) i `motm-2026-12-wolf.png` (760x760, 80 KB) - publiczne adresy obrazkow do newslettera edrone (`Black Friday 2026/11-edrone/maile/motm-2026-12/`). Wgrane przez `stagedUploadsCreate` + `fileCreate`, status READY, oba adresy zwracaja 200.
- Hero: plakat od Jana podbity w Recrafcie do 1050x1500, biale tlo wokol rwanej krawedzi zamienione na przezroczystosc. Medalion z wilkiem: grafika od Jana z 30.11, przeskalowana do 760x760.
- Sklepu nie zmieniaja - same pliki w bibliotece. **Jak cofnac:** Content > Files, filtr `motm-2026-12`, usunac oba po wysylce maila.

### edrone: segment „BF1 - otworzyli mail z kodem BLACKWEEK (27-28.11)” `[poza repo]`

- **Co:** nowy segment w edrone (CRM → Segments): subskrybenci (engaged i unengaged), którzy otworzyli dowolny newsletter między 27 a 28.11. W tym oknie poszły tylko BF1 (27.11 13:21) i NOCA BF1 (28.11 13:21), oba z kodem BLACKWEEK. 588 kontaktów przy zapisie.
- **Dlaczego:** zlecenie Jana - lista osób, które widziały kod, np. do przypomnienia przed końcem BLACKWEEK. Edrone nie ma w segmentach filtra „otworzył konkretny newsletter”, stąd okno dat. Nie obejmuje osób, które otworzyły BF1 dopiero 29-30.11.
- **Jak cofnąć:** usunąć segment w edrone (CRM → Segments → menu przy segmencie).

### Rabaty: BLACKWEEK otwarty dla wszystkich klientów `[poza repo]`

- **Co:** `discountCodeBasicUpdate` na BLACKWEEK (`gid://shopify/DiscountCodeNode/1639890780426`): kto może użyć - z segmentu „Email subscribers” na wszystkich. Reszta bez zmian: -15%, te same 3 kolekcje, raz na klienta, koniec 1.12 14:00 CET.
- **Dlaczego:** 0 użyć od 27.11 przy 30 zamówieniach. Segment w Shopify ma 2145 osób, a mail Black Week z edrone poszedł do 3273 (plus 2648 NOCA) - co najmniej ok. 1/3 adresatów nie ma zgody zapisanej w Shopify i dostawała „kod nie jest dla Ciebie dostępny”. Decyzja Jana 30.11.
- **Sprawdzone (draftOrderCalculate, nic nie zapisuje):** przed zmianą - subskrybent -15% na figurki, kości i zestawy, Mystery Box i Terrain bez rabatu, Custom Bundle odrzucony, osoba bez zgody odrzucona. Po zmianie - osoba bez zgody i gość bez e-maila dostają -15%, Mystery Box nadal bez rabatu.
- **Do zrobienia osobno:** zgody z edrone nie trafiają do Shopify - przy następnej kampanii na segment trzeba to najpierw zsynchronizować.
- **Jak cofnąć:** `rollback/blackweek-przed-otwarciem-2026-11-30.json` (context z powrotem na segment `gid://shopify/Segment/500598735114`).

## 2026-11-28

### Brama partnerów: Crippled God pomija GR/GB/US także na torze Order Desk `[poza repo]`

- **Co:** w `janstarosta/rpg-partner-gateway` (Val Town) nowa funkcja `skipsCountry` w `cg.ts` i jej wywołanie w `cgSync.ts`, w `partners.ts` partner `cg` dostał `skipCountries: ["GR", "GB", "US"]`. Rozpoznaje kody ISO i pełne nazwy (np. „United Kingdom” w adresach Etsy wpisywanych ręcznie). Commit `33690b3` w `Partner-App/gateway`.
- **Dlaczego:** filtr z 23.11 działał tylko w aplikacji Shopify (`cgshop`), a CG produkcyjnie idzie przez Order Desk. 25.11 do „CG New” weszły 3 zamówienia z UK (Base 165367220, 165367221, 165367223), które Nick obsługuje sam. Te 3 zostają w Base do decyzji Macieja.
- **Sprawdzone:** testy 27/27, na żywym valu suchy przebieg po folderze New w Order Desk: 52 zamówienia, 3 z GB pominięte, reszta bez zmian.
- **Jak cofnąć:** Val Town wersja 100 (przed zmianą) albo tag `przed-cg-filtr-krajow` w `Partner-App/gateway`.

## 2026-11-27

### Aplikacja „RPG Partner Crippled God”: IP allowlist włączony `[poza repo]`

- **Co:** w Dev Dashboard (org „Maciej Klimczak Media”, aplikacja 451097853953 → Settings → IP allowlist) dozwolone: zakres `74.220.50.0/24` (wyjście Val Town) oraz sieć AS16509 (Amazon) ograniczona do USA. Ochrona włączona.
- **Dlaczego:** od 20.11.2026 Shopify nie pozwala zainstalować aplikacji custom w sklepie spoza naszej organizacji bez allowlisty. Nick (CG) dostał błąd „IP allowlist required”. Od 1.01.2027 to samo dotyczy istniejących instalacji (Tista).
- **Uwaga na migrację z Val Town:** nowa platforma ma inne IP. Przed przełączeniem dopisać jej IP/ASN w allowliście aplikacji CG i Tisty, inaczej zapytania dostaną 403.
- **Jak cofnąć:** ten sam ekran, wyłączyć „Enforce IP allowlist” i zapisać (lista zostaje).

## 2026-11-26

### Zaplanowane na 1.12: filmy w banerze i zdjęcie FREE Mini of the Month (wilk) `[poza repo]`

- **Co:** dwa jednorazowe zadania w Val Town, te same co 1.11, przestawione na 1.12:
  - `janstarosta/rpg-guild-ceny-1-11/foto.ts`, cron `2-30 0 1 12 *` (1.12 01:02-01:30 CET): `BadgeGrudzien2026.webp` (wilk, FREE) jako pierwsze zdjęcie produktu `free-dnd-mini-of-the-month`, zdejmuje `BadgeListopad2026.webp`. Plik w Files: `gid://shopify/MediaImage/51729334501642`. Stan: blob `foto-state-12`.
  - `janstarosta/rpg-guild-baner-1-11/main.ts`, cron `5-59 0 1 12 *` (1.12 01:05-01:59 CET): `video_1` w `hero_XFBPJU` → EN `Stronka RPG Banner film 12_2026_ENG.mp4`, DE `..._DE.mp4`, FR `..._FR.mp4` (wgrane 26.11, READY). Stan i punkt cofnięcia: blob `baner-state-12`.
- **Dlaczego:** zlecenie Jana 26.11 (zmiana decyzji z 24.11, że baner i Mini of the Month zostają).
- **Sprawdzone:** oba vale uruchomione na sucho 26.11 - uprawnienia OK, pliki READY/HTTP 200, obecne listopadowe wskazania i zdjęcie odczytane. Wynik 1.12 przyjdzie mailem (OK/SPRAWDZ/BLAD).
- **Jak cofnąć:** baner - wartości z blobu `baner-state-12` (`rollback.previous`), stare filmy nie są kasowane. Zdjęcie - kopia `Free-Mini-of-the-Month/BadgeListopad2026.webp`, dodać w panelu produktu i zdjąć nowe.

### Schema produktu: wszystkie zdjęcia przy każdym wariancie

- **Co:** w danych strukturalnych (JSON-LD) każdy wariant dostaje listę do 11 zdjęć produktu zamiast jednego. Zdjęcie wariantu zostaje pierwsze. Produkty z jednym zdjęciem bez zmian.
- **Gdzie:** `snippets/schema-produktu.liquid`, punkt 5 (podmiana `"image"` w wyjściu filtra `structured_data`).
- **Dlaczego:** Merchant Center w listopadzie pokazał „Images per offer: Incomplete” na trzech rynkach. Feed miał 3+ zdjęcia na ofertę, ale Google liczy ten wskaźnik ze strony sklepu, a strona pokazywała 1 zdjęcie na wariant. Strona produktu rośnie o ok. 17 KB przed kompresją (np. 1372 → 1389 KB).
- **Sprawdzone na LIVE:** figurka 24 warianty → 7 zdjęć, kości → 7, karty postaci → 4, EN i DE, JSON poprawny, oceny i oferty bez zmian.
- **Jak cofnąć:** wgrać `rollback/schema-produktu-przed-zdjeciami-2026-11-26/snippets/schema-produktu.liquid` (`theme push --only snippets/schema-produktu.liquid --allow-live`) albo tag gita `przed-schema-zdjecia-2026-11-26`.

## 2026-11-25

### Brama partnerów: CG #5973 przepięte na zamówienie połączone w Base `[poza repo]`

**Co:** w bazie bramy (`janstarosta/rpg-partner-gateway`, tabela `orders`) zamówienie cg #5973 (Order Desk 4987723956) wskazuje teraz na Base 164762708 zamiast 164916909.

**Dlaczego:** w Base ktoś połączył #5973 z #5963 tego samego klienta (wszystkie pozycje i 4 darmowe figurki są w 164762708, status CG New). Brama widziała tylko, że 164916909 zniknęło, i wysłała alarm. Po przepięciu numer przesyłki z 164762708 trafi do obu zamówień w Order Desk.

**Jak cofnąć:** `UPDATE orders SET bl_order_id = 164916909 WHERE partner_key = 'cg' AND shopify_order_id = '4987723956'`.

### Rabaty: test BLACKWEEK na Custom Bundle, kod testowy założony i usunięty `[poza repo]`

**Co:** założony tymczasowy kod `BWTEST7Q3K` (kopia BLACKWEEK 1:1: -15%, kolekcje All Miniatures, Miniature Bundles, Handmade Dice; łączy się z rabatami na produkty i dostawę; dla wszystkich, ważny 2 h, limit 1 użycia) i po testach usunięty. Wynik w kasie: kod NIE działa na Custom Bundle z Easy Bundle Builder (zestawy 5, 10 i 20 figurek - Shopify: „discount code isn't valid for the items in your cart”), działa na zwykłe figurki i na gotowe zestawy z Miniature Bundles. Powód: zestaw trafia do koszyka jako produkt „Guild's Custom Bundle”, który nie należy do żadnej z tych kolekcji. Bez zmian w BLACKWEEK.

**Dlaczego:** mail Black Week mówi „NOT VALID ON CUSTOM BUNDLES” - sprawdzenie, że sklep robi to samo.

**Uwaga na przyszłość:** produktu „Guild's Custom Bundle” (handle `test-2`) nie dodawać do kolekcji All Miniatures, Miniature Bundles ani Handmade Dice - wtedy kody na kolekcje zaczną działać na zestawy.

**Jak cofnąć:** nic do cofania, kod testowy już nie istnieje.

## 2026-11-25

### edrone: popupy aktu II do 30.11, popupy aktu III 1.12-31.12 `[poza repo]`

**Co:** w edrone (Onsites → Popup) harmonogram zamiast „ciągle”: Desktop Act 2, Desktop ACT 2 Homepage, Mobile ACT 2 Homepage, Mobile ACT 2 BUNDLE - 25.11 00:00 do 30.11 23:59. Desktop ACT 3 Bundle i MOBILE ACT 3 BUNDLE (Custom Bundle, bez daty aktu) - opublikowane, 1.12 00:00 do 31.12 23:59. Sprawdzone przez API edrone.

**Dlaczego:** popupy aktu II mówią „Act II · 1-30 November” i „Gift Collection 10% off” - w grudniu byłyby nieprawdą. Decyzja Jana 25.11 („do 1 stycznia”).

**Jak cofnąć:** w edytorze popupu: Display → When → Schedule → „Display now”, publikacja.

### Rabaty: NAT20 zostaje wyłączony (bez powrotu 1.12) `[poza repo]`

**Co:** `discountCodeDeactivate` na NAT20 - status EXPIRED. Zaplanowany wcześniej powrót 1.12 14:00 anulowany. GMCRPG bez zmian (wraca sam 1.12 14:00).

**Dlaczego:** Jan 25.11: 20% to za dużo; mail porzuconego koszyka z NAT20 i tak jest zamrożony do stycznia.

**Jak cofnąć:** `RPG Guild 🛡️/rollback/kody-nat20-gmcrpg-2026-11-24.json` (daty „przed”).

### edrone: porzucony koszyk bez drugiego maila (NAT20) do stycznia `[poza repo]`

**Co:** w automatyzacji „Recover abandoned carts” usunięty drugi mail („🎲 Critical Hit! - You Just Rolled a Nat 20!”, wysyłany 1 dzień po pierwszym, z kodem NAT20 -20% wpisanym na sztywno). Zostały mail 1 i SMS po 2 h. Automatyzacja wznowiona, sprawdzone przez API edrone (2 wiadomości).

**Dlaczego:** decyzja Jana 25.11 - 20% to za dużo w akcie III; mail ma wrócić w styczniu.

**Jak cofnąć:** `Black Friday 2026/11-edrone/maile/zamrozone/README.md` (edrone pozwala przywrócić usunięty mail; kopia HTML w tym samym folderze).

## 2026-11-24

### Rabaty: nowy kod RPG10 dla maila powitalnego edrone `[poza repo]`

**Co:** kod `RPG10` (`gid://shopify/DiscountCodeNode/1640185168138`): -10% na kolekcję discount-eligible-no-bundles (jak RPGSHOP), raz na klienta, wszyscy klienci, łączy się z rabatami na zamówienie i dostawę, nie z rabatami na produkty. Aktywny od 24.11, bez końca.

**Dlaczego:** pula edrone „Zapis do newslettera -10%” (2 wiadomości) wysyłała kod RPG10, którego w Shopify nie było - nowi subskrybenci dostawali niedziałający kod. Decyzja Jana 24.11.

**Jak cofnąć:** usunąć albo dezaktywować kod RPG10 w Shopify (Rabaty).

### Rabaty: NAT20 i GMCRPG wracają same 1.12 o 14:00 `[poza repo]`

**Co:** oba kody dostały `startsAt = 2026-12-01T13:00:00Z` (14:00 CET, gdy kończy się BLACKWEEK) i `endsAt = null`. Status SCHEDULED - od 24.11 wieczorem nie działają, 1.12 Shopify włączy je sam.

**Dlaczego:** powrót 1.12 był ustalony 23.11. Apka Price Manager (Val Town) nie ma uprawnień do rabatów, a przyszłej daty startu nie da się ustawić bez wyłączenia kodu od razu. Jan wybrał 24.11 wyłączenie 2 dni wcześniej (NAT20 14 użyć w roku, GMCRPG 3) zamiast ręcznego kroku 27.11.

**Jak cofnąć:** daty `przed` z `RPG Guild 🛡️/rollback/kody-nat20-gmcrpg-2026-11-24.json`.

### Ceny aktu III zaplanowane na 1.12.2026 00:00 CET - Val Town `[poza repo]`
val `janstarosta/rpg-guild-ceny-1-11`, nowy plik `akt3.ts` (interval). Zlecenie Jana z 24.11.

**Co zrobi 1.12:** rabat zawsze od ceny regularnej (przekreślona, gdy jest, inaczej cena), z przekreśleniem (compareAt = cena regularna).
- -20%: Wizard 5e, DnD Mystery Box, terrain (dnd-terrain, dnd-terrain-tiles, modular-dnd-terrain-sets, modular-dnd-terrain-starter-sets).
- -10%: All Miniatures oraz pozostałe figurki i popiersia spoza tej kolekcji (typy RPG Miniature, RPG Miniature<5000, DnD Miniature), bez bundli i zestawów (kolekcja dnd-miniature-bundles albo „bundle”/„set” w adresie).
- Cena regularna: Elf 5e (koniec rotacji aktu II; elfy-figurki dostają -10% jak wszystkie) i DnD Gifts poza grupami wyżej.
- B2B (typ B2B Miniature / all-miniatures-b2b / -b2b): bez rabatu; 239 elfów B2B, które miały -10% z rotacji, wraca do ceny regularnej.
- Głębsza przecena niż docelowa zostaje, cena 0 pomijana.

**Próba na sucho 24.11 (nic nie zmieniła):** 5531 produktów / 96 244 warianty: -20% 272, -10% 4999, cena regularna 21, B2B 239; bundle pominięte 48, warianty z ceną 0: 9. Próbka 40 produktów: proporcje wyłącznie 0,90 i 0,80. Testowe wgranie pliku planu do Shopify OK.

**Jak działa:** od 1.12 00:00 CET eksport (bulk query) + członkostwo kolekcji -> plan -> zrzut cen do cofnięcia (blob `akt3-live-snap`) -> bulk mutation -> kontrola 40 losowych produktów -> mail „RPG Guild 1.12 akt III ceny: OK/SPRAWDZ”. Przed 1.12 tylko próba na sucho (stan `akt3-dry`).

**Przy okazji:** kod `DNDGIFT` ma koniec 1.12 00:00 CET (endsAt `2026-11-30T23:00:00Z`) - kończy się razem z przeceną Gift Collection.

**Jak cofnąć:** przed 1.12 - wyłączyć harmonogram pliku `akt3.ts`. Po 1.12 - przywrócić ceny ze zrzutu `akt3-live-snap` (price/compareAtPrice każdego zmienionego wariantu). `DNDGIFT`: endsAt = null.

### Landing The Long Night: 4 przyciski w akcie III (zadziałają od 1.12)
`sections/long-night-lp-book.liquid`, `templates/page.long-night.json`, `templates/product.gift-card.json`, `templates/product.gift-card-2.json`.

**Co:** wpis aktu III w księdze miał trzy puste linki przycisków, więc 1.12 akt otworzyłby się bez żadnego przycisku. Sekcja dostała czwarty przycisk (`cta_4_label` / `cta_4_link`, ten sam wzorzec co 1-3). Akt III: Every miniature → `all-products`, Mystery Box → `dnd-mystery-box`, Terrains → `dnd-terrain`, Custom Miniature → `products/custom-dnd-minis-printed-to-order` (decyzja Jana 24.11). Tłumaczenia DE/FR nowych napisów zarejestrowane: Mystery Box / Gelände / Individuelle Miniatur i Mystery Box / Décors / Figurine sur mesure. Przy okazji w dwóch szablonach karty podarunkowej przycisk sekcji sezonu („See the whole season”) prowadził na `#` - dostał link do landingu (jedyna zmiana w tych plikach).

**Dlaczego teraz:** przed 1.12 klient tego nie widzi - akt III jest zamknięty („Get notified”), akt liczy się z daty, ustawienia `act: 2` i `auto_act: true` bez zmian. Sprawdzone na LIVE w EN/DE/FR: akty 2,2,2, akt III zamknięty, nowych linków nie ma w HTML. Na kopii motywu z aktem 3: 4 przyciski, linki HTTP 200 (EN/DE/FR), Chromium 1440 px i iPhone 15 WebKit bez przewijania w bok.

**Jak cofnąć:** wgrać 4 pliki z `RPG Guild 🛡️/automation/backups/2026-11-24-landing-akt3/przed/` (najpierw szablony, potem sekcja) albo w edytorze motywu wyczyścić przyciski aktu III.

### Rabaty: wyłączone kody OCTOBER i SPOOKY z aktu I `[poza repo]`

**Co:** `OCTOBER` (-10% na kolekcję Dragon 5e) i `SPOOKY` (-5% na Spooky Miniatures) dezaktywowane (`discountCodeDeactivate`, status EXPIRED, koniec 24.11 22:03 UTC). Oba bez użyć.

**Dlaczego:** to kody październikowego aktu I, które zostały aktywne po przejściu na akt II 1.11. Decyzja Jana 24.11 przy planowaniu aktu III.

**Jak cofnąć:** `discountCodeActivate` na ID z pliku `RPG Guild 🛡️/rollback/kody-akt1-october-spooky-2026-11-24.json` (albo w panelu: Rabaty → kod → Aktywuj).

### Pliki: grafiki maila otwierającego Akt III `[poza repo]`

**Co:** wgrane do Shopify Files `ln-hero-act3-tower.jpg` (pionowy kadr afisza Aktu III z landingu, hero na telefonie), `ln-hero-act3-eclipse.jpg` (szeroki kadr tego samego afisza, hero na komputerze) i `ln-moon-act3-night.jpg` (księżyc Aktu III `ln-lp-moon-3` spłaszczony na tło nocy). Używa ich mail „The last moon has risen” do edrone (`Black Friday 2026/11-edrone/maile/akt3-grudzien/act3-the-last-moon-do-edrone.html`).

**Dlaczego:** edrone potrzebuje publicznych adresów obrazów; hero ma być spójne z afiszem landingu sezonu.

**Jak cofnąć:** usunąć trzy pliki w Shopify Files (Treści → Pliki). Motyw ich nie używa.

## 2026-11-23

### Rabaty: kod BLACKWEEK na Black Week, NAT20 i GMCRPG wstrzymane `[poza repo]`

**Co:** nowy kod `BLACKWEEK` (pierwotnie założony jako `LASTMOON15`, przemianowany tego samego dnia; -15%, tylko segment „Email subscribers”, od 27.11 00:00 czasu polskiego do 1.12 08:00 czasu nowojorskiego, czyli 14:00 w Polsce, jedno użycie na klienta, bez minimum). Obejmuje kolekcje All Miniatures, Miniature Bundles i Handmade DnD Dice Sets (bez Mystery Boxów, Terrain, Custom DnD Minis, kart postaci, kart podarunkowych i B2B). Łączy się z darmową dostawą i rabatami na produkty, nie łączy się z rabatami na zamówienie. `NAT20` i `GMCRPG` mają ustawiony koniec ważności na 26.11 23:59.

**Dlaczego:** kampania Black Week 2026 to wyłącznie rabat dla subskrybentów (decyzja Jana 23.11). Publiczne kody -20% przebijałyby ofertę dla listy.

**Jak cofnąć:** plik `black_week_2026_codes_rollback.json` w folderze RPG Guild. `BLACKWEEK` usunąć albo dezaktywować. `NAT20` i `GMCRPG`: ustawić `endsAt` na puste - **do zrobienia 1.12.2026**.

### Pliki: ikony Aktu III bez uciętego dołu, hero maila Black Week `[poza repo]`

**Co:** wgrane do Shopify Files `ln-ic-chest-a3v3.png`, `ln-ic-potion-a3v3.png` (skrzynia i fiolka z dorysowanym w Recrafcie dołem) i `ln-hero-blackweek.jpg`, a potem `ln-hero-blackweek-v2.jpg` (kompozycja: twarze z inspo-01, księżyc z Aktu II, herb crest-blood), a na końcu `ln-hero-blackweek-v3.jpg` (sam księżyc + herb) i `ln-bw-faces.jpg` (twarze obok tekstu) - te dwa są w mailu. Stare `a3v2` zostały.

**Jak cofnąć:** w mailu wrócić do adresów `a3v2`; nowe pliki usunąć w Shopify Files.

### Make: scenariusz Tisty wyłączony `[poza repo]`

**Co:** w Make wyłączony scenariusz 6657607 „Shopify RPG Guild → Baselinker addOrder” (stara droga zamówień Tisty: Flow → Make → Base).

**Dlaczego:** od 18.11 zamówienia Tisty idą przez bramę partnerów. Flow u Tisty jest wyłączony, ostatnie wywołanie scenariusza było 14.11 (#283298).

**Jak cofnąć:** w Make włączyć scenariusz 6657607. Działa tylko wtedy, gdy David włączy z powrotem Flow „Route dropship orders to Make.com”.

### Brama partnerów: pełny fulfilment w aplikacji Shopify, CG bez alarmu o rabatach `[poza repo]`

**Co:** w Val Town `janstarosta/rpg-partner-gateway` aplikacja Shopify ma drugi tryb partnera: wszystkie wysyłane pozycje zamiast samych `-b2b`, pliki cyfrowe pominięte, darmowe figurki jako `CG-FREE-MINI` za 0, pomijane kraje. Nowy partner `cgshop` (sklep Crippled God, `1474a2-3e.myshopify.com`) w trybie testowym: kopie do Partner TEST, bez zwrotu numerów i maili do klientów, bez GR/GB/US, nieaktywny do instalacji. Zamówienia CG (Order Desk i aplikacja) nie wysyłają już alarmu o rabacie na całe zamówienie. Kod: `Partner-App/gateway`, commity `08a9665`, `867af6c`, `9e5498f`.

**Dlaczego:** test aplikacji na CG obok Order Desk (decyzja Jana 23.11). CG rozliczamy po kosztach produkcji, więc rabaty z Etsy nie mają znaczenia (Maciej 23.11). Kraje: wszystko oprócz Grecji, UK i USA (ustalenie z Nickiem z 17.11).

**Test:** 26 testów lokalnie, w tym 5 nowych. Ręczny przebieg crona po wgraniu bez błędów: tista, test i cgshop bez zmian, cg 9 zamówień sprawdzonych, nic nowego.

**Jak cofnąć:** w Val Town przywrócić wersję `main` v61 albo `git checkout przed-cg-shopify` w `Partner-App/gateway` i wgrać pliki.

## 2026-11-18

### Pliki: hero do maila edrone „Elf Rotation” `[poza repo]`

**Co:** w Shopify Files dodany obraz `0654d1a9-8427-47ad-ab8c-b0825bb35b40.webp` (gid MediaImage/51643612332298): figurki Elf Ranger Rogue i Elf Ranger Sairena na tle krwawego księżyca z design systemu The Long Night. Nic w motywie go nie używa.

**Dlaczego:** edrone potrzebuje publicznego adresu obrazu w HTML maila o rotacji elfów -10%.

**Jak cofnąć:** usunąć plik w Shopify > Content > Files (najpierw usunąć go z maila w edrone).

### Ceny: Elf 5e -10% z przekreśloną ceną (rotacja aktu II) `[poza repo]`

**Co:** na kolekcji `elf-5e` 541 produktów i 6101 wariantów (w tym kopie B2B) dostało `compareAtPrice` = stara cena oraz `price` = stara cena × 0,90 (zaokrąglone do 2 miejsc, pół w górę). Narzędzie: `shopify_discount_elf.py` (kopia `shopify_discount_gifts.py` z innym handle kolekcji), 0 błędów.

**Dlaczego:** decyzja Jana 18.11.2026. Elfy to najlepiej sprzedająca się kolekcja figurek w ostatnich 12 miesiącach (ok. 3 060 USD, 251 zamówień). Przed zmianą sprawdzone: brak automatycznego rabatu procentowego na tę kolekcję.

**Test:** pełny skan katalogu po zmianie: wszystkie 6101 wariantów ma `compareAtPrice` = cena sprzed i `price` = dokładnie -10%.

**Jak cofnąć:** `python3 shopify_discount_elf.py rollback` (czyta `elf_discount_rollback.jsonl` w folderze `RPG Guild 🛡️`).

### Ceny: zdjęta przecena Companions 5e -5% `[poza repo]`

**Co:** na kolekcji `companions-5e` 120 produktów i 1413 wariantów (w tym 45 kopii `-b2b`) wróciło do ceny sprzed przeceny: `price` = `compareAtPrice`, przekreślenie usunięte. Narzędzie: `shopify_restore_from_compare_at.py run companions-5e`, 0 błędów.

**Dlaczego:** decyzja Jana 18.11.2026.

**Test:** pełny skan katalogu po zmianie: przekreślenie zostało tylko na 28 produktach (27 z DnD Gifts i Golden Dragon z cenami 0,00); wszystkie 1413 cen zgodne z kopią sprzed przeceny z 1.11 (`~/.local/share/rpg-guild-1-11/companions_przed_przecena.jsonl`).

**Jak cofnąć:** `python3 shopify_restore_from_compare_at.py undo companions-5e` (czyta `companions_5e_restore_rollback.jsonl` w folderze `RPG Guild 🛡️`).

### Brama partnerów: Tista Minis na produkcji `[poza repo]`

**Co:** w Val Town `janstarosta/rpg-partner-gateway` (`partners.ts`) zamówienia Tisty trafiają do „Nowe zamówienia” (143848) zamiast `PT New`. Po statusie „Shipped” (384301) numer przesyłki wraca do zamówienia w Shopify Tisty. Data startu bez zmian (13.11.2026 20:16 UTC). Kod: `Partner-App/gateway`, commit `c9ca49e`.

**Dlaczego:** David wyłączył Flow i anulował zamówienie testowe (odpowiedź z 18.11). Ostatnie zamówienie przez Make: #283298 z 14.11, potem żadnych.

**Test:** 21 testów lokalnie; ręczny przebieg crona po wdrożeniu bez błędów (tista: 1 zamówienie sprawdzone, nic nowego do utworzenia; cg i test bez zmian).

**Jak cofnąć:** w Val Town przywrócić `partners.ts` w wersji v58 (albo `git checkout przed-tista-live -- partners.ts` i wgrać). Flow u Tisty włącza David. Scenariusz Make 6657607 jest jeszcze włączony, do wyłączenia po kilku dniach.

### Brama partnerów: kopie testowe Tisty wyłączone z obserwacji `[poza repo]`

**Co:** w bazie bramy (`janstarosta/rpg-partner-gateway`, tabela `orders`) zamówienia tista #283017 i #283298 przestawione z `in_base` na `cancelled`.

**Dlaczego:** ich kopie testowe w grupie Partner TEST (163960669, 164040632) ktoś usunął 17.11 razem z innymi zamówieniami testowymi, przez co brama codziennie wysyłała alarm „zniknęło z Base”. Prawdziwe zamówienie #283298 (Base 164040627, z Make) jest nietknięte.

**Jak cofnąć:** `UPDATE orders SET state = 'in_base', reason = NULL WHERE partner_key = 'tista' AND order_name IN ('#283017', '#283298')`. Wrócą wtedy alarmy, chyba że kopie zostaną przywrócone z kosza Base.

## 2026-11-17

### Pliki: dwa hero do maili edrone (Gift Collection, 75 mm) `[poza repo]`

**Co:** w Shopify Files dodane dwa obrazy z Recrafta: `44830f82-2edb-43e7-ac07-b09c7c86b965.webp` (skrzynia, mail Gift Collection) i `a872439d-577b-4902-afee-4ac97a816298.jpg` (Butcher Demon 32/75 mm, mail 75 mm). Nic w motywie ich nie używa.

**Dlaczego:** edrone potrzebuje publicznych adresów obrazów w HTML maili.

**Jak cofnąć:** usunąć oba pliki w Shopify > Content > Files (najpierw usunąć je z maili w edrone).

### Ceny: DnD Gifts -10% z przekreśloną ceną `[poza repo]`

**Co:** na kolekcji `dnd-gifts` 27 produktów i 429 wariantów dostało `compareAtPrice` = stara cena oraz `price` = stara cena × 0,90 (zaokrąglone do 2 miejsc). E-karta podarunkowa (`RPG Guild E-Gift Card`) jest celowo wyłączona. Warianty z ceną 0 są pomijane. Narzędzie: `shopify_discount_gifts.py` (kopia skryptu terrain).

**Dlaczego:** kampania Akt II obiecuje 10% rabatu na DnD Gift Collection przez cały listopad, a maile edrone (Gift Collection) to komunikują. Przed zmianą sprawdzone: na kolekcję nie działa żaden rabat automatyczny, więc nie ma sumowania rabatów. Na sklepie aktywna jest jeszcze przecena Companions 5e -5%.

**Test:** odczyt na żywo po zmianie: wszystkie 27 produktów mają dokładnie -10%, e-karta bez przekreślenia, 0 błędów API.

**Jak cofnąć:** w terminalu Maca, w folderze `RPG Guild 🛡️`: `python3 shopify_discount_gifts.py rollback` (czyta `gifts_discount_rollback.jsonl`, nie kasować).

### Brama partnerów: Crippled God włączony (Shopify + Etsy z adresem) `[poza repo]`

**Co:** w Val Town `janstarosta/rpg-partner-gateway` data startu CG zmieniona z 2099 na 12.11.2026, źródła Shopify i Etsy. Zamówienie z Etsy bez adresu czeka w folderze New bez alarmu, a po ręcznym dopisaniu adresu przez Nicka brama je pobiera. Okno odczytu wydłużone z 7 do 30 dni. Kod: `Partner-App/gateway`, commit `d421487`.

**Dlaczego:** Nick (17.11) dał zielone światło na start. Adresy z Etsy będzie dopisywał ręcznie w Order Desk.

**Test:** 21 testów lokalnie; na sucho 2 zamówienia Shopify w porządku, 5 zamówień z Etsy pominiętych. Po wdrożeniu przebieg crona utworzył w Base #5952 (164424424) i #5954 (164424426), status CG New, adresy są, w #5954 2 pozycje `CG-FREE-MINI`. Partnerzy test i tista bez zmian. Znane: zamówienia z Etsy mają rabat na całe zamówienie, więc przyjdą z alarmem `order_level_discount` (decyzja czeka na Macieja).

**Jak cofnąć:** w Val Town przywrócić wersję `main` v54. Zamówienia już utworzone w Base usunąć ręcznie.

### Brama partnerów: zamówienia Crippled God z Order Desk (bezczynne do startu) `[poza repo]`

**Co:** w Val Town `janstarosta/rpg-partner-gateway` dodane pliki `cg.ts`, `cgSync.ts`, `orderdesk.ts`, poprawione `partners.ts` i `cron.ts`. Cron co 15 minut ma pobierać zamówienia Shopify z folderu New w Order Desk Crippled God Foundry do Base (status CG New 387993), a po CG Shipped 387994 odsyłać numer przesyłki do Order Desk i przenosić zamówienie do folderu Closed. Pliki STL są pomijane, darmowe „Random Mini” trafiają jako `CG-FREE-MINI` za 0, Etsy na razie wyłączone (Order Desk nie dostaje adresów). Data startu ustawiona na 2099, więc brama nic jeszcze nie pobiera. Kod: `Partner-App/gateway`, commit `bf059ad`.

**Dlaczego:** Crippled God Foundry (Nick) nie instaluje aplikacji Shopify, jego zamówienia zbiera Order Desk.

**Test:** 21 testów lokalnie; 16 historycznych zamówień Shopify z Order Desk złożonych na sucho bez błędów; po wdrożeniu ręczny przebieg crona bez błędów, partnerzy test i tista bez zmian.

**Jak cofnąć:** w Val Town przywrócić wersję `main` v49 (sprzed zmiany).

## 2026-11-05

### Make: filtr przeciw pustym zamówieniom w scenariuszu Tisty `[poza repo]`

**Co:** w scenariuszu 6657607, przed modułem 4 (`json:CreateJSON`), dodany filtr `{{length(3.array)}}` większe od 0.

**Dlaczego:** zamówienie bez pozycji `-b2b` tworzyło puste zamówienie w BaseLinkerze.

**Test:** próbka bez `-b2b` kończy się po 3 operacjach, wcześniej 5, i nie tworzy zamówienia. Prawdziwego zamówienia
`-b2b` po zmianie jeszcze nie było.

**Jak cofnąć:** `rollback/make-scenariusz-6657607-przed-2026-11-05.md`.

### Tista Minis: zamówienie 280226 wpisane do BaseLinkera, przy okazji puste zamówienie testowe `[poza repo]`

**Co:** zamówienie 280226 (Denny Borges, 2 figurki, 15,50 CAD za sztukę) nie dotarło z Shopify Tisty, więc
wysłałem je przez webhook scenariusza Make `Shopify RPG Guild → Baselinker addOrder` (ID 6657607).
W BaseLinkerze to 162935162. Bez adresu e-mail klienta, którego nie było w mailu od Tisty.

**Skutek uboczny:** moja próbka diagnostyczna (SKU bez `-b2b`) utworzyła puste zamówienie 162935080.
Filtr `-b2b` zatrzymuje pozycje, ale scenariusz i tak dochodzi do `addOrder`.

**Dlaczego:** David z Tisty zgłosił 4.11, że to drugi taki przypadek. W Make nie było żadnego uruchomienia
z 4.11, więc zamówienie nie dotarło do scenariusza. Przyczyna po stronie Tisty jeszcze nie jest ustalona.

**Jak cofnąć:** anulować 162935162 i 162935080 ręcznie w BaseLinkerze. Scenariusza nie zmieniałem.

---

## 2026-11-04

### Kody rabatowe bez Custom Bundle `[poza repo]`
Zasoby: nowa kolekcja automatyczna `discount-eligible-no-bundles`
(`gid://shopify/Collection/586552181002`, reguła: cena wariantu powyżej 0 USD, nieopublikowana)
oraz kody `RPGSHOP`, `ESSEN26`, `!RPG15` i 3 pule Fera (#35924 x2, #61630).

Powód: kody 10-20% obniżały cenę `Guild's Custom Bundle` (`test-2`), który ma już własne progi.
Shopify nie ma w kodzie pola „wyklucz produkt”, więc kody działają teraz na kolekcję bez bundla.
Bundle ma cenę bazową 0 USD, dlatego reguła sama go pomija, razem z gratisami za 0 USD.

`RPGSHOP` i Fera obejmowały wszystkie produkty, a `ESSEN26` i `!RPG15` łapały bundla przez
`best-selling-collection`. Samej `best-selling-collection` nie ruszałem, bo może jej używać EG
Auto Add to Cart. `janas12345` (50 USD) celowo bez zmian, decyzja Jana: dalej działa na bundlu.

**Skutek uboczny:** `RPGSHOP` i Fera zmieniły klasę z rabatu na zamówienie na rabat na produkty,
a ich ustawienie łączenia z rabatami na produkty zostało wyłączone. Nie połączą się więc ze sobą
ani z innymi rabatami na produkty, choć wcześniej `RPGSHOP` łączył się z Fera.

Sprawdzone na żywych koszykach bez składania zamówienia: zwykły produkt dostaje poprawny rabat
ze wszystkich zmienionych kodów (test objął po jednym kodzie z pul Fera 10% #35924 i 20% #61630).
Bundla nie ma w nowej kolekcji (`hasProduct`). Przed zmianą `WIZA10` obniżył zwykłego Wizarda, a bundla
z miniaturką Wizard w środku nie ruszył. **Niepotwierdzone:** bezpośredni test zmienionych kodów
na koszyku z bundlem, bo automat nie zdołał złożyć bundla po zmianie. Nowa pula kodów Fera może znów
obejmować wszystkie produkty, nie sprawdzano.

**Jak cofnąć:** `rollback/kody-bez-bundla-2026-11-04.json` zawiera poprzedni zakres każdego kodu
(`discountCodeBasicUpdate`), potem usuń kolekcję.

### Filmy produktów w Google Merchant Center (`video_link`) `[poza repo]`
Zasoby: 4 nowe źródła uzupełniające w Merchant Center (konto `5432602054`): DE-de `10790748330`,
DE-en `10790748357`, FR-fr `10790748402`, US-en `10790748207`, każde pobiera codziennie o 6:00
(Europe/Warsaw) ten sam plik TSV z Shopify Files (`gid://shopify/GenericFile/51507089834250`).
W Shopify Files doszło 5426 plików MP4 `gmc-<handle>.mp4` (ok. 18 GB). Nie są podpięte pod produkty,
więc strony produktów się nie zmieniły. Skrypty: `merchant-video/` w folderze RPG Guild.

Powód: Google pokazuje filmy produktów w bezpłatnych wynikach, AI Mode, Demand Gen i PMax. Wymaga
pliku wideo 6-240 s, min. 720p, proporcje 1:1, 16:9 albo 9:16, a GIF-y nie są obsługiwane.

Co zrobione: 5581 produktów online dostało film (101 522 warianty). 156 używa oryginalnego adresu
z Shopify. Filmy 5 s są zapętlone do 10 s bez ponownego kodowania, 642 GIF-y przekonwertowane
na MP4 1080x1080 (źródło 640x640, więc jakość gorsza), 1 film przycięty do 1:1.

Pliki są hostowane jako GenericFile, a nie Video: limit planu to 5000 filmów i modeli 3D, sklep ma
4986. GenericFile nie wlicza się do tego limitu, ale ma limit 20 MB na plik.

Sprawdzone: pobranie pliku `SUCCEEDED` na wszystkich 4 feedach, 101 504 z 101 522 wierszy dopasowane,
próba 60 produktów ma `videoLinks` w każdym feedzie, próba 40 adresów przechodzi jako Googlebot
(HTTP 200, `video/mp4`, długość, proporcje, rozdzielczość). Akceptacja filmów przez Google
nie jest jeszcze potwierdzona: pierwsze przetworzenie nowego adresu trwa 24-72 h.

**Otwarte:** `gnoll-5e-hunter-ranger-miniature` jest aktywny w sklepie, ale nie ma go w Merchant
Center (18 wierszy „Offer does not exist”), przyczyna nieustalona. Nowe produkty nie dostaną filmu
same: trzeba ponowić `build.py` (`plan`, `run`, `wait`, `tsv`) i `gmc_deploy.py` (`wgraj`, `adres`).

**Jak cofnąć:** `python3 gmc_deploy.py cofnij` odpina i kasuje 4 źródła, filmy znikają z ofert przy
kolejnym przetworzeniu. Kopia źródeł sprzed zmiany: `rollback/gmc-zrodla-przed-video-2026-11-03.json`.
Pliki `gmc-*` w Shopify Files można potem usunąć według `merchant-video/state.jsonl`.

## 2026-11-03 (14)

### Gratis Character Sheets jako osobny produkt za 0 USD `[poza repo]`
Zasoby: nowy produkt `dnd-character-sheets-all-13-in-color-free-gift`
(`gid://shopify/Product/10700021072138`, szablon `cart-automations`) oraz reguła FREE CS
w aplikacji EG Auto Add to Cart. Produkt i regułę zmienił Jan w panelu, cenę i szablon Shopify MCP.

Reguła dodaje teraz nowy produkt, jej rabat FREE CS jest usunięty, a opcja „Prevent customers
from adding the action products outside of the rule” włączona. Sprzedawany normalnie produkt
`dnd-character-sheets-all-13-in-color` zostaje za 90 USD.

Powód: rabat EG nie liczył Custom Bundle do progu, więc przy koszyku z samym bundlem sheety
kosztowały 90 USD. Sprawdzone na żywych koszykach, bez składania zamówienia: sam bundle 147,42 USD,
bundle z produktem za 32,13 USD i zwykły produkt za 251,72 USD dają sheety za 0 USD. Koszyk za
32,13 USD nie dostaje gratisu, a ręcznie dodany gratis jest usuwany z komunikatem aplikacji.
Dostawa PDF po zamówieniu nie była testowana.

Z nowego produktu usunięte tagi skopiowane z oryginału. Status Unlisted był włączony na krótko
i cofnięty do Active, więc produkt nadal jest widoczny w kolekcjach sklepu w cenie 0 USD.

**Przejściowy problem, przyczyna nieustalona:** po pierwszym zapisie reguły część sesji testowych
i koszyk Jana nie dostawały żadnego gratisu (Free Mini, Potion, Random Mini, sheety), a skrypt EG
nie wysyłał wtedy żadnego żądania dodania. Po zapauzowaniu i wznowieniu reguły FREE CS objaw zniknął:
Jan potwierdził w incognito koszyk z Custom Bundle, a świeża sesja testowa dostała wszystkie 4 gratisy
przy koszyku za 251,72 USD. Związek z pauzą nie jest dowiedziony. Zamówienie #13242 sprzed zmiany
też nie ma gratisów, więc warto obserwować kolejne zamówienia.

**Jak cofnąć:** w regule FREE CS przywróć stary produkt i rabat EG, wyłącz opcję „Prevent...”,
potem ustaw nowy produkt jako Draft.

## 2026-11-03 (13)

### Wyłączony rabat automatyczny „Gift :)” `[poza repo]`
Zasób: `gid://shopify/DiscountAutomaticNode/1473954349322`. Shopify MCP, `discountAutomaticDeactivate`.
Rabat dawał -5 USD od 100 USD i nie łączył się z rabatami na produkty. Decyzja Jana: wyłączyć,
bo planowana zmiana gratisu Character Sheets na produkt za 0 USD przywróciłaby te -5 USD przy
każdym zamówieniu od 100 USD.

Powód całej zmiany: rabat FREE CS z aplikacji EG Auto Add to Cart nie liczy Custom Bundle
do progu, więc przy koszyku z samym bundlem sheety kosztują 90 USD. Sam ten wpis tego błędu
nie naprawia, potrzebny jest jeszcze nowy produkt-gratis i podmiana w regule EG.

**Jak cofnąć:** `discountAutomaticActivate` z tym samym ID albo Rabaty → „Gift :)” → Aktywuj.

### Cztery warianty z przesunietym przecinkiem w cenie `[poza repo]`
Zasoby: 4 warianty w 4 produktach. Shopify MCP, `productVariantsBulkUpdate`, tylko pole `price`.
Zgloszenie klienta (screen sprzed 22 h): na kartach produktow ceny $13,490.00 i $43,520.00.

| Produkt | Wariant | Bylo | Jest |
|---|---|---|---|
| `treant-5e-branch-monster-forest-warchief-miniature` | 32mm / Primer - Red | 13490.00 | 13.49 |
| `toad-rider-grung-5e-battleaxe-miniature` | 32mm / Primer - Black | 43520.00 | 43.52 |
| `lizardfolk-5e-barbarian-defender-hammer-miniature` | 38mm / Primer - Red | 19750.00 | 19.75 |
| `dragon-5e-acient-bratazul-miniature` | 38mm / Drybrush | 8658.90 | 86.59 |

Poprawne wartosci wynikaja z sasiednich wariantow (ten sam rozmiar i wykonczenie). Smoka
wyliczone: 8658.90 / 100 = 86.589, zaokraglone do 86.59. Skan katalogu filtrem `price:>1000`
dal dokladnie te 4 produkty; pomylki dziesieciokrotne (np. 12.50 jako 125) tym skanem nie sa
wykrywane. Przyczyny nie ustalono: warianty Treanta i Toad Ridera maja ten sam czas edycji
(27.08.2026, 12:06), jak po jednej hurtowej operacji.

**Jak cofnac:** plik `rollback/ceny_przecinek_2026-11-03.jsonl` (variantId, old, new) w
folderze projektu; przywrocic `old` przez `productVariantsBulkUpdate`.

---

## 2026-11-03 (11)

### Kolekcja kart postaci i zestaw 13: koniec obietnicy ukladu klasowego `[poza repo]`
Zasoby: kolekcja `dnd-5e-character-sheet-pdf` i produkt `dnd-character-sheets-all-13-in-color`.
EN przez Shopify MCP (`collectionUpdate` z OBOMA polami `seo`, `productUpdate`), DE i FR
(6 pol) przez `translationsRegister`. Skrypt: `shopify_kolekcja_i_zestaw_13_tln.py` + `.json`.

**Kolekcja:** h2 "A DnD 5e character sheet for every class, not one sheet for all thirteen"
i `meta_description` "built for your class, not for everyone" sugerowaly arkusz zbudowany
pod mechanike klasy. Teraz: "Thirteen DnD 5e character sheets, one per class, each with its
own hand-drawn art" i "One DnD 5e character sheet per class, each with its own hand-drawn
art...". `meta_title` ("One Per Class") jest prawdziwy i zostal.

**Zestaw 13:** akapit "Every class gets a sheet built around what it actually tracks.
Infusions for the Artificer, Wild Shape for the Druid, ki for the Monk..." obiecywal sekcje,
ktorych arkusze nie maja (zdjecia produktowe, wpis (9) i (10)). Zastapiony opisem tego, co
zdjecia pokazuja: grafika klasy i kolor (helm i dym bitewny Barbarzyncy, lutnia Barda,
slonce w otwartych dloniach Kleryka, oko Warlocka), trzy strony 5e. Reszta zestawu bez zmian.
**Zweryfikowane, nie przepisane:** "Worth over $95 if bought separately" - 13 kart po 7,33 USD
= 95,29 USD, wiec prawdziwe i zostaje. W DE i FR przywrocone dwa `<br>`, ktore moje
wczesniejsze tlumaczenie (wpis 2026-11-02 (2) i (5)) pominelo; FR "Sorcier" -> "Ensorceleur"
w liscie klas (spojnie z kolekcjami i nowymi opisami).

**ZALOZENIE:** zdjecia produktowe odpowiadaja obecnym PDF (PDF nie da sie otworzyc przez API).
Jesli sa przeprojektowane - cofnac z `rollback/kolekcja-i-zestaw-13-przed-2026-11-03.json`.

**Sprawdzone:** `check` 6 pol, 0 problemow, brak flag `meta_title`/`title`. Odpowiedz
`collectionUpdate`: `seo.title` kolekcji nietkniety. **Odczyt na zywo NIEKOMPLETNY:**
sklep zwraca 429 `local_rate_limited` po moich wczesniejszych odczytach (24 strony pod rzad) -
udalo sie tylko EN kolekcji (nowy h2 i meta obecne, stare frazy nieobecne). DE/FR kolekcji,
zestaw w trzech jezykach i osiem kart po niemiecku NIE zostaly obejrzane na storefroncie.
Skrypt `weryfikacja.sh` (czeka na limit, strony co 6 s) jest do ponowienia pozniej.

**Otwarte:** hero szablonu kolekcji ("Immersive, intuitive, user-friendly interface, and
class-specific...") stoi w EN/DE/FR w szablonie motywu. "class-specific" jest tam
dwuznaczne (grafika jest specyficzna dla klasy, uklad nie). EN zyje w pliku
`templates/*.json`, wiec zmiana to push motywu, a nie API - decyzja Jana.
`meta_title` zestawu EN: "...promo bundle (cs in color)" - skrot "cs" w tytule SEO.

**Jak cofnac:** `rollback/kolekcja-i-zestaw-13-przed-2026-11-03.json` (EN+DE+FR obu zasobow).

## 2026-11-03 (10)

### Osiem kart postaci: copy bez obietnic ukladu klasowego `[poza repo]`
Produkty: artificer, druid, ranger, sorcerer, wizard, fighter, monk, rogue. EN przez MCP
(`productUpdate`, oba pola `seo`), DE i FR (32 pola) przez `translationsRegister`. Skrypt:
`shopify_karty_postaci_8_tln.py` + `.json`.

**Co:** stare EN obiecywalo "infusion list with slots", "dedicated Wild Shape section",
"dedicated ki tracking", "sorcery point pool", "spellbook and prepared spells tracked
separately", "expertise marked apart" itd. Obejrzalem zdjecia produktowe wszystkich osmiu:
ten sam ogolny uklad trzech stron co u pieciu kart z wpisu (9), roznica tylko w grafice
i kolorze. Nowy opis (ta sama struktura co wpis (9)) mowi o grafice klasy, kolorze, trzech
stronach i wersji kolorowej i czarno-bialej. Wizard w DE/FR jako "Magier" / "Magicien"
(wczesniej "Zauberer", ktory kolidowal z Sorcererem), Sorcerer FR jako "Ensorceleur".

**ZALOZENIE:** jak wyzej - zdjecia (maj/czerwiec 2024) odpowiadaja obecnym PDF.

**Sprawdzone:** `check` 32 pola, 0 problemow; odpowiedz API: `seo.title` wszystkich osmiu
nietkniete. Odczyt na zywo NIE zostal wykonany (limit 429, patrz wpis (11)).

**Jak cofnac:** `rollback/karty-postaci-8-przed-2026-11-03.json` (EN+DE+FR osmiu kart).

## 2026-11-03 (9)

### Piec kart postaci ze starym copy: nowy opis i SEO w EN, DE, FR `[poza repo]`
Produkty: `printable-dnd-character-sheet-5e-barbarian`, `-bard`, `-cleric`,
`-warlock` oraz paladyn pod **innym adresem**: `printable-paladin-dnd-5e-character-sheet-pdf`
(adres `printable-dnd-character-sheet-5e-paladin` nie istnieje - wczesniej pisalem,
ze potwierdzilem cztery karty z pieciu, to byl powod).

**Co:** w EN `body_html` i `meta_description` przez Shopify MCP (`productUpdate`),
potem DE i FR (20 pol) przez `translationsRegister`. Skrypt:
`shopify_karty_postaci_5_tln.py` + `.json` (folder projektu). Stary opis byl
jednakowym szablonem ("This essential tool isn't overloaded with unnecessary
embellishment...") z kolorem i grafika tla jako jedynymi faktami, a `meta_description`
mowilo ogolne "built for one class, not for all thirteen". Flagi tlumaczen byly czyste,
wiec audyt tych kart nie wykryl - tlumaczenia byly zgodne ze starym EN.

**Dlaczego copy NIE jest w stylu pozostalych osmiu kart:** obejrzalem zdjecia
produktowe wszystkich pieciu (i artificera oraz druida dla porownania). Kazdy arkusz to
ten sam ogolny uklad trzech stron - strona postaci (atrybuty, rzuty obronne,
umiejetnosci, ataki, ekwipunek, cechy i atuty), strona sojusznikow i dodatkowych cech,
strona zaklec - rozni sie tylko grafika i kolorem. Nie ma licznika Szalu, listy
infuzji ani sekcji Dzikiej Postaci. Copy w stylu "built around what a Barbarian
tracks" obiecywaloby wiec funkcje, ktorych arkusz nie ma. Nowy tekst opisuje to, co
na zdjeciach widac: grafike klasy (np. rogaty helm, topory i plomienie u Barbarzyncy;
lutnia, nuty, swiece, pioro i kalamarz u Barda; slonce w otwartych dloniach i skrzydlate
berla u Kleryka; helm z pioropuszem i zawijasy u Paladyna; oko, weze i flaszki
z miksturami u Warlocka), kolor z poprzedniego opisu, trzy strony, wersje
kolorowa i czarno-biala (potwierdzona zdjeciem dla wszystkich pieciu).

**Pomylka uniknieta na etapie bramki, nie na produkcji:** pierwsza wersja opisu
paladyna miala "golden colour ... colour and black & white" (powtorzone slowo) -
poprawione przed wyslaniem. W `productUpdate` wyslane OBA pola `seo` (title i
description), zgodnie z reguła z wpisu (7): `seo.title` wszystkich pieciu pozostal
nietkniety (odpowiedz API to potwierdzila), a `check` nie pokazal flag `meta_title`.

**Czym:** MCP dla zrodla EN, apka dev (`write_translations`) dla tlumaczen. Bramki:
zywe EN musi byc dokladnie tym, co mialo wejsc; zywe tlumaczenie musi byc takie, jak
w punkcie cofniecia; bilans tagow i liczby zgodne z EN.

**Sprawdzone:** `check` - 20 pol, 0 problemow, `meta_title` DE/FR bez flag.
Curlem na zywo EN/DE/FR wszystkich pieciu stron (15): nowy naglowek obecny, fraza
"unnecessary embellishment" / "unnötigem Schnickschnack" / "embellissements inutiles"
nieobecna; `<title>` i `<meta description>` nowe.

**Jak cofnac:** `rollback/karty-postaci-5-przed-2026-11-03.json` - pelny stan
EN+DE+FR pieciu kart sprzed zmian (stare EN `body_html` i `meta_description` tez tam sa).

**OTWARTE - do sprawdzenia przez wlasciciela produktu:** pozostale osiem kart
(artificer, druid, ranger, sorcerer, wizard, fighter, monk, rogue) i kolekcja
`dnd-5e-character-sheet-pdf` oraz zestaw `dnd-character-sheets-all-13-in-color`
maja w EN copy obiecujace uklad specyficzny dla klasy: "Infusion list with slots for
known, active and attached item" (artificer), "Dedicated Wild Shape section"
(druid), "Dedicated ki tracking instead of a blank line" (monk), "Sorcery point pool
with space for each Metamagic" (sorcerer), "Spellbook and prepared spells tracked
separately" (wizard) itd.; zestaw 13: "Every class gets a sheet built around what it
actually tracks. Infusions for the Artificer, Wild Shape for the Druid...". Zdjecia
produktowe artificera i druida pokazuja ten sam ogolny uklad co Barbarzynca, bez tych
sekcji. Moze pliki PDF zostaly przeprojektowane, a zdjecia sa stare (ich wersje
w URL-ach to maj 2024) - wtedy copy jest prawdziwe, a zdjecia do wymiany; moze
nie zostaly, wtedy copy wprowadza w blad, a ja przetlumaczylem je dzis na DE i FR (72
pola w wpisie 2026-11-02 (2) i 6 pol kolekcji w (7)). Tego nie potrafie rozstrzygnac
z API - trzeba otworzyc PDF.

## 2026-11-03 (8)

### Szablony Long Night: 25 pol DE/FR w dwoch szablonach `[poza repo]`
Tlumaczenia szablonow JSON (`ONLINE_STORE_THEME_JSON_TEMPLATE`) przez
`translationsRegister`. Skrypt: `shopify_szablony_long_night_tln.py` + `.json`
(folder projektu).

**Co z audytu okazalo sie realnym, a co nie:** audyt wskazal `page.long-night`
z 7 polami "brakujacymi" i 3 "nieaktualnymi" w kazdym jezyku. Po przeczytaniu:

- **7 "brakujacych" to nazwa marki i cyfry rzymskie** (RPG Guild, I, II, III x2).
  Wygladaja tak samo w kazdym jezyku, na stronie nic nie brakowalo. Zapisane jawnie
  (14 pol), zeby audyt przestal je zglaszac; zero zmiany na stronie.
- **3 "nieaktualne" (Blood Moon, daty, Custom Bundle)** maja tresc zgodna z EN:
  liczby (10/20/50, -10/-20/-30 %), daty (1-30 listopada, apogeum 27-30) i nazwy
  sie zgadzaja. Przepiecie odcisku (6 pol). Encje `&middot;` i `&minus;` renderuja sie
  poprawnie na zywo, bez podwojnego escapowania.
- Test tresci wszystkich 64 przetlumaczonych pol `page.long-night` (liczby, tagi,
  dlugosc) i test wycieku (czy angielski tekst szablonu pojawia sie na stronie DE/FR):
  zero trafien. Strona kampanii byla w porzadku.

**Prawdziwy defekt byl gdzie indziej: `collection.sale-miniatures`** (5 pol).
Naglowek i akapit o The Long Night mialy w EN nowe copy ("Monthly Miniature
Rotation!", "The Long Night brings a fresh rotation of miniatures for sale. Join
our newsletter..."), a DE i FR stare: "Unser monatlicher Miniaturverkauf!" i
"... bis zu 15 % Rabatt!" - obietnice znizki, ktorej angielski tekst szablonu juz
nie zawiera. Nowe tlumaczenia w rejestrze reszty kampanii (DE "du", FR "vous",
"Sale-Rotation" / "rotation des figurines en promotion"). Plus przepiecie odcisku
jednej odpowiedzi FAQ o pliku STL (tresc zgodna).

**Bramka zlapala blad zanim cokolwiek zapisalem:** pola `text` w tym szablonie to
tekst sformatowany z opakowaniem (`<h1>...</h1>`, `<p>...</p>`), a moje tlumaczenia
poszly bez niego. Bramka na bilans tagow zatrzymala akapit; naglowka by nie zatrzymala,
bo lista tagow nie zawierala `h1` - dopisane. Przy tlumaczeniu pola szablonu zawsze
brac wartosc EN z opakowaniem jako wzor.

**Sprawdzone:** `check` - 25 pol, 0 problemow. Curlem na zywo EN/DE/FR kolekcji
`miniatures-on-sale`: nowy naglowek w `<h1>` i nowy akapit, stary "Miniaturverkauf" /
"Vente Mensuelle" nieobecny; strona kampanii DE i FR laduje sie w calosci.

**Jak cofnac:** `rollback/szablony-long-night-przed-2026-11-03.json` - pelny stan
EN+DE+FR obu szablonow.

**Otwarte - decyzja o tresci, nie o tlumaczeniu:**
- Kolekcja `miniatures-on-sale` ma w EN `body_html` "Enjoy our Summer Sale!" - w
  listopadzie, w trakcie Long Night. DE i FR mowia tam "bis zu 15 % guenstiger" /
  "jusqu'a 15 % moins cher", a angielski opis tego nie zawiera (EN meta_description
  mowi "15% cheaper"). Flaga jest czysta, wiec audyt tego nie wykryl. Nie znam
  aktualnej oferty, wiec niczego nie zmienilem.
- Pole `description` w danych strukturalnych tej strony bierze ten tekst, wiec
  Google tez widzi "bis zu 15 %".

## 2026-11-03 (7)

### Usuniety szablon testowy `product.test-default-product.json`
**Co:** plik usuniety z motywu (push wykonany przez Jana). Byl kopia domyslnego
szablonu z karuzela, uzywana do testu; od 03.11 karuzele ma szablon domyslny.
Produkty, ktore moglyby jeszcze miec ten sufiks, spadaja na `product.json`,
czyli dostaja to samo. Sprawdzone: pliku nie ma w motywie (Admin API), Owlin
i Dwarf dzialaja z karuzela.

**Jak cofnac:** wgrac `rollback/product.test-default-product.2026-11-03-przed-usunieciem.json`
(folder projektu) jako `templates/product.test-default-product.json`. Tlumaczenia
DE/FR naglowkow tego szablonu trzeba by wtedy zarejestrowac od nowa.

## 2026-11-03 (7)

### Dwie kolekcje z nieaktualnym opisem: 12 pol DE/FR i 1 pole EN `[poza repo]`
Tlumaczenia kolekcji przez `translationsRegister`, plus jedna zmiana zrodla EN przez
Shopify MCP (`collectionUpdate`). Skrypt: `shopify_kolekcje_opisy_tln.py` + `.json`
(folder projektu).

**`dnd-5e-character-sheet-pdf`** (6 pol): angielskie `body_html`, `meta_title`
i `meta_description` byly przepisane na copy "karta dla kazdej klasy", a DE i FR
zostaly na starym ("Hallo Abenteurer! ...", "Une interface immersive..."). Nowe
tlumaczenia h2, meta_title i meta_description. Akapit i link w body zostawione
(tlumaczyly sie poprawnie), poza atrybutem `title` linku w FR, ktory byl po angielsku.

**`dnd-mystery-box`** (6 pol): `body_html` DE i FR mialo stare "Lust auf ein
schnelles Spiel?" / "Envie d'un petit pari rapide ?" zamiast nowego opisu.
Przetlumaczone od nowa, struktura i link zachowane.

**Blad w liczbie, ktory przepisalem sam:** angielskie `meta_description` Mystery Box
mowilo "over 1000 minis in the draw", a opis tej samej kolekcji i strona
`/pages/dnd-mystery-box` mowia "over 5000" (trzy miejsca). Liczbe 1000 przepisalem
do DE i FR 2026-11-02 przy SEO 47 kolekcji, ufajac angielskiemu. Poprawione w EN,
DE i FR na 5000.

**Pomylka przy zmianie EN, wykryta i naprawiona w tej samej sesji:**
`collectionUpdate` z samym `seo.description` WYCZYSCILO `seo.title` kolekcji
(odpowiedz zwrocila `title: null`). Zauwazone od razu w odpowiedzi, przywrocone
w tej samej sesji z punktu cofniecia, ktory zrobilem przed zmiana. Krotka chwila bez
tytulu SEO na produkcji. Skutek uboczny: DE i FR `meta_title` Mystery Box dostaly
flage `outdated` mimo identycznego odcisku i tresci - przepiete tym samym tekstem
(+2 pola w skrypcie). **Zasada na przyszlosc: `collectionUpdate` z `seo` zawsze
z obydwoma polami (`title` i `description`).** Argument `input` jest w tej wersji
API przestarzaly - uzywac `collection: CollectionUpdateInput!`.

**Czym:** apka dev (`write_translations`) dla tlumaczen, Shopify MCP dla zrodla EN.
Bramki: zywe tlumaczenie musi byc dokladnie to przejrzane; dla meta_description
Mystery Box zywy EN musi byc juz nowy; w body_html bilans tagow musi zgadzac sie
z angielskim; liczby z EN musza byc w tlumaczeniu.

**Sprawdzone:** `check` - 12 pol, 0 problemow. Curlem na zywo EN/DE/FR obu kolekcji:
`<title>` i `<meta description>` nowe, "ueber 5000" / "plus de 5000" w opisach SEO,
stary tekst opisu Mystery Box nieobecny. Strona kart postaci w DE i FR: nowy h2 obecny.

**Jak cofnac:** `rollback/kolekcje-opisy-przed-2026-11-03.json` - pelny stan
EN+DE+FR obu kolekcji sprzed zmian (tez stary EN meta_description Mystery Box).

**Otwarte:** w sekcji hero szablonu kolekcji kart postaci (`<h4>` pod naglowkiem) stoi
w EN, DE i FR to samo stare copy ("Immersive, intuitive, user-friendly interface...").
Tlumaczenia sa zgodne ze zrodlem - to angielski nie zostal przepisany. Decyzja
o tresci, nie o tlumaczeniu.

## 2026-11-03 (6)

### Karuzela: koniec testu, 6 produktow wraca z szablonu testowego `[poza repo]`
**Co:** `templateSuffix` przez `productUpdate`: 5 figurek Owlbear z powrotem na
`owlbear` (szablonu nie ma w motywie, wiec dziala domyslny), Owlin
(`owlin-5e-archer-fighter-miniature`) na pusty, czyli domyslny - jego szablonu
sprzed testu nie ma w zadnym zapisie. Karuzela zostaje, bo ma ja szablon
domyslny (wpis 2026-11-03). Sprawdzone curlem: karuzela na Owlinie i sowach.
Plik `templates/product.test-default-product.json` zostaje w motywie - do
usuniecia, gdy nikt go nie uzywa.

**Jak cofnac:** `rollback/karuzela-sprzatanie-testu.2026-11-03.jsonl` (folder projektu).

## 2026-11-03 (5)

### Karuzela: palec nie dojezdza do konca rzedu
Plik: `sections/karuzela-sasiedzi.liquid` (commit `1112b96`).

**Co:** na telefonie przewijanie palcem konczylo sie na koncu rzedu i iPhone
odbijal pasek w puste miejsce (petla dzialala tylko dla automatu i strzalek).
Rzad dostaje teraz kopie kafelkow (`.sasiedzi__poz--kopia`, `aria-hidden`,
linki `tabindex=-1`), ok. 2500 px zapasu w kazda strone, a po zatrzymaniu
przewijania kadr wraca do srodkowej kopii (`powiel()`, `wyrownaj()`).
Strzalki i automat korzystaja z tego samego mechanizmu. Sprawdzone na zywo
(390 px i 1280 px): skrajne pozycje wracaja do srodka, polecenia dalej pierwsze.

**Jak cofnac:** wgrac `rollback/karuzela-sasiedzi.2026-11-03-przed-petla-palca.liquid`
(folder projektu) jako `sections/karuzela-sasiedzi.liquid`.

## 2026-11-03 (5, fey-5e)

### Kolekcja `fey-5e` po niemiecku: tytul, SEO, opis i menu `[poza repo]`
Tlumaczenia kolekcji i pozycji menu przez `translationsRegister`. Skrypt:
`shopify_fey_de.py` (folder projektu).

**Co:** niemiecka nazwa typu istoty "Fey" to "Feenwesen" (tak w niemieckim
Podreczniku Potworow 5e); "Fee" znaczy pojedyncza wrozke. Kolekcja zawiera dryady,
satyry, pixie i inne istoty ze Swiata Fey, wiec "Fee" zawezalo ja do jednej z nich.
Zmienione 4 pola:

- `title` kolekcji: Fee 5e -> Feenwesen 5e
- `meta_title` kolekcji: "Fee 5e| DnD ..." -> "Feenwesen 5e | DnD ..." (przy okazji
  brakujaca spacja przed kreska)
- `body_html` kolekcji: dwa wystapienia ("bringt Fee 5e", "Fee 5e - Die Bewohner")
- pozycja menu glownego `Link/504024432906`: Fee 5e -> Feenwesen 5e

**Dlaczego cztery, a nie dwa:** po zapisie tytulu i meta_title strona w tytule
przegladarki byla juz dobra, ale w jej zrodle stare "Fee 5e" bylo jeszcze 6 razy.
Okruszek nawigacji (`snippets/breadcrumbs.liquid`) bierze tekst z `link.title`
menu glownego, a tytuly pozycji menu to osobny zasob (`LINK`) z wlasnym
tlumaczeniem, niezalezny od tytulu kolekcji. Opis kolekcji to trzecie osobne pole.
Gdybym sprawdzil tylko `<title>`, uznalbym to za skonczone.

**Francuski bez zmian:** "Fée" jest oficjalnym francuskim terminem typu istoty
(razem z bête, céleste, fiélon, mort-vivant). Opis FR uzywa "Fey 5e" po
angielsku jak nazwy wlasnej, tak samo jak oryginal - zostawiony.

**Czym:** apka dev (`~/.secrets/rpg-guild-movie.env`, client credentials,
`write_translations`), Admin API 2025-07. Bramki: zywa wartosc musi byc dokladnie
ta przejrzana; w body_html liczba tagow i liczby musza byc takie same jak w starym
tekscie.

**Sprawdzone:** `check` - 4 pola, 0 problemow. Curlem na `/de-de/collections/fey-5e`:
`<title>` "Feenwesen 5e | DnD Miniaturen-Sammlung | RPG Guild", okruszek
"Feenwesen 5e", fraza "Fee 5e" w calym zrodle strony: 0 (przed zmiana: 6).
FR: `<title>` "Fée 5e | ..." bez zmian.

**Jak cofnac:** `rollback/fey-de-przed-2026-11-03.json` (tytul i meta_title)
oraz `rollback/fey-de-opis-menu-przed-2026-11-03.json` (opis i menu).

**Otwarte - nie do ruszenia przez API:**
- Strona `/pages/dnd-monster-types` jest zbudowana w GemPages. Kafelek tej kolekcji
  ma podpis "Fee" (tekst, alt i title obrazka), a GemPages trzyma tresc poza
  tlumaczeniami Shopify. Do zmiany w edytorze GemPages, na stronie DE.
- Niemiecki adres kolekcji to `/de-de/collections/fee-5e-1` (przetlumaczony
  handle, z doklejonym `-1`). Adresu nie zmieniam: zmiana to nowy URL, a stary
  musialby przekierowac. Do decyzji, czy w ogole warto.

## 2026-11-03 (4)

### Niemieckie tytuly kolekcji: 7 pol `[poza repo]`
Tlumaczenia kolekcji przez `translationsRegister`. Skrypt:
`shopify_kolekcje_tytuly_de.py` (folder projektu).

| kolekcja | bylo | jest | dlaczego |
|---|---|---|---|
| `hot-miniatures` | Heiße Miniaturen | Angesagte Miniaturen | "heiß" to goraca; EN "hot" znaczy tu popularna |
| `hot-sale-products` | Bestseller | Top-Angebote | identyczny tytul jak `best-selling-collection` |
| `artisan-guild-miniatures` | Miniaturen der Handwerkergilde | Artisan Guild Miniaturen | przetlumaczona nazwa studia |
| `physical-products` | Physikalische Produkte | Physische Produkte | "physikalisch" dotyczy fizyki jako nauki |
| `wizard-5e` | "Magier 5e " | Magier 5e | spacja na koncu |
| `customers-favourites-dnd-miniatures` | "Kundenfavoriten " | Kundenfavoriten | spacja na koncu |
| `dnd-mystery-box` | "DnD Mystery Box " | DnD Mystery Box | spacja na koncu |

**Dwie rzeczy, ktore przesadzily o brzmieniu:** niemiecki `meta_title` kolekcji
`hot-miniatures` juz wczesniej mowil "Angesagte Miniaturen" - czyli sklep mial
dobre slowo w SEO, a tytul zostal w tyle; wziety wiec zostal ten sam.
Niemiecki `meta_title` kolekcji `artisan-guild-miniatures` zachowuje "Artisan
Guild", a pozostale marki trzymaja wzor "<marka> Miniaturen" (Cast n Play,
Daybreak, DM Stash, Galaad) - nowy tytul idzie tym wzorem.

Zderzenie nazw bylo realne: `hot-sale-products` i `best-selling-collection` mialy
oba tytul "Bestseller", wiec niemiecki klient widzial w nawigacji dwie rozne
kolekcje pod jedna nazwa. `best-selling-collection` zostaje "Bestseller", bo
angielski to "Best selling products"; `hot-sale-products` ("Hot Sale Products")
dostaje "Top-Angebote", co nie koliduje tez z `miniatures-on-sale`
("Miniaturen im Angebot"). Trzeci "Bestseller" - `avada-best-sellers` - zostaje,
bo ma przedrostek marki.

**Czym:** apka dev (`~/.secrets/rpg-guild-movie.env`, client credentials,
`write_translations`), Admin API 2025-07. Bramka: zywa wartosc musi byc dokladnie
ta przejrzana, inaczej skrypt staje. Sprawdzone te slowa tez w polach SEO - poza
`hot-miniatures` i `artisan-guild` (gdzie byly juz dobre) nie wystepuja, wiec
poprawka dotyczy wylacznie tytulow.

**Sprawdzone:** `check` - 7 pol, 0 problemow. Curlem na `/de-de/collections/...`
wszystkie siedem plus `best-selling-collection` (nadal "Bestseller", wiec
zderzenie zniklo w jedna strone). Stare frazy "Heiße Miniaturen", "Miniaturen
der Handwerkergilde" i "Physikalische Produkte" nie wystepuja na zadnej z tych
stron.

**Jak cofnac:** `rollback/kolekcje-tytuly-de-przed-2026-11-03.json`.

**Co zostaje swiadomie nietkniete:** liczba w rodzinach jest w DE mieszana -
"Zwerge 5e", "Vampire 5e", "Untote 5e", "Humanoide 5e" i "Werratten 5e" sa
w mnogiej, reszta w pojedynczej, choc angielski ma wszedzie pojedyncza. Niespojne,
ale po niemiecku czyta sie naturalnie, a zmiana dotknelaby polowy nawigacji.
`rescale-miniatures` = "Miniaturen skalieren" w bezokoliczniku (tak samo FR) - to
kolekcja uslugi, sens zachowany. `fey-5e` = "Fee 5e": typ istoty to po niemiecku
"Feenwesen", "Fee" znaczy wrozka. **[Korekta w (5, fey-5e): francuskie "Fée 5e" jest
oficjalnym terminem i nie wymagalo zmiany - uwaga o "tym samym niedociagnieciu" byla
bledna.]**

**Terminologia do decyzji (nie ruszana):** `artificer-5e` ma tytul "Erfinder 5e",
a produkty-karty postaci uzywaja "Artificer" - sklep mowi dwoma slowami o tej
samej klasie. Kolekcje `sorcerer-5e` ("Zauberer 5e") i `wizard-5e` ("Magier 5e")
sa poprawne i rozdzielone; to produkty maja zderzenie, oba nazwane "Zauberer"
(wpis 2026-11-03 (2)).

## 2026-11-03 (3)

### Francuskie tytuly kolekcji: 7 tytulow i 3 pola SEO `[poza repo]`
Tlumaczenia kolekcji przez `translationsRegister`. Skrypt:
`shopify_kolekcje_tytuly_fr.py` (folder projektu).

**Co:** przejrzane wszystkie 104 kolekcje w EN, DE i FR. Bledne francuskie tytuly
okazaly sie **siedem**, nie dwa, ktore wyszly przy audycie tlumaczen:

| kolekcja | bylo | jest | dlaczego |
|---|---|---|---|
| `construct-5e` | Construire 5e | Créature artificielle 5e | czasownik "budowac" zamiast typu istoty |
| `halfling-5e` | Halbling 5e | Halfelin 5e | niemieckie slowo we francuskim sklepie |
| `gnome-5e` | Gnom 5e | Gnome 5e | to samo, forma niemiecka |
| `daybreak-miniatures` | Figurines Aube | Figurines Daybreak | przetlumaczona nazwa studia |
| `dungeon-dog` | Chien de Donjon | Dungeon Dog | przetlumaczona nazwa studia |
| `hot-miniatures` | Figurines chaudes | Figurines tendance | "chaude" to goraca, nie popularna |
| `customers-favourites-dnd-miniatures` | ...Donjon et Dragon... | ...Donjons et Dragons... | nazwa gry w liczbie pojedynczej |

Ten sam blad z nazwa gry siedzial w trzech polach SEO: `meta_title`
i `meta_description` kolekcji `customers-favourites-dnd-miniatures` oraz
`meta_description` kolekcji `all-products`. Razem 10 pol.

**Moj wlasny blad:** francuskie `meta_description` kolekcji `all-products`
("figurines Donjon et Dragon") wpisalem sam 2026-11-02 przy przepisywaniu SEO
47 kolekcji. Teraz poprawione.

**Czym:** apka dev (`~/.secrets/rpg-guild-movie.env`, client credentials,
`write_translations`), Admin API 2025-07. Bramka przed kazdym zapisem: zywa
wartosc na sklepie musi byc dokladnie ta, ktora przejrzalem - inaczej skrypt
staje. Ta bramka zlapala roznice w znaku spacji w "4 900" i nie pozwolila zapisac
tekstu zbudowanego na zlym zalozeniu. Przy poprawce jednego slowa warunek
liczbowy porownuje stary tekst z nowym, nie z angielskim: angielski ma "5e",
ktorego francuski nie powtarza, wiec porownanie do EN dawalo falszywy alarm.

**Sprawdzone:** `check` - 10 pol, 0 problemow. Curlem na `/fr-fr/collections/...`:
construct-5e, halfling-5e, gnome-5e, dungeon-dog, hot-miniatures,
daybreak-miniatures, customers-favourites (tytul + `<title>` + `<meta
description>`), all-products (`<meta description>`). Fraza "Donjon et Dragon"
w liczbie pojedynczej nie wystepuje na zadnej z tych stron.

**Jak cofnac:** `rollback/kolekcje-tytuly-fr-przed-2026-11-03.json` - stan przed
i po dla kazdego z 10 pol. Pelny zrzut tytulow wszystkich 104 kolekcji w trzech
jezykach z przed zmiany: `audyt-tlumaczen/kolekcje-tytuly-2026-11-03-przed.json`.

**Co zostaje swiadomie nietkniete:** `merfolk-5e` ma po francusku "Tritons 5e"
w liczbie mnogiej, gdy reszta rodzin jest w pojedynczej - niespojne, ale nie
bledne. `rescale-miniatures` ma "Redimensionner les figurines" w trybie
rozkazujacym (tak samo DE) - to kolekcja uslugi skalowania, wiec sens jest
zachowany. Piec kolekcji `modular-dnd-terrain-*` ma cztery rozne szyki
("Terrain modulaire RPG", "...pour RPG", "...de RPG", "Terrain de RPG
modulaire") - do ujednolicenia przy okazji, nie jest to blad tresci.

**Niemieckie tytuly do decyzji (nie ruszane):** `hot-miniatures` = "Heiße
Miniaturen" ma ten sam problem co francuskie "chaudes"; `hot-sale-products`
i `best-selling-collection` maja oba "Bestseller", wiec w menu DE sa dwie
kolekcje o tej samej nazwie; `daybreak-miniatures` = "Daybreak Miniaturen"
jest w porzadku, ale `dungeon-dog` zostalo nietkniete i to jest poprawne.

## 2026-11-03 (2)

### Opisy produktow DE i FR: 38 kart, 72 pola `[poza repo]`
Pola `body_html` (plus tytul i SEO jednego produktu) przez `translationsRegister`
i `translatableResourcesByIds`. Skrypt: `shopify_opisy_bh_tln.py` + `.json`
(folder projektu).

**Co:** audyt z 2026-11-02 wskazal 36 produktow z flaga `outdated` na opisie i 10
z rozjazdem tresciowym (razem 38 kart). Po przeczytaniu tresci rozklad wyszedl inny
niz flagi:

- **8 miniatur** - angielski przepisano na format ze specyfikacja (trzy rozmiary
  28/32/38 mm, opcje wysylki, uwagi dla malarzy), DE i FR zostaly na starym copy
  marketingowym. Nowe tlumaczenia, 16 pol. Produkty: `angel-5e-biblically-accurate-celestial`,
  `assasin-rogue-leonin-5e`, `bladesinger-wizard-5e-hero`, `giant-snail-5e-monstrosity`,
  `monster-5e-beast-leviathan`, `ranger-harengon-5e-mage`, `ranger-tiefling-5e-hervera`,
  `tiefling-5e-female-paladin`.
- **9 kart postaci** - angielski dostal calkiem nowe copy oparte na mechanice klasy
  (infuzje, Wildgestalt, ki, punkty zaklec), tlumaczenia niosly stary tekst ogolny
  i gubily cala liste punktow. Nowe tlumaczenia, 16 pol: artificer, druid, ranger,
  sorcerer, wizard (DE+FR) oraz fighter, monk, rogue (tylko FR - DE bylo juz zrobione).
- **`dnd-character-sheets-all-13-in-color`** - produkt powstal przez duplikat karty
  Sorcerera i w DE oraz FR nigdy nie podmieniono tlumaczen. Niemiec i Francuz widzieli
  zestaw 13 bogow opisany jako jeden bogus Sorcerera, razem z tytulem. Poprawione
  `title`, `meta_title`, `meta_description` i `body_html` w obu jezykach, 8 pol.
- **`bard-5e-human-lute`** - DE zgadzalo sie z EN, ale mowilo o bardzie w rodzaju
  meskim, choc figurka i angielski opisuja kobiete. 6 punktowych zamian w DE.
- **`fighter-5e-lesser-knight-halberd`** - FR mialo dwa akapity opisu zamkniete
  w `<li>`, wiec renderowaly sie jako punkty listy. Przeniesione do `<p>`, tresc bez zmian.
- **20 produktow** - tresc zgadza sie z angielskim, nieaktualny byl tylko odcisk.
  Zapis tego samego tekstu na biezacym digescie, 34 pola.

**Pulapka (ta sama, trzeci raz):** flaga `outdated` nie jest dowodem. 20 z 38 kart
mialo poprawne tlumaczenie i samo zestarzale ksiegowanie, a jednoczesnie 8 miniatur
i 5 kart postaci mialo flage **czysta** przy rozjechanej tresci - zbiorczy przebieg
z 2026-09-18 zapisal stare teksty na nowo i flagi zgasly. Dlatego klasyfikacja
szla po tresci: liczba punktow listy, obecnosc liczb z EN, obecnosc znacznikow
starego edytora.

**Czym:** apka dev (`~/.secrets/rpg-guild-movie.env`, client credentials,
zakres `write_translations`), Admin API 2025-07. Bramki przed zapisem: pusta
wartosc, bilans `<ul> <li> <p> <h2> <div> <span> <strong>` policzony a nie
ogladniety, liczby z EN obecne w tlumaczeniu, limity dlugosci dla SEO.

**Sprawdzone:** `check` - 38 produktow, 0 niezgodnych, 0 nadal `outdated`.
Curlem na zywo: DE druid (Wildgestalt), FR zestaw 13 (nowy tytul), DE tiefling
paladin (Drei Tischgroessen 28 mm), DE bard (rodzaj zenski), FR rogue, FR halberd
(akapit renderuje sie jako `<p>`, nie jako punkt).

**Jak cofnac:** `rollback/opisy-bh-przed-2026-11-03.json` (folder projektu) ma pelny
stan EN + DE + FR wszystkich 38 produktow przed zmiana.

**Co z tego zostaje otwarte:** DE uzywa slowa "Zauberer" i dla Sorcerera, i dla
Wizarda (tytuly obu kart sa identyczne), FR uzywa "Sorcier" i dla Sorcerera,
i dla Warlocka. W liscie 13 klas rozdzielilem je na Zauberer/Magier i
Sorcier/Occultiste, ale tytuly produktow nadal sie zderzaja. Osobno: 5 kart postaci
(barbarian, bard, cleric, paladin, warlock) ma po angielsku STARE copy - reszta
dostala nowe, wiec sklep ma dwa rejestry jednoczesnie.

## 2026-11-03

### Karuzela sasiadow na wszystkich produktach (szablon domyslny)
Plik: `templates/product.json`.

**Co:** na poczatek szablonu "Default product" dodana sekcja `sasiedzi_karuzela`
(`karuzela-sasiedzi`, 12 produktow, naglowek "More" / "You may also like").
Dziala na ok. 6500 produktach, bo szablon domyslny lapie tez produkty z
nieistniejacymi szablonami ze starego motywu (dwarf, undead, fighter...).
Produkty bez kolekcji `-5e` (kosci, teren, uslugi) karuzeli nie dostaja.
Tlumaczenia naglowkow `[poza repo]`: DE "Mehr" / "Das könnte Ihnen auch gefallen",
FR "Plus" / "Vous pourriez aussi aimer". Sprawdzone curlem na /en-pl/, /de-de/,
/fr-fr/ i w przegladarce (12 kafelkow, polecenia Shopify na pierwszym miejscu).

**Jak cofnac:** wgrac `rollback/product.2026-11-02-przed-karuzela.json`
(folder projektu) jako `templates/product.json`.

## 2026-11-02 (5)

### Karuzela - krok 2 z 5: 5 figurek Owlbear `[poza repo]`
Produkty: `owlbear-5e-forest-beast-miniature`, `owlbear-5e-beast-uldar-miniature`,
`forest-owlbear-5e-beast-miniature`, `snowy-owlbear-5e-beast-miniature`,
`owlbear-5e-wild-beast-miniature`.

**Co:** `templateSuffix` z `owlbear` (szablonu nie ma w motywie, wiec dzialal domyslny)
na `test-default-product` (domyslny + karuzela) przez `productUpdate`. Sprawdzone
curlem: 5 x 200, po 10 polecen Shopify na strone. Kolekcja zapasowa to "Beast 5e",
bo w kolejnosci kolekcji produktu `beast-5e` stoi przed `owlbear-5e`.

**Jak cofnac:** przywrocic `templateSuffix` z
`rollback/karuzela-krok2-owlbear.2026-11-02.jsonl` (folder projektu).

## 2026-11-02 (5)

### Odtworzone 32 angielskie meta_description z niemieckiego i francuskiego
pola SEO produktow `[poza repo]`

**Co:** angielskie `meta_description` 32 produktow bylo przyciete w polowie frazy
("grins with.", "slashes with a.", "blades poised to."). Odtworzone i zapisane
przez `productUpdate` (SEOInput.description). Dodatkowo 64 pola tlumaczen DE/FR
przepiete na nowe odciski i 12 pol tlumaczen poprawionych, bo byly urwane tak
samo jak oryginal.

**Jak odtwarzane - dwie zasady:**

- 14 kart: brakujaca tresc byla w tlumaczeniu i wrocila do angielskiego. DE
  "quer über der Brust" dalo "spear held across his chest", FR "prête à bondir"
  dalo "coiling for a leap", DE "Hellebarde auf dem Arm" dalo "halberd resting
  on its arm", FR "prêtes à l'attaque" dalo "blades ready to strike".
- 18 kart: zadne tlumaczenie nie mialo brakujacego dopelnienia, bo powstalo
  z juz przycietego angielskiego. Tam zdanie zostalo domkniete BEZ dodawania
  tresci: "grins with." -> "grins.", "hides behind." -> "hides behind his shield"
  (to jedno z handle `spear-shield`). Nie wymyslalem szczegolow figurki,
  ktorych nie widze.

**Trzy karty mialy urwane wszystkie trzy jezyki** (`undead-5e-lesser-zombie-
lizardfolk`, `undead-5e-zombie-rising-from-grave`, `zombie-5e-savage-ghoul-heavy`):
niemiecki konczyl sie wielokropkiem "klammert sich an den …", francuski "agrippant
le...". Tam zdanie domkniete we wszystkich trzech jezykach.

**Przy okazji w ruszanych polach:** usuniety artefakt "Parfait(e) pour votre
campagne" i "se bat avec un(e)" z francuskiego - resztki po tlumaczeniu maszynowym.

**Czym:** angielskie pola przez Shopify MCP (`productUpdate`), bo apka dev ma
tylko zakres `write_translations` i nie widzi produktow. Tlumaczenia przez
`shopify_en_odtworzone.py` (check/run). Tresc i stan sprzed zmiany:
`shopify_en_odtworzone.json`.

**Jedna karta mniej, niz zapowiadal raport:** `undead-5e-ghoul-zombie-sword-running`
miala poprawny angielski ("blade trailing behind." to zdanie skonczone), wzorzec
zlapal sam przyimek. Jej flaga wyczyszczona bez zmiany tresci.

**Sprawdzone:** EN zgodny z zamierzonym na 32 z 32, zero pol `outdated`, kontrola
urwan czysta w EN, DE i FR; curlem potwierdzone trzy karty na `/`, `/de-de/`
i `/fr-fr/`.

**Jak cofnac:** `rollback/en-meta-przed-2026-11-02.json` ma stare angielskie
teksty wszystkich 32 kart wraz z wersjami DE i FR z przed zmiany.

## 2026-11-02 (4)

### Karuzela nad zdjeciem: polecenia Shopify + kolekcja -5e
`sections/karuzela-sasiedzi.liquid` · `templates/product.test-default-product.json` · tlumaczenia `[poza repo]`

**Co:** pasek nad zdjeciem (dzis tylko Owlin 5e Archer) najpierw pokazuje polecenia
Shopify (Search & Discovery, `intent=related`), tylko produkty z typem zawierajacym
"Miniature". Gdy wroca min. 4 figurki, ida na poczatek paska, a naglowek zmienia sie
na "You may also like" (DE "Das könnte Ihnen auch gefallen", FR "Vous pourriez aussi
aimer"). Wolne miejsca do limitu dopelnia kolekcja: teraz pierwsza z adresem
konczacym sie na `-5e`, a nie `product.collections.first`, ktora bywa techniczna
("AVADA - Best Sellers", "Quick Order"). Bez kolekcji -5e sekcja sie nie pokazuje.

**Jak:** ten sam plik sekcji odpowiada na `/recommendations/products?section_id=...`
(gdy `recommendations.performed`) i zwraca same kafelki, JS je podmienia. Wysokosc
paska i pozycja zdjecia bez zmian (zmierzone), wiec nic nie skacze. Nowe ustawienie
`heading_polecane` wpisane do szablonu, zeby dalo sie je przetlumaczyc.

**Kontekst wdrozenia:** 6499 z 6627 produktow faktycznie renderuje "Default product"
(4371 ma przypisany szablon, ktorego nie ma w motywie, np. `fiend`, `undead` - po
starym motywie; Shopify cicho spada na domyslny). Dlatego karuzela idzie partiami
przez przypinanie szablonu, nie przez zmiane domyslnego.

**Jak cofnac:** `rollback/karuzela-sasiedzi.2026-11-02-przed-poleceniami.liquid`
i `rollback/product.test-default-product.2026-11-02-przed-naglowkiem.json`
(folder projektu).

## 2026-11-02 (4)

### 262 produkty z nieaktualnym meta_description: trzy realne poprawki, 453 flagi
tlumaczenia produktow `[poza repo]`

**Co wyszlo z porownania tresci:** z 262 produktow, ktore Shopify oznaczyl jako
nieaktualne, tlumaczenia byly zepsute w **trzech**. Pozostale dziela sie tak:

- 226 produktow: DE i FR odpowiadaja obecnemu angielskiemu, nieaktualny jest tylko
  digest zapisany przy tlumaczeniu. Wgrany ten sam tekst na biezacym odcisku,
  453 pola - flaga gasnie zgodnie z prawda, tresc bez zmian.
- 33 produkty: **angielski opis jest urwany w polowie frazy** ("grins with.",
  "slashes with a.", "blades poised to."), a DE i FR maja pelne zdanie, bo powstaly
  przed przycieciem. Tlumaczen nie ruszane - naprawy wymaga oryginal. Lista z pelna
  trescia do odtworzenia: `audyt-tlumaczen/RAPORT-angielski-urwany.md`.
- 3 produkty z realna poprawka:
  - `mini-skeleton-5e-monster-miniature` - DE skracalo cale zdanie do idiomu
    "Klein, aber oho!" i gubilo "mighty in the rallying call to the undead army",
  - `samurai-5e-skeleton-dual-sword-taunt-miniature` - FR mialo "Donjons et & Dragons"
    (podwojny spojnik), DE mowilo o jednym mieczu, a figurka i EN o dwoch,
  - `printable-dnd-character-sheet-5e-artificer` - DE i FR mowily o "narzedziach"
    zamiast o przedmiocie, do ktorego przypisana jest infuzja.

**Pulapka przy audycie:** pierwsza wersja klasyfikatora dala 22 rozjazdy, z czego
21 bylo moimi bledami. Francuskie "Commandez les vents et les vagues" (czyli
"command the winds") wpadalo we wzorzec na wezwanie do dzialania "Commandez
maintenant", a francuskie zdanie brzmi "Parfait pour votre campagne Dungeons &
Dragons", z angielska nazwa gry, wiec wzorzec wymagajacy "Donjons et Dragons"
nie trafial. Wniosek: przy takim audycie trzeba przeczytac wyniki, nie tylko
policzyc dopasowania.

**Bramki w skrypcie:** pusta wartosc przerywa zapis; tekst na sklepie musi byc
identyczny z tym z audytu, inaczej skrypt staje (zabezpieczenie przed zapisem na
podstawie nieaktualnego zrzutu); limit 320 znakow.

**Czym:** `shopify_md262_tln.py` (plan/run/check, opcjonalnie `run <id produktu>`),
wejscie `audyt-tlumaczen/md262-dane.json` i `md262-plan.json`.

**Sprawdzone:** `check` zero niezgodnosci; curlem potwierdzone trzy poprawione karty
na `/de-de/` i `/fr-fr/`.

**Jak cofnac:** `rollback/md262-przed-2026-11-02.json` ma stan EN+DE+FR wszystkich
228 ruszanych produktow.

## 2026-11-02 (3)

### SEO 47 kolekcji: tlumaczenia DE i FR dociagniete do angielskiego
tlumaczenia kolekcji `[poza repo]`

**Co:** 184 pola `meta_title` i `meta_description` w DE i FR przez
`translationsRegister` dla 47 kolekcji, ktore audyt tego dnia wskazal jako
rozjechane (45 kolekcji po cztery pola, `all-products` tylko `meta_title`,
`dnd-mystery-box` tylko `meta_description` - w pozostalych polach tych dwoch
tlumaczenie bylo zgodne).

Tytuly trzymaja format angielskiego: nazwa rasy albo klasy, liczba figurek,
marka - np. "Kämpfer Miniaturen 5e | 1198 DnD Ritter-Minis | RPG Guild",
"Figurines Mort-vivant 5e | 637 figurines DnD | RPG Guild". Terminologia wzieta
z istniejacych tlumaczen tytulow kolekcji, zeby SEO zgadzalo sie z tym,
co klient widzi na stronie.

**Bramka w skrypcie:** kazda liczba co najmniej dwucyfrowa z angielskiego pola
musi wystepowac w tlumaczeniu, inaczej skrypt staje. Chodzi o licznik produktow -
"2856 Monster" nie moze wjechac jako "2865". Porownanie ignoruje separatory,
wiec 4.900, 4 900 i 4,900 znacza to samo. Druga bramka: dlugosc, 65 znakow
na tytul i 165 na opis.

**Czym:** `shopify_kolekcje_seo_tln.py` (dump/plan/run/check) i
`shopify_kolekcje_seo_tln.json` z trescia.

**Sprawdzone:** `check` zero niezgodnosci; ponowny skan calego sklepu
(104 kolekcje) zero pol rozjechanych, bylo 92; curlem potwierdzone znaczniki
na `/de-de/` i `/fr-fr/` dla undead-5e, fighter-5e i dnd-terrain-tiles.

**Jak cofnac:** `rollback/kolekcje-seo-przed-2026-11-02.json` ma stan wszystkich
47 kolekcji z przed zmiany (EN, DE, FR).

**Zauwazone przy okazji, nie ruszane:** francuski tytul kolekcji `construct-5e`
to "Construire 5e", czyli czasownik "budowac" zamiast nazwy rodzaju istot
(poprawnie "Créature artificielle"); `halfling-5e` ma francuski tytul "Halbling 5e"
zamiast "Halfelin". W SEO uzylem terminow poprawnych, same tytuly kolekcji
zostaly jak byly.

## 2026-11-02 (2)

### Audyt tlumaczen DE/FR calego sklepu - 47 kolekcji z rozjechanym SEO
audyt, bez zmian na sklepie

**Co:** przeskanowane 104 kolekcje, 127 szablonow JSON motywu i 6627 produktow
w DE i FR. Kazde pole porownane nie tylko po fladze `outdated`, ale tez tresciowo.
Raport: `audyt-tlumaczen/RAPORT.md` w katalogu projektu, surowe wyniki w `.jsonl`
obok, skrypt `shopify_audyt_tlumaczen.py` (collections / templates / products).

**Najwazniejsze znalezisko:** w 47 kolekcjach angielskie `meta_title`
i `meta_description` zostaly przepisane na format z liczba produktow
("51 Warforged 5e miniatures - ..."), a DE i FR zostaly na poprzedniej generacji
copy - przy czystych flagach. Poza tym 262 produkty z nieaktualnym
`meta_description` i 36 z nieaktualnym opisem.

**Pulapka, drugi raz w tym tygodniu:** flaga `outdated` gasnie, gdy ktos zapisze
stary tekst tlumaczenia po zmianie EN - digest zapisuje sie wtedy na nowo.
Tlumaczenia SEO kolekcji maja `updatedAt` 2026-09-10 10:44, co do sekund identyczny
w roznych kolekcjach, czyli jeden zbiorczy przebieg zapisal je na nowo. Audyt
tlumaczen po samych flagach nic nie wykaze.

**Dwa fasywne alarmy odrzucone po sprawdzeniu na zywo:** `warforged-5e` - DE i FR
przeliczyly jednostki imperialne na metryczne (6,5 stopy -> 1,80 m), tresc sie zgadza;
rodzina `dnd-terrain` - liczby sa, tylko z przecinkiem dziesietnym (3,5 cm vs 3.5 cm),
co psulo pierwsza wersje detektora.

**Pula B2B:** 993 produkty `-b2b` nie maja tlumaczen DE opisu i SEO, ale nie sa
widoczne na publicznym sklepie (404 na EN, DE i FR), wiec klient tego nie zobaczy.

**Jak cofnac:** nie ma czego, audyt tylko czytal.

## 2026-11-02

### Kolekcja DnD Gifts: odswiezone tlumaczenia DE/FR pieciu produktow
tlumaczenia produktow `[poza repo]`

**Co:** 22 pola tlumaczen (DE i FR) przez `translationsRegister` dla pieciu
produktow z kolekcji `dnd-gifts`. Angielskie copy tych kart zmienilo sie po
napisaniu tlumaczen, wiec DE/FR siedzialy na starej tresci:

- Mystery Box of Monster Miniatures - opis + meta title + meta description, DE i FR
- Mystery Box of Heros Miniatures - opis + meta title + meta description, DE i FR
- Mystery Box of DnD Miniatures - opis + meta title + meta description, DE i FR
- DnD 5e Starter Set / DM Essentials - opis, DE i FR
- Box of Misprints - opis, DE i FR

W trzech Mystery Boxach doszedl akapit o blind box i nowe SEO. W Starter Secie
i Box of Misprints angielskie copy zostalo przepisane od zera (naglowek, lista
punktowa, nowe zakonczenie), wiec DE i FR dostaly nowa tresc w tej samej strukturze.

**Pulapka:** flaga `outdated` w Shopify nie wystarcza do oceny, czy tlumaczenie
odpowiada angielskiemu. Przy Starter Secie i Box of Misprints niemiecki mial
`outdated: false`, a tresc byla stara - digest zapisuje sie w momencie zapisu
tlumaczenia, wiec ponowne zapisanie starego tekstu po zmianie EN "czysci" flage.
Przy audycie trzeba porownac tresc, nie tylko flagi.

**Pozostale pola bez zmian:** sama kolekcja (tytul, opis, SEO) i szablon
`collection.gift-collection.json` byly aktualne. `product_type` nie ma tlumaczenia
DE przy 9 produktach kolekcji - zostawione, pole nie idzie na front.

**Czym:** `shopify_dnd_gifts_tln.py` (plan/run/check) + `shopify_dnd_gifts_tln.json`
w katalogu projektu. Apka dev RPG Guild, client credentials, scope `write_translations`.

**Sprawdzone:** `check` pokazuje 0 pol `outdated`; curlem potwierdzone 10 stron
(5 produktow x `/de-de/` i `/fr-fr/`) - nowe title i nowe akapity w zrodle.

**Jak cofnac:** `rollback/dnd-gifts-tlumaczenia-przed-2026-11-02.json` ma pelny
stan EN + DE + FR z przed zmiany; wgrac wartosci z powrotem tym samym skryptem
albo recznie w Translate & Adapt.

## 2026-10-31 (wieczor, 5)

### Kolekcja DnD Gifts: opis w hero nie wchodzi na skrzynie + tlumaczenia DE/FR
`templates/collection.gift-collection.json` · tlumaczenia `[poza repo]`

**Co:** blok opisu w hero (`text_9BHigY`, "Not sure what to get...") dostal
`custom_class: hero-guild-title2` (istniejaca klasa, `max-width: 700px`). Wczesniej
opis rozciagal sie do 60vw (`.home-hero-left`) i wchodzil na grafike skrzyni.

**Pulapka:** ustawienie "Max width" bloku tekstu w edytorze NIC nie robi -
`blocks/text.liquid` w tym motywie jest przerobiony i renderuje tylko tekst
i `custom_class`. Szerokosc zmienia sie wylacznie klasa.

**Skutek uboczny:** przy ~1700 px tytul "Perfect DnD Gift Ideas:" lamie sie
na dwie linie (potrzebuje 943,2 px, grupa dostaje 942,1 px - wczesniej maskowal
to szeroki opis). Na 1280/1440 lamal sie i tak. Na telefonie klasa dodaje 32 px
odstepu nad opisem.

**Tlumaczenia:** szablon mial 0 tlumaczen DE/FR (klon). Przez `translationsRegister`
wgrane 52 pola na jezyk: 47 przeniesionych po digescie z `collection.aarakocra-5e`
i `collection.75mm`, 5 nowych (hero, naglowek listy) przetlumaczonych. Kolekcja
(tytul, opis, SEO) miala juz tlumaczenia. Sprawdzone curlem na `/de-de/` i `/fr-fr/`.

**Jak cofnac:** klasa - `rollback/collection.gift-collection.2026-10-31-przed-opisem.json`;
tlumaczenia - `translationsRemove` dla zasobu
`OnlineStoreThemeJsonTemplate/collection.gift-collection`.

## 2026-10-31 (wieczor, 4)

### Kolekcja DnD Gifts: nowa grafika w hero (skrzynia)
`assets/base.css` · `templates/collection.gift-collection.json` · Files `[poza repo]`

**Co:** hero kolekcji `dnd-gifts` (szablon `collection.gift-collection.json`, sekcja
`section_tJEjwT`) dostaje `DnD_Gifts_Visual_Design.webp` (skrzynia z ciepla poswiata)
zamiast grafiki Aarakocry. Plik wgrany do Shopify Files przez Admin API (`fileCreate`).

**Jak:** ten sam mechanizm co 75mm - nowa klasa `hero-bg-103` w `base.css`, dopisana
we wszystkich trzech blokach responsywnych zaraz pod `hero-bg-102`, a w szablonie
`hero-bg-11` -> `hero-bg-103`. Regule `hero-bg-11` zostawiona, bo uzywaja jej
Aarakocra i Spooky.

**Do poprawy (nie ruszone):** tekst hero w Gifts to wciaz kopia z Aarakocry
("Soar through the skies...", "One Miniature - 18 variants"). Na telefonie `cover`
przycina grafike do lewej strony, wiec skrzyni nie widac - tak samo jak w innych hero.

**Jak cofnac:** w szablonie `hero-bg-103` -> `hero-bg-11` (kopia sprzed zmiany:
`rollback/collection.gift-collection.2026-10-31-przed-hero.json` w folderze projektu),
tag gita `przed-hero-gift-2026-10-31` dla `base.css`.

## 2026-10-31 (wieczor, 3)

### The Long Night (sezon): akt z daty - od 1.11 swieci akt II, we wszystkich miejscach i jezykach
`sections/long-night-season.liquid` (jedyny plik).

**Co:** dodany przelacznik `auto_act` (domyslnie wlaczony), ten sam wzorzec co
w `long-night-lp-book`: akt nigdy nie jest nizszy niz wynika z kalendarza - od
1.11 00:00 akt II, od 1.12 00:00 akt III (czas sklepu). Reczny `current_act`
w szablonie zostaje dolna granica. Liczy serwer Shopify przy renderze, wiec
nic nie trzeba przestawiac o polnocy.

**Dlaczego jedna zmiana w sekcji, a nie 72 szablony:** sekcja siedzi w 73
szablonach (kolekcje, produkty, `page.bundle`), w 72 z `current_act: 1`.
Zmiana w sekcji obejmuje wszystkie naraz oraz DE i FR - wybor aktu to ustawienie
liczbowe, nie tlumaczony tekst, wiec rynki de/fr czytaja ta sama wartosc.

**Sprawdzone:** logika Liquid przeliczona dla 31.10, 1.11, 15.11 i 1.12 przy
recznym akcie 1 i 2 (akt 1 -> 1 / 2 / 2 / 3). Przed 1.11 nic sie wizualnie nie zmienia.

**Jak cofnac:** `git revert` commita tej zmiany i push pliku, albo wylaczyc
`auto_act` w ustawieniach sekcji.

---

## 2026-10-31 (wieczor, 2) [poza repo]

### Zdjecie w produkcie FREE Mini of the Month na 1.11.2026, 01:02 CET - Val Town
val `janstarosta/rpg-guild-ceny-1-11`, nowy plik `foto.ts` (interval), cron
`2-30 0 1 11 *` (UTC) = 01:02-01:30 CET 1 listopada. Produkt
`free-dnd-mini-of-the-month` (ID 9772825706762).

**Co:** dodaje `BadgeListopad2026.webp` jako PIERWSZE zdjecie produktu i zdejmuje
`BadgePazdziernik2026.webp` (produkt zostaje z 4 zdjeciami). Nowy plik wgralem
wczesniej do Shopify Files (ID `gid://shopify/MediaImage/51484809855242`, READY,
na produkcie jeszcze nie widoczny). Alt nowego zdjecia: "FREE Mini of the Month November 2026".

**Okna w Val Town:** ceny 00:01-00:59 CET, to zadanie 01:02-01:30 CET, baner
01:05-01:59 CET, 75mm od 02:00 CET. Zadanie jest lekkie (kilka zapytan).

**Zabezpieczenia:** idempotentne (nie dubluje zdjecia), czeka az nowe zdjecie bedzie
READY, kontrola na koncu, stan w blobie `foto-state`, mail z wynikiem lub bledem.

**Sprawdzone:** uruchomienie na sucho przed 1.11 (uprawnienie write_products OK,
plik na CDN HTTP 200, stare zdjecie na produkcie znalezione). Sciezka zapisu NIE
byla przetestowana na zywo.

**Jak cofnac:** kopie obu zdjec sa w `Free-Mini-of-the-Month/`. Dodac stare zdjecie
z powrotem w panelu produktu i zdjac nowe.

---

## 2026-10-31 (wieczor) [poza repo]

### Podmiana filmow w banerze na 1.11.2026, 01:05 CET - Val Town
val `janstarosta/rpg-guild-baner-1-11`, plik `main.ts` (interval), cron
`5-59 0 1 11 *` (UTC) = 01:05-01:59 CET 1 listopada.

**Co:** o 1.11 podmienia wskazania filmu w banerze strony glownej: EN w
`templates/index.json` (`sections.hero_XFBPJU.settings.video_1`), DE i FR w
tlumaczeniach tego klucza. Pliki mp4 wgralem wczesniej do Shopify Files
(komenda `upload` w `shopify_rpg_movie.py`, status READY, baner bez zmian):
EN `RPG Banner Film Nov 2026 (1).mp4`, DE `RPG Banner Film Nov 2026.mp4`,
FR `RPG Banner Film Nov 2026 (2).mp4`.

**Okna w Val Town (zeby sie nie gryzly):** ceny 00:01-00:59 CET, ten val
01:05-01:59 CET, 75mm od 02:00 CET.

**Zabezpieczenia:** kolejnosc EN, potem digest i DE/FR; idempotentny; stan i
punkt cofniecia (poprzednie wskazania) w blobie `baner-state`; mail z wynikiem
albo z bledem. Starych filmow NIE kasuje, wiec cofniecie jest mozliwe.

**Sprawdzone:** uruchomienie na sucho przed 1.11 - uprawnienia
(write_files, write_themes, write_translations) OK, 3 pliki READY, obecne
wskazania odczytane (`Stronka RPG Banner film 10_2026_ENG/DE/FR.mp4`).
Sciezka zapisu NIE byla przetestowana na zywo.

**Jak cofnac:** przywrocic w motywie EN, DE i FR do wartosci z blobu
`baner-state` (pole `rollback.previous`) albo `python3 shopify_rpg_movie.py rollback`
nie zadziala (inny plik stanu) - wtedy recznie w edytorze motywu.

---

## 2026-11-01 (noc) [poza repo]

### Wdrozenie 1.11 przez Val Town: ceny, baner, warianty 75mm - wszystko OK

Trzy zadania w chmurze, zero bledow, kazde z wlasna kontrola. Zmiany w danych
sklepu, nie w motywie - stad `[poza repo]`.

**1. Ceny** (`rpg-guild-ceny-1-11/main.ts`) - `ok: true`, 10 uruchomien.
- Zdjete przeceny pazdziernikowe: **345 pozycji** w 7 kolekcjach RESTORE.
- Companions 5e -5%: **120 produktow**.
- Kontrola: przecenionych poza Companions 0, wariantow Companions bez przeceny 0,
  jedyna proporcja `0.95`.

**2. Baner strony glownej** (`rpg-guild-baner-1-11/main.ts`) - `OK`, 00:05 UTC.
Filmy EN/DE/FR podmienione na listopadowe. Potwierdzone na zywym sklepie:
hash pliku granego na stronie (`5f4e06325e71434c826ffc105297e02a`) zgadza sie
z `RPG Banner Film Nov 2026 (1).mp4` w Shopify Files. Pazdziernikowe pliki
zostaly - cofniecie mozliwe.

**3. Warianty 75mm** (`rpg-guild-ceny-1-11/warianty75.ts`) - 12 uruchomien.
- **503 produkty, 3013 wariantow**, pominietych 0, bledow 0.
- Trzy produkty wspolne z companions-5e dostaly przekreslenie: sprawdzony
  `Elf 5e | DnD Pirate Rogue Companion` ma 75mm / Unassembled 25.60 przy
  26.95 przekreslone, czyli te same -5% co reszta karty.
- Kontrola probki 23 produktow: bez wartosci 75mm 0, zla liczba wariantow 0,
  companions bez przekreslenia 0.
- Weryfikacja na zywej karcie `moon-goddess-sorcerer-5e-miniature`: pigulka 75mm
  w bursztynie, ikonka informacji, dymek z wymiarem 4.92 cala (12.5 cm) i adresem
  jako dzialajacym odnosnikiem `mailto:`.

### Pulapka, przez ktora dwa zadania by nie dokonczyly: limit 15 minut w Val Town

**Co sie stalo:** oba zadania pisano z zalozeniem crona co minute. Darmowy plan
Val Town **nie uruchamia crona czesciej niz co 15 minut** - przyjmuje wyrazenie,
ale po cichu rzadzi sie swoim limitem. Zamiast 59 uruchomien na godzine byly 4.

`main.ts` mial okno `1-59 23 31 10 *`, czyli **tylko 31.10 do 23:59 UTC**.
O 23:45 mial zrobione 258 z ~462 pozycji i zostawaly mu 2 minuty. Gdyby okno
sie zamknelo: czesc produktow ze zdjeta przecena, czesc nie, faza Companions
w ogole nieuruchomiona, zaden kolejny cron.

**Naprawa (Jan kliknal, mnie zablokowal klasyfikator uprawnien):**
- `main.ts`: `1-59 23 31 10 *` -> `0,15,30,45 0,3-6 1 11 *`
- `warianty75.ts`: `* 1-2 1 11 *` -> `7,22,37,52 1-6 1 11 *`

Minuty przesuniete o 7 celowo: oba pliki siedza w jednym valu, na tym samym
kluczu API, a przebieg trwa 41 s - przy takim przesunieciu nigdy nie trafiaja
w te sama minute.

**Na przyszlosc:** zadanie jednorazowe w Val Town planuje sie na **4 uruchomienia
na godzine**, nie 60, i daje mu okno z duzym zapasem godzin. Zmierzona przepustowosc
tego sklepu: ~70 pozycji na przebieg przy aktualizacji wariantow, ~45 produktow
(270 wariantow) przy ich tworzeniu.

### Zostalo do zrobienia

Tlumaczenia DE/FR wartosci opcji `75mm` - teraz juz mozliwe, bo wartosc istnieje.
Apka `Price Manager` ma od 31.10 `read_translations` i `write_translations`.
Wzor z istniejacych rozmiarow: `28 mm` ze spacja, w obu jezykach.

---

## 2026-10-31 (wieczorem)

### The Long Night: akt II swieci od 31.10, nie od 1.11
`sections/long-night-season.liquid`

**Co:** w sekcji sezonu prog aktu II przesuniety z `202611010000` na `202610310000`.
Od teraz os sezonu wszedzie na sklepie pokazuje zapalony ACT II / NOVEMBER.
Zmiana jednej liczby plus komentarz - 5 linii dodanych, 3 usuniete.

**Dlaczego w Liquidzie, a nie w szablonach:** sekcja stoi w **74 szablonach**.
Wszystkie maja `auto_act` nieustawione, czyli lapia domyslne `true` ze schematu,
73 maja `current_act: 1`, jeden ma `2`. Jedna linia w Liquidzie przestawia komplet;
edycja 74 plikow JSON byla by ta sama zmiana przepisana 74 razy.

**To nigdy nie bylo w Val Town.** Jan pytal, czy usunac to z vala - nie ma czego.
Przelaczanie aktu z daty liczy serwer Shopify przy renderze (commit `ed79872`),
zadne zadanie w chmurze go nie dotyka. Val `rpg-guild-baner-1-11` dotyczy filmow
w banerze strony glownej i zostaje nietkniety.

**Czego NIE zmienilem i dlaczego:** ta sama data siedzi jeszcze w trzech sekcjach
landingu sezonu (`long-night-lp-book`, `long-night-lp-doors`, `long-night-lp-poster`)
oraz w `assets/long-night-lp.js` jako bezpiecznik na cache. Tam akt **nie jest samym
podswietleniem** - steruje flaga `locked` na kartach aktow (`if no_i > act_i`), wiec
podniesienie go odslonilo by karte Black Friday dzien wczesniej. To decyzja handlowa,
nie kosmetyka. Landing przeskoczy sam 1.11 o polnocy. Zgloszone Janowi.

**Weryfikacja na zywym sklepie** (`/en-pl/collections/undead-5e`):
- desktop 1470 px: `aria-current="true"` na drugim akcie, ACT II / NOVEMBER,
  krwawa kreska pod nim, akty I i III przygaszone - zgodne ze zrzutem docelowym Jana,
- 375 px: ten sam wynik,
- konsola: 2 bledy, oba zewnetrzne (skrypt reklamowy Azure 429, Font Awesome z cdnjs),
  zadnego z motywu,
- `theme check`: 0 uwag dla tego pliku,
- bilans skladni policzony: `{%`/`%}` 31/31, `{{`/`}}` 83/83, `{`/`}` 290/290,
  schema parsuje sie jako JSON.

**Odczyt kontrolny po pushu:** md5 repo i LIVE identyczne
(`a365ef7a26807eb4b24d02e0f9942738`).

**Jak cofnac:** tag `przed-ln-akt2`, albo recznie `202610310000` -> `202611010000`
w linii 33. Kopia pliku sprzed zmiany byla pobrana z LIVE przed edycja
(md5 `10f360f0cbe1eb411d27100877ff46e5`).

**Przy okazji, do sprawdzenia przez Jana:** strona landingu
`/pages/the-long-night-rpg-guild-sale-season` jest opublikowana i na goly adres
oddaje 200, ale wersja `/en-pl/...` przekierowuje na `/collections/dnd-gifts`.
Nie dotykalem tego - zglaszam jako obserwacje.

---

## 2026-10-31 (korekta po poludniu) [poza repo]

### Lista 75mm przyciety z 593 do 503 - 90 produktow nie mialo ceny w Excelu

**Skad to wyszlo:** Jan poprosil o double check, czy w kolekcji sa naprawde te
produkty, ktore w arkuszu mialy ceny dla 75mm. Nie byly.

**Blad w zrodle planu:** `policz-ceny.py` dla kazdej z szesciu kolumn
`75 - Unassembled / Assembled / Drybrush / Primer Grey / Primer Black / Primer Red`
robil tak: jesli komorka ma wartosc i jest wieksza od progu 53.64 USD - polowa
tej ceny; **w kazdym innym przypadku stawka plaska**. "Kazdy inny przypadek"
obejmowal takze komorke pusta. Flaga `ma_ceny` sluzyla wylacznie do wyboru
miedzy zduplikowanymi wierszami tego samego SKU, nie do odsiewania wierszy.
Efekt: SKU bez ani jednej ceny 75mm dostawalo pelny cennik plaski i wchodzilo
do planu na rowni z resztą.

**Liczby z arkusza `Ceny wszystkie profile DM.csv` (759 SKU po deduplikacji):**
- 557 SKU ma wypelnione wszystkie szesc kolumn 75mm,
- 202 SKU ma wszystkie szesc pustych.
Podzial jest zero-jedynkowy, nie ma ani jednego SKU z czescia kolumn.

**Jak to wygladalo w planie 593:**
- 503 produkty z SKU, ktore ceny mialy,
- **90 produktow z SKU, ktore nie mialy zadnej** - do usuniecia,
- 0 produktow o SKU nieobecnym w arkuszu.

**Co zrobione:**
1. Kolekcja `75mm Miniatures` (`586086809866`): `collectionRemoveProducts`
   na 90 ID. Stan po: 503 produkty, zgodne z planem co do jednego.
2. `automation/backups/75mm/dane75.json` przebudowany na 503 produkty /
   3013 wariantow (bylo 593 / 3547).
3. Ten sam plik podmieniony w Val Town `janstarosta/rpg-guild-ceny-1-11`
   (`update_file` z `upload_id`, 67767 B). Suchy przebieg potwierdza:
   `503 produktow / 3013 wariantow do dodania`, companions-5e nadal 3 wspolne.
4. Komentarz naglowkowy `warianty75.ts` poprawiony z 593 na 503 wraz
   z powodem. Harmonogram nietkniety: cron `* 1-2 1 11 *`, aktywny.

**Druga strona kontroli - czego NIE naprawialem:** 55 SKU, ktore ceny 75mm
w arkuszu maja, nie weszlo do planu w ogole. Odrzucil je `dopasuj.py`: brak
produktu w sklepie, rozne SKU na wariantach jednego produktu, inny uklad opcji
niz Size/Treatment, nieznana obrobka. Czesc ma w nazwie `REVISIT`
(`Artizak REVISIT`, `Korgrin REVISIT`, `Tyria REVISIT`, `Varys REVISIT`,
`Virana REVISIT`, `Ninera REVISIT`, `Raiko REVISIT`). To jest otwarta luka,
nie regresja - zglaszona Janowi, decyzja po jego stronie.

**Jak cofnac:** pelna lista 90 odrzuconych rekordow z cenami leży w
`automation/backups/75mm/USUNIETE-90-bez-cen.json`, poprzedni plan w
`automation/backups/75mm/PRZED-dane75-593.json`, stan kolekcji przed calym
dodawaniem w `automation/backups/75mm/PRZED-kolekcja-75mm.json`.

---

## 2026-10-31 (po poludniu) [poza repo]

### Kolekcja 75mm: dodane 593 produkty

**Co:** do kolekcji `75mm Miniatures` (`75mm-miniature-big-scale`,
ID `586086809866`) dodane 593 produkty - dokladnie ta lista, dla ktorej
zadanie w Val Town zalozy 1.11.2026 o 02:00 CET wariant rozmiaru `75mm`.
Przed zmiana w kolekcji byl 1 produkt (`5e Bard`, ID `8544646562058`),
ktory na liscie tez jest, wiec nic nie wypadlo.

**Czym jest ta kolekcja:** w nowym modelu Shopify (`CollectionConditionsSource`)
ma zero warunkow i wylacznie recznie wskazane produkty. Nie jest automatyczna,
wiec nic sie samo nie dopisze ani nie wypadnie - lista jest statyczna.

**Jak zrobione:** Admin API `2025-07`, `collectionAddProductsV2` w paczkach po
100 (zwraca `job`, kazda paczka odczekana do `done`). Semantyka dodawania,
nie podmiany, wiec paczki sa bezpieczne. Skrypt: scratchpad sesji,
`dodaj75.py` + `kolekcja75.py`.

**Stan po zmianie (sprawdzony zapytaniem, nie zalozony):** 593 produkty
w kolekcji, z planu nie brakuje zadnego, nadmiarowych zero. 9 z nich ma status
`DRAFT`, wiec na sklepie pojawia sie dopiero po publikacji - to stan sprzed
tej zmiany, nie jej skutek.

**Weryfikacja na zywo:** `/en-pl/collections/75mm-miniature-big-scale` renderuje
siatke produktow, hero nadal `75mm_Visual_Design.png`.

**Uwaga na okno czasowe:** do 1.11 o 02:00 kolekcja pokazuje produkty, ktore
jeszcze nie maja opcji `75mm`. Po przejsciu zadania z Val Town opis kolekcji
i zawartosc sie zgadzaja. Czlonkostwo w kolekcji nie ma zadnego wplywu na to
zadanie - ono pracuje na ID produktow z `dane75.json`, kolekcji nie dotyka.

**Jak cofnac:** `collectionRemoveProducts` na 592 ID - stan przed zmiana lezy
w `automation/backups/75mm/PRZED-kolekcja-75mm.json`.

---

## 2026-10-31 (poludnie)

### Kolekcja 75mm: nowa grafika w hero
`assets/base.css` · `templates/collection.75mm.json`

**Co:** hero kolekcji `75mm-miniature-big-scale` (szablon `collection.75mm.json`,
sekcja `section_tJEjwT`) dostaje `75mm_Visual_Design.png` zamiast grafiki
pozyczonej od kolekcji Aberration.

**Dlaczego to nie jest zmiana jednego ustawienia:** szablon 75mm jest kopia
`collection.aberration-5e.json` i odziedziczyl po niej klase `hero-bg-15`.
Ustawienie `background_image` w sekcji nie ma tu nic do rzeczy - `base.css`
chowa ten obrazek regula
`.hero-spacer .custom-section-background img { display: none !important }`,
a tlo rysuja reguly `hero-bg-N`. Pierwsza probka (sama podmiana ustawienia)
nie zmienila na stronie nic.

**Jak dziala kaskada hero w base.css** - to jest pulapka, ktora kosztowala dwa
podejscia. Bloki `hero-bg-*` sa w pliku **trzy razy** i to nie jest duplikat
przez pomylke:

| blok | linie (po zmianie) | media query | dla kogo |
|---|---|---|---|
| 1 | ~326-831 | brak | telefon |
| 2 | ~1590-2101 | `min-width: 480px` | tablet |
| 3 | ~2177-2622 | `min-width: 768px` | desktop |

Miedzy blokami stoja ogolne reguly `.hero-spacer .custom-section-background > div`
(linie 1590 i 2106) z `home-hero-fix.png`. Maja **te sama szczegolowosc** co
reguly `hero-bg-N`, wiec kasuja wszystko, co stoi nad nimi. Regula dopisana
tylko do bloku 1 dziala wylacznie na telefonie, tylko do bloku 3 - wylacznie
na desktopie. `hero-bg-102` jest wiec w kazdym z trzech, dokladnie tak jak
`hero-bg-15`.

**Zmiana w base.css jest wylacznie dodaniem 15 linii** (3 x ta sama regula),
zero skasowanych - sprawdzone `diff` z kopia sprzed zmiany
(`automation/backups/75mm/PRZED-base.css`). Dopisane przy rodzenstwie, za
`hero-bg-101`, **nie na koncu pliku** - koniec `base.css` to znane miejsce,
gdzie dopiski gina.

**Sprawdzone na zywo:** 390, 600, 1024 i 1440 px - wszedzie
`75mm_Visual_Design.png`. EN, DE (`/de-de/`) i FR (`/fr-fr/`) - wszedzie nowa
grafika, klasa `hero-bg-102` dociera do przetlumaczonych storefrontow.
Kolekcja `aberration-5e` bez zmian, dalej `Aberration_5e_Miniatures.png`.
Na telefonie widac sam czerwony pas bez figurki, bo grafika jest szeroka
(1920x892) i `cover` ucina boki - dokladnie tak samo zachowuje sie hero
Aberration, wiec to nie regres, tylko sposob dzialania tego motywu.

**Jak cofnac:** tag `przed-hero-75mm` (stan sprzed calej zmiany) albo kopie
`automation/backups/75mm/PRZED-base.css` i `PRZED-collection.75mm.json`.
Mniejszym krokiem: wrocic w szablonie `custom_class` na `hero-bg-15`.

---

## 2026-10-31 (przed poludniem)

### Zadanie 75mm na 1.11.2026, 02:00 CET - Val Town `[poza repo]`
val `janstarosta/rpg-guild-ceny-1-11`, nowe pliki `warianty75.ts` (interval)
i `dane75.json` (dane, 80 KB)

**Co:** drugi plik w tym samym valu, w ktorym siedzi zmiana cen z 1.11. Dodaje
wartosc rozmiaru `75mm` i 3547 wariantow na 593 produktach DM Stash. Cron
`* 1-2 1 11 *` (UTC) = co minute 02:00-03:59 CET 1 listopada. Pierwsze
uruchomienie 2026-11-01T01:00:00Z, potwierdzone przez API.

Dlaczego 02:00, a nie o polnocy: `main.ts` w tym samym valu zajmuje okno
00:01-00:59 CET na ceny. Nie moga biec rownolegle.

**Jak dziala:** darmowy plan Val Town daje 1 minute na uruchomienie, wiec kazde
robi 40 s pracy i zapisuje pozycje w blobie `75mm-stan`; kolejne minuty koncza
reszte. Duplikat wariantu jest pomijany, nie liczony jako blad, wiec powtorzone
uruchomienie niczego nie psuje. Po 40 bledach zadanie sie zatrzymuje i wysyla
maila zamiast brnac dalej. Na koniec kontrola na probce 20 produktow plus
wszystkie z `companions-5e` i mail z podsumowaniem.

**Trzy produkty z dwoma mechanizmami naraz:** `Ervin`, `Jesmira`
i `Arkham_Ravenswood` leza i na liscie 75mm, i w kolekcji `companions-5e`,
ktora `main.ts` przecenia o 5% o 00:01. Ich nowe warianty 75mm dostaja to samo
przekreslenie zaraz po utworzeniu - inaczej karta mialaby polowe wariantow
w promocji, a polowe nie.

**Dane:** `dane75.json` to `do-wdrozenia.json` sciete do postaci
`[id produktu, id opcji rozmiaru, id opcji obrobki, SKU, [[indeks obrobki, cena]]]`
- 80 KB zamiast 307 KB. Ceny bez zmian: plaskie 26,95 / 28,96 / 23,98 / 34,99,
a tam gdzie cena z Excela przekraczala 53,64 USD - polowa ceny z Excela.
315 z 593 produktow ma przynajmniej jedna cene z tej drugiej reguly.

**Sprawdzone:** uruchomienie na sucho na `main` (przed START nic nie zapisuje)
- dane sie wczytuja, 593 produkty / 3547 wariantow, kolekcja `companions-5e`
ma 120 produktow i 3 wspolne z lista, opcja rozmiaru w probce znaleziona.
Osobno, na skasowanej juz galezi `proba75`, przeszla cala sciezka zapisu na
jednym produkcie: utworzenie 6 wariantow, zapis stanu w blobie, kontrola i mail
- wynik `OK`, warianty potem usuniete, produkt wrocil do 18 wariantow.

**Czego jeszcze nie sprawdzilem:** gałęzi z przecena dla tych trzech produktow
z `companions-5e`. Mutacja jest ta sama, ktorej `main.ts` uzywa od 27.10, ale
na zywo w tym pliku nie poszla.

**Czego zadanie NIE robi:** tlumaczen wartosci `75mm` na DE i FR. Apka ma tylko
`read_products` i `write_products`; `translatableResource` odbija sie o brak
`read_translations`. Na DE i FR pigulki rozmiarow maja tlumaczenia (`28 mm` ze
spacja), wiec `75mm` pokaze sie surowo. Do zrobienia po 1.11, gdy Jan dopisze
`read_translations` i `write_translations` do apki - wczesniej i tak sie nie da,
bo wartosc opcji nie istnieje, dopoki nie powstanie pierwszy wariant.

**Jak cofnac:** skasowac warianty 75mm (`productVariantsBulkDelete`) - wartosc
opcji znika sama razem z ostatnim z nich. Zadanie wylacza sie przez usuniecie
pliku `warianty75.ts` z vala albo zmiane crona; blob `75mm-stan` trzyma dokladna
pozycje, na ktorej skonczylo.

---

## 2026-10-31 (rano)

### 75mm: test na żywo na jednym produkcie, dwie poprawki po nim
`snippets/informacja-75mm.liquid` · `locales/en.default.json` · `locales/de.json` ·
`locales/fr.json` · warianty produktu `KadnaChosen` `[poza repo]`

**Co:** na produkcie `Sorcerer 5e | DnD Female Moon Goddess Miniature`
(`moon-goddess-sorcerer-5e-miniature`, SKU `KadnaChosen`) powstało na kilkanaście
minut 6 wariantów 75mm, żeby obejrzeć pigułkę, ikonkę i dymek na żywym sklepie.
Po testach warianty usunięte, wartość opcji `75mm` zniknęła razem z ostatnim
z nich - produkt wrócił do 18 wariantów i trzech rozmiarów.

Test wyłapał dwie rzeczy, których nie widać w makiecie:

1. **Link `mailto` renderował się jako tekst.** Shopify escapuje HTML w wartościach
   tłumaczeń, jeśli klucz nie kończy się na `_html`. Klucze `size_75_info`
   i `size_75_info_no_size` zmieniły nazwy na `size_75_info_html`
   i `size_75_info_no_size_html` w trzech plikach lokalizacji i w snippecie.
   Commit `3a56116`.
2. **Dymek wychodził poza kadr na telefonie.** Przy 390 px wyśrodkowany na ikonce
   dymek zaczynał się na -6 px; `body` ma `overflow-x: hidden`, więc tekst był
   przycięty. Pod 750 px `fieldset` z rozmiarami dostaje `position: relative`,
   a dymek `inset-inline: 0` - mieści się w kadrze niezależnie od tego, gdzie
   stoi ikonka. Strzałka na mobile ukryta, bo nie wskazywałaby już ikonki.
   Etykiety pigułek mają własne `position: relative`, więc nic się w nich
   nie przesunęło - sprawdzone na żywym DOM-ie przed zmianą. Commit `a1e95fd`.

**Sprawdzone na żywo** (playwright-cli, produkt z wariantem 75mm):
EN, DE i FR - dymek z właściwym tekstem i działającym `mailto`, przecinek
dziesiętny w DE i FR (`4,92` / `12,5`), angielska kropka w EN. Pigułka
niewybrana `#EFD4A4` z obwódką `#C58A30`, wybrana `#95500C` z tekstem `#F1E4D9`,
ikonka `#95500C` - zgodnie z zatwierdzoną wersją B. Cena wariantu 75mm
przeliczyła się normalnie przez Markets: 26,95 USD to 109,00 PLN i 24,95 EUR.
Desktop 1280 i telefon 390 - dymek w kadrze, brak poziomego przewijania.

**Do decyzji Jana:** na DE i FR pigułki rozmiarów mają tłumaczenia
(`28 mm` ze spacją), a nowa wartość `75mm` wyświetla się surowo, bo nikt jej
jeszcze nie przetłumaczył. Do zrobienia w Translate & Adapt albo przez
`translationsRegister` - na 593 produktach × 2 języki.

**Jak cofnąć:** motyw - tag `przed-75mm-html` wskazuje stan sprzed poprawki
kluczy `_html`; `git checkout przed-75mm-html -- snippets/informacja-75mm.liquid
locales/en.default.json locales/de.json locales/fr.json` i push tych plików.
Warianty testowe - już usunięte, log w `zrobione.jsonl.cofniete2` w scratchpadzie
sesji (ID 6 wariantów, gdyby trzeba było sprawdzić, co istniało).

---

## 2026-10-30 (noc)

### Rozmiar 75mm: pigułka, ikonka z wymiarami, tłumaczenia DE i FR
`snippets/informacja-75mm.liquid` (nowy) · `snippets/variant-main-picker.liquid` ·
`locales/en.default.json` · `locales/de.json` · `locales/fr.json`
oraz metapola produktów `[poza repo]`

**Co:** pigułka wariantu `75mm` dostaje ciepły bursztyn zamiast pergaminu i oksbloodu,
a obok niej staje ikonka informacji z dymkiem o wysokości miniatury.

| element | kolor |
|---|---|
| wybrana pigułka + ikonka | `#95500C` |
| obwódka | `#C58A30` |
| napis na niewybranej | `#884609` |
| tło niewybranej | `#EFD4A4` |

**Jak celowany jest 75mm.** Przez `input[value='75mm']`, a nie przez `nth-of-type`.
W `variant-main-picker.liquid` każdy `<input type="radio">` niesie `value` równe
nazwie wartości opcji, więc selektor trafia dokładnie w tę pigułkę i nie rozjedzie się,
gdy dojdzie piąty rozmiar albo zmieni się kolejność. Reguły z sekcji
„PRODUCT MAIN — VARIANTS" w `base.css` celują w `fieldset:last-of-type`, czyli obróbkę -
rozmiaru nie dotykają i nie ma kolizji.

**Skąd wymiar.** Dwa nowe metapola produktu, `custom.wysokosc_75_cal`
i `custom.wysokosc_75_cm`, wypełnione na 591 produktach ze źródła Jana
(arkusz DM Stash, kolumna J). Centymetry przeliczone z cali razy 2,54, a nie
z kolumny mm - arkusz ma tam wartości o około procent wyższe i dwie liczby
w jednym zdaniu by się nie zgadzały. `Tenagor` i `The Absolver` mają w arkuszu
`0,00` i `#ERROR!`, więc zostały bez metapola i dostaną dymek bez liczby.

**Tłumaczenia.** Trzy klucze w `products.product`: `size_75_label`, `size_75_info`,
`size_75_info_no_size`, w `en.default`, `de` i `fr`. Liczba wchodzi przez zmienne
`{{ inch }}` i `{{ cm }}`, więc tłumaczy się samo zdanie, a nie 591 osobnych tekstów.
Przecinek dziesiętny ustawia snippet: kropka po angielsku, przecinek po niemiecku
i francusku.

**Czemu CSS jest w snippecie, a nie w `base.css`.** Ma sens wyłącznie razem z tą
pigułką, a koniec `base.css` jest martwy - niedomknięta reguła Swyma połyka wszystko,
co się tam dopisze.

**Nic nie widać do 1.11.** Ikonka renderuje się tylko wtedy, gdy produkt ma wartość
opcji `75mm`, a dziś nie ma jej żaden produkt. Sprawdzone po wysyłce na
`/products/moon-goddess-sorcerer-5e-miniature` w trzech wersjach językowych:
selektor renderuje się normalnie (3 + 6 pigułek), `.rozmiar75` nie istnieje,
styl się nie wstrzykuje, przycisk zakupu działa, konsola czysta.

**Czego jeszcze nie widziałem na żywo:** samej pigułki 75mm i dymka na sklepie -
do tego potrzebny jest produkt z wariantem 75mm, a te powstają dopiero 1.11.

**Jak cofnąć:** `git checkout przed-75mm-motyw -- snippets/variant-main-picker.liquid
locales/en.default.json locales/de.json locales/fr.json` i push tych plików;
`snippets/informacja-75mm.liquid` usunąć z motywu. Metapola można zostawić -
bez snippetu nic ich nie czyta.

---

## 2026-10-30 (wieczorem)

### Cofnięcie 75mm z produktu testowego  `[poza repo]`
Shopify Admin API, bez zmian w motywie

**Co:** z produktu `Sorcerer 5e | DnD Female Moon Goddess Miniature`
(ID `9734318752010`, SKU `KadnaChosen`) usunięte 6 wariantów 75mm.
Produkt wrócił do 18 wariantów, rozmiary `28mm, 32mm, 38mm`.
Wartość opcji „75mm" zniknęła sama, gdy padł ostatni wariant, który jej używał -
nie trzeba było osobnego `productOptionUpdate`.

**Dlaczego:** decyzja Jana - całe wdrożenie 75mm (ceny, pigułka, ikonka, tłumaczenia)
ma wystartować dopiero 1.11.2026, więc produkt testowy nie może stać z 75mm przez
dwa dni jako jedyny w sklepie.

**Sprawdzone na żywo:** `/products/moon-goddess-sorcerer-5e-miniature.js` zwraca
18 wariantów i trzy rozmiary.

**Jak cofnąć cofnięcie:** nic nie trzeba - produkt wejdzie do wdrożenia masowego
1.11 na równi z pozostałymi 592. Ceny sprzed usunięcia leżą w
`automation/backups/75mm/PRZED-KadnaChosen-9734318752010.json`.

---

## 2026-10-30

### Rozmiar 75mm - test na jednym produkcie DM Stash  `[poza repo]`
Shopify Admin API (MCP), bez zmian w motywie

**Co:** do produktu `Sorcerer 5e | DnD Female Moon Goddess Miniature`
(ID `9734318752010`, SKU `KadnaChosen`) doszła czwarta wartość opcji
**„Choose the size of your mini" = 75mm** i 6 nowych wariantów:

| wariant | cena USD |
|---|---|
| 75mm / Unassembled | 39,64 |
| 75mm / Assembled | 43,64 |
| 75mm / Primer - Grey | 51,64 |
| 75mm / Primer - Black | 51,64 |
| 75mm / Primer - Red | 51,64 |
| 75mm / Drybrush | 51,64 |

Produkt ma teraz 24 warianty zamiast 18. Ceny z pliku `Ceny wszystkie profile DM.csv`
(kolumny W-AB). Nowe warianty dziedziczą ustawienia sąsiadów: `taxable: false`,
`inventoryPolicy: DENY`, `tracked: false`, `requiresShipping: true`, waga 0 kg,
bez ceny przekreślonej, SKU takie samo jak reszta produktu.

**Dlaczego:** pierwszy produkt z listy 759 SKU DM Stash - test przed wdrożeniem
masowym. Mutacja: `productVariantsBulkCreate`, wartość opcji 75mm tworzy się
automatycznie przy pierwszym wariancie, który jej używa.

**Motyw nietknięty.** Selektor wariantów renderuje opcje dynamicznie - jedyne
miejsca z „32mm" w motywie to tekst FAQ w szablonach, nie lista rozmiarów.

**Sprawdzone na żywo:** `rpgguild.shop/products/moon-goddess-sorcerer-5e-miniature`
pokazuje cztery pigułki rozmiaru (28/32/38/75), wybór 75mm ustawia wariant
`54030373388554` i cenę $39.64. Wszystkie 6 wariantów `available: true`
w `/products/<handle>.js`.

**Jak cofnąć:** `productVariantsBulkDelete` na sześciu ID
(`54030373388554`, `...421322`, `...454090`, `...486858`, `...519626`, `...552394`),
potem `productOptionUpdate` z `optionValuesToDelete` dla wartości 75mm.
Stan sprzed zmiany: `automation/backups/75mm/PRZED-KadnaChosen-9734318752010.json`.

---

## 2026-10-31

### [poza repo] Pliki do maila Mini of the Month (listopad) w Content > Files
- `motm-2026-11-hero.png`, `motm-2026-11-fire-elemental.png` - publiczne adresy obrazków do newslettera edrone (`Black Friday 2026/11-edrone/maile/motm-2026-11/`). Sklepu nie zmieniają. Cofnięcie: usunąć pliki w Files po wysyłce, jeśli nie są potrzebne.

## 2026-10-29

### Strzałki paska: większe i w kolorach przycisku wariantu
`sections/karuzela-sasiedzi.liquid` · szablon bez zmian

**Co:** 22 px → **32 px** (ikona 12 → 16 px), tło **`#5D1309`**, strzałka **`#F1E4D9`**,
bez obrysu, miękki cień pod spodem, widoczne cały czas zamiast przygaszenia do 55%.
Przy najechaniu tło delikatnie jaśnieje. Feedback: strzałki mają wyglądać jak przycisk
wariantu „28mm" na karcie produktu.

**Skąd dokładnie ten kolor.** `base.css` ustawia wybraną pigułkę wariantu na sztywno:
`.variant-option__button-label:has(:checked) { background-color: #5D1309 !important;
color: #F1E4D9 !important }`. Zmienna motywu `--color-primary-button-background` to
`#54130F`, czyli **inny odcień czerwieni** - użycie jej dałoby strzałki odstające kolorem
od przycisków obok. Dlatego w sekcji jest ten sam duet hexów co w `base.css`, z komentarzem
dlaczego. Jeśli kiedyś czerwień w `base.css` się zmieni, trzeba zmienić i tu.

Ikona dostała `--icon-stroke-width: 2px` lokalnie w przycisku - caret motywu jest przy
tej wielkości za cienki na pełnym tle.

**Zmierzone na żywo (desktop 1470 px):**

| | |
|---|---|
| rozmiar | 32 × 32 px, ikona 16 px |
| tło / ikona | `rgb(93, 19, 9)` / `rgb(241, 228, 217)` |
| zgodność z pigułką „28mm" | **identyczne**, oba kolory co do wartości |
| pozycja | lewy przy lewej krawędzi paska (0 px), prawy przy prawej (0 px), środek 1 px od środka zdjęcia |
| klik „dalej" / „wstecz" | przesuwa o jeden kafelek / wraca dokładnie do poprzedniego stanu |
| spoczynek paska | dalej równo na siatce (136 px) |
| telefon 375 px | oba przyciski `display: none` - bez zmian |

Wysokość sekcji bez zmian (przyciski dalej `position: absolute`), więc wyrównanie prawej
kolumny karty produktu nietknięte.

**Jak cofnąć:** `git checkout 32fbbd1 -- sections/karuzela-sasiedzi.liquid` (małe,
przygaszone strzałki) i push tego pliku.

---

## 2026-10-29

### Pasek sąsiadów: strzałki prawo-lewo, tylko desktop
`sections/karuzela-sasiedzi.liquid` · szablon bez zmian

**Co:** dwa małe przyciski (22 px) na krawędziach paska, w pionie na środku figurek.
Klik przesuwa pasek o jeden kafelek w swoją stronę, tą samą animacją co krok
automatyczny, i restartuje odliczanie, żeby automat nie dołożył kroku zaraz po kliknięciu.
Prośba Jana: „bardzo mała, minimalistyczna, ale funkcjonalna nawigacja".

**Tylko desktop** (`width >= 750px`) - na telefonie pasek przewija się palcem i strzałki
byłyby tylko zasłoną na figurkach. Na telefonie `display: none`.

**Wygląd:** okrąg 22 px, obrys `--color-border`, tło `--color-background` 88%, ikona 12 px.
W spoczynku `opacity: 0.55`, przy najechaniu na pasek albo focusie wewnątrz - pełna.
Ikona to **ten sam `icon-caret.svg`, którego motyw używa w swoich karuzelach**, obrócony
o 90°, a etykiety biorą się z gotowych tłumaczeń motywu (`accessibility.slideshow_previous`
i `_next`), więc DE i FR działają bez dokładania kluczy.

**Nie ruszają geometrii.** Przyciski są `position: absolute` w `.sasiedzi`, czyli poza
układem - wysokość sekcji bez zmian, więc wyliczenie podnoszące prawą kolumnę karty
produktu zostaje nietknięte. W pionie `top: 50%`: `.sasiedzi` to etykieta plus pasek,
więc środek wypada **1 px** od środka zdjęcia kafelka, niezależnie od szerokości ekranu.

**Krok wstecz to lustro kroku naprzód:** ostatni kafelek wraca na początek rzędu,
a pozycja przewinięcia rośnie w tej samej chwili o jego szerokość - jest dokąd cofać,
pętla działa w obie strony i nadal bez drugiej kopii listy.

**Przy `prefers-reduced-motion: reduce`** karuzela dalej nie rusza sama, ale strzałki
działają - z przeskokiem zamiast animacji. To ruch zamówiony klikiem, nie animacja tła.

**Zmierzone na żywo (desktop 1470 px):**

| | |
|---|---|
| przyciski | 22 × 22 px, lewy przy krawędzi paska (0 px), prawy przy prawej (0 px) |
| środek w pionie | 1 px od środka zdjęcia kafelka |
| klik „dalej" | kadr przesunięty dokładnie o jeden kafelek w lewo |
| klik „wstecz" | kadr wrócił dokładnie do poprzedniego stanu |
| automat po kliknięciu | odczekał pełne 3 s, nie dołożył kroku |
| klawiatura | przycisk łapie focus, obrys 1 px, Enter przesuwa pasek |
| telefon 375 px | oba przyciski `display: none` |
| hover | `opacity` 0,55 → 1 |

`theme check` 0 uwag.

**Zaobserwowane przy okazji, nie nasze:** po dłuższym staniu na karcie produktu edrone
montuje `#edrone-onsite-popup-iframe` na cały ekran (1470 × 900), który przejmuje
najazd myszą i kliknięcia na stronie. Przy świeżym wejściu go nie ma. Warto sprawdzić
w konfiguracji edrone, czy ta ramka ma prawo wisieć, gdy popup nic nie pokazuje.

**Jak cofnąć:** `git checkout 1a647b2 -- sections/karuzela-sasiedzi.liquid` (karuzela
krokowa bez strzałek) i push tego pliku.

---

## 2026-10-29

### Pasek sąsiadów: karuzela krokowa (poprawka po przenikaniu)
`sections/karuzela-sasiedzi.liquid` · szablon bez zmian

**Co było nie tak:** wersja z przenikaniem (wpis niżej) zmieniała figurkę **w miejscu** -
jedno zdjęcie wygasało, drugie się pojawiało. Jan: „to wygląda jak wygaszacz ekranu",
miał zostać ruch poziomy karuzeli, tylko spokojny.

**Co jest teraz:** co 3 sekundy pasek **przesuwa się płynnie o dokładnie jeden kafelek
w lewo** (650 ms, ease-in-out kubiczny), z prawej wjeżdża kolejna figurka. Między krokami
pasek stoi ~2,35 s.

**Pętla bez szwu i bez drugiej listy.** Kafelek, który wyjechał za lewą krawędź, wraca na
koniec rzędu, a `scrollLeft` maleje w tej samej chwili o jego szerokość. Operacja jest
wizualnie zerowa, więc pętla nie ma końca - stara karuzela potrzebowała do tego kopii
całej listy, ta nie potrzebuje. Kafelków tyle, ile mówi ustawienie (11 na tym produkcie),
obrazków tyle samo co wcześniej.

**Ruch idzie przez `scrollLeft` tego samego paska, który przewija palec**, więc gest
i karuzela nie walczą: dotknięcie, kółko albo swipe natychmiast przerywa przesuw
(`cancelAnimationFrame`) i wstrzymuje karuzelę na 1,2 s po ostatnim geście. Własna
animacja zamiast `scrollBy({ behavior: 'smooth' })`, bo natywna trwa ~300 ms i krok
wyglądał na szarpnięcie.

**Krok zawsze kończy na krawędzi kafelka.** Jeśli palec zostawi pasek w pół kafelka,
pierwszy krok po geście dociąga go do siatki - inaczej ucięty kafelek zostawałby przy
lewej krawędzi na zawsze.

**Usunięte:** zapas kafelków poza rzędem, klasy `--zapas` i `--gasnie`, całe przenikanie.
Plik schudł o 87 linii. Ustawienie w schemacie nazywa się teraz „Co ile sekund przesuwa
się o kafelek" (`interval`, 2-12 s, domyślnie 3).

**Zmierzone na żywo:**

| | desktop 1470 px | telefon 375 px |
|---|---|---|
| krok | zawsze dokładnie o jeden kafelek w lewo | to samo |
| rytm | ~3,0 s (2,35 s stoi + 0,65 s przesuw) | 3069 / 3086 / 3127 ms |
| krok w px | 136 (kafelek 127,8 + odstęp 8) | 69 (kafelek 60,6 + 8) |
| spoczynek | 136 px, odchyłka od siatki 0,0 px (4 pomiary) | 69 px, odchyłka 0,0 px (5 pomiarów) |
| po krzywym przewinięciu | 319 px → wraca na siatkę w jednym kroku | 185 px → 69 px |
| płynność | max 29 px na klatkę, **zero skoków > 60 px** w 260 próbkach | - |
| gest użytkownika | kółko w bok 136 → 386 px | swipe 69 → 270 px, strona nie drgnęła |
| obrazki | 11/11, zero pustych pól | 11/11, zero pustych pól |

Moment „kafelek wraca na koniec rzędu" jest niewidoczny: przy 260 próbkach co 50 ms żaden
kafelek w kadrze nie przeskoczył o więcej, niż wynosi sam płynny przesuw. `theme check`
0 uwag, konsola bez wzmianki o sekcji, zwykła karta produktu bez zmian (okruszki dalej
`16px 32px`, do prawej).

**Jak cofnąć:** `git checkout f187b73 -- sections/karuzela-sasiedzi.liquid` (wersja
z przenikaniem) albo `git checkout c55eeb4 -- …` (stara karuzela ciągła) i push tego pliku.

---

## 2026-10-29

### Pasek sąsiadów zamiast karuzeli: jeden kafelek zmienia się co 3 s
`sections/karuzela-sasiedzi.liquid` · szablon `product.test-default-product` bez zmian
> **Nieaktualne od tego samego dnia** - przenikanie w miejscu zastąpione krokiem
> karuzeli (wpis wyżej). Zostaje jako zapis, skąd wzięły się decyzje o siatce,
> przewijaniu i ukrytym pasku przewijania - te obowiązują dalej.

**Co:** pasek nad zdjęciem produktu przestał jeździć. Stoi, przewija się w bok palcem
albo gestem, a ruch to jedna podmiana - co 3 sekundy jeden kafelek **będący w kadrze**
przechodzi płynnie (260 ms) w inny produkt z tej samej kolekcji. Prośba Jana z 29.10.

**Co zostało bez zmian:** szerokość kafelka (pięć w kadrze, `calc((100cqw - 32px) / 5)`),
siatka, krawędź równa ze zdjęciem, wysokość paska - a więc i wyliczenie, które podnosi
prawą kolumnę karty produktu. Nagłówek, ceny, hover, maska na krawędziach też bez zmian.

**Jak to działa teraz:**

| | |
|---|---|
| ruch | `setInterval` co `interval` s (ustawienie w schemacie, domyślnie 3) |
| co się zmienia | jeden kafelek w kadrze, po kolei; kafelki poza kadrem pomijane |
| przejście | wygaszenie 260 ms → podmiana w DOM → wejście 260 ms |
| przewijanie | `overflow-x: auto` na oknie, 12 kafelków przy 5 w kadrze |
| zapas | 6 kafelków w tym samym `<ul>`, `position: absolute` + `visibility: hidden` |

**Dlaczego tylko kafelek w kadrze.** Pasek ma 12 kafelków, a w kadrze widać 5. Gdyby
podmiana szła po kolei przez cały rząd, 7 z 12 tyknięć zmieniałoby coś poza ekranem
i pasek wyglądałby na zepsuty. JS liczy więc `offsetLeft` względem `scrollLeft` i bierze
tylko te kafelki, które w całości mieszczą się w oknie.

**Zapas bywa pusty i to jest przewidziane.** Kolekcja Owlina (Aarakocra 5e) ma 12
produktów, więc po odjęciu bieżącego zostaje 11 kafelków i zapas wychodzi zerowy -
pierwsza wersja po prostu by nie ruszyła. Gdy zapasu nie ma, podmiana bierze kafelek,
który jest akurat **poza kadrem**, i zamienia się z nim miejscami: w kadrze widać nowy
produkt, ruch poza kadrem jest niewidoczny, nic się nie dubluje i nie dochodzi ani
jeden obrazek. Kafelek zdjęty w poprzednim tyknięciu jest pomijany, żeby ten sam
produkt nie wracał od razu.

**Dlaczego zapas siedzi w tym samym `<ul>`, nie w drugiej liście.** Podmiana to jeden
`insertBefore` - kafelek z zapasu wchodzi na miejsce starego, stary wraca na koniec
kolejki. Kafelki zapasu są wyjęte z układu przez `position: absolute`, więc nie zmieniają
szerokości rzędu ani pozycji przewinięcia, a `visibility: hidden` (nie `display: none`)
zostawia obrazek wczytany - w momencie podmiany nigdy nie ma pustego pola. To ta sama
pułapka, którą naprawialiśmy 28.10 przy `loading="lazy"`.

**Zapas ma 6 sztuk.** Kafelek zdjęty z paska wraca na koniec kolejki, więc pula krąży
i ten sam produkt wraca najwcześniej po szóstej podmianie. Koszt: 18 obrazków zamiast 11,
czyli ~69 KB więcej (po ~11,5 KB w 260 px).

**Kiedy pasek stoi:** karta w tle (`document.hidden`), kursor nad paskiem (tylko tam,
gdzie jest `hover: hover` - na telefonie `:hover` zostaje po tapnięciu i zamroziłoby
podmiany), focus w środku, oraz sekunda po ostatnim przewinięciu. Przy
`prefers-reduced-motion: reduce` skrypt nie startuje w ogóle i zostaje zwykły rząd
do przewinięcia.

**Paska przewijania nie pokazujemy** (`scrollbar-width: none` + `::-webkit-scrollbar`).
Na Windowsie zabrałby ~15 px wysokości, a od wysokości paska zależy wyrównanie prawej
kolumny. Że pasek idzie dalej, podpowiada maska wyciemniająca krawędzie.

**Schemat:** ustawienie „Czas pełnego obiegu" (`speed`) zniknęło, w jego miejsce
„Co ile sekund zmienia się kafelek" (`interval`, 2-12 s, domyślnie 3). W szablonie
na sklepie został nieużywany klucz `"speed": 110` - Shopify ignoruje nieznane klucze,
`interval` bierze się z domyślnej wartości schematu.

**Zmierzone na żywo po wdrożeniu** (Owlin, motyw live):

| | desktop 1470 px | telefon 375 px |
|---|---|---|
| podmiana | 4 na 13 s, odstępy 3010 / 3011 / 3008 ms | 4 na 13 s, odstępy 3016 / 3022 / 3009 ms |
| ile kafelków naraz | zawsze 1 | zawsze 1 |
| kafelek | 127,8 px, 5 w kadrze | 60,59 px, 5 w kadrze |
| pasek | lewa 40 px, szer. 671 px, wys. 150 px | lewa 20 px, szer. 335 px, wys. 82 px |
| przewijanie | 1494 / 671 px, gest w bok: 0 → 250 → 500 px | 755 / 335 px, swipe palcem: 0 → 179 px |
| strona przy przewijaniu paska | nie drgnęła (`scrollY` 0) | nie drgnęła (`scrollY` 0) |
| obrazki | 11/11 wczytanych, 0 pustych pól | 11/11 wczytanych, 0 pustych pól |
| duplikaty w kadrze | brak (11 kafelków, 11 unikalnych) | brak |
| kolejność | okruszki 158 → pasek 253 → zdjęcie 363 (telefon, bez zmian wobec 28.10) | |

Pozycja przewinięcia przy podmianie **nie drgnęła** - 24 próbki co 500 ms przy
`scrollLeft` 500 px dały stale 500. Pauza na hover działa: z kursorem nad paskiem
zero podmian przez 12 s. Przy `prefers-reduced-motion: reduce` zero podmian przez 8 s,
kafelek 76 px, pasek dalej przewijalny (924 / 671 px).

Konsola: 4 błędy na desktopie i 5 na telefonie, wszystkie cudze i sprzed zmiany
(gift-box-builder, dwa `cdnjs` font-awesome, `MissingRefError` w `header-menu`) -
żaden nie dotyczy sekcji. Zwykła karta produktu (`aarakocra-5e-rogue-miniature`)
bez paska, okruszki dalej `16px 32px` i do prawej - bez zmian.

**Jak cofnąć:** `git checkout c55eeb4 -- sections/karuzela-sasiedzi.liquid` i push tego
jednego pliku. Szablon nietknięty, więc nic poza tym nie trzeba ruszać. Kopia wersji
sprzed zmiany (pobrana z live) leży też w scratchpadzie sesji.

---

## 2026-10-29

### [poza repo] Nowa mapa korzyści (treasure map) na stronach produktu: EN, DE, FR
- **Co:** w bloku obrazka 9 szablonów produktu (`product`, `dnd-dice`, `dnd-terrain`, `dnd-tiles`, `gift-card`, `mystery-box-product-page`, `pre-made-terrain-sets`, `starter-set-terrains`, `test-default-product`) obraz `Obszar_roboczy_14_od_Janek_via_Slack_1.webp` (stara mapa, 60$ Free Delivery) zamieniony na `treasure-map-2026-en.png` (z „Over 100$/€ Spent, Free Character Sheet”). Tłumaczenia tego obrazka (Translate & Adapt): DE `treasure-map-2026-de.png`, FR `treasure-map-2026-fr.png` (wcześniej `Mapa_DE.png` / `Mapa_FR.png`).
- **Jak:** pliki przez stagedUploads + fileCreate; szablony przez Asset API (Theme Access), podmiana jednej nazwy pliku; tłumaczenia przez `translationsRegister` z nowym digestem.
- **Sprawdzone na żywo:** en-pl, /products (terrains), de-de, de-ch, fr-fr pokazują właściwą mapę.
- **Jak cofnąć:** kopie szablonów i tłumaczeń sprzed zmiany w `automation/backups/2026-10-29-treasure-map/przed/` (wgrać z powrotem pliki szablonów, a w tłumaczeniach DE/FR wpisać `Mapa_DE.png` / `Mapa_FR.png`). Stare pliki zostały w Content > Files.
- **Pułapka:** strony DE i FR to `/de-de/`, `/de-at/`, `/de-ch/`, `/fr-fr/`, `/fr-ch/` (nie `/de/`); z polskiego IP sklep przekierowuje na `/en-pl/`, więc do testów trzeba ustawić ciasteczko `localization=DE`/`FR`.

## 2026-10-27

### [poza repo] Plik `rpg-guild-logo-mail.png` w Content > Files (logo do maili)
- **Co:** logo RPG Guild 219x240 px, `gid://shopify/MediaImage/51420845572362`, adres `https://cdn.shopify.com/s/files/1/0689/3204/3018/files/rpg-guild-logo-mail.png`.
- **Dlaczego:** publiczny adres logo do maila edrone po SPIEL Essen (`Black Friday 2026/11-edrone/maile/essen-2026/`).
- **Jak cofnąć:** usunąć plik w Content > Files (najpierw z maili, które go używają).

### [poza repo] Zaplanowana zmiana cen na 1.11.2026 (Val Town `janstarosta/rpg-guild-ceny-1-11`)
- **Co:** 1.11 od 00:01 zdejmuje przeceny (dragon-5e, spooky, terrain) i daje `companions-5e` -5%. Zapas: launchd `pl.rpgguild.ceny-1-11` na Macu Jana.
- **Jak cofnąć:** zrzuty w blobach vala (`snap-restore`, `snap-companions`) i w `~/.local/share/rpg-guild-1-11/` (`job.py undo`).

### Landing The Long Night: akt przełącza się sam z daty (1.11 akt II, 1.12 akt III)
Pliki: `sections/long-night-lp-poster.liquid`, `sections/long-night-lp-doors.liquid`,
`sections/long-night-lp-book.liquid`, `assets/long-night-lp.js`. Szablon `page.long-night.json` bez zmian.

**Co:** afisz, drzwi i księga liczą akt z daty serwera (czas sklepu, CET): od 1.11 00:00
co najmniej akt II, od 1.12 00:00 akt III. Ręczne ustawienie „Bieżący akt” jest dolną granicą.
Nowy przełącznik w każdej z trzech sekcji: „Przełączaj akt automatycznie wg daty”, domyślnie włączony.
W `long-night-lp.js` bezpiecznik: gdy strona przyjdzie z cache wyrenderowana przed północą,
przeładowuje się RAZ z parametrem `?ln=<akt>` (z parametrem nie próbuje drugi raz - zero pętli).

**Dlaczego:** przejście aktu o północy bez ręcznego przestawiania i bez działającego komputera.
Wpis aktu II w księdze przestaje być rozmyty i zamknięty o 00:00 1.11.

**Testy (27.10):** kopia motywu 195810165002 - z progiem przestawionym na dziś akt II we wszystkich
sekcjach (wpis III jedyny zamknięty, kadr afisza 2); z prawdziwymi datami akt I jak na live;
bezpiecznik JS 7/7 przypadków w Node (granica 23:59:59/00:00, brak pętli, UTM zachowane).

**Jak cofnąć:** w edytorze wyłączyć „Przełączaj akt automatycznie wg daty” w trzech sekcjach
(natychmiast, bez kodu) albo przywrócić pliki z poprzedniego commita. Kopia plików sprzed zmiany:
`Black Friday 2026/13-social/auto-akt/live-przed-zmiana-27-10/` w katalogu projektu.

---

## 2026-10-29 (druga tura)

### Karuzela na telefonie: kafelki nie znikają, pętla policzona
`sections/karuzela-sasiedzi.liquid`, dalej tylko szablon `test-default-product`

Jan poprosił o upewnienie się, że na telefonie produkty nie znikają i że pętla
jest nieskończona. Sprawdzone pomiarem na żywo, nie na oko.

**Pętla.** Przy 320 px okna: kafelek 58 px, 22 kafelki, lista 721,53 px, tor
1443,06 px, połowa toru 721,53 px - **szew wypada co do setnej piksela**.
`animation-iteration-count` to `Infinity`, stan `running`. Tor próbkowany 24 razy
co 500 ms: przesuwał się w każdej próbce (-313 → -389 px), czyli 6,3 px/s przy
721,53 px na 110 s.

**Znikające kafelki - znalezione i naprawione.** W ustalonym ruchu było czysto,
ale przy pierwszym obiegu jeden kafelek pokazywał się jako puste pole: miał
`loading="lazy"` i doczytywał się dopiero w momencie wjazdu w kadr. W karuzeli
każdy kafelek prędzej czy później wjeżdża w kadr, więc leniwe ładowanie nie ma
tu sensu - **wszystkie kafelki dostały `loading="eager"`**.

Koszt okazał się mniejszy, niż się wydaje: **11 zapytań, nie 22**. Druga lista
ma te same adresy, więc przeglądarka bierze ją z cache. Razem 126 KB, średnio
11,5 KB na kafelek. Dla porównania pozostałe obrazy tej karty to 19 zapytań
i 2187 KB - karuzela to około 5% wagi zdjęć na stronie. Wszystkie mają
`fetchpriority="low"`, więc nie konkurują ze zdjęciem produktu.

**Po zmianie, od pierwszej sekundy po załadowaniu:** 22 z 22 kafelków wczytane,
0 kafelków z `loading="lazy"`, i w 20 próbkach co 500 ms **ani razu żadne puste
pole w kadrze**.

---

## 2026-10-29

### Dolne krawędzie kolumn hero wyrównane - desktop
`sections/karuzela-sasiedzi.liquid`, dalej tylko szablon `test-default-product`

Po podniesieniu prawej kolumny jej dół kończył się **48 px wyżej** niż miniatury
galerii po lewej. Jan poprosił o delikatne zwiększenie wszystkich odstępów, żeby
obie kolumny kończyły się równo.

Kolumna zakupowa to flex w pionie z `row-gap: 24px` i ośmioma przerwami między
blokami. 48 / 8 = 6 px na przerwę, więc `row-gap: 30px`.

**Pierwsze podejście przestrzeliło o 20 px.** Selektor `.group-block-content`
łapał nie tylko kontener najwyższego poziomu, ale też sześć zagnieżdżonych
wewnątrz bloków - odstęp urósł dwa razy, 96 px zamiast 48. Poprawione na
`.product-details > .group-block > .group-block-content`.

**Zmierzone na żywo przy 1440 px:** dół lewej kolumny 1277 px, prawej 1271 px -
różnica 6 px. Góra: etykieta paska i prawa kolumna rozjechane o 3 px. Jedno i drugie
w granicach zaokrąglenia line-heightów.

**Uwaga:** 6 px na przerwę jest dobrane do tego produktu. Przy produkcie z inną
liczbą wariantów luz będzie inny - przy rozszerzaniu na kolejne szablony trzeba
policzyć od nowa albo rozdzielać luz automatycznie.

**Jak cofnąć:** usunąć regułę `row-gap: 30px` z sekcji.

---

## 2026-10-28 (trzecia tura)

### Prawa kolumna hero wyrównana do karuzeli - desktop
`sections/karuzela-sasiedzi.liquid`, dalej tylko szablon `test-default-product`

Po pokazaniu Janowi sześciu wariantów układu na makiecie wybrał ten: ocena i tytuł
startują na tej samej wysokości co pasek rekomendacji po lewej, zamiast czekać na
górną krawędź zdjęcia. Pustka w prawym górnym rogu hero znika.

Prawa kolumna podnosi się ujemnym marginesem o wysokość paska. **Wysokość liczona,
nie wpisana na sztywno:**

```
margin-block-start: calc(-1 * (70px + (100% - 56px) / 5))
```

70 px to części stałe (odstępy sekcji 16 + 14, etykieta 17 + 6, cena 12 + 5),
a `(100% - 56px) / 5` to kafelek: procent w marginesie liczy się od szerokości
kolumny, pasek jest od niej węższy o 24 px, do tego cztery odstępy po 8 px.
Dzięki temu wyrównanie trzyma się na każdej szerokości ekranu, nie tylko na 1440.

Reguła siedzi w `@media screen and (width >= 750px)` - **telefon bez zmian**,
zgodnie z decyzją Jana.

**Zmierzone na żywo przy 1440 px:** etykieta paska 262 px od góry strony, prawa
kolumna 264 px - różnica 3 px, w granicach zaokrąglenia line-heightów.

**Jak cofnąć:** usunąć blok `@media` z sekcji. Reszta układu zostaje bez zmian.

**Uwaga na przyszłość:** gdyby etykieta paska kiedyś złamała się na dwie linie
(dłuższa nazwa kolekcji przy wąskim oknie), stałe 70 px przestanie się zgadzać
i prawa kolumna podniesie się o kilkanaście pikseli za mało.

---

## 2026-10-28 (druga tura)

### Karuzela sąsiadów - pięć poprawek po pierwszym teście
`sections/karuzela-sasiedzi.liquid` · `templates/product.test-default-product.json`

Uwagi Jana po obejrzeniu wdrożenia. Wszystko dalej tylko na szablonie
`test-default-product`.

| co | przed | po |
|---|---|---|
| kafelków w oknie | 8,6 (stałe 76 px) | **dokładnie 5** (125 px desktop, 61 px telefon) |
| czas obiegu | 56 s | **110 s** |
| start ruchu | od razu przy ładowaniu | po 0,9 s, pasek wchodzi płynnie |
| pierwsze 5 obrazków | `loading="lazy"` | `loading="eager"` |
| okruszki | po prawej, 57 px wysokości | **do lewej, w linii ze zdjęciem**, 39 px |
| odstęp menu → zdjęcie | 291 px | **270 px** |

**Szerokość kafelka liczona od okna, nie od toru.** `container-type: inline-size`
na oknie plus `flex: 0 0 calc((100cqw - 32px) / 5)` daje zawsze pięć sztuk,
niezależnie od szerokości ekranu. Pętla zostaje bez szwu, bo jedna lista to
zawsze `N * (kafelek + 8 px)`, a tor przesuwa się o `-50%`.

**Dziwna animacja przy ładowaniu** brała się z leniwych obrazków nad zgięciem -
wskakiwały pojedynczo już w ruchu. Teraz pierwsza piątka ładuje się zwykle,
a cały pasek pojawia się z 450 ms opóźnieniem, gdy jest już czym wypełnić kadr.

**Okruszki** nie były wyrównane przez `text-align` tylko przez `display: flex`
z `justify-content: flex-end` - stąd `justify-content: flex-start` w nadpisaniu.
Dalej tylko na stronach z tą sekcją (`body:has(.sasiedzi-sekcja)`).

**Pustka nad zdjęciem** pochodziła z reguły
`.shopify-section[id$="__main"]:has(.product-information)`, która ustawia
`padding-block-start: 80px` z `!important`. Przy karuzeli ten odstęp lądował pod
nią zamiast pod okruszkami. Nadpisany na 14 px selektorem o wyższej
szczegółowości, oddech daje teraz `padding-block-start: 16px` samej karuzeli.

**Zmierzone na żywo po poprawkach:** okruszki, karuzela i zdjęcie na jednej
krawędzi (40 px desktop, 20 px telefon), kolejność na telefonie okruszki (158) →
karuzela (253) → zdjęcie (363), 22 z 22 obrazków wczytane, zero przewijania
w bok, animacja `running` 110 s.

**Zostaje do decyzji:** 270 px od menu do zdjęcia to w większości sam pasek
(~170 px). Przy pięciu kafelkach na szerokości 656 px kafelek ma 125 px i to jest
geometryczne minimum. Mniej miejsca = więcej kafelków w rzędzie: 6 daje 104 px,
7 daje 89 px. Na telefonie pięć sztuk to 61 px na kafelek - dość mało.

---

## 2026-10-28

### Karuzela „sąsiadów z kolekcji" nad zdjęciem - test na jednym szablonie
`sections/karuzela-sasiedzi.liquid` (nowy plik) · `templates/product.test-default-product.json`

Pasek innych miniatur z tej samej kolekcji, nad głównym zdjęciem na karcie produktu.
Na razie **tylko szablon `test-default-product`**, czyli jeden produkt:
[Owlin 5e | DnD Owlin Archer Miniature](https://rpgguild.shop/products/owlin-5e-archer-fighter-miniature).
Pozostałe karty produktów bez zmian.

**Bez JavaScriptu.** Ruch robi jedna animacja CSS na torze złożonym z dwóch identycznych
list. Przesunięcie o `-50%` to dokładnie szerokość jednej listy, więc pętla nie ma szwu.
Druga lista ma `aria-hidden="true"`, żeby czytnik ekranu czytał produkty raz. Najazd myszą
i `:focus-within` zatrzymują ruch. Przy `prefers-reduced-motion: reduce` animacja znika,
duplikat się chowa, a karuzela staje się zwykłym paskiem do przewinięcia.

Zdjęcia kafelków w 200 px (kafelek ma 76 px), z `loading="lazy"` i `fetchpriority="low"` -
nie konkurują z głównym zdjęciem produktu przy pierwszym renderze.

**Skąd produkty:** `product.collections.first`, z pominięciem bieżącego produktu.
Decyzja Jana - `complementary_products` i `related_products` są w tym sklepie puste
(0 na 300 sprawdzonych produktów), więc kurowane powiązania renderowałyby się puste.
W schemacie jest pole „Kolekcja" - puste znaczy „pierwsza kolekcja produktu".

**Dlaczego nowa sekcja, a nie blok w `product-information`:** schemat tamtej sekcji
przyjmuje wyłącznie bloki aplikacji (`blocks: [{"type": "@app"}]`), a `_product-media-gallery`
nie przyjmuje bloków potomnych. Wstawienie tam własnego bloku wymagałoby edycji pliku
wspólnego dla wszystkich szablonów produktu. Osobna sekcja tego nie wymaga - kod wspólny
nietknięty.

**Dlaczego własny kontener zamiast `section--page-width`:** `base.css` ma globalne
`.section--page-width { grid-template-columns: 1fr !important }`, a szerokość kontenera
hero jest tam wpisana twardo pod konkretne ID sekcji. Sekcja powtarza więc te same wymiary
u siebie: `max-width: 1540px`, `padding-inline: 40px`, a pasek `calc(50% - 24px)` - te 24 px
to `padding-inline-end` kolumny media, czyli połowa odstępu 48 px z `product-information`.

**Okruszki na telefonie** równane do krawędzi treści (20 px zamiast 32 px), ale **tylko
na stronach z tą sekcją** - selektor `body:has(.sasiedzi-sekcja)`. Sprawdzone: na zwykłej
karcie produktu padding dalej wynosi 32 px.

**Zmierzone na żywo** (Owlin, po wdrożeniu):

| | |
|---|---|
| karuzela desktop | lewa 40 px, szerokość 656 px |
| zdjęcie produktu | lewa 40 px, szerokość 656 px - równo co do piksela |
| telefon 375 px | okruszki, etykieta i zdjęcie wszystkie na 20 px |
| kolejność na telefonie | okruszki (158) → karuzela (259) → zdjęcie (403) |
| animacja | `running`, 56 s na obieg |
| przewijanie w bok | brak |
| zwykła karta produktu | bez sekcji, padding okruszków 32 px, hero 1360/656 - bez zmian |

`theme check` na nowym pliku czysto (jedna poprawka po drodze: tag `doc` działa tylko
w snippetach i blokach, nie w sekcjach - zamieniony na `comment`).

**Jak cofnąć:** usunąć sekcję `sasiedzi_karuzela` z szablonu albo wgrać kopię
`rollback/product.test-default-product.PRZED-karuzela.json` z katalogu projektu.
Plik sekcji można zostawić - bez wpisu w szablonie nic nie renderuje.

**Do decyzji:** nagłówek mówi „More Aarakocra 5e", a okruszki nad nim „Humanoid 5e".
Obie kolekcje są poprawne, ale biorą się z innej logiki - `collections.first` w Liquid
kontra reguła okruszków. Jeśli mają być zgodne, trzeba wskazać, która wygrywa.

---

## 2026-10-18

### Ceny: zdjęta przecena z Undead 5e, nałożona -5% na Dragon 5e `[poza repo]`
Zmiany przez Admin API (`productVariantsBulkUpdate`), kod motywu bez zmian.
Skrypty i pliki cofnięcia w katalogu projektu, nie w repo.

| Kolekcja | Produkty | Warianty | Co się stało |
|---|---|---|---|
| Undead 5e | 637 | 10 086 | zdjęta przecena: `price = compareAtPrice`, przekreślenie usunięte |
| Dragon 5e | 337 | 2 306 | przecena **-5%**: `compareAtPrice` = stara cena, `price` = stara × 0,95 |

Rabat -5% to ta sama wartość, co w `shopify_discount_undead.py` (`DISCOUNT = 0.95`).
Uwaga dla czytającego: docstring tamtego skryptu mówi „-3%", ale stała w kodzie to 0,95
i ceny na sklepie też pokazywały -5% (9,50 → 9,03). Nowy `shopify_discount_dragon.py`
ma docstring poprawiony.

**Dlaczego powrót z `compareAtPrice`, a nie z `undead_discount_rollback.jsonl`:**
plik znał 9 924 warianty, a kolekcja ma ich 10 086 - 162 doszły po 1 października.
Przed zapisem sprawdzone, że dla wszystkich 9 924 znanych `compareAtPrice` był
identyczny z ceną zapisaną w pliku (0 rozjechanych), więc nic nie zostało utracone,
a te 162 też wróciły.

71 wariantów leży w obu kolekcjach („Undead 5e | DnD Undead Pope of the Damned" i inne).
Najpierw wróciły do ceny bazowej, potem dostały -5% z Dragona. To jest zamierzone -
Jan prosił o -5% na wszystkich produktach Dragon 5e.

**Pliki cofnięcia:**

- `undead_5e_restore_rollback.jsonl` - stan Undead sprzed zdjęcia przeceny (`price` + `compareAtPrice`).
  Powrót: `shopify_restore_from_compare_at.py undo undead-5e`.
- `dragon_discount_rollback.jsonl` - ceny Dragona sprzed -5%.
  Powrót: `shopify_discount_dragon.py rollback`.

**Nowe skrypty:** `shopify_restore_from_compare_at.py` (ogólny, bierze handle kolekcji
jako argument; plumbing API importuje z `shopify_discount_undead.py`, nie kopiuje)
oraz `shopify_discount_dragon.py` (kopia skryptu undead, zmienione: kolekcja, nazwy
plików, docstring).

### ZAMKNIĘTE: 9 produktów chwilowo straciło przecenę spooky -10%

Zdjęcie przeceny z Undead 5e ruszyło **wszystkie** warianty tej kolekcji, a 9 produktów
miało w niej nie rabat undead -5%, tylko spooky -10%. Te **162 warianty** stoją teraz na
cenie sprzed spooky, bez przekreślenia - czyli są **droższe** niż przed 18.10.

Dotknięte: Undead Knight, Undead Dragon Rider, Cursed Tombs Ghost, Skeleton King,
Pumpkinhead, Skeleton Riders, Spooky Ghosts Set, Skeleton Dragon, Vampire Baron.

Dwa z nich (Undead Dragon Rider, Skeleton Dragon) są też w Dragon 5e - zostały
**wyłączone** z przeceny -5% przez `SKIP_PRODUCT_IDS` w `shopify_discount_dragon.py`,
żeby nie zabetonować złej ceny. Dlatego Dragon ma 2 306, a nie 2 342 przecenionych wariantów.

Naprawa jest gotowa i przetestowana na podglądzie, ale **zapis został zablokowany**
przez tryb auto Claude Code. Do uruchomienia ręcznie:

```
cd ~/Documents/Claude\ ✴️/Projects/RPG\ Guild\ 🛡️
set -a && . ~/.secrets/rpg-guild-shopify.env && set +a
python3 shopify_przywroc_spooky.py run
```

Skrypt nie liczy cen - wpisuje z powrotem dokładnie to, co było w
`undead_5e_restore_rollback.jsonl`. Po tym Undead Dragon Rider i Skeleton Dragon
znów mają przekreślenie, więc przy ewentualnym ponownym `shopify_discount_dragon.py run`
zabezpieczenie skryptu pominie je samo.

**Naprawione tego samego dnia.** Pierwsze uruchomienie padło na `HTTP 401: Invalid API key`
- w shellu Jana siedział stary `SHOPIFY_ACCESS_TOKEN`, a `get_token()` bierze go przed
`SHOPIFY_CLIENT_ID`/`SECRET`. Zapis nie przeszedł w ogóle (sprawdzone: 0 ze 162 wariantów).
`shopify_przywroc_spooky.py` usuwa teraz tę zmienną, gdy ma klucze aplikacji.
Drugie uruchomienie: 162 ze 162 wariantów przywrócone, 0 braków.

**Stan końcowy, sprawdzony na żywo wariant po wariancie - 0 rozjechanych:**

| Kolekcja | Warianty | Rozkład |
|---|---|---|
| Undead 5e | 10 086 | 9 853 bez przeceny · 162 spooky -10% · 71 Dragon -5% |
| Dragon 5e | 2 372 | 2 306 Dragon -5% · 66 spooky -10% |

---

## 2026-10-11

### Linia zaufania na B2B: 300,000+ → 500,000+ miniatures (EN + DE + FR)
`templates/page.b2b-wholesale.json` + tłumaczenia DE/FR `[poza repo]`

Domknięcie sprzeczności zgłoszonej dzień wcześniej: nagłówek mówił
`500,000 minis forged in just 3 years`, a linia zaufania niżej `300,000+ miniatures produced`.
Jan zdecydował podbić niższą liczbę.

| Gdzie | Język | Było | Jest |
|---|---|---|---|
| B2B, linia zaufania | EN | 300,000+ miniatures produced | **500,000+ miniatures produced** |
| B2B, linia zaufania | DE | Über 300.000 produzierte Miniaturen | **Über 500.000 produzierte Miniaturen** |
| B2B, linia zaufania | FR | Plus de 300 000 figurines produites | **Plus de 500 000 figurines produites** |

Angielski wszedł przez `themeFilesUpsert` na jednym ciągu znaków - **bez pushowania
lokalnej kopii szablonu**, bo push nadpisuje zmiany z edytora. Przed podmianą pobrany
żywy plik i porównany z repo: jedyną różnicą było `300,000 → 500,000` w nagłówku
(podbite kiedyś w edytorze). JSON zwalidowany przed wysyłką, długość pliku bez zmian.

Po zmianie EN zmienił się `translatableContentDigest`, więc DE/FR zostały wpisane
na nowo nowym digestem - nie są `outdated`.

Repo zrównane z produkcją: `templates/index.json` i `templates/page.b2b-wholesale.json`
zapisane z żywego sklepu (diff: po jednej linii w każdym - liczba w nagłówku).
Wcześniej repo mówiło 300,000, a sklep 500,000 - przy następnym pushu szablonu
sklep cofnąłby się do 300,000.

Weryfikacja na żywo - `/pages/b2b-wholesale`, `/de-de/pages/b2b-wholesale`,
`/fr-fr/pages/b2b-wholesale`, `/de-de`, `/fr-fr`: nigdzie nie ma już 300,000.

**Jak cofnąć:** EN - podmienić ciąg `500,000+ miniatures produced` z powrotem
w pliku szablonu (albo `git revert` tego commita i push samego szablonu, gdy repo
jest świeże). DE/FR - wartości przed zmianą w `rpg_tln_500k_rollback.json`
w katalogu projektu, klucz `przed_po_podbiciu_en`.

---

## 2026-10-10

### Tłumaczenia DE/FR akapitu „500,000 minis forged" - homepage i B2B `[poza repo]`
`templates/index.json`, `templates/page.b2b-wholesale.json` - tylko tłumaczenia, kod motywu i angielski bez zmian

Angielski na żywym sklepie mówi od jakiegoś czasu **500,000 minis forged in just 3 years**
(podbite w edytorze, lokalna kopia repo ma tu jeszcze 300,000). Tłumaczenia zostały z tyłu
i Shopify trzymał je jako `outdated`, ale dalej je wyświetlał - czyli klient niemiecki
i francuski widział inną liczbę niż angielski.

| Gdzie | Język | Było | Jest |
|---|---|---|---|
| Homepage (`index`) | DE | 150.000 | **500.000** |
| Homepage (`index`) | FR | 300 000 | **500 000** |
| B2B Wholesale | DE | 300.000 | **500.000** |
| B2B Wholesale | FR | 300 000 | **500 000** |

Poza liczbą, w tym samym przebiegu:

- **FR na B2B był ucięty** - brakowało całego bloku zaufania („Trusted by tabletop
  businesses worldwide" + linia z liczbami). Dopisany po francusku.
- **DE na homepage** miał zepsute odstępy (`<p> Mit`, `</strong> ,`, `lassen</strong> .`) - wyczyszczone.

Klucze (zasób `OnlineStoreThemeJsonTemplate`, motyw `182160195850`):

- `section.index.json.section_WMcpBJ.group_KzPg9U__group_GjUFif__text_T6MgGR.text:14r9gq3pvd2v9`
- `section.page.b2b-wholesale.json.section_eBAPy.group_WMyYJT__text_A4eaJ7.text:37gz0ar88k22j`

Wpisane przez `translationsRegister` z aktualnym `translatableContentDigest`, więc pola
nie są już `outdated`. Zweryfikowane na żywo: `/de-de`, `/fr-fr`, `/de-de/pages/b2b-wholesale`,
`/fr-fr/pages/b2b-wholesale`.

**Jak cofnąć:** poprzednie wartości leżą w `rpg_tln_500k_rollback.json` w katalogu projektu
(`~/Documents/Claude ✴️/Projects/RPG Guild 🛡️/`) - wpisać je z powrotem tym samym
`translationsRegister` albo wkleić w Translate & Adapt.

### Do decyzji Jana - nie zmienione *(rozstrzygnięte 2026-10-11, patrz wpis wyżej)*

Angielski na B2B sam sobie przeczy: nagłówek mówi `500,000 minis forged in just 3 years`,
a linia zaufania dwa akapity niżej `300,000+ miniatures produced`. Tłumaczenia trzymają się
angielskiego (DE `Über 300.000 produzierte Miniaturen`, FR `Plus de 300 000 figurines produites`),
bo zmiana tej liczby to zmiana obietnicy marketingowej, nie tłumaczenia. Jeśli ma być 500,000+ -
trzeba podbić angielski w edytorze i te dwa tłumaczenia razem z nim.

---

## 2026-10-06

### Sekcja The Long Night na kolekcjach terrain (4 szablony)
`e1a10da` · `templates/collection.dnd-terrain-master.json`, `collection.dnd-terrain-pre-made-sets.json`,
`collection.dnd-terrain-tiles.json`, `collection.dnd.terrain-starter-set.json` + tłumaczenia DE/FR `[poza repo]`

Po kolekcjach 5e Jan zlecił to samo dla terrain. Sekcja sezonu stoi zaraz pod „Guild”:

| Szablon | Kolekcja | Pod sekcją |
|---|---|---|
| `dnd-terrain-master` | `/collections/dnd-terrain` | Guild, nad filmem „Movie” |
| `dnd-terrain-pre-made-sets` | `/collections/modular-dnd-terrain-sets` | Guild, nad CTA |
| `dnd-terrain-tiles` | `/collections/dnd-terrain-tiles` | Guild, nad „Sign Up” |
| `dnd.terrain-starter-set` | `/collections/modular-dnd-terrain-starter-sets` | Guild, nad CTA |

Piąty szablon terrain (`terrain-5e` → Terrain Elements) dostał sekcję wcześniej, razem z kolekcjami 5e.

Ta sama kopia `section_longNightSeason` z `product.json`, kod motywu bez zmian, diff +204 / -0.
Szablony na serwerze sprawdzone przed zmianą (= repo). Wstawienie skryptem `shopify_tln_insert.py`
(folder projektu), tłumaczenia `shopify_tln_translations.py` - 120 wpisów, kontrola 4/4 kompletne.
Sprawdzone na żywo: wszystkie 4 kolekcje × en, `/de-de/`, `/fr-fr/` - sekcja jest, tekst w języku
rynku. `dnd-terrain` ma inny układ niż reszta (strona-wizytówka z filmem) - zrzuty 1440 i 390 px OK.

**Jak cofnąć:** tag `przed-tln-kolekcje-terrain` i push tych 4 szablonów albo ukrycie sekcji
„The Long Night · sezon” w edytorze.

### Sekcja The Long Night na wszystkich kolekcjach 5e (57 szablonów)
`4ef6c2b` · 55 kolejnych `templates/collection.*-5e.json` + tłumaczenia DE/FR `[poza repo]`

Po akceptacji testu na aarakocra-5e i aberration-5e (wpis niżej) Jan zlecił resztę: sekcja sezonu
stoi teraz na **wszystkich 57 szablonach kolekcji z „5e” w nazwie**, zawsze zaraz pod sekcją
„Guild” (w 40 szablonach nad „CTA”, w 17 nad „Headline + text + CTA”). Inne szablony kolekcji
(terrain, sale, spooky, bestsellers itd.) bez zmian.

Ta sama kopia `section_longNightSeason` z `product.json` (akt I, link do landingu sezonu, padding 40/40).
**Kod motywu bez zmian**, diff: +2805 / -0. Przed zmianą 55 szablonów pobranych z serwera
i porównanych z repo - identyczne, więc nic z edytora nie zostało nadpisane. Po pushu
wszystkie 57 pobrane ponownie: identyczne z repo, sekcja pod „Guild” w każdym.

Tłumaczenia: 1650 wpisów (55 szablonów × 15 pól × DE/FR) przez `translationsRegister`,
dopasowane po digeście EN, skryptem `shopify_tln_translations.py` (folder projektu, apka
`/rpg-movie`, tryby `plan` / `run` / `check`). Kontrola `check`: 57/57 kompletne.

Sprawdzone na żywo: sekcja w HTML wszystkich 57 kolekcji (EN). Pięć szablonów jest podpiętych
pod kolekcje o innym adresie niż nazwa szablonu: `bard-5e` → `/collections/5e-bard`,
`npcs-5e` → `dnd-5e-npcs`, `paladin-5e` → `5e-paladin`, `rogue-5e` → `5e-rogue`,
`terrain-5e` → `dnd-terrain-elements-miniatures`. DE/FR sprawdzone na próbce, także na
kolekcjach z przetłumaczonym adresem (`/de-de/collections/magier-5e`, `/fr-fr/collections/magicien-5e`
- stary adres odpowiada 301, to nie błąd).

**Uwaga przy pushu wielu plików z zsh:** lista `--only` sklejona w jedną zmienną idzie jako jeden
argument i CLI odrzuca polecenie (nic nie wysyła). Budować tablicę `args+=(--only plik)`.

**Jak cofnąć:** tag `przed-tln-kolekcje-5e` (stan sprzed obu etapów) i push tych 57 szablonów,
albo ukrycie sekcji „The Long Night · sezon” w edytorze danego szablonu.

### Sekcja The Long Night na kolekcjach 5e - test na dwóch szablonach
`60a5378` · `templates/collection.aarakocra-5e.json`, `templates/collection.aberration-5e.json`
+ tłumaczenia DE/FR `[poza repo]`

Pierwszy etap wdrożenia sekcji sezonu (`long-night-season`) na szablonach kolekcji z „5e”
w nazwie (57 szablonów). Decyzja Jana: najpierw dwa szablony na żywo do sprawdzenia, potem reszta.
Miejsce: **zaraz pod sekcją „Guild”**, nad CTA / „Headline + text + CTA”.

**Kod motywu bez zmian.** Do każdego szablonu doszedł jeden wpis `section_longNightSeason`
(kopia 1:1 z `product.json`: akt I podświetlony, link do landingu sezonu, padding 40/40)
i jedno miejsce w `order` po sekcji „Guild”. Diff: 51 dopisanych linii na plik, zero usuniętych.

Przed pushem: pull całego motywu z live (commit `955592b` - zmiany z panelu od 03.10),
sprawdzenie, że oba szablony na serwerze są identyczne z pullem, tag cofnięcia, push tylko tych
dwóch plików. Shopify CLI było uszkodzone (pakiet bez polecenia, poranny pull padał
„brak Shopify CLI”) - przeinstalowane, wersja 4.8.5.

Tłumaczenia: 15 pól na język na szablon (nadtytuł, hasło, napis przycisku, trzy akty),
przeniesione z `product.json` przez `translationsRegister`, dopasowane po digeście treści EN.

Sprawdzone na żywo: sekcja w HTML obu kolekcji na en, `/de-de/` i `/fr-fr/` (teksty w języku
rynku), zrzuty 1440 i 390 px - sekcja przylega do „Guild” i CTA.

**Jak cofnąć:** w edytorze obu szablonów ukryj albo usuń sekcję „The Long Night · sezon”.
Kod: tag `przed-tln-kolekcje-5e`.

---

## 2026-10-02

### Grafika kruka na czarnym tle do maili The Long Night w Plikach sklepu `[poza repo]`
Admin API, `stagedUploadsCreate` + `fileCreate` · Ustawienia → Pliki, `ln-ic-raven-night.png`

Sekcja maila „Kruk · pomoc” (pomoc w doborze rozmiaru i malowaniu) ma być zawsze na czarnym tle, a nie na
pergaminie (decyzja Jana, 02.10.2026). Nowa grafika kruka na nocy, adres dopisany do
`Black Friday 2026/11-edrone/obrazy/cdn.json`. Sprawdzone: adres zwraca 200. Przy okazji przebudowany mail
o sezonie w edrone i dwie nowe propozycje popupu sezonu - to pliki lokalne, sklepu nie dotyczą.

**Jak cofnąć:** Ustawienia → Pliki, `ln-ic-raven-night.png`, usuń (sekcja kruka w mailach straci obraz).

### 48 grafik do maili i popupów The Long Night w Plikach sklepu `[poza repo]`
Admin API, `stagedUploadsCreate` + `fileCreate` · Ustawienia → Pliki, nazwy `ln-*.jpg` / `ln-*.png`

Maile edrone wklejane jako HTML nie pokazywały obrazów, bo miały zastępczy adres `EDRONE-URL/...`
(zrzut Jana z edytora edrone, 02.10.2026). Wszystkie grafiki maili i popupów (hero, księżyce aktów,
ikony ofert, rwane krawędzie, ikony sociali, plansze z moodboardu TLN) są teraz w Plikach sklepu
i mają stałe adresy `cdn.shopify.com/.../files/ln-*`. Pliki są niewidoczne dla klientów, służą tylko
jako hosting obrazów. Mapa plik → adres: `Black Friday 2026/11-edrone/obrazy/cdn.json`.
Sprawdzone: wszystkie 48 adresów zwraca 200, w HTML maili nie został żaden `EDRONE-URL/`.

Dwie nowe ikony ofert (ruina wieży do DnD Terrain, zwój ze stalówką do Character Sheets)
wygenerowane w Recrafcie i wycięte lokalnie (`03-assets/elements/icons/ic-tower.png`, `ic-scroll.png`).

**Uwaga na przyszłość:** ponowne wgranie pliku o tej samej nazwie da w Plikach nową nazwę z sufiksem -
po zmianie grafiki trzeba odczytać nowy adres i zaktualizować `cdn.json`.

**Jak cofnąć:** Ustawienia → Pliki, filtr `ln-`, usuń zaznaczone (maile z tymi adresami przestaną
pokazywać obrazy).

## 2026-10-01

### Sekcja The Long Night na wszystkich stronach produktu
`6f1475d` · 10 szablonów `templates/product*.json` + tłumaczenia DE/FR `[poza repo]`

Sekcja sezonu (`long-night-season`, ta sama co na stronie bundli) stoi teraz na każdej stronie
produktu: pod ramą z zakładkami i paskiem „For DnD & Pathfinder Fans…”, nad „You may also like”
(w Character Sheet i Gift Card 2 nad „Explore our DnD Character Sheets 5e!”). Szablony:
domyślny, `dnd-dice`, `dnd-terrain`, `dnd-tiles`, `gift-card`, `gift-card-2`,
`mystery-box-product-page`, `pre-made-terrain-sets`, `starter-set-terrains`, `character-sheet`.

**Kod motywu bez zmian** - sekcja już była na sklepie, style ma zamknięte w ID sekcji. Do każdego
szablonu doszedł jeden wpis `section_longNightSeason` (kopia ze strony bundli) i jedno miejsce
w `order`, zaraz po `product_tabs_*`. Diff: same dopisania, zero usuniętych linii; każdy plik
po parsowaniu = stary + jedna sekcja.

Ustawienia: **akt I podświetlony** (decyzja Jana - październik), padding 40/40, link przycisku
pusty przy wdrożeniu - ustawia go Jan w edytorze (część szablonów ma już
`shopify://pages/the-long-night-rpg-guild-sale-season`, reszta czeka i do tego czasu ma `#`).

Tłumaczenia: 15 pól na język na szablon (nadtytuł, hasło, napis przycisku, trzy akty), przeniesione
ze strony bundli przez `translationsRegister`, dopasowane po digeście treści EN.

Sprawdzone na żywo w surowym HTML (`?view=<szablon>`): 10 szablonów × en, `/de-de/`, `/fr-fr/` -
miejsce, akt I, teksty w języku rynku. Odstępy na 390 i 1440 px identyczne z zaakceptowaną
wizualizacją (96 px od ramy do nadtytułu, sekcja 678 / 582 px).

**Na marginesie:** przy pullu wyszło, że szablony `t-character-sheet`, `test-2`
i `testowy-theme-product` zostały usunięte w panelu - zapisane w repo jako pull (`4b2d47b`).

**Uwaga przy testach:** `Accept-Language` w zapytaniu powoduje przekierowanie na rynek `en-pl` -
sprawdzając tłumaczenia przez `curl`/`urllib`, nie wysyłać tego nagłówka.

**Jak cofnąć:** w edytorze każdego szablonu produktu ukryj albo usuń sekcję
„The Long Night · sezon”. Kod: tag `przed-tln-produkty`.

### Kolekcja Spooky Miniatures po niemiecku i francusku `[poza repo]`
Admin API, `translationsRegister` · zasób `OnlineStoreThemeJsonTemplate/collection.spooky-collection`

Szablon kolekcji (sklonowany z Aarakocry) miał **zero** tłumaczeń DE i FR - cała strona poza
tytułem i opisem kolekcji szła po angielsku. Zarejestrowane 42 pola na język:
- 35 przejętych 1:1 z `collection.aarakocra-5e` (dopasowanie po digeście treści EN): FAQ,
  „Guild definition”, nagłówki listy produktów, promo Mystery Box, „Start your first quest”,
- 7 nowych: hero The Long Night (nadtytuł aktu I, opis, trzy USP, opis alternatywny figurki)
  i „All Spooky Miniatures:”. Terminy jak w Aarakocrze („Leicht zu bemalen”, „Facile à peindre”),
  nazwa aktu jak na landingu, nagłówek zgodny z istniejącym tytułem kolekcji
  („Gruselige Miniaturen”, „Miniatures effrayantes”).

Tytuł, opis i tytuł SEO samej kolekcji miały już tłumaczenia - bez zmian.
Sprawdzone na żywo w surowym HTML `/de-de/` i `/fr-fr/collections/spooky-miniatures`.

**Na przyszłość:** szablon sklonowany z innego nie dziedziczy tłumaczeń oryginału. Po każdym
klonie trzeba je przenieść (dopasowanie po digeście działa, bo klucze różnią się tylko nazwą szablonu).

**Jak cofnąć:** `translationsRemove` dla `de` i `fr` na tym zasobie albo w Translate & Adapt.

### Strona główna, hero: przycisk „The Long Night (Season SALE)”
`ef58fca` · `templates/index.json` (sekcja `section_mxgRNK`) + tłumaczenia DE/FR `[poza repo]`

Drugi przycisk obok „Your perfect miniature” (desktop od 1200 px), pod nim poniżej 1200 px,
pełna szerokość poniżej 480 px. Wygląd 1:1 z przyciskiem landingu sezonu (`.ln-cta`:
pergamin, srebrne okucie, Raleway wersalikami, hover w czerwieni księżyca), jedyna różnica:
zaokrąglenie 100px jak pierwszy przycisk. Link ustawia Jan.

**Zero zmian globalnych - żaden plik motywu nie był ruszany.**
- Przycisk to blok Jana `button_RKPYkx` (był wyłączony): włączony, `custom_class`
  `btn-2` → `ln-hero-cta`. `.btn-2` ma w `base.css` 10 właściwości z `!important`
  (bordowe tło, Rosarivo, `width:100%`), więc przycisk by je dziedziczył.
- Styl siedzi w bloku `custom_liquid_lnHeroCta` (typ `custom-liquid`) w tej samej kolumnie.
  Selektory przypięte do ID bloków (`__button_RKPYkx`, `__group_TGQ4iB`), nie do klas -
  ID nie podlega tłumaczeniu. Pusty kontener bloku chowa się sam (`:has`), więc nie dodaje odstępu.
- Układ obok siebie (grid) działa tylko w tej kolumnie i tylko gdy przycisk TLN jest włączony.
  Próg 1200 px, bo kolumna ma 55vw, a francuska etykieta potrzebuje 587 px obok pierwszego
  przycisku - przy 768 px przyciski rozpychały tytuł.
- Pierwszego przycisku celowo nie przeniesiono do nowej grupy: `base.css` (linie 177, 1578)
  celuje w pełną klasę `button--AZTUxMk5hbnNXQk1pW__button_TCN69m`, którą przeniesienie by zmieniło.

Sprawdzone przed wdrożeniem symulacją na żywej stronie (pomiar położenia wszystkich elementów
hero przed i po, 8 szerokości): od 1200 px nic poza nowym przyciskiem się nie przesuwa, poniżej
przesuwa się tylko „Main Collections” o wysokość przycisku. Po wdrożeniu: en, `/de-de/`,
`/fr-fr/` przy 1440 i 390 px.

Etykieta DE „Die Lange Nacht (Saison-SALE)”, FR „La Longue Nuit (Soldes de saison)”.

**Uwaga przy testach:** przeglądarka testowa z polskiego IP bywa przekierowywana na rynek
angielski i pokazuje angielskie etykiety także pod `/de-de/`. Tłumaczenia sprawdzać w surowym
HTML (`lang="de"`), nie po zrzucie.

**Jak cofnąć:** w edytorze wyłącz przycisk „The Long Night” i blok „The Long Night - styl
przycisku”. Kod: tag `przed-hero-tln-button`.

### Progi Custom Bundle 10 / 20 / 50 na stronie bundli
`6860568` · `templates/page.bundle.json` + tłumaczenia DE/FR `[poza repo]`

Decyzja Jana: obowiązują progi z landingu sezonu - 10 minis −10%, 20 −20%, 50 −30%.
Strona bundli mówiła co innego (5 / 10 / 20 za −10 / −15 / −30%), więc zmienione:
- baner: „Create a bundle of 20 and pay for 14!” → „Create a bundle of 50 and pay for 35!”,
- FAQ „How does the bundle discount work?”: nowe progi.

DE i FR obu pól odświeżone przez `translationsRegister` (stare tłumaczenia stały się nieaktualne
po zmianie EN). Copy baneru w warsztacie (`05-banners/app.js`) też poprawione, żeby kolejny
eksport nie przywrócił starej liczby. Sprawdzone na żywo na en, `/de-de/`, `/fr-fr/`.

**Poza motywem, po stronie Jana:** progi w aplikacji kreatora (EB Easy Bundle Builder) - to ona
liczy rabat i wyświetla „Add 5 product(s) to save 10%!”. Tekst strony i cena muszą się zgadzać.

**Jak cofnąć:** tag `przed-progi-bundle-10-20-50` + przywrócenie poprzednich tłumaczeń DE/FR.

### Landing The Long Night i marquee strony głównej po niemiecku i francusku `[poza repo]`
Admin API, `translationsRegister` · zasoby `OnlineStoreThemeJsonTemplate/page.long-night`,
`Page/165409587466` (tytuł landingu), `OnlineStoreThemeJsonTemplate/index` (marquee)

Landing sezonu nie miał żadnego tłumaczenia DE ani FR. Zarejestrowane 64 pola na język we
wszystkich czterech sekcjach: afisz, trzy akty, księga sezonu (daty, „Opens”, oferty, napisy
przycisków, opisy alternatywne ilustracji) i zapis na listy (etykiety, placeholdery, komunikaty,
zgoda z linkiem do Privacy Policy). Do tego tytuł strony. Pominięte celowo: `RPG Guild`, cyfry
rzymskie i linki `shopify://`. Nazwy aktów i zdania aktów identyczne jak na stronie bundli.

Marquee strony głównej: nowa pozycja `text_yiim4D` („100 $/€ = Free Character Sheets”, link
poprawiony przez Jana na `/products/dnd-character-sheets-all-13-in-color`) w formacie sąsiednich
pozycji: „100 $ oder € = Gratis-Charakterbögen”, „100 $ ou € = Fiches de personnage gratuites”.

Pełna lista tłumaczeń w trzech kolumnach: `Black Friday 2026/10-lp-sezon/tlumaczenia-de-fr.md`.

Sprawdzone na żywo: landing przez `/de-de/pages/cookies?view=long-night` i `/fr-fr/...`
(strona jest nieopublikowana), marquee na `/de-de/` i `/fr-fr/`.

Rozjazd progów Custom Bundle rozstrzygnięty tego samego dnia na 10 / 20 / 50 - patrz wpis wyżej.

**Jak cofnąć:** `translationsRemove` dla `de` i `fr` na tych zasobach albo ręcznie
w Translate & Adapt.

### Przecena Undead -5% i Spooky -10% `[poza repo]`

**Co:** dwie przeceny przez `compareAtPrice`, nalozone w kolejnosci Spooky -> Undead.

| Kolekcja | Rabat | Produkty | Warianty |
|---|---|---|---|
| `spooky-miniatures` | -10% | 12 | 210 |
| `undead-5e` | -5% | 628 z 637 | 9876 |

**Przeciecie:** 9 produktow nalezy do obu kolekcji. Decyzja Jana: wyzszy rabat wygrywa.
Zrealizowane przez kolejnosc - najpierw Spooky -10%, potem Undead -5%, ktory pominal
warianty majace juz `compareAtPrice`. Stad 628 zamiast 637 produktow w drugim przebiegu.

**Weryfikacja po operacji:** Undead 10086 wariantow - 9924 z -5%, 162 z -10%
(te 9 wspolnych), 0 bez przeceny. Spooky 210 wariantow - wszystkie -10%.

**Przerwanie w trakcie:** pierwszy przebieg Undead zatrzymal sie na 350/628. Wznowiony,
dokonczyl 228. UWAGA: ponowny `run` nadpisuje plik rollback wylacznie produktami jeszcze
nieprzecenionymi - przed wznowieniem zrobiono kopie i po zakonczeniu przywrocono pelna
liste 628 pozycji.

**Jak cofnac:** `shopify_discount_spooky.py rollback` i `shopify_discount_undead.py rollback`.
Pliki: `spooky_discount_rollback.jsonl`, `undead_discount_rollback.jsonl`. Nie kasowac.

---

### Przecena -15% na kolekcjach terrain `[poza repo]`

**Co:** 117 produktow, 1338 wariantow. `compareAtPrice` = dotychczasowa cena,
`price` = cena x 0,85. Suma cen 10 455,73 -> 8 886,68 (-15,01%).

**Zakres:** unia czterech kolekcji - `dnd-terrain` (117), `dnd-terrain-tiles` (100),
`modular-dnd-terrain-sets` (14), `modular-dnd-terrain-starter-sets` (3).
Kolekcja `dnd-terrain` pokrywa pozostale trzy, stad 117 unikalnych produktow.

**Swiadomie pominiete:** kolekcja `Terrain Elements` (`dnd-terrain-elements-miniatures`,
74 produkty / 1332 warianty) - na wyrazne zyczenie Jana. Przed operacja sprawdzono
przeciecie zbiorow: 0 wspolnych produktow. Po operacji potwierdzono: 0 wariantow
z `compareAtPrice`.

**Narzedzie:** `shopify_discount_terrain.py` - kopia sprawdzonego `shopify_discount_3pct.py`
ze zmieniona stawka (0.85), lista kolekcji i nazwami plikow.

**Weryfikacja:** probka 100 wariantow po operacji - 100/100 zgodnych z planem.

**Jak cofnac:** `python3 shopify_discount_terrain.py rollback`, czyta
`terrain_discount_rollback.jsonl`. NIE kasowac tego pliku.

**Skutek uboczny:** kolekcja "Miniatures on sale" filtruje po `Compare at price is set`,
wiec te 117 produktow sie w niej pojawi.

**Uwierzytelnianie:** apka `Price Manager` (`write_products`),
klucze w `~/.secrets/rpg-guild-shopify.env`.

---

### Podmiana filmow w banerze strony glownej - pazdziernik `[poza repo]`

**Co:** sekcja `hero_XFBPJU`, ustawienie `video_1`. Wrzesniowe filmy zastapione
pazdziernikowymi w trzech jezykach:

| Jezyk | Z | Na |
|---|---|---|
| EN | RPG Banner Film Sept 2026 ENG.mp4 | Stronka RPG Banner film 10_2026_ENG.mp4 |
| DE | RPG Banner Film Sept 2026 DE.mp4 | Stronka RPG Banner film 10_2026_DE.mp4 |
| FR | RPG Banner Film Sept 2026 FR.mp4 | Stronka RPG Banner film 10_2026_FR.mp4 |

**Gdzie:** EN w `templates/index.json` motywu live, DE i FR jako tlumaczenia zasobu
`OnlineStoreThemeJsonTemplate/index`. Skrypt `shopify_rpg_movie.py run`.

**Weryfikacja:** odczyt z API po operacji - wszystkie trzy wartosci wskazuja na wlasciwe
pliki, FR na plik z FR w nazwie (wrzesniowa pulapka nie wrocila).

**Uwaga o kluczu tlumaczenia:** pelny klucz ma sufiks digest, np.
`section.index.json.hero_XFBPJU.video_1:25npjs2877mvn`. Dopasowanie po samym
`section.index.json.hero_XFBPJU.video_1` nie zadziala - trzeba porownywac prefiksem.

**Cofniecie:** `rpg_movie_rollback.json` istnieje, ale wrzesniowe pliki zostaly
skasowane ze Shopify przez `run`. Powrot wymaga ponownego wgrania ich z dysku.

**Uwierzytelnianie:** apka dev `/rpg-movie`, scope `write_files, write_themes,
write_translations`. To NIE jest `Price Manager` (ten ma tylko `write_products`).

---

## 2026-09-30

### Strona bundli po niemiecku i francusku `[poza repo]`
Admin API, `translationsRegister` · zasób `OnlineStoreThemeJsonTemplate/page.bundle`
(motyw `182160195850`) i strona `gid://shopify/Page/165072371978`

Szablon strony bundli **nie miał żadnego tłumaczenia DE ani FR** - na `/de-de/` i `/fr-fr/`
cała strona szła po angielsku. Zarejestrowane 29 pól na język: baner (nadtytuł, hasło, dwa
rzędy wstępu - teksty zatwierdzone w `05-banners/app.js`), nagłówek i opis kreatora, cała
sekcja The Long Night (nadtytuł, hasło, przycisk, trzy akty), „Shop other:”, tytuł FAQ i trzy
pytania z odpowiedziami. Do tego tytuł strony (karta przeglądarki i Google). `handle` celowo
bez tłumaczenia, żeby nie zmieniać adresów.

Konwencja: DE na „du”, FR na „vous”, „Guild” zostaje jako nazwa. W FR twarde spacje przed
`? ! :` i w `5 000`, `38 mm`, `10 %`. Pominięte: wyłączony stary baner i pola techniczne
(`custom_class`, paddingi).

Sprawdzone na żywo: wszystkie nowe teksty obecne na `/de-de/` i `/fr-fr/`.

**Nie przetłumaczone i nie da się tego zrobić przez API Shopify:** aplikacja kreatora
(EB Easy Bundle Builder, Skai Lama). Jej napisy („Your Bundle:”, „Add To Cart”, „Choose the size
of your mini”) i nawet tytuły produktów idą po angielsku, choć produkty mają tłumaczenia DE/FR -
aplikacja ma wyłączony tryb wielojęzyczny. Włącza się go w panelu aplikacji:
Design Control Panel → Language → Multiple Language.

**Uwaga na przyszłość:** po zmianie tekstu EN w edytorze tłumaczenie nie aktualizuje się
samo - zostaje stara wersja oznaczona jako nieaktualna (`outdated`) i trzeba ją odświeżyć.

**Jak cofnąć:** `translationsRemove` z tymi kluczami dla `de` i `fr` albo ręcznie
w Translate & Adapt (Motyw → szablon `page.bundle`).

### Strona bundli: baner akt II z żywym tekstem, sekcja sezonu na mobile, przycisk z landingu
`9ab44c1` · `sections/long-night-hero.liquid`, `sections/long-night-season.liquid`,
`templates/page.bundle.json`

Makieta zaakceptowana przez Jana: `Black Friday 2026/05-banners/bundle-page-mobile.html`.

**Baner.** Obraz z wypalonym tekstem (`section_6kDNaa`, tło
`bundles-shop-rosarivo-en-alpha.webp`) jest w szablonie **wyłączony, nie usunięty**.
Na jego miejscu stoi `hero_longNightBundle` (sekcja `long-night-hero`): tekst w ustawieniach,
więc DE i FR idą przez Translate & Adapt zamiast przez osobne grafiki. Nadtytuł
„Act II · Blood Moon · Black Friday · November”, księżyc ociekający krwią na osi nad
nadtytułem, bez herbu. Na mobile rama pionowa `long-night-hero-frame-mobile.webp` - wcześniej
telefon dostawał szeroki obraz przycięty `cover`, który ucinał hasło z obu boków.
W „pre‑made” jest dywiz niełamiący (U+2011), inaczej wiersz łamał się na „pre-”.

Sekcja `long-night-hero` dostała trzy ustawienia: *Mobile: rama pionowa z motywu*,
*Układ znaków* (herb i księżyc w rogach / sam księżyc nad nadtytułem), *Faza księżyca*.
Domyślne wartości zachowują kadr wyjściowy. Sekcja nie była wcześniej użyta w żadnym szablonie.

**Sekcja The Long Night.** Desktop bez zmian poza przyciskiem. Przycisk jest 1:1 z landingu
sezonu (`.ln-cta`: pergamin, srebrne okucie z fazą, hover w czerwieni księżyca) na desktopie
i mobile. Bieżący akt: II. Mobile (poniżej 750 px) zamiast awaryjnego stosu kafli: oś pionowa,
księżyc 64 px po lewej, tekst po prawej, **bez plam krwi** (decyzja Jana). Wysokość sekcji
na telefonie spadła z ok. 1680 px do ok. 700 px.

Dwie rzeczy, które nie są oczywiste:
- **Oś biegnie pod księżycami, a nie przez nie.** Przygaszenie aktu idzie na tekst i sam
  księżyc, nie na cały kafel - półprzezroczysty kafel pokazywał linię osi przez tarczę.
  Pod tarczą leży krążek pergaminu, nad i pod nią 8 px przerwy. Pełne pole pergaminu
  wycinało prostokąt z tła, więc tylko krążek i wąski pasek.
- **Opakowanie `.ln__orb` na desktopie ma `display:contents`** - istnieje tylko dla osi mobilnej.

Pionowa nitka nad i pod księżycem zaćmienia jest w samym pliku
`long-night-moon-eclipse.webp`, nie w kodzie.

Szablon edytowany na wersji pobranej ze sklepu tego samego dnia (commit `9c6b21c`,
zdania aktów zmienione wcześniej w edytorze zachowane). Push: najpierw sekcje, potem szablon,
treść szablonu sprawdzona na serwerze. Zweryfikowane na żywo na en, `/de-de/` i `/fr-fr/`
(1440 px i 390 px).

Tłumaczenia DE i FR baneru zrobione tego samego dnia - patrz wpis „Strona bundli po niemiecku
i francusku”. CTA sekcji dalej celuje w Mystery Box, bo landing sezonu jest niepublikowany.

**Jak cofnąć:** w edytorze szablonu strony bundli włącz stary baner i wyłącz
„The Long Night · hero”; akt bieżący przestaw w sekcji sezonu. Kod: tag
`przed-bundle-mobile-akt2`.

### Tiamat - dokończenie cofnięcia przeceny `[poza repo]`

**Co:** produkt `Tiamat 5e | DnD Tiamat Queen of Dragons Miniature`
(`gid://shopify/Product/8539037827338`), 12 wariantów: `price` <- `compareAtPrice`,
`compareAtPrice` -> null. Przykład: 124,45 / 128,30 -> 128,30 / brak.

**Dlaczego osobno:** tego produktu NIE było w `discount_rollback.jsonl`, mimo że przecena
-3% go objęła (stosunki cen wynosiły dokładnie 0,97). Główny rollback go pominął, bo skrypt
cofa wyłącznie to, co znajdzie w pliku. Zgłoszone przez Jana po weryfikacji na sklepie.

**Jak cofnąć:** `tiamat_rollback.json` w katalogu projektu trzyma stan sprzed zmiany
(wszystkie 12 wariantów z cenami i compareAtPrice).

**Weryfikacja:** pełny skan katalogu po operacji - 6626 produktów, 0 z ustawionym
`compareAtPrice`. Kolekcja "Miniatures on sale" pokazywała jeszcze chwilę `1`,
bo smart collection przelicza się z opóźnieniem.

**Wniosek na przyszłość:** po każdej masowej operacji cenowej sprawdzać cały katalog
skanem, a nie ufać kompletności pliku rollback.

---

### Cofnięcie przeceny -3% na katalogu `[poza repo]`

**Co:** przywrócono ceny sprzed przeceny -3% z 2026-08-28 i wyczyszczono `compareAtPrice`.
634 produkty, 11 064 warianty. Suma cen 206 142,36 -> 212 507,50 (+3,09%).

**Gdzie:** Shopify Admin API, mutacja `productVariantsBulkUpdate`. Nie dotyczy kodu motywu.
Uruchomione skryptem `shopify_discount_3pct.py rollback` ze źródłem `discount_rollback.jsonl`.

**Dlaczego:** decyzja Jana - powrót do cen bazowych.

**Skutek uboczny:** kolekcja "Miniatures on sale" filtruje po `Compare at price is set`,
więc te 634 produkty z niej wypadły.

**Weryfikacja:** przed operacją 25 losowych wariantów zgadzało się co do grosza ze stanem
po przecenie (nikt ich nie ruszał od sierpnia). Po operacji 150 losowych wariantów: 150/150
z ceną bazową i pustym `compareAtPrice`. Skrypt: 634/634 produktów, 0 błędów.

**Uwaga:** pierwsze uruchomienie zostało przerwane po ~73% (110/150 w próbce). Skrypt jest
idempotentny, więc powtórzenie dokończyło resztę bez skutków ubocznych.

**Jak cofnąć:** `python3 shopify_discount_3pct.py run` nałoży przecenę od nowa
(pomija warianty, które już mają `compareAtPrice`, więc nie zrobi rabatu na rabat).

**Uwierzytelnianie:** nowa apka dev `Price Manager` (scope `write_products`),
dane w `~/.secrets/rpg-guild-shopify.env`. Stare wpisy w `~/.zshrc` wskazują na apkę
bez ważnej instalacji i dają HTTP 401 - do usunięcia.

---

## 2026-09-30

### Hero kolekcji Spooky Miniatures w stylu The Long Night
`sections/long-night-collection-hero.liquid` · `templates/collection.spooky-collection.json` ·
`assets/ln-mini-pumpkin-knight-duotone.webp` · `assets/long-night-hero-frame-mobile.webp`

Nowa sekcja hero dla kolekcji sezonu: rama rozbryzg / przełom z banneru bundli
(`long-night-hero-frame.webp`, już w motywie), tekst po lewej, figurka po prawej,
kości w jednym rzędzie - układ dotychczasowych hero kolekcji. Figurka (dyniowy
rycerz) wycięta z tła Recraftem i przepuszczona przez duotone TLN
(`03-assets/tools/texture.py`, gamma 1.8, lift .18). Za nią sierp księżyca aktu I
w lustrze i kałuża nocy. Tekst w ustawieniach (tłumaczalny), pusty nagłówek =
tytuł kolekcji. Skala w `cqw` z kanwy 1920 x 892, poniżej 750 px kolumna na ramie
mobilnej. Warsztat: `05-banners/spooky-collection.html`.

W szablonie kolekcji nowa sekcja stoi przed dotychczasowym hero, a stare hero
(`section_tJEjwT`, sklonowane z Aarakocry) jest **wyłączone, nie usunięte**.
Szablon edytowany na wersji pobranej ze sklepu 2026-09-30 (zmiany z panelu z tego
samego ranka zachowane).

**Poprawka tego samego dnia:** tło sekcji przezroczyste (poza rwanymi
krawędziami ramy widać stronę; ziarno zostaje w samej ramie). Mobile według
`05-banners/spooky-collection-mobile.html`: rama pionowa 750 x 1338, bez
nadtytułu, kości jako suwak w bok jak dotychczasowy `.kosci-slider`.

**Jak cofnąć:** w edytorze szablonu kolekcji włącz stare hero i wyłącz „The Long
Night · kolekcja". Kod: tag `przed-spooky-hero` (`adf049f`).

---

## 2026-09-24

### Automat raportowania nie wysyłał maili - naprawione `[poza repo]`
`.github/workflows/dziennik-zmian.yml`, hook `post-commit`

Kontrola wykazała dwie usterki, obie ciche.

**1. Harmonogram GitHuba nie trzyma godziny, a bramka to dusiła.**
Workflow miał dwa crony (06:00 i 07:00 UTC) i wysyłał tylko wtedy, gdy lokalna
godzina wynosiła równo 8 - po to, by nie wysłać dwóch maili dziennie. GitHub
odpalił oba przebiegi 23.09 dopiero o **12:00 i 14:00** czasu polskiego, więc
bramka uznała je za zdublowane i **nie wysłała nic**. Od uruchomienia automatu
nie poszedł ani jeden zaplanowany mail - wyszły tylko trzy ręczne testy z 22.09.

Poprawka: **jeden cron `7 6 * * *`, zero bramek**. Lepiej dostać raport
z opóźnieniem niż nie dostać go wcale. Minuta celowo nie jest równa - o pełnych
godzinach kolejka GitHuba jest najdłuższa.

Harmonogram GitHuba jest best-effort. Opóźnienie rzędu godzin jest normalne
i nie da się go wyeliminować na darmowym planie.

**2. Dziewięć commitów siedziało lokalnie i nigdy nie trafiło na GitHub.**
Prace nad landingiem The Long Night (23.09 19:08 → 24.09 10:46) były
zacommitowane, ale niewypchnięte. Workflow czyta historię **na GitHubie**, nie
na dysku - więc te zmiany nie istniały ani dla dewelopera, ani dla raportu.

Poprawka: hook `post-commit` w repozytorium pcha na `origin main` po każdym
commicie. Działa tylko na `main`, pomija stan rebase/merge/cherry-pick i nigdy
nie przerywa commita, nawet gdy push padnie. Hook jest lokalny (`.git/hooks/`),
więc nie wersjonuje się - przy klonowaniu repo na inną maszynę trzeba go założyć
ponownie.

**Dla dewelopera:** jeśli mail przyjdzie później niż rano, to jest kolejka
GitHuba, nie awaria. Jeśli nie przyjdzie wcale mimo commitów - sprawdź zakładkę
Actions.

---

## 2026-09-23

### Landing The Long Night - poprawki po przeglądzie Jana
`sections/long-night-lp-{doors,book,signal}.liquid` · `templates/page.long-night.json` ·
`assets/ln-lp-foot.webp`

- **Jaśniejszy pas pod kartami** - w miejscu, gdzie karty zachodzą na afisz,
  leżały dwie warstwy ziarna (afisza i kart). Ziarno kart zaczyna się teraz
  dopiero pod zakładem.
- **Formularz zbiera imię** (`contact[first_name]`) obok e-maila.
- **Zgoda z linkiem do Privacy Policy** włączona (wymagana), zastępuje notę pod
  formularzem.
- **„Send word when it opens" → „Get notified"** na przyciskach zamkniętych aktów.
- **Koniec strony: dół banneru bundli** (`04-export/banners/bundles-shop-rosarivo-en-alpha`,
  wycięty poniżej tekstu, wariant z kroplami). Maska chowa górę pasa, więc
  czerwień i krew są tylko przy rwanej krawędzi. Stary pas w kolorze stopki
  zostaje jako przełącznik, domyślnie wyłączony.

### Landing The Long Night bez menu i stopki sklepu
`sections/long-night-lp-poster.liquid` · `templates/page.long-night.json`

Afisz dostał przełącznik **„Ukryj menu i stopkę sklepu"** (domyślnie wyłączony,
włączony tylko w szablonie `page.long-night`). Chowa `display:none` trzy
elementy z `layout/theme.liquid`: `#header-group` (pasek promocji, menu,
separator), `.breadcrumbs` (pas „Home") i `.shopify-section-group-footer-group`
(rząd zaufania, stopka). Sprawdzone na żywym sklepie: selektory łapią tylko te
elementy, żadna sekcja landingu nie siedzi w środku.

**Nie jest to osobny layout**, celowo: skrypty z `theme.liquid` (cookies,
Edrone, analityka, aplikacje) ładują się bez zmian - chowamy wygląd, nie kod.
Reguła istnieje tylko na stronie, na której renderuje się afisz. Na landingu
włączona jest też górna belka afisza (herb + „Back to shop"), a rwana krawędź
na końcu zapisu jest wyłączona, bo bez stopki prowadziłaby do pustego pasa.

**Pułapka przy pushu:** sekcja i szablon poszły jednym pushem, szablon doszedł
pierwszy i Shopify sprawdził go względem STAREGO schematu afisza - nieznane
jeszcze `hide_shop_chrome` zostało po cichu wycięte, bez błędu. Pomógł drugi
push samego szablonu. Zasada: nowe ustawienie sekcji → najpierw sekcja, potem
szablon, i sprawdzenie treści szablonu na serwerze.

**Zweryfikowane na żywo:** na landingu menu, pas „Home" i stopka mają
`display:none`, Edrone się ładuje. Na stronie głównej i `/pages/cookies`
menu i stopka bez zmian, arkusz landingu nie jest tam w ogóle wczytywany.

**Jak cofnąć:** w edytorze, na afiszu, odznacz „Ukryj menu i stopkę sklepu".

### Strona „The Long Night" dostała szablon `long-night` `[poza repo]`
Admin API, `pageUpdate` · strona `gid://shopify/Page/165409587466`
(`/pages/the-long-night-rpg-guild-sale-season`)

`templateSuffix`: `page` → `long-night`. Strona **zostaje niepublikowana**,
publicznie zwraca 404. Ukrytej strony nie da się podejrzeć nawet zalogowanym,
więc do sprawdzania wyglądu służy dowolna opublikowana strona z parametrem
`?view=long-night`, np. `/pages/cookies?view=long-night`.

**Jak cofnąć:** w panelu przy stronie przestaw szablon na `page` albo
`pageUpdate` z `templateSuffix: "page"`.

### Landing sezonu The Long Night - cztery sekcje, arkusz, skrypt i szablon
`assets/long-night-lp.css` · `assets/long-night-lp.js` ·
`snippets/long-night-lp-base.liquid` ·
`sections/long-night-lp-{poster,doors,book,signal}.liquid` ·
`templates/page.long-night.json` · 12 assetów `assets/ln-lp-*.webp`

Przeniesienie zatwierdzonego prototypu landingu sezonu (październik - grudzień
2026) z warsztatu do motywu. **Same nowe pliki - żaden istniejący plik motywu
nie został ruszony.** `long-night-hero.liquid` i `long-night-season.liquid`
zostają nietknięte; ta druga dalej stoi na `templates/page.bundle.json`.

**Dlaczego cztery sekcje, a nie jedna.** Pod sekcją zapisu na listy ma usiąść
Edrone, więc ona ma się nie zmieniać. Afisz i księga zmieniają się co miesiąc,
gdy sezon przechodzi do następnego aktu. Osobne pliki znaczą, że podmiana
afisza nie dotyka formularza.

| Plik | Rola |
|---|---|
| `long-night-lp-poster` | afisz - kadr aktu, tytuł, zdanie wprowadzające |
| `long-night-lp-doors` | trzy karty aktów, podciągnięte na afisz |
| `long-night-lp-book` | księga - mechanika aktów, zamykanie nieruszonych |
| `long-night-lp-signal` | zapis na listy, natywny `form 'customer'` |

**Warstwa wspólna w jednym miejscu.** `long-night-lp.css` trzyma tokeny
kampanii i prymitywy (przycisk, miara strony, nadtytuł, wejście sekcji);
wstawia go snippet `long-night-lp-base`, renderowany przez każdą z czterech
sekcji. Zmiana przycisku to jedna edycja, nie cztery. Wszystko - łącznie
z tokenami - jest zamknięte w klasie `.ln-lp`, więc nic nie wychodzi poza
landing. Klasy dostały przedrostek `ln-`, bo `.wrap`, `.cta` czy `.form`
z prototypu zderzyłyby się z motywem.

**Akt liczy Liquid, nie JavaScript.** W prototypie stan sezonu jechał
z `?act=` i wyliczał go skrypt. Tutaj akt jest ustawieniem sekcji, więc
właściwy kadr i zamknięte wpisy są już w wyrenderowanym HTML-u: przeglądarka
pobiera jeden kadr afisza zamiast trzech (~0,8 MB mniej), nie ma mignięcia
odsłoniętej treści, a treść zamkniętego aktu nie jedzie do DOM-u jako
czytelny tekst.

**Formularz jest natywny** - `{% form 'customer' %}` z `contact[email]`
i tagiem `newsletter`, czyli droga, którą Shopify zapisuje subskrybenta
i z której bierze go Edrone. Skrypt nie przechwytuje submitu; dokłada tylko
podpowiedź przy literówce i napis "wysyłam". Gdy padnie, formularz działa.

**Tekst w ustawieniach, nie w markupie** - pola `text` / `inline_richtext`
Translate & Adapt wystawia jako treść motywu, więc rynki de i fr da się
obsłużyć bez przepisywania sekcji.

**Obrazy dwutorowo:** 12 plików `ln-lp-*.webp` (2,1 MB) leży w assetach
i renderuje się od razu po wgraniu, a każdy da się nadpisać `image_picker`-em
w edytorze bez pushu.

**Wejście sekcji nie zależy od skryptu.** Karty i księga pojawiają się
z krótkim wjazdem, ale ukrycie przed wjazdem działa tylko pod `html.ln-js`,
który snippet stawia inline przed treścią. Bez skryptu treść stoi widoczna
od początku, a po trzech sekundach bezpiecznik `ln-shown` pokazuje wszystko.
(W pierwszej wersji skrypt nie był nigdzie wstawiony, więc karty i księga
zostałyby niewidoczne - wyłapane przed pushem.)

**Pułapka przy pierwszym pushu:** serwer odrzucił `long-night-lp-signal`,
bo pole `text` miało `"default": ""` - Shopify nie przyjmuje pustego defaultu,
a lokalny `theme check` tego nie łapie. Szablon odpadł razem z nią, bo
odwoływał się do nieistniejącej sekcji. Pozostałe 18 plików weszło.

**Jak cofnąć:** wszystkie pliki są nowe, więc `git rm` tych ścieżek albo powrót
do tagu `przed-lp-long-night` (`ebf2d46`). Na sklepie: odepnij szablon
`long-night` od strony - sekcje przestają się renderować, nic innego nie zależy
od tych plików.

`theme check`: zero uwag na nowych plikach. Jedyne, co się odzywa, to
`OrphanedSnippet` na `long-night-lp-base` - fałszywy alarm, ta kontrola sypie
się w tym motywie na 109 snippetów, w tym na `add-to-cart-button`
i `breadcrumbs`.

---


### Rząd USP w koszyku - desktop przestał się łamać
`dbeb77f` · `assets/base.css`

Na desktopie tekst przy ikonach łamał się na dwie linie i rozjeżdżał układ.
Dwie niezależne przyczyny:

**1. Progi patrzyły na szerokość okna, a decyduje szerokość rzędu.**
Z produktami w koszyku strona przechodzi na dwie kolumny i rząd USP dostaje
znacznie mniej miejsca, niż sugeruje ekran:

| okno | szerokość rzędu |
|---|---|
| 1749px | 1012px |
| 1440px | 901px |
| 1200px | **681px** |
| 768px | **265px** |

Reguła „od 1200px cztery kolumny" wywalała się dokładnie przy 1200 i 768.

**2. Równe kolumny dawały każdemu USP tyle samo.** W koszyku zmieniono tekst -
`VAT incl.` ustąpiło `Free shipping over 60 $/€`, które potrzebuje 257px.
Przy kolumnie 232px łamało się na dwie linie, a `Made in EU` marnowało 100px.

**Rozwiązanie:** flex z zawijaniem i `space-between`, **bez ani jednego progu**.
Liczba USP w rzędzie wynika z realnie dostępnego miejsca, każdy zajmuje tyle,
ile potrzebuje.

Zmierzone na żywo z produktami w koszyku: rząd 1012 → 4 w rzędzie (odstępy
82/83/83), 901 → 4 (46/45/46), 681 → 3+1 (44/44), 265 → po jednym.
Wszędzie wysokość 25px, zero łamania, zero poziomego paska. Mobile nietknięte.

**Dla dewelopera:** jeśli kiedyś dojdzie piąty USP albo dłuższy tekst - nic nie
trzeba zmieniać. To był cały sens rezygnacji z progów.

**Cofnięcie:** `git checkout przed-usp-flex-fix -- assets/base.css`

---

## 2026-09-21

### Podmiana zdjęcia „Custom Production" na nową halę drukarek
`7f935fb` · 10 szablonów produktu

Stare zdjęcie występowało w **dwóch wariantach o niepowiązanych nazwach**:

| stary plik | wymiary | liczba szablonów |
|---|---|---|
| `Product_Page_Welcome_to_our_Guild_2.webp` | 1000×1000 | 6 |
| `Frame_1984077855.png` | 576×465 | 4 |

Drugi wariant nie ma w nazwie nic, co wiązałoby go z pierwszym. Znaleziony przez
mapowanie *obraz → najbliższy podpis pod nim*, nie po nazwie pliku. Szukanie po
nazwie znalazłoby połowę.

Nowe pliki w Shopify Files `[poza repo]`:
- `Product_Page_Custom_Production_2026.webp` - 1000×1000
- `Custom_Production_2026_landscape.webp` - 576×465

Stary plik mimo rozszerzenia `.webp` był w środku JPEG-iem 1000×1000, więc
proporcja się zgadza i layout się nie zmienił. Zaokrąglenie rogów robi CSS,
nie obraz.

Zweryfikowane na żywo: EN, DE, FR - zero wystąpień obu starych plików na całym
sklepie. Tłumaczenia nie miały nadpisań obrazu, więc podchwyciły nowe samo.

**Cofnięcie:** `git checkout przed-podmiana-foty-produkcja -- templates/` + push.
Stare pliki zostają w Shopify Files nietknięte.

**Uwaga dla dewelopera:** produkty z sufiksami `terrains`, `terrain-town-market`
i podobnymi renderują się przez **domyślny** `product.json`, bo pliki
`product.<sufiks>.json` dla nich nie istnieją. Te sufiksy są martwe.

---

## 2026-09-18

### Sekcja „The Long Night" na stronie bundli
`5442df5` `8144c85` `1df7907` `c909a09` · `sections/long-night-season.liquid`, `templates/page.bundle.json`

Nowa sekcja sezonu: oś trzech aktów, tekst w ustawieniach (tłumaczalny przez
Translate & Adapt), plamy krwi jako osobne assety bez tła.

Wstawiona między blok kreatora bundli a nagłówek „Shop other:". Padding 40/40.

Dwie pułapki, które kosztowały poprawkę:
- **Akty to bloki sekcji**, definiuje je `preset`. Instancja napisana ręcznie bez
  bloków renderuje sam nagłówek i CTA - oś aktów znika.
- **Dwa różne ustawienia paddingu o różnych typach.** `padding_top` jest typu
  `text` i wymaga stringa `"40"`; `padding-block-start` jest typu `range`
  i wymaga liczby `40`. Pomyłka psuje szablon.

CTA prowadzi na `shopify://pages/dnd-mystery-box` - tymczasowo, do czasu powstania
landingu sezonu. Forma `shopify://` jest obowiązkowa: adres względny nie dostaje
prefiksu rynku i klient z `/de-de/` ląduje na rynku amerykańskim.

**Cofnięcie:** tag `przed-long-night-bundle`.

### Nagłówek „Shop other:" na stronie bundli
`6cc81d0` · `templates/page.bundle.json`

Klon istniejącego nagłówka strony (`section_9DNaRd`), ta sama klasa
`title use-rosarivo`, preset `h2`, kolor `var(--color-foreground-heading)`.
Padding zmieniony ze 100/36 na 40/40, bo wzór stoi na górze strony.

**Cofnięcie:** tag `przed-shop-other`.

### Audyt spójności komunikacji - wysyłka, zwroty, cło
`fbc582d` `1f5569a` · `blocks/_product-details.liquid`, `templates/product*.json`, `templates/page.bundle.json`

Znalezione i naprawione sprzeczności między treścią na stronie a politykami:

| co | było | jest |
|---|---|---|
| próg darmowej wysyłki w `_product-details.liquid` | `$50` | `$60` |
| próg na karcie produktu | „**Global** free shipping over 60 $/€" | bez słowa „Global" |
| czasy wysyłki w FAQ strony bundli | „up to 10 business days" | per region: 5-8 UE, 10-14 USA |

Próg zweryfikowany w `deliveryProfiles`: 60 EUR / 60 USD, a w innych walutach
120 PLN, 53 GBP, 56 CHF, 90 AUD, 96 CAD. Słowo „Global" było nieprawdą.

**Ustalenia, które obowiązują w całej komunikacji:**
- produkcja: **5-7 dni roboczych** (nie 5-10)
- dostawa: osobno, per region - PL 2-4, UE 5-8, CH 8-10, USA 10-14, UK 10-15, AU 14-21, CA 21
- zwroty: **30 dni bez pytań**, obejmuje też produkty custom
- cło USA: **pokrywa RPG Guild**

### Polityki sklepu przepisane `[poza repo]`
Wklejone ręcznie w Shopify admin → Settings → Policies

Polityka wysyłki i zwrotów nie są w repozytorium - to ustawienia sklepu.
Konektor nie ma scope'a `write_legal_policies`, więc zmiana była ręczna.

Co się zmieniło: produkcja 5-10 → 5-7 dni; „Poczta Polska, do 10 dni" →
tabela per region; jeden przewoźnik → pełna lista (DHL, La Poste, Bpost,
PostNord, Posti, Hellenic Post, Canada Post, InPost, Poczta Polska); tracking
z `poczta-polska.pl` → `parcelsapp.com`; dopisany próg darmowej wysyłki;
usunięta sekcja „Import Tariffs & Customs Notice (USA)"; zwroty custom
i wyprzedażowych odblokowane, jedyny wyjątek to karty podarunkowe.

Źródło do ponownego wklejenia: `docs/polityki/*.html` w folderze projektu.

### Rząd USP w koszyku - mobile i desktop
`bac2a4d` `5d9df6e` `568bf9c` `eb3faae` `a225068` · `assets/base.css`, `templates/cart.json`

**Mobile:** cztery USP zawijały się do trzech rzędów (112px). Teraz jeden rząd
34px, przewijany palcem, ze `scroll-snap: x proximity` i automatycznym przesuwem
~21 px/s (skrypt w bloku `custom-liquid` w szablonie koszyka, pauzuje na dotknięcie,
respektuje `prefers-reduced-motion`).

**Desktop:** `display: grid` zamiast flexa - 4 równe kolumny od 1200px, 2 poniżej.
Próg 1200 jest dobrany **pod niemiecki**, nie pod angielski: najszerszy USP to
`30 Tage Rückgaberecht` (233px) wobec 205px w EN i FR. Przy progu 1024 niemiecki
się łamał.

**Nowe teksty:** Made in EU · Worldwide Shipping · 30 Days Returns · VAT incl.
Tłumaczenia DE i FR zarejestrowane przez `translationsRegister` `[poza repo]`.

> **PUŁAPKA, KTÓRA KOSZTOWAŁA CAŁY DEPLOY.** W `assets/base.css` linia ~12517
> otwiera `.swym-storefront-layout-notification-message {` i **nigdy jej nie
> zamyka** - od tej linii do końca pliku jest 16 `{` na 15 `}`. Wszystko dopisane
> na koniec pliku ląduje zagnieżdżone w tej regule i **nie działa**, mimo że plik
> poprawnie wjeżdża na CDN i widać go w źródle. Nowy CSS wstawiać **przed** tą
> linią. Numer linii dryfuje przy pullach - szukać po nazwie klasy.

**Cofnięcie:** tagi `przed-usp-slider-2`, `przed-usp-desktop`.

### Naprawa presetu blokującego push
`d861719` · `blocks/_product-details.liquid`

Push zwracał `Invalid preset "t:names.details": invalid block type "group":
undefined setting 'custom_width'`. Przyczyna: `blocks/group.liquid` definiuje
`custom_width_unit` i `custom_width_value`, ale nie samo `custom_width`.
Preset ustawiał je na trzech zagnieżdżonych blokach `group`.

Błąd był starszy niż zmiana, która go ujawniła - plik po prostu nie był
pushowany od czasu zmiany schematu bloku `group`.

### Hero „The Long Night"
`25418e9` `17e9402` `93d87db` · `sections/long-night-hero.liquid`

Sekcja hero z tekstem w ustawieniach zamiast wypalonego w grafice - trzy języki
to trzy zestawy tłumaczeń, a nie trzy komplety plików.

---

## Automatyzacja i środowisko `[poza repo]`

### Pull motywu przeniesiony z launchd do hooka sesji - 2026-09-18

Agent launchd `com.jan.rpg-guild.theme-pull` miał pullować motyw codziennie o 8:00.
**Nie zadziałał ani razu** od instalacji 16.09: `~/Documents` jest chronione przez
macOS TCC, agent launchd nie ma uprawnienia „Files and Folders" i padał z
`Operation not permitted` oraz kodem 126, zanim wykonał pierwszą linijkę.
W logu zero wpisów z godziny 08:0x.

Pull przeniesiony do hooka `~/.claude/hooks/rpg-guild-theme-freshness.sh`
(SessionStart), który przechodzi przez TCC jako proces potomny aplikacji.
Warunki: repo czyste **i** ostatni pull starszy niż 12h. Limit 120s.

Agent wyłączony, plist zarchiwizowany w `automation/wylaczone/` z opisem diagnozy.

**To jest ważne przy planowaniu czegokolwiek cyklicznego na tym Macu:**
launchd nie dosięgnie plików w `~/Documents` bez nadania Full Disk Access
dla `/bin/bash`.

---

## Znane, otwarte

1. **Czechy: próg darmowej wysyłki 740 CZK** (~30 EUR zamiast 60) i płatna
   stawka obowiązująca do 1450 CZK - zakres 740-1450 CZK łapie obie stawki.
   Do poprawy w ustawieniach wysyłki Shopify.
2. **Cło USA - DDP do potwierdzenia u przewoźnika.** Polityka obiecuje, że
   RPG Guild pokrywa cło i handling. Jeśli paczki nie jadą DDP, klient dostanie
   rachunek mimo tego zapisu.
3. **Autoplay USP w koszyku** - nigdy nie sprawdzony na fizycznym telefonie.
   Nie da się tego zweryfikować z panelu przeglądarki, bo `requestAnimationFrame`
   nie dostaje klatek w ukrytej karcie.
4. **Landing sezonu nie istnieje** - CTA sekcji The Long Night celuje tymczasowo
   w Mystery Box.
5. **Wariant poziomy nowego zdjęcia** (`Custom_Production_2026_landscape.webp`)
   jest podstawiony w czterech szablonach terenów, których nie używa żaden
   produkt. Dziś to martwy kod.

---

## Jak działa ten dziennik

**Repozytorium:** https://github.com/JanoMinesotaa/rpg-guild-theme
**Ten plik na surowo:** https://raw.githubusercontent.com/JanoMinesotaa/rpg-guild-theme/main/rpg_guild_changelog.md

Plik jest publiczny, więc można go wkleić do dowolnego czatu jako link - nie
wymaga logowania ani konta na GitHubie.

**Codzienny mail o 8:00** - workflow `.github/workflows/dziennik-zmian.yml`
zbiera commity z poprzedniego dnia kalendarzowego i wysyła je mailem.
Gdy zmian nie było, mail nie idzie w ogóle.

GitHub Actions zna tylko UTC, a 8:00 w Polsce to 06:00 UTC latem i 07:00 zimą.
Dlatego workflow odpala się dwa razy, a wysyłka jest bramkowana sprawdzeniem
lokalnej godziny w strefie `Europe/Warsaw` - mail wychodzi raz dziennie,
o 8:00 czasu polskiego, przez cały rok.

Wysyłka idzie przez `smtplib` w `.github/scripts/dziennik_maila.py`, bez
zewnętrznych akcji z marketplace'u - w publicznym repo cudza akcja miałaby
dostęp do sekretów skrzynki.

**Sekrety repo, które muszą być ustawione:** `MAIL_SERVER`, `MAIL_PORT`,
`MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_TO`, opcjonalnie `MAIL_CC`.

**Test bez czekania do rana:** zakładka Actions → „Dzienny raport zmian" →
Run workflow. Ręczne uruchomienie omija bramkę godzinową.

### Ograniczenie, o którym trzeba wiedzieć

Mail czyta **wyłącznie `git log`**. Zmiana zrobiona przez Admin API, MCP albo
klikiem w panelu Shopify - polityki sklepu, tłumaczenia, pliki, ustawienia
wysyłki - nie zostawia commita, więc sama z siebie do maila nie trafi.

Dlatego obowiązuje zasada: **każda taka zmiana dostaje wpis w tym pliku,
oznaczony `[poza repo]`, i jest commitowana.** Commit z dopiskiem jest tym
śladem, który wpada do porannego maila.

Jeśli w dzienniku widzisz lukę - zmianę na sklepie, której tu nie ma - to znaczy,
że zasada została złamana, a nie że automat zawiódł.
