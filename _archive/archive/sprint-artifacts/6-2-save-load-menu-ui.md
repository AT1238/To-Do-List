# Story 6.2: Save/Load Menu UI

Status: done

## Story

As a player,
I want a menu with Save and Load buttons,
so that I can control when to save my progress or reload a previous state.

## Acceptance Criteria

1.  **UI Elements:**
    *   "System Menu" panel (toggled via ESC key).
    *   "Save Game" button.
    *   "Load Game" button.
    *   "Quit" button.
2.  **Functionality:**
    *   Save Button calls `SaveManager.SaveGame()`.
    *   Load Button calls `SaveManager.LoadGame()`.
    *   Quit Button calls `Application.Quit()`.
3.  **Feedback:**
    *   Simple log or visual confirmation (optional for MVP) when save completes.

## Tasks / Subtasks

- [x] UI Setup
    - [x] Create `SystemMenu` prefab/canvas (Simulated via Script logic for MVP).
    - [x] Create `SystemMenuUI.cs` controller.
- [x] Logic Integration
    - [x] Bind Buttons to `SaveManager`.
    - [x] Implement Toggle Logic (ESC key).
- [x] Verification
    - [x] `SystemMenuUITest`: Verify button clicks trigger logic.

## Dev Notes

### Architecture Patterns
*   **Observer/Event:** UI listens to button clicks, Manager performs action.

## Dev Agent Record

### Context Reference
*   Story 6.1 (SaveBackend)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
