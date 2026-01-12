# Story 1.3: The Void Manager (Visuals)

Status: done

## Story

As a player,
I want to see the Void visual effects outside the glass,
so that I feel the atmospheric threat and understand the state of the world.

## Acceptance Criteria

1.  **Void Manager Singleton:**
    *   Create `VoidManager` class (Singleton pattern).
    *   Manage `float EntropyValue` (Range 0-1000, Start 0).
    *   Manage `float GlobalIntegrity` (Derived from Total Stability).
2.  **Entropy Logic:**
    *   Value increases passively over time (`TimeManager` or simple DeltaTime tick).
    *   Debug methods to `AddEntropy(amount)` and `ReduceEntropy(amount)`.
3.  **Visual Feedback (The Skybox/Shader):**
    *   Create `VoidSkyboxController`.
    *   Link to a Material (e.g., a "Glitch" or "Static" procedural shader).
    *   **Reaction:** As Entropy increases, modify shader properties:
        *   `_GlitchSpeed` increases.
        *   `_Darkness` increases.
        *   `_Color` shifts from Grey to Purple/Black.

## Tasks / Subtasks

- [x] Core Manager Implementation
    - [x] Create `VoidManager.cs` (Singleton).
    - [x] Implement `EntropyValue` logic with events (`OnEntropyChanged`).
    - [x] Add Debug UI (OnGUI or Inspector button) to test values.
- [x] Visual Controller Implementation
    - [x] Create `VoidSkyboxController.cs`.
    - [x] Implement `UpdateVisuals(float entropyPercent)` method.
    - [x] Connect to `VoidManager.OnEntropyChanged` event.
- [x] Shader Assets
    - [x] Create `Shaders/VoidStatic.shadergraph` (Implemented as HLSL .shader).
    - [x] Properties: `_GlitchRate`, `_Darkness`, `_BaseColor`.
    - [x] Create Material `Materials/VoidStatic_Mat`.
- [x] Integration
    - [x] Add `VoidManager` to Main Scene.
    - [x] Apply Void Material to a large sphere/plane outside the glasshouse.
    - [x] Validation: Change entropy -> Watch skybox change.

## Dev Notes

### Architecture Patterns
*   **Observer Pattern:** `VoidSkyboxController` should subscribe to `VoidManager`, not check it every frame if possible (though for shader updates, Update() might be smoother if we want continuous lerping).
*   **Singleton:** Ensure only one `VoidManager` exists (`DontDestroyOnLoad` might be overkill for now, standard Scene Singleton is fine).

### UX Specifications
*   **Atmosphere:** Start "Calm but eerie". High entropy = "Unstable/Dangerous".
*   **Shader:** Doesn't need to be AAA complex yet. Simple scrolling UV noise + Color Tinting is sufficient for the prototype.

### References
*   [Architecture 2.3 - Void Manager](file:///c:/Bmad2/docs/architecture.md#23-void-manager-entropy-layer)

## Dev Agent Record

### Context Reference
*   Story 1.1, 1.2

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
