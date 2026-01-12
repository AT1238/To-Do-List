# Story 1.2: Player Movement & Interaction Controller

Status: done

## Story

As a player,
I want to move my character around the glasshouse and highlight interactable objects,
so that I can navigate the world and examine plants.

## Acceptance Criteria

1.  **Input System:**
    *   Use Unity's new Input System package.
    *   Map WASD to Movement Vector2.
    *   Map Mouse Position for looking/interacting.
    *   Map 'E' or Left Click for "Interact".
2.  **Player Movement:**
    *   Character moves on the XZ plane (Y is up).
    *   2.5D Sprite Rendering: Character sprite flips X based on movement direction (Left/Right).
    *   Sprite supports "Idle" and "Walk" animations (simple Animator states or frame swap).
3.  **Interaction System:**
    *   Raycast from Mouse Position to World (Physics.Raycast).
    *   Detect objects on "interactable" Layer.
    *   **Visual Feedback:** When mouse hovers over an interactable, it "squashes" (scale Y down, X up slightly) or glows (Sprite Renderer Color tint).
4.  **Gym Scene:**
    *   A test scene `Gym_Movement` with a floor and 2-3 "Interactable Cubes/Sprites" to test the system.

## Tasks / Subtasks

- [x] Input System Setup
    - [x] Install `com.unity.inputsystem`.
    - [x] Create `Settings/Input/GameControls.inputactions`.
    - [x] Define Action Map: `Player` -> `Move` (Vector2), `Interact` (Button), `Look` (Vector2).
    - [x] Generate C# Class `GameInput`.
- [x] Player Controller Implementation
    - [x] Create `PlayerVisuals` (SpriteRenderer, BillboardShader).
    - [x] Create `PlayerMovement.cs` (Read Input, Apply CharacterController.Move or Rigidbody.Velocity).
    - [x] Implement Sprite Flipping (Face direction).
- [x] Interaction Detector Implementation
    - [x] Create `IInteractable` interface.
    - [x] Create `InteractionDetector.cs` (Raycast logic).
    - [x] Create `TestInteractable.cs` (Implements interface, logs "Interacted!").
    - [x] **Juice:** Implement "Squash/Stretch" tween on Hover.
- [x] Integration & Validation
    - [x] Setup `Gym_Movement` scene.
    - [x] Verify WASD movement looks correct in 2.5D camera.
    - [x] Verify Mouse Hover triggers visual feedback.
    - [x] Verify Click logs interaction.

## Dev Notes

### Architecture Patterns
*   **Controller Separation:** Keep `PlayerMovement` separate from `InteractionDetector`.
*   **Interface-Based Interaction:** Use `IInteractable` so we can easily add Plants, Tools, and Furniture later without refactoring the player.
*   **Input System:** Use the Event-Driven approach (`input.Player.Move.performed += ...`) or Polling in Update (`input.Player.Move.ReadValue<Vector2>()`). Polling is often smoother for Movement.

### UX Specifications
*   **Juice:** The "Squash" effect should be quick (0.1s).
*   **Movement:** Should differ from standard 3D. 2.5D often benefits from snapping to 8 directions or maintaining a consistent speed.

### References
*   [UX 3.1 - Main Gameplay](file:///c:/Bmad2/docs/ux-design.md#31-main-gameplay-the-conservatory)
*   [Architecture 2.2 - Interaction Layer](file:///c:/Bmad2/docs/architecture.md#22-the-garden-manager-interaction-layer)

## Dev Agent Record

### Context Reference
*   Story 1.1 (Project Setup)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
