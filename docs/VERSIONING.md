# Wersja gry HARBORLIGHT

## DEV i PRE-PROD 0.15.4.1 / cache25 — opublikowane; PRE-PROD QUALITY HOLD

Przywrócono opcjonalny Samouczek (25 lekcji) w Pomocy i Zasadach wyspy, z zachowaniem postępu, kursora i nagród. Przegląd od początku nie resetuje gry. Kod i artefakty: `3c7011d278019bb6c04a06469057dfdbedce7a7a`; aktualnie serwowana publikacja: `62d5d0bc239e7c5c92e7c85f0ee2c0367a170c98`.

Własny [CI 46687316886](https://github.com/ksobczak321-oss/gra/actions/runs/46687316886) **SUCCESS (42 min 52 s)**: 2016 Node, 173 Python i 84 programy Chromium. [Pages 46687316849](https://github.com/ksobczak321-oss/gra/actions/runs/46687316849) **SUCCESS (58 s)**; 468 publicznych plików i oba XLSX zweryfikowano przez normalny TLS. Tag `dev-0.15.4.1-20261201` zdalnie potwierdzono na tym samym PUB.

Hosting PRE-PROD opublikował nowy pakiet; wszystkie 469 publicznych plików są identyczne z committed package PUB 62d5. Standardowy [GCP 46696457419 / próba 1](https://github.com/ksobczak321-oss/gra/actions/runs/46696457419/attempts/1) **FAILURE (7 min 29 s)**: wyspa admin1 nie osiągnęła gotowości przed wymaganym limitem 30 s. Pełny odbiór ma **QUALITY HOLD**; osobnego testu admin3 nie uruchomiono po pierwszej awarii. Nie powstały udane artefakty frontend/receipt ani nowy zaakceptowany tag PRE-PROD.

Oddzielna odczytowa diagnostyka rzeczywistego hostingu ukończyła start admin1 po **3 min 19 s** i potwierdziła kolejne 10 s responsywności oraz eksporty opcjonalnego kursu (enabled=true, blocking=false). Zapis wyspy pozostał identyczny; bez zmiany zegara lub obejścia TLS. Panelu Pomocy nie otwarto z powodu istniejącego modalu, bez kliknięć. Jest to osobny wynik funkcjonalny; oryginalna bramka 30 s pozostaje **FAIL**.

Rzeczywisty audyt przed/po potwierdził identyczne bajty wszystkich trzech profili, UID, generacje i początki wysp oraz tempo i rewizję zegara admin3. Ostatnie w pełni odebrane wydanie historyczne pozostaje 0.15.4.0 / cache24 / PUB 7f87; jego dowody nie oznaczają odbioru nowej publikacji. [Zakres](v32/RESTORE-PRACTICAL-TUTORIAL-20261201.md) · [Dowody](v32/RESTORE-PRACTICAL-TUTORIAL-20261201.json). 528 kart / 208 przypadków; stare 527 obiektów kart i wszystkie 208 definicji oraz wyników zachowane, ręczne **NOT RUN**. Bez resetu, zapisów świata lub zegara przez QA, zmian haseł, PROD lub DNS.

## DEV i PRE-PROD 0.15.4.0 / cache24 — odebrane automatycznie

Kod i kanoniczne artefakty: `34dac392fe569c71cee9b913c38ef9c47667ac3e`; odebrana publikacja: `7f87e9392211a2e853dd2db744fb04a53fe549ee`. Własny [CI 45042424655](https://github.com/ksobczak321-oss/gra/actions/runs/45042424655) **SUCCESS 35 min 11 s**: 2016 Node, 173 Python i 84 programy Chromium. [Pages 45042424738](https://github.com/ksobczak321-oss/gra/actions/runs/45042424738) ma osobny SUCCESS; 468 plików oraz oba XLSX sprawdzono przez normalny TLS. Standardowy [PRE-PROD 45045856773/próba 1](https://github.com/ksobczak321-oss/gra/actions/runs/45045856773/attempts/1) ma **SUCCESS 8 min 55 s**.

Admin3 wystartował w 89.368 s. Po gotowości przez co najmniej 10 s zachował gotowy ekran; maksymalna przerwa 239.1 ms. Wszystkie trzy profile zachowały identyczne bajty, UID, generacje i początki wysp; zegar admin3 zachowany. Oryginalne ZIP-y, cztery warunki receipt, obraz API, dokładny TAR i wszystkie 469 plików PRE-PROD mają niezależny PASS. Tagi `dev-0.15.4.0-20261122` i `preprod-0.15.4.0-20261122` są zdalnie potwierdzone na tej samej publikacji.

[Zakres i zachowana historia](v32/GO-PACKET-20261122.md) · [Dowody](v32/PACKET-20261122-EVIDENCE.json). 527 kart / 207 ręcznych przypadków; wszystkie ręczne wyniki **NOT RUN**. Zachowano poprzednie 519 kart, 195 definicji oraz ich historię. Końcowe metadane nie zmieniają gry, eksportów lub tagów. QA i wdrożenie nie resetowały ani nie zapisywały świata lub zegara. Bez zmian haseł, PROD i DNS.

## DEV i PRE-PROD 0.15.3.1 / cache23 — odebrane automatycznie

Kod i kanoniczne artefakty: `ace6fb06bb20a65b20a363722cdf35a0799fb1c4`; odebrana publikacja: `1e21ff1340c7327db9d63a42934547f14548294e`. Własny [CI44943513346](https://github.com/ksobczak321-oss/gra/actions/runs/44943513346) **SUCCESS 34 min 44 s**: 1896 Node, 173 Python i 79 programów Chromium. [Pages44943513266](https://github.com/ksobczak321-oss/gra/actions/runs/44943513266) ma osobny SUCCESS 0 min 26 s; normalny TLS potwierdził 466 plików treści i osobno oba XLSX. Standardowy [PRE-PROD44946821720/próba1](https://github.com/ksobczak321-oss/gra/actions/runs/44946821720/attempts/1) ma **SUCCESS 8 min 04 s**.

Rzeczywisty admin3 wystartował w 30.738 s; po gotowości przez 10 s zachował gotowy ekran, 89 heartbeatów i maksymalną przerwę 336.6 ms. Zapisy testowych przeglądarek były blokowane. Wszystkie trzy profile zachowały identyczne bajty, UID, generacje i początki wysp. Zegar admin3 pozostał zachowany. QA i wdrożenie nie zapisywały ani nie resetowały świata lub zegara. Jawnie potwierdzony restart właściciela admin1 z poprzedniego wydania pozostaje wyłącznie tamtym historycznym zdarzeniem. Oryginalne dwa ZIP-y, cztery warunki receipt, obraz API, dokładny TAR i wszystkie 467 plików PRE-PROD mają niezależny PASS. Tagi `dev-0.15.3.1-20261121` i `preprod-0.15.3.1-20261121` są zdalnie potwierdzone na tej samej publikacji.

[Zakres i historia](v32/GO-ADVISOR-TASKS.md) · [Dowody](v32/ADVISOR-TASKS-EVIDENCE.json). 519 kart / 195 ręcznych przypadków; wszystkie **NOT RUN**. Końcowe metadane nie zmieniają aplikacji, kanonicznych eksportów lub tagów. Bez resetu, zmian haseł, PROD lub DNS. Poniżej zachowano wcześniejsze wydania oraz ich odrębne dowody.

## DEV i PRE-PROD 0.15.3.0 / cache22 — odebrane automatycznie

Kod aplikacji i kanonicznych eksportów: `f6572ee7500b42f56d1575de2e173d1bd635216c`; odebrana publikacja: `fc95a1aadf36a115538ed0b846f9ce48fbba651b`. Własny [CI44926983827](https://github.com/ksobczak321-oss/gra/actions/runs/44926983827) ma **SUCCESS 29 min 15 s**: 1831 Node, 173 Python i 76 programów Chromium. Bieżące [Pages44926983937](https://github.com/ksobczak321-oss/gra/actions/runs/44926983937) ma osobny SUCCESS; wcześniejsze nieudane Pages oraz nieudane i automatycznie anulowane CI pozostają historią. Standardowy [PRE-PROD44929856572/próba1](https://github.com/ksobczak321-oss/gra/actions/runs/44929856572/attempts/1) ma **SUCCESS 8 min 08 s**.

Rzeczywisty admin3 wystartował w **24,843 s**, a przez kolejne 10 s zwykłej gry zachował gotowy ekran i maksymalną przerwę 422.9000000000233 ms. Zapisy testowej przeglądarki były blokowane. UID kont i generacje 2 zachowano. Profile admin2 i admin3 pozostały identyczne bajtowo, z tymi samymi początkami i rewizjami 475/597 oraz niezmienionym zegarem admin3. Użytkownik jawnie potwierdził rozpoczęcie od nowa na admin1 podczas audytu: rewizja 332→379, populacja 12→18 i nowy początek wyspy. Tego postępu i początku nie opisujemy jako zachowanych; QA oraz wdrożenie nie zapisywały świata ani nie resetowały kont. Oba oryginalne ZIP-y, cztery warunki receipt, obraz API, dokładny TAR i wszystkie 462 publiczne pliki mają niezależny PASS. Oba XLSX sprawdzono osobno na Pages. Niezmienne tagi `dev-0.15.3.0-20261121` i `preprod-0.15.3.0-20261121` są zdalnie potwierdzone na tej samej publikacji.

[Zakres i zachowana historia](v32/GO-ADVISOR-GUIDANCE.md) · [Dowody](v32/ADVISOR-GUIDANCE-EVIDENCE.json). Ręczny odbiór wszystkich 187 przypadków: **NOT RUN**. Końcowe metadane nie zmieniają aplikacji, arkuszy ani tagów; bez resetu przez QA lub wdrożenie, zmiany haseł, PROD lub DNS. Potwierdzony restart właściciela admin1 opisano osobno. QA nie zapisywał przeliczonej wyspy. Poniżej zachowano poprzednie wydania w ich historycznym zakresie.

## DEV 0.15.1.0 — doradca i redakcja, odebrany

DEV 0.15.1.0 obejmuje doradcę, trzy kroki pierwszego wprowadzenia i pięć fioletowych zakładek ABC. Bieżące źródło aplikacji to `abacd3fffc7fe033fca6c3a1e9003bb688aa4afa`; HTML i źródło pełnego mastera pozostają76a663d; arkusz redakcyjny ma aktualny odciskCSS. Moduły używają cache15, a CSS rewizji layout2. Własne CI44164876130 i Pages44164876499 SUCCESS; odebrane źródło `4dcc34ec3b462992330f88a22062070fcc0f7092`, tag `dev-0.15.1.0-20261117` potwierdzony zdalnie. Schemat9 i ruleset32 są zachowane; zakres wyłącznie DEV. [Dowody](v32/KINGDOM-ADVISOR-EVIDENCE.json).


Bieżące odebrane DEV i PRE-PROD: **0.14.0.0 / v31**, źródło `7e81a1a436770f57fd8abf390b6af8022e3300f6`, cache `frontend-v31-2`. WłasneCI41906515746 iPages41906515747 SUCCESS; standardowyPRE-PROD41909268052/próba1 SUCCESS. Oba tagi `dev-0.14.0.0-20261104` i `preprod-0.14.0.0-20261104` są opublikowane i zdalnie potwierdzone na tym źródle. [Odbiór](DEV-0.14.0.0-VALIDATION.md) · [Promocja](PREPROD-V31-PROMOTION.md). Schemat świata9 i archipelagu2 pozostały zgodne. Pierwsze wydanie Google Play nadal1.0.0.0.

Poprzedni odebrany DEV: **0.13.1.0 / v30**, źródło `13c55a4e4853edf44c185747c1c626ac42c221fc`; własne CI i Pages SUCCESS. PRE-PROD **0.13.1.0** jest odebrany dla źródła `68e9bcd6adf22ab98f963688726a71d4d8a66c6b`; własneCI41671140612 i deploy41673824262/próba1 SUCCESS. Tag`preprod-0.13.1.0-20261103` opublikowany i potwierdzony zdalnie; [dowody](PREPROD-V30-PROMOTION.md). Numer aplikacji jest odrębny od schematu9 i archipelagu2. Pierwsze wydanie Google Play nadal1.0.0.0.

## Proponowana polityka czterech segmentów

Interpretacja „mniejsze zmiany podnoszą dalsze miejsce, większe wcześniejsze” wymaga jednoznacznego zapisu. Proponujemy `A.B.C.D`:

| Segment | Zastosowanie | Przykład po 0.9.1.1 |
|---|---|---|
| D | Poprawka błędu i drobne dostosowanie interfejsu | 0.9.1.2 |
| C | Mała funkcja lub spójny pakiet zmian; D wraca do 0 | 0.9.2.0 |
| B | Większe rozszerzenie zasad/trybu gry; C i D wracają do 0 | 0.10.0.0 |
| A | Główne wydanie; pierwsze sklepowe ustalone przez użytkownika | 1.0.0.0 |

To propozycja interpretacji kolejnych podbić; pierwotne **0.9.1.1** i docelowe **1.0.0.0** są wskazaniami użytkownika. Opracowanie dokumentów ligi lub planszówki nie oznacza wdrożenia tych funkcji ani osobnego podbijania wersji. Jeden zatwierdzony pakiet zmian ma jeden numer; kolejne poprawki w trakcie jego przygotowania nie zmieniają numeru same z siebie.


## Odebrany pakiet0.11.0.0

Pakiet podniósł segmentB:0.10.2.0 →0.11.0.0, z wyzerowaniemC/D. Większe rozszerzenie obejmuje mieszkalnictwo i misje Latarni8/5/3; opisy, nauka i poprawki checkera należą do tego samego wydania. Wewnętrznev27 i cache `frontend-v27` nie zastępują numeru produktu ani pełnego SHA.

**DEV i PRE-PROD 0.11.0.0 odebrane — 2 listopada 2026, Europe/Warsaw.** Źródło [`c7c39742594599c54ee8b074b5c313efd88af4cb`](https://github.com/ksobczak321-oss/gra/commit/c7c39742594599c54ee8b074b5c313efd88af4cb): [CI 41361938909](https://github.com/ksobczak321-oss/gra/actions/runs/41361938909) **SUCCESS, 10 min 9 s**, [Pages 41361938868](https://github.com/ksobczak321-oss/gra/actions/runs/41361938868) **SUCCESS, 21 s**, [bridge 41362763426](https://github.com/ksobczak321-oss/gra/actions/runs/41362763426) **SUCCESS, 16 s**, [PRE-PROD 41362782175, próba 1](https://github.com/ksobczak321-oss/gra/actions/runs/41362782175) **SUCCESS, 2 min 17 s**. Pełne źródło wdrożenia potwierdzono.

Nieprzesuwane tagi [`dev-0.11.0.0-20261102`](https://github.com/ksobczak321-oss/gra/tree/dev-0.11.0.0-20261102) i [`preprod-0.11.0.0-20261102`](https://github.com/ksobczak321-oss/gra/tree/preprod-0.11.0.0-20261102) są **opublikowane i potwierdzone zdalnie**; oba wskazują dokładnie `c7c39742594599c54ee8b074b5c313efd88af4cb`.

Akceptacja opisów oraz bazowy lokalny odbiór pochodzą z1 listopada. Operacyjne CI/Pages, promocja i tagi należą do **2 listopada2026 Europe/Warsaw**. Nie zmieniono PROD ani nie opublikowano aplikacji w sklepie. [Wymagania](FRONTEND-V27-REQUIREMENTS.md), [walidacja](DEV-0.11.0.0-VALIDATION.md) i [historia awarii](PREPROD-V27-INCIDENT-20261102.md) rozdzielają te zdarzenia.

## Android, Apple i dowody wydania

W grze można wyświetlać cztery segmenty. Android `versionName` może zachować tę etykietę, a `versionCode` musi być osobnym, stale rosnącym licznikiem. Nie porównujemy numerów jako tekstu i nie sklejamy dowolnie segmentów w licznik.

Apple `CFBundleShortVersionString` używa trzech segmentów, dlatego dla widocznego 0.9.1.1 marketingowy numer iOS ma postać 0.9.1, a `CFBundleVersion` jest osobnym numerem kompilacji. Nie przypisujemy automatycznie czwartego segmentu do licznika buildów: licznik musi nadal rosnąć również przy zmianie większej wersji. Widoczne 1.0.0.0 odpowiada marketingowemu iOS 1.0.0 oraz właściwemu kolejnemu buildowi. Pakiety sklepowe nie są jeszcze budowane ani publikowane w tym zadaniu.

Dokładny commit, CI, środowisko, manifest i artefakty zapisujemy osobno w [rejestrze środowisk](ENVIRONMENT-STATUS.md). Widoczny numer 0.9.1.1 nie jest dowodem, że właśnie ta paczka została już promowana na PRE-PROD lub PROD.
