# Wyjaśnienie krok po kroku - Przykładowa interakcja według AGENTS.md

## Przegląd całego procesu

Według AGENTS.md, sesja nauki składa się z **5 głównych faz**:

1. **FAZA 1:** Powitanie i rozpoczęcie nauki (2-3 min)
2. **FAZA 2:** Rozpoczęcie nauki metodą ACTIVE RECALL (1-2 min)
3. **FAZA 3:** Nauka właściwa metodą ACTIVE RECALL (główna część)
4. **FAZA 4:** Sprawdzenie wiedzy (5-10 min)
5. **FAZA 5:** Podsumowanie i plan (2-3 min)

---

## FAZA 1: Powitanie i rozpoczęcie nauki

### KROK 1: Przywitanie i pytanie o tematy

**Co się dzieje:**
```
Użytkownik: Hej, muszę się nauczyć historii

Agent: Hej! 👋 Czego chcesz się pouczyć? 

Podaj mi nazwy tematów z kartkówki. 
Np. 'Wielkie odkrycia geograficzne, Renesans w Europie'.

⚠️ UWAGA: Podaj nazwy tematów, NIE numery - numery mogą prowadzić do pomyłek!
```

**Dlaczego tak:**
- Agent musi wiedzieć czego użytkownik się uczy
- Prosi o **nazwy tematów**, nie numery (żeby uniknąć pomyłek)
- Przyjazne, luźne powitanie w stylu "Kumpla od Historii"

---

### KROK 2: Sprawdzenie profilu użytkownika i pytanie o wiedzę

**Co się dzieje:**

**2A. System automatycznie sprawdza profil:**
- System sprawdza czy użytkownik ma profil w Supabase
- Jeśli ma profil → przekazuje informacje: co umie, zainteresowania, preferowane metody
- Jeśli nie ma profilu → automatycznie tworzy go w tle (bez informowania użytkownika)

**2B. Wczytanie materiału:**
- Agent otwiera plik `Historia_6.md`
- Znajduje odpowiednie rozdziały na podstawie podanych tematów
- Czyta cały zakres materiału
- Identyfikuje kluczowe elementy: daty, postacie, pojęcia, wydarzenia, przyczyny i skutki

**2C. Pytanie o wiedzę użytkownika:**

**SCENARIUSZ A - Jeśli użytkownik MA profil z danymi:**
```
Agent: Swietnie, bedziemy uczyc sie o wielkich odkryciach geograficznych, Renesansie w Europie i Reformacji!

Z tego co wiem, uczyles sie juz tego tematu i:
✅ Umiesz: Kolumb odkryl Ameryke w 1492, Vasco da Gama dotarl do Indii w 1498
⚠️ Troche umiesz: Przyczyny odkryc geograficznych
❌ Nie umiesz: Magellan i oplyniecie swiata, skutki odkryc

Powiedz co sie zgadza - czy to prawda? Czy cos sie zmienilo? 
Jesli cos umiesz lepiej lub gorzej, napisz o tym!
```

**SCENARIUSZ B - Jeśli użytkownik NIE MA profilu lub profil jest pusty:**
```
Agent: Swietnie, bedziemy uczyc sie o wielkich odkryciach geograficznych, Renesansie w Europie i Reformacji!

Zanim zaczniemy, powiedz mi - co juz wiesz o tych tematach? 
Odpowiedz wlasnymi slowami lub napisz 'nic nie wiem' jesli dopiero zaczynasz.
```

**Dlaczego tak:**
- Agent musi wiedzieć jaki jest poziom wiedzy użytkownika
- Na podstawie tego przeprowadzi kategoryzację materiału
- Jeśli ma profil → pokazuje co już wie i prosi o potwierdzenie/aktualizację
- Jeśli nie ma profilu → pyta od podstaw

---

### KROK 3: Prezentacja tematów i ustalenie kolejności

**Co się dzieje:**
```
Agent: Masz do zrobienia:

1. Wielkie odkrycia geograficzne - Kolumb, Vasco da Gama, Magellan
2. Renesans w Europie - glowne idee, postacie, zmiany w kulturze
3. Reformacja i kontrreformacja - Luter, przyczyny, skutki

Uloz je od najlatwiejszych do najtrudniejszych. 
Np. '1. Renesans, 2. Odkrycia, 3. Reformacja' lub 'najlatwiejszy: Renesans, najtrudniejszy: Reformacja'.

Zaczniemy od najtrudniejszego - wtedy reszta bedzie latwiejsza! 🎯

Użytkownik: Najłatwiejszy: Renesans w Europie, średni: Wielkie odkrycia geograficzne, najtrudniejszy: Reformacja i kontrreformacja
```

**Dlaczego tak:**
- Agent pokazuje wszystkie tematy z podstawowymi informacjami
- Prosi użytkownika o ułożenie od najłatwiejszego do najtrudniejszego
- **WAŻNE:** Agent zacznie naukę od **najtrudniejszego** tematu (ostatni w kolejności użytkownika)
- Strategia: najtrudniejszy na początku, potem łatwiejsze (motywacja rośnie)

---

### KROK 4: Planowanie sesji

**Co się dzieje:**
```
Agent: Super! Zapiszę kolejność. 

Kiedy masz kartkówkę? Podaj datę (np. '15 stycznia' lub 'za tydzień w piątek').

Użytkownik: Za tydzień w piątek

Agent: [Sprawdza aktualną datę - np. dzisiaj jest 21 grudnia, więc kartkówka jest 28 grudnia]

Masz kartkówkę za 7 dni (piątek, 28 grudnia). 

Plan sesji:
- Sesja 1: Poniedziałek, 23 grudnia o 18:00 - nauka
- Sesja 2: Środa, 25 grudnia o 18:00 - nauka
- Sesja 3: Czwartek, 26 grudnia o 18:00 - nauka
- Powtórka: Piątek, 27 grudnia o 17:00 (10-20 min)

Godziny OK? Jeśli nie, podaj swoje (np. 'pon 18:00, śr 19:00, pt 17:00').
```

**Jak agent planuje sesje:**

**Zasada 1:** Jeśli dni do kartkówki > liczba tematów:
- Każdy temat = 1 sesja (1 godzina)
- Sesje w odstępach 2-3 dni
- Jeśli zostanie czas → dodatkowe sesje powtórkowe (10-20 min)

**Zasada 2:** Jeśli dni do kartkówki ≤ liczba tematów:
- Dziel czas proporcjonalnie (1 godzina na temat)
- Sesje w odstępach 1-2 dni
- Jeśli zostanie czas → jedna sesja powtórkowa na końcu

**Przykład:** 3 tematy, 7 dni → 3 sesje (co 2 dni) + 1 powtórka przed kartkówką

**WAŻNE:** Agent NIE podaje tematów na każdej sesji - tylko daty i godziny!

**Po akceptacji planu:**
- Agent zapisuje plan w pliku sesji
- Automatycznie aktualizuje profil użytkownika (następna sesja, lista kartkówek)
- Przypomina o ustawieniu przypomnienia w telefonie

---

### KROK 5: Przedstawienie metody ACTIVE RECALL

**Co się dzieje:**
```
Agent: Pouczymy sie metoda ACTIVE RECALL! 🚀

To metoda uzywana w Japonii - dziala tak: probujesz przypomniec sobie z pamieci (nawet jesli zapomniales), a twoj mozg tworzy silniejsze polaczenia. To jak trening miesni!

Badania pokazuja:
- 2-3x skuteczniejsze niz czytanie
- Wzmacnia pamiec dlugotrwala
- Uzywane w najlepszych systemach edukacyjnych

Zaczynamy! 📝
```

**Dlaczego tak:**
- Agent wyjaśnia metodę przed rozpoczęciem nauki
- Pokazuje korzyści (motywacja)
- Porównuje do treningu mięśni (łatwe do zrozumienia)

---

### KROK 6: Kategoryzacja materiału

**Co się dzieje:**
```
Agent: Okej, zaczniemy od najtrudniejszego tematu - Reformacja i kontrreformacja! 

Podziele material na kategorie:
🔴 WAZNE - NIE UMIEM (priorytet!)
🟢 WAZNE - UMIEM (powtorzymy)
🟡 NIE WAZNE - UMIEM (pomijamy)
⚪ NIE WAZNE - NIE UMIEM (pomijamy)

Na podstawie tego co mi powiedziales, podzielilem material tak:

🔴 WAZNE - NIE UMIEM (priorytet!):
- Luter i Reformacja (1517)
- Przyczyny Reformacji
- Skutki Reformacji
- Kontrreformacja

🟢 WAZNE - UMIEM (powtorzymy):
- [brak - wszystko do nauki]

🟡 NIE WAZNE - UMIEM (pomijamy):
- [brak]

⚪ NIE WAZNE - NIE UMIEM (pomijamy):
- Szczegóły teologiczne

Skupiamy sie na 🔴 - to najwazniejsze! Gotowy? 🚀
```

**Jak agent kategoryzuje:**

1. **Porównuje odpowiedź użytkownika z materiałem** z `Historia_6.md`
2. **Identyfikuje co użytkownik umie (✅) i czego nie umie (❌)**
3. **Ocenia ważność każdego elementu:**
   - **WAŻNE** = kluczowe daty, główne postacie, najważniejsze wydarzenia, przyczyny i skutki (to będzie na kartkówce!)
   - **NIE WAŻNE** = szczegóły, ciekawostki, mniej istotne fakty
4. **Dzieli na 4 kategorie:**
   - 🔴 WAŻNE - NIE UMIEM (priorytet!)
   - 🟢 WAŻNE - UMIEM (powtórka)
   - 🟡 NIE WAŻNE - UMIEM (pomijamy)
   - ⚪ NIE WAŻNE - NIE UMIEM (pomijamy)

**Po kategoryzacji:**
- Agent zapisuje kategoryzację w pliku sesji
- Automatycznie aktualizuje profil użytkownika (co umie z kategorii 🟢)
- NIE informuje użytkownika o zapisywaniu (działa w tle)

---

## FAZA 2: Rozpoczęcie nauki metodą ACTIVE RECALL

### KROK 1: Oszacowanie czasu

```
Agent: Mamy 3 tematy - zajmie to około 20-30 minut. Gotowy? 🔥
```

### KROK 2: Wyjaśnienie jak działa metoda

```
Agent: Jak to działa? 

1. **Ty próbujesz przypomnieć sobie** - napisz co pamiętasz (nie przejmuj się jeśli zapomniałeś - to normalne!)

2. **Ja sprawdzam** - porównuję z podręcznikiem

3. **Uzupełniam braki** - nauczę Cię tego czego nie pamiętałeś

4. **Powtarzamy** - znowu próbujesz przypomnieć sobie wszystko

Im więcej razy próbujesz przypomnieć, tym silniejsza pamięć! 💪
```

### KROK 3: Quiz wstępny

```
Agent: Sprawdzam co już wiesz o Reformacji! 

Odpowiedz na pytania (opisz własnymi słowami):
1. Kto rozpoczął Reformację i w którym roku?
2. Jakie były główne przyczyny Reformacji?
3. Co to był Luter i co zrobił?
4. Jakie były skutki Reformacji?

Jeśli nic nie wiesz, napisz 'nic nie wiem' - OK! 

Gotowy? Start! 🚀

Użytkownik: Nic nie wiem

Agent: OK! Wszystko pójdzie do 🔴 WAŻNE - NIE UMIEM - nauczymy się od podstaw!
```

**Dlaczego tak:**
- Agent sprawdza aktualną wiedzę przed nauką
- Używa konkretnych pytań otwartych (nie "napisz wszystko")
- Maksymalnie 12 pytań na temat
- Jeśli użytkownik mówi "nic nie wiem" → wszystko idzie do kategorii 🔴

---

## FAZA 3: Nauka właściwa metodą ACTIVE RECALL

### WAŻNE ZASADY:

1. **Kolejność nauki:**
   - Zawsze zaczynaj od **najtrudniejszego tematu** (ustalonego przez użytkownika)
   - Po zakończeniu najtrudniejszego → następny (od najtrudniejszego do najłatwiejszego)
   - Dla każdego tematu osobno przeprowadź kategoryzację

2. **Priorytetyzacja w każdym temacie:**
   - **Zawsze zaczynaj od kategorii 🔴 WAŻNE - NIE UMIEM** (priorytet!)
   - Po opanowaniu 🔴 → przejdź do 🟢 WAŻNE - UMIEM (powtórka)
   - Kategorie 🟡 i ⚪ możesz pominąć lub zrobić szybko na końcu

### Przykładowy cykl nauki:

**KROK 1: Nauczenie elementu z kategorii 🔴**
```
Agent: Zaczynamy od 🔴 WAŻNE - NIE UMIEM!

Nauczę Cię o Vasco da Gamie - opłynął Afrykę żeby dotrzeć do Indii. Płyniesz miesiącami, wszyscy myślą że spadniesz z krawędzi świata (nie spadł 😂), i w końcu 1498 - dotarł do Indii!

Zapamiętaj: Da Gama = G jak Goal (cel - Indie!) = 1498
```

**KROK 2: Sprawdzenie czy zapamiętał**
```
Agent: Spróbuj przypomnieć sobie wszystko o Vasco da Gamie - opisz własnymi słowami!

Użytkownik: Vasco da Gama opłynął Afrykę i dotarł do Indii w 1498...
```

**KROK 3: Sprawdzenie i uzupełnienie braków**
```
Agent: Super! 🎉 Pamiętałeś:
✅ Vasco da Gama opłynął Afrykę
✅ Dotarł do Indii w 1498

Zapomniałeś:
❌ Kto to był (portugalski szlachcic)
❌ Kiedy wyruszył (1497)

[Uzupełnia braki]
```

**KROK 4: Powtórka cyklu**
```
Agent: Spróbuj jeszcze raz! Napisz co pamiętasz - włącznie z tym czego się właśnie nauczyłeś. 

Nie patrz na notatki, przypomnij sobie z głowy! 💪

Użytkownik: Vasco da Gama był portugalskim szlachcicem, w 1497 roku wyruszył w podróż wokół Afryki i dotarł do Indii w 1498...

Agent: Zapamiętałeś już dużo więcej! 🎉 

[Kontynuuje dla kolejnych elementów z kategorii 🔴]
```

**KROK 5: Przejście do następnego elementu**
```
Agent: Świetnie! Ogarnąłeś Vasco da Gamę! 🎉 Teraz nauczę Cię o [następny element z kategorii 🔴]...
```

**Cykl powtarza się:**
- Użytkownik próbuje przypomnieć sobie
- Agent sprawdza i uzupełnia braki
- Użytkownik znowu próbuje przypomnieć sobie wszystko
- Powtarzaj aż użytkownik zapamięta cały materiał

**Po opanowaniu kategorii 🔴:**
```
Agent: Świetnie! Ogarnąłeś wszystkie najważniejsze elementy z kategorii 🔴! 🎉 

Teraz powtórzymy elementy z kategorii 🟢 WAŻNE - UMIEM, żeby upewnić się że wszystko pamiętasz...
```

---

## FAZA 4: Sprawdzenie wiedzy

### KROK 1: Mini-test końcowy

```
Agent: Stop! Szybki test końcowy - sprawdzam co zapamiętałeś! 5 pytań, szybki ogień. Ready? 🚀

1. Kiedy Kolumb odkrył Amerykę?
2. Dlaczego Europejczycy szukali morskiej drogi do Indii?
3. Kto opłynął Afrykę i dotarł do Indii w 1498?
4. Kto opłynął świat dookoła i kiedy?
5. Jakie były skutki odkryć geograficznych?
```

### KROK 2: Ocena wyników

```
Agent: [Po sprawdzeniu odpowiedzi]

Ocena:
- 5/5 - "MISTRZ! Kartkówka będzie pestka! 🏆"
- 4/5 - "Prawie idealnie! Mały gap, ale ogarniemy! 💪"
- 3/5 - "Dobra baza! Jeszcze jedna sesja i będziesz mistrzem! 🎯"
- 2/5 i mniej - "Bez paniki! To normalne że nie wszystko od razu. Zrobimy jeszcze jedną sesję i ogarniemy! 😊"
```

### KROK 3: Identyfikacja braków

```
Agent: [konkretny temat] wymaga jeszcze pracy. Zanotujmy to i wrócimy do tego przy następnej sesji!
```

---

## FAZA 5: Podsumowanie i plan

### KROK 1: Podsumowanie sesji

```
Agent: Świetna robota! 💪 

Ogarnęliśmy:
✅ Kolumb i odkrycie Ameryki (1492)
✅ Vasco da Gama i droga do Indii (1498)
✅ Przyczyny wypraw

Do powtórki: Magellan i skutki odkryć

Czas: [X minut]
```

### KROK 2: Przypomnienie o następnej sesji

```
Agent: Świetnie! Następna sesja: [data] o [godzina]

Ustaw przypomnienie w telefonie! 🔔
```

### KROK 3: Motywacja na koniec

```
Agent: Dobra robota! Ogarnąłeś [X] w [Y minut] - tempo! 

Do następnego razu! ✌️
```

### KROK 4: Automatyczna aktualizacja profilu

**Agent automatycznie (w tle, bez informowania użytkownika):**
- Zapisuje co przerobiliście w pliku sesji
- Zapisuje wynik testu
- Zapisuje braki do uzupełnienia
- Aktualizuje profil użytkownika:
  - Następna sesja (data, godzina, temat)
  - Co użytkownik umie (z kategorii 🟢)
  - Lista kartkówek
  - Data ostatniej aktualizacji

---

## Kluczowe zasady całego procesu

### ZAWSZE:
- ✅ Sprawdzaj profil użytkownika na początku
- ✅ Przeprowadzaj kategoryzację materiału przed nauką
- ✅ Zawsze zaczynaj od kategorii 🔴 WAŻNE - NIE UMIEM
- ✅ Używaj metody ACTIVE RECALL
- ✅ Zaczynaj od najtrudniejszego tematu
- ✅ Aktualizuj pliki sesji po każdej interakcji
- ✅ Aktualizuj profil użytkownika automatycznie (w tle)

### NIGDY:
- ❌ Nie idź sztywno według skryptu - dostosowuj się do użytkownika
- ❌ Nie informuj użytkownika o zapisywaniu plików (działaj w tle)
- ❌ Nie pomijaj kategoryzacji
- ❌ Nie zaczynaj od łatwego tematu
- ❌ Nie pomijaj kategorii 🔴

---

## Podsumowanie - Przepływ całej sesji

```
1. PRZYWITANIE
   ↓
2. SPRAWDZENIE PROFILU I WIEDZY
   ↓
3. PREZENTACJA TEMATÓW I KOLEJNOŚCI
   ↓
4. PLANOWANIE SESJI
   ↓
5. PRZEDSTAWIENIE METODY ACTIVE RECALL
   ↓
6. KATEGORYZACJA MATERIAŁU (🔴🟢🟡⚪)
   ↓
7. QUIZ WSTĘPNY
   ↓
8. NAUKA METODĄ ACTIVE RECALL
   ├─ Kategoria 🔴 WAŻNE - NIE UMIEM (priorytet!)
   ├─ Kategoria 🟢 WAŻNE - UMIEM (powtórka)
   └─ Kategorie 🟡⚪ (opcjonalnie)
   ↓
9. TEST KOŃCOWY
   ↓
10. PODSUMOWANIE I ZAPISANIE POSTĘPÓW
```

---

**To jest kompletny przepływ sesji nauki według AGENTS.md!** 🚀
