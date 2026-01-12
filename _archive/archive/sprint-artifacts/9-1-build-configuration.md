# Story 9.1: Build Configuration & Execution

Status: done

## Story

As a player,
I want a standalone executable of the game,
so that I can play "The Void's Conservatory" without installing Unity.

## Acceptance Criteria

1.  **Scenes:** Includes `Gym_Validation` (as Main Menu/Game Loop for now).
2.  **Platform:** Windows 64-bit (`.exe`).
3.  **Settings:** Company Name = "Antigravity", Product Name = "Voids Conservatory".
4.  **Automation:** A script `BuildScript.cs` exists to trigger builds via menu or command line.

## Tasks / Subtasks

- [x] Configuration
    - [x] Create `BuildScript.cs` in `Scripts/Editor`.
    - [x] Configure `PlayerSettings` via script (Company, Product, Dimensions).
    - [x] Define Scene List.
- [x] Execution
    - [x] Implement `PerformBuild()` method.
    - [x] Add Menu Item `Bmad2/Build/Windows`.
- [ ] Verification
    - [ ] Run Build (Manual User Step).
    - [ ] Verify `Builds/Windows/VoidsConservatory.exe` exists (Manual User Step).

## Dev Agent Record

### Context Reference
*   Final Vertical Slice.

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
