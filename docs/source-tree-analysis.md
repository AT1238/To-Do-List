# Source Tree Analysis

## Directory Structure

```
C:\Bmad2
├── docs/                 # Project documentation (Auto-generated)
├── node_modules/         # Dependencies
├── index.html            # Application entry point
├── main.js               # Core application logic (State, UI, Events)
├── package.json          # Project configuration and scripts
├── style.css             # Global styles and design system
└── vite.svg              # Favicon
```

## Critical Files

### Core Logic
- **[main.js](file:///C:/Bmad2/main.js)**: Contains the entire application logic including:
    - State Management (`state` object, `loadState`, `saveState`)
    - DOM Manipulation (`renderBoard`, `createCard`)
    - Event Handling (`setupEventListeners`)
    - Drag & Drop Physics System

### UI & Styling
- **[index.html](file:///C:/Bmad2/index.html)**: Defines the semantic structure of the Kanban board.
- **[style.css](file:///C:/Bmad2/style.css)**: Implements the Premium Dark theme, Glassmorphism effects, and animations.

### Configuration
- **[package.json](file:///C:/Bmad2/package.json)**: Defines `vite` as the build tool and `premium-kanban` as the project name.
