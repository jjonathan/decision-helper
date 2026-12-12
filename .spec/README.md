# Decision Helper - Specification Document

## Overview

**Decision Helper** is a static web application designed to help users visualize and compare their choices through a "sandbox" approach. Users can input a question, define multiple choices (up to 4), and add pros/cons for each choice to facilitate decision-making.

## Tech Stack

- **Frontend**: Plain HTML, CSS, JavaScript (no build step required)
- **Hosting**: GitHub Pages (static site)
- **Persistence**: localStorage

## Project Structure

```
decision-helper/
├── index.html       # Main HTML structure
├── style.css        # All styling
├── script.js        # Application logic, i18n, state management
├── .spec/           # Specification documents
└── new-features/    # Ideas and specs for future features
```

---

## Features Implemented (v1.0)

### 1. Question Input
- Single text field for the decision question
- Placeholder: "e.g., What should I have for lunch?"
- Updates dynamically in view mode

### 2. Choice Management
- Add up to 4 choices per decision
- Each choice has:
  - Name input field
  - Pros list (add/remove items)
  - Cons list (add/remove items)
- Remove choice functionality

### 3. Visual Rendering (View Mode)
- Cards for each choice
- **Pros**: Green badges with ✓ icon on green background
- **Cons**: Red badges with ✗ icon on red background
- Clean, centered layout

### 4. Language Support (i18n)
- English (EN) - default
- Portuguese Brazil (PT-BR)
- Language preference persisted in localStorage
- Browser language detection on first visit

### 5. Mode Toggle
- **Edit Mode**: Forms for inputting data
- **View Mode**: Visual comparison cards
- Toggle button in header

### 6. Data Persistence
- All data saved to localStorage
- Survives page refresh
- Reset button to clear all data

---

## UI/UX Design

### Color Scheme
- Primary: `#4a6fa5` (blue)
- Success: `#28a745` (green for pros)
- Danger: `#dc3545` (red for cons)
- Background: `#f8f9fa` (light gray)

### Layout
- Responsive (mobile-friendly)
- Centered container (max-width: 1200px)
- Card-based design for choices

### Typography
- System fonts (Apple System, Segoe UI, Roboto, etc.)
- Clean, readable sans-serif

---

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 11+
- Edge 79+

---

## i18n Keys

| Key | EN | PT-BR |
|-----|-----|-------|
| title | Decision Sandbox | Sandbox de Decisão |
| langToggle | PT-BR | EN |
| modeToggleEdit | View Mode | Modo Visualização |
| modeToggleView | Edit Mode | Modo Edição |
| resetBtn | Reset | Limpar |
| questionLabel | What's your question? | Qual é sua pergunta? |
| questionPlaceholder | e.g., What should I have for lunch? | ex., O que eu deveria comer no almoço? |
| choicesTitle | Your Choices | Suas Opções |
| addChoice | + Add Choice | + Adicionar Opção |
| prosLabel | Pros | Prós |
| consLabel | Contras | Contras |
| addPro | + Add Pro | + Adicionar Pró |
| addCon | + Add Con | + Adicionar Con |
| prosTitle | ✓ Pros | ✓ Prós |
| consTitle | ✗ Cons | ✗ Contras |
| footer | Decision Sandbox - A tool to help you visualize and compare your options | Sandbox de Decisão - Uma ferramenta para ajudar você a visualizar e comparar suas opções |

---

## Data Structure (localStorage)

```json
{
  "question": "What's for lunch?",
  "choices": [
    {
      "id": "abc123",
      "name": "Pizza",
      "pros": [
        { "id": "pro1", "text": "Quick delivery" },
        { "id": "pro2", "text": "Everyone likes it" }
      ],
      "cons": [
        { "id": "con1", "text": "Expensive" },
        { "id": "con2", "text": "Unhealthy" }
      ]
    }
  ],
  "lang": "en",
  "mode": "edit"
}
```

---

## State Management

- Single state object (`state`) holds all app data
- State mutations trigger `saveState()` + `render()`
- ID generation: `Date.now().toString(36) + Math.random()...`
- XSS protection via `escapeHtml()` function

---

## Limitations (v1.0)

- No export/import of decisions
- No multiple decision保存
- No undo/redo
- No keyboard shortcuts
- No keyboard navigation
- Maximum 4 choices
- No images/media support

---

## Future Improvements

See `new-features/` directory for planned features and ideas.

---

## GitHub Pages Deployment

1. Repository: `jjonathan/decision-helper`
2. Branch: `main`
3. Path: `/ (root)`
4. URL: https://jjonathan.github.io/decision-helper/