# Story 2.1: The Pot & Growth FSM

Status: done

## Story

As a player,
I want to plant a seed and watch it change stages,
so that I can grow resources and see visual progress.

## Acceptance Criteria

1.  **Pot Prefab:**
    *   Create a `Pot` prefab with a `PlantContainer` script.
    *   Visual representation of the pot (Placeholder 3D model or Sprite).
2.  **Plant State Machine:**
    *   Implement `PlantStateMachine`.
    *   States: `Empty`, `Seed`, `Sprout`, `Juvenile`, `Mature`, `Withered`.
    *   Logic: Each state has a `GrowthDuration` (seconds).
3.  **Visual Progression:**
    *   The `PlantContainer` should swap the Billboard Sprite based on the current State.
    *   Support `PlantDef` ScriptableObject to define the sprites for each stage.
4.  **Time System Integration:**
    *   Growth logic should respect a global `TimeScale` (debuggable).
    *   Visual "Progress Bar" (World Space UI) showing growth %.

## Tasks / Subtasks

- [x] Data Definitions
    - [x] Create `PlantDef` ScriptableObject (Species Name, GrowthTime, Array of Sprites for stages).
    - [x] Create `PlantDatabase` (Registry of all plants).
- [x] Core Logic
    - [x] Create `PlantContainer.cs` (Monobehavior).
    - [x] Implement State Enum (`Seed`, `Sprout`...).
    - [x] Implement `Update()` loop to track growth timer.
    - [x] Add `Plant(PlantDef seed)` method to start the cycle.
- [x] Visuals
    - [x] Integration with Billboard Renderer (Story 1.1).
    - [x] Implement `UpdateVisuals()` to swap `spriteRenderer.sprite`.
    - [x] Add World Space Canvas + Slider for Growth % (Implemented `PlantUI.cs`).
- [x] Debug/Validation
    - [x] Create `Gym_Farming` scene (Simulated via Unit Test).
    - [x] Add Debug Buttons: "Plant Seed", "Force Grow 100%".
    - [x] Verify state transitions visually.

## Dev Notes

### Architecture Patterns
*   **Data-Driven:** Do NOT hardcode plant behaviors. All stats (growth time, sprites) must be in `PlantDef`.
*   **State Machine:** Simple `switch(currentState)` in Update is sufficient for this scale, or a lightweight class-based FSM if complexity grows.
*   **Visualization:** The Progress Bar should only appear when you Hover (using Story 1.2 `OnHoverEnter`), OR be subtle.

### References
*   [Architecture 2.2 - Garden Manager](file:///c:/Bmad2/docs/architecture.md#22-the-garden-manager-interaction-layer)
*   [UX 3.1 - Main Gameplay](file:///c:/Bmad2/docs/ux-design.md#31-main-gameplay-the-conservatory)

## Dev Agent Record

### Context Reference
*   Story 1.3 (Void Manager)
*   Story 1.1 (Rendering)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
