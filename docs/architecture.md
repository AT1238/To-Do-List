# Architecture Documentation - Premium Kanban

## Executive Summary
Premium Kanban is a client-side web application built with Vanilla JavaScript and Vite. It features a physics-based drag-and-drop system, persistent local storage, and a premium Glassmorphism UI design. The architecture is monolithic, relying on direct DOM manipulation and a centralized state object.

## Technology Stack
- **Languages:** HTML5, CSS3, JavaScript (ES6+)
- **Build System:** Vite
- **Styling:** Custom CSS (Canvas/Glassmorphism effects)
- **Persistance:** LocalStorage `kanban-board-state`
- **Dependencies:** None (dev-only: vite)

## Architecture Pattern
**Pattern:** Monolithic DOM Manipulation
- **State Centric**: A global `state` object controls the data.
- **Event Driven**: User interactions trigger state updates → `saveState()` → `renderBoard()` (Unidirectional flow simulation).
- **Component-based Rendering**: `createCard` creates DOM elements but is not a managed component class (Functional DOM generation).

## Data Architecture
_See [Data Models](./data-models.md) for full schema._
- **Storage:** Browser `localStorage`.
- **Structure:** JSON blob containing arrays for `todo`, `inProgress`, and `completed`.

## User Interface Design
- **Theme:** Dark mode with "Premium" aesthetics (gradients, glassmorphism, blur).
- **Responsiveness:** CSS Grid layout adapting to mobile (`grid-template-columns: 1fr`).
- **Interactions:** Custom pointer-event based Drag & Drop with physics (momentum/rotation).

## Key Components
- **Board**: The main container managing columns.
- **Column**: Represents a task status (To Do, In Progress, Complete).
- **TaskCard**: The individual draggable item.
- **DragSystem**: Physics and collision detection logic in `main.js`.
