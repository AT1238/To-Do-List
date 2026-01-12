# Story 2.3: Aether Generation Logic

Status: done

## Story

As a player,
I want my mature plants to generate Aether,
so that the Void is pushed back and the world stabilizes.

## Acceptance Criteria

1.  **Aether System:**
    *   Create `AetherManager` (or add logic to `GardenManager`).
    *   **Loop:** Every X seconds (e.g. 5s), calculate total "Aether Output".
    *   **Calculation:** Sum of `Stability` stat of all *Mature* plants.
2.  **Void Interaction:**
    *   The generated Aether should call `VoidManager.ReduceEntropy(amount)`.
3.  **Visual Feedback (The Pulse):**
    *   When a tick occurs, all contributing plants should visually "Pulse" (teal color flash or particle ring).
    *   The Void Skybox interaction (Story 1.3) should visibly calm down as entropy drops.
4.  **Data Update:**
    *   Update `PlantDef` to include a `float stabilityValue` (Default 10).

## Tasks / Subtasks

- [x] Data Updates
    - [x] Modify `PlantDef.cs` to add `stabilityValue`.
- [x] Core Managers
    - [x] Create `AetherManager.cs` (Tick System).
    - [x] Implement `RegisterPlant(PlantContainer)` / `DeregisterPlant` pattern in `PlantContainer`.
    - [x] Implement the Calculation Loop.
- [x] Visuals
    - [x] Create `AetherPulse` VFX (Simple Color Coroutine).
    - [x] Add `PlayPulse()` method to `PlantContainer`.
- [x] Validation
    - [x] Gym Scene: Plant 5 seeds, wait for maturity (Unit Test simulated).
    - [x] Verify Void Entropy decreases over time (Unit Test).

## Dev Notes

### Architecture Patterns
*   **Registration:** Instead of `FindObjectsOfType` every tick (slow), let each `PlantContainer` register itself to a static list in `AetherManager` on Start/Destroy.
*   **Balance:** Entropy likely increases linearly (Story 1.3). Aether generation must outpace it when player is playing well.

### References
*   [Architecture 2.3 - Void Manager](file:///c:/Bmad2/docs/architecture.md#23-void-manager-entropy-layer)

## Dev Agent Record

### Context Reference
*   Story 1.3 (Void)
*   Story 2.1 (Plants)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
