# School AI Chat - Aplikacja React Native Expo

Aplikacja mobilna z funkcjonalnością chata stworzona w React Native Expo.

## Funkcjonalności

- 💬 Interfejs chata z wiadomościami użytkownika i bota
- 🎨 Nowoczesny i responsywny design
- ⌨️ Obsługa klawiatury z automatycznym przewijaniem
- 📱 Wsparcie dla iOS i Android
- ⏰ Wyświetlanie czasu wysłania wiadomości

## Instalacja

1. Zainstaluj zależności:
```bash
npm install
```

2. Uruchom aplikację:
```bash
npm start
```

3. Wybierz platformę:
   - Naciśnij `i` dla iOS (wymaga Xcode)
   - Naciśnij `a` dla Android (wymaga Android Studio)
   - Naciśnij `w` dla Web

## Wymagania

- Node.js (wersja 14 lub nowsza)
- npm lub yarn
- Expo CLI (instalowana automatycznie)
- Expo Go app na telefonie (dla testowania na urządzeniu)

## Struktura projektu

```
school.ai/
├── App.js                 # Główny komponent aplikacji
├── src/
│   └── screens/
│       └── ChatScreen.js  # Ekran chata
├── package.json
├── app.json
└── README.md
```

## Użycie

Po uruchomieniu aplikacji możesz:
- Pisać wiadomości w polu tekstowym na dole ekranu
- Wysyłać wiadomości przyciskiem "Wyślij"
- Otrzymywać automatyczne odpowiedzi od bota
- Widzieć historię rozmowy z czasem wysłania każdej wiadomości

## Rozwój

Aplikacja używa:
- React Native Expo
- React Navigation dla nawigacji
- Expo Vector Icons dla ikon
- React Hooks dla zarządzania stanem

