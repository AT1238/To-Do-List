# Story 4.3: Puzzle Mechanism Framework

Status: done

## Story

As a developer,
I want a flexible base class for environmental puzzles,
so that I can easily create different types of challenges (rotation, sequence, etc.) in various Eras.

## Acceptance Criteria

1.  **Puzzle Base System:**
    *   `PuzzleBase` abstract class inheriting from `MonoBehaviour`.
    *   Properties: `IsSolved`.
    *   Events: `OnSolved` (UnityEvent).
2.  **Interaction:**
    *   Puzzle components should implement `IInteractable`.
    *   Interaction triggers the puzzle logic (e.g., rotate piece).
3.  **Example Implementation:**
    *   `RotatePuzzle`: An object that rotates 90 degrees on click.
    *   Condition: Solves when rotation == 0 (Upright).
4.  **Reward:**
    *   When solved, spawn a specific Item (e.g., an "Ancestral Seed").

## Tasks / Subtasks

- [x] Core Logic
    - [x] Create `PuzzleBase.cs`.
    - [x] Create `PuzzleReward.cs` (Listens to OnSolved).
- [x] Implementations
    - [x] Create `RotateInteractable.cs` (RotatePuzzle.cs).
    - [x] Logic: Rotate 90deg on interaction. Check `transform.rotation`.
- [x] Integration
    - [x] Gym Scene: Test Rotation Puzzle (Unit Test).
    - [x] Verify Reward spawns on completion.

## Dev Notes

### Architecture Patterns
*   **Template Method:** `OnInteract` calls abstract `HandleInteraction()`.
*   **Observer:** `PuzzleReward` observes `PuzzleBase`.

### References
*   [Epic 4 - Story 4.3](file:///c:/Bmad2/docs/epics.md#story-43-puzzle-mechanism-framework)

## Dev Agent Record

### Context Reference
*   Story 1.2 (Interactable)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
