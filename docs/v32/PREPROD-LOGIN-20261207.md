# PRE-PROD — wejście do gry i reset admin1, 7 grudnia 2026

Rozliczenie admin2 i admin3 **zakończono, zapisano i niezależnie potwierdzono odczytem** 7 grudnia o 11:39:42 czasu Warszawy. Jedyny CAS admin2: 764→765; admin3: 597→598. Oba pełne wyniki zachowały UID, generacje i początki wysp; zegar admin3 nadal 1× / rewizja 12. Konto admin1 nie było objęte tymi zapisami.

Pierwotne kontrolery oznaczyły readback jako wymagający przeglądu po poprawnym PUT200. Wzorzec bajtów pomijał serwerowe usunięcie pola `charityReward:null`; po uwzględnieniu dokładnie tej istniejącej normalizacji świeże GET potwierdziły identyczność całych payloadów i rewizji obu kont. Nie ponawiano żadnego PUT. Oryginalne wyniki błędnych kontroli pozostają zachowane; odrębne kontynuacyjne potwierdzenie ma SHA-256 `ec5f4ddfa300fd62931e91e3d3cc15eeac3ad6530615e9194e2221177f7000b9`. Poniższe PENDING opisuje wcześniejszy etap operacji.


Użytkownik zgłosił błąd „Nie udało się wczytać gry” po rozliczaniu nieobecności na wszystkich kontach, a następnie zlecił: „zresetuj dla admin1 daj od początku, i w tle licz pozostałe”.

Authentication i API wszystkich trzech kont przeszły odczytową kontrolę. Pełne próby logowania przez rzeczywisty formularz osiągnęły gotową grę bez błędów JS: admin1 po 562,371 s, admin2 po 336,813 s. To diagnostyka przy współdzielonym CPU, bez zapisów wysp; nie jest odbiorem wydajności ani odtworzeniem zgłaszanego komunikatu błędu. Wielodniowa nieobecność nadal powoduje długi start.

## Jawnie zlecona operacja admin1

7 grudnia o 10:37:45 czasu Warszawy wykonano pojedynczy restart wyspy admin1 przez istniejące API gracza i CAS 647 → 648. Użyto kanonicznych `createState`, `Commerce.preserveAccountProgress` oraz serializacji archipelagu. Prywatną kopię poprzedniego zapisu zachowano przed operacją; login, hasło, UID, generacja 2 i uprawnienia konta pozostały. Nowa wyspa: Ratusz 1, 18 mieszkańców, brak przydziałów, etap intro i zatrzymany czas wprowadzenia. To autoryzowany reset, więc poprzedni postęp i początek tej wyspy nie są opisywane jako zachowane.

Następne rzeczywiste wejście przez formularz potwierdziło gotową nową wyspę po około 5 s i zero błędów JS. Późniejszy odczyt wykazał już etap name / rewizję 649; weryfikacja przeglądarkowa blokowała zapisy. Źródła tej późniejszej zmiany nie potwierdzono; wykonano tylko jeden zlecony reset.

## Pozostałe konta

Admin2 i admin3 nie zostały zresetowane. Niezależny odczyt po resecie admin1 potwierdził identyczne bajty obu wysp, generacje, rewizje i początki. Zegar admin3 nadal 1× / rewizja 12. Użytkownik zlecił pełne rozliczenie ich nieobecności w tle; uruchomiono je 7 grudnia o 10:44:46 czasu Warszawy dla obu kont. Potwierdzono aktywny Worker pełnej nieobecności: admin2 około 238,98 h, admin3 około 380,29 h; zapis wyniku jest jeszcze PENDING. To jawnie zlecona operacja na danych, odrębna od testów QA. Operacja ma zachować pełny model i historię, sprawdzać rewizję przed jednym zapisem CAS oraz przerwać w przypadku równoległego postępu gracza.

## Granice tego wyniku

Nie zmieniono aplikacji ani wersji i nie wykonano nowego wdrożenia. PRE-PROD nadal serwuje PUB `62d5d0bc239e7c5c92e7c85f0ee2c0367a170c98` / 0.15.4.1 / cache25. Poprzedni QUALITY HOLD, nieudany standardowy GCP i bramka 30 s dla długiej nieobecności pozostają niezmienione. Reset i osobne operacyjne rozliczenie w tle nie są naprawą wydajności kodu ani dowodem zielonego nowego wydania. PROD i DNS pozostają bez działań.

[Metadane i odciski prywatnych dowodów](PREPROD-LOGIN-20261207.json). Surowe zapisy, tokeny i kopie bezpieczeństwa nie trafiają do repozytorium.
