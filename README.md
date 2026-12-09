# Quiz

Ett interaktivt quiz med blandade frågor om Sverige. Quizet innehåller 12 frågor med svårighetsgrader från lätt till svår. Efter varje svar får användaren direkt feedback om svaret var rätt eller fel. I slutet visas en resultatsida med totala antalet rätt, vilka frågor som besvarades rätt/fel samt de korrekta svaren.

Projektarbete i kursen JavaScript 1.

![Desktop Preview](images/preview-quiz.png)

## Live demo

[Öppna sidan](https://selmavs.github.io/quiz/)

## Funktioner

- Progress bar
- Frågor med svårighetsgrader lätt-svår
- Möjlighet att slumpa ordningen på frågorna
- Sant/falskt-frågor
- Flervalsfrågor med ett rätt svar (radio-buttons)
- Flervalsfrågor med flera rätta svar (checkboxes)
- Poängräkning och resultatlista
- Feedback vid ogiltiga val
- Light mode som kan växlas till Dark mode
- Möjlighet att starta om quizet

## Tekniker

- JavaScript
- DOM-manipulation (`querySelector()`, `createElement()`)
- Event listeners (`addEventListeners()`)
- Array-metoder (`forEach()`, `map()`, `every()`, `includes()`)
- Template literals
- Dynamisk HTML (`innerHTML`, `textContent`)
- CSS-klasser (`classList.add()`, `classList.remove()`)