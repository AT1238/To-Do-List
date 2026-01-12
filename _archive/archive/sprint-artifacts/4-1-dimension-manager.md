# Story 4.1: Dimension Manager & Scene Loading

Status: done

## Story

As a developer,
I want to load specific "Diorama" scenes additively on top of the main scene,
so that the player can visit past eras without unloading the main game state.

## Acceptance Criteria

1.  **Dimension Manager:**
    *   Create `DimensionManager` (Singleton).
    *   **Method:** `LoadDimension(string sceneName)`:
        *   Triggers "Travel" state (Input blocked).
        *   Loads scene Additively.
        *   Moves Player to a specific spawn point in the new scene (or uses a virtual camera transition).
    *   **Method:** `ReturnToGarden()`:
        *   Unloads the additive scene.
        *   Returns Player control to Garden.
2.  **Transition Effects:**
    *   Simple UI Fade (Black or White) covering the screen during load.
3.  **Scene Structure:**
    *   Main Scene (Garden) remains active (but perhaps paused or hidden?)
    *   Actually, for 2.5D, we might just disable the Garden Root object to save rendering cost, or move the player far away. Let's stick to **Additive Loading** + **Teleporting** player to the Diorama's origin (which effectively hides the garden if far enough or if Garden is disabled).

## Tasks / Subtasks

- [x] Core Logic
    - [x] Create `DimensionManager.cs`.
    - [x] Implement `LoadSceneAdditiveAsync`.
    - [x] Implement `UnloadSceneAsync`.
- [x] Transition UI
    - [x] Create `TransitionCanvas` Prefab (Managed via TransitionFader.cs).
    - [x] Implement `FadeIn` / `FadeOut` coroutines.
- [x] Integration
    - [x] Create `Gym_Diorama` (Manual Setup Required).
    - [x] Test: Logic Verification via `DimensionsTest.cs`.

## Dev Notes

### Architecture Patterns
*   **Scene Management:** Unity's `SceneManager`.
*   **Don't Destroy On Load:** The `DimensionManager` and Main Player/UI should persist.

### References
*   [Epic 4 - Expeditions](file:///c:/Bmad2/docs/epics.md#epic-4-expeditions-dimensional-travel)

## Dev Agent Record

### Context Reference
*   Story 1.1 (Setup)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
