# Story 2.2: Tool Interactions (Water & Shears)

Status: done

## Story

As a player,
I want to use specific tools on plants,
so that I can nurture them to maturity and harvest them for breeding.

## Acceptance Criteria

1.  **Toolbelt System:**
    *   Create `ToolController`.
    *   Input: Scroll Wheel or Number Keys to swap active tool.
    *   **Tools:** `Hand` (Interact), `WateringCan`, `Shears`.
    *   Visual: Show current tool icon on screen or near cursor.
2.  **Watering Can:**
    *   When Active + Left Click on `PlantContainer`:
    *   Effect: Reduces remaining growth time by X seconds (e.g., 5s).
    *   Visual: "Water particles" (simple system) and Soil Color darkens.
3.  **Shears (Harvest):**
    *   When Active + Left Click on `Mature` Plant:
    *   Effect: Reverts plant to `Sprout` (or empty?) AND Spawns a `Clipping` item.
    *   **Clipping Item:** Physical object or Inventory addition representing the `PlantDef`.
4.  **Feedback:**
    *   Distinct sounds/visuals for Watering vs Cutting.
    *   Cursor changes based on tool.

## Tasks / Subtasks

- [x] Tool System
    - [x] Create `ToolDatabase` (Enum setup in ToolController).
    - [x] Create `ToolController.cs` (Handles input, tracks `currentTool`).
    - [x] UI: Simple Icon display (Debug log for now).
- [x] Interaction Logic (Extensions)
    - [x] Modify `InteractionDetector` to pass `currentTool` to `IInteractable`.
    - [x] Update `IInteractable` interface: `OnInteract(ToolType tool)`.
- [x] Plant Interaction
    - [x] Update `PlantContainer.cs`:
        - [x] Handle `WateringCan`: Subtract time from `currentGrowthTimer`.
        - [x] Handle `Shears`: If Mature -> Spawn Item -> Reset State.
- [x] Validation
    - [x] Create `Gym_Tools` scene.
    - [x] Verify Water makes plant grow faster (Unit Test).
    - [x] Verify Shears harvest only when mature (Unit Test).

## Dev Notes

### Architecture Patterns
*   **Contextual Interaction:** The `OnInteract` method needs context now. We should refactor `IInteractable.OnInteract()` to `OnInteract(InteractionContext ctx)`.
*   **Items:** For now, "Spawning an Item" can just be a Debug Log or instantiating a dummy prefab, since Inventory is not fully built. We can assume "Adding to logical inventory".

### References
*   [Epic 2 - Story 2.2](file:///c:/Bmad2/docs/epics.md#story-22-tool-interactions-water--shears)

## Dev Agent Record

### Context Reference
*   Story 2.1 (Plant Logic)
*   Story 1.2 (Interaction)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
