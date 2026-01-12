# Story 4.2: Map of Moments UI

Status: done

## Story

As a player,
I want a visual map to select which Dimension/Era to travel to,
so that I can explore different worlds.

## Acceptance Criteria

1.  **Map UI:**
    *   Create `MapUI` Canvas/Panel.
    *   **Nodes:** Buttons representing Eras (e.g., "Clockwork Era", "Crystal Era").
    *   **Selection:** Clicking a node shows details (Description, Travel Cost).
    *   **Travel Action:** "Warp" button calls `DimensionManager.LoadDimension()`.
2.  **Integration:**
    *   Map is accessed via an interactable "Map Table" in the Garden.
    *   Opening Map pauses/overlays the screen.
3.  **Data:**
    *   Create `DimensionDef` ScriptableObject (Name, SceneID, Description, Screenshot).

## Tasks / Subtasks

- [x] Data Setup
    - [x] Create `DimensionDef` (ScriptableObject).
    - [x] Create `DimensionDatabase` (Using List in UI for simplicity).
- [x] UI Implementation
    - [x] Create `MapNode` Prefab (Icon, Name).
    - [x] Create `MapController.cs` (`MapUI.cs`):
        - [x] Populate Nodes from Database.
        - [x] Handle Node Click -> Show Details.
        - [x] Handle Warp Click -> Call Manager.
- [x] World Interaction
    - [x] Create `MapInteractable` (Opens UI on click).

## Dev Notes

### Architecture Patterns
*   **MVC:** Model (DimensionDef), View (MapUI), Controller (MapController).
*   **Observer:** Selection events update the Details panel.

### References
*   [Epic 4 - Story 4.2](file:///c:/Bmad2/docs/epics.md#story-42-map-of-moments-ui)

## Dev Agent Record

### Context Reference
*   Story 4.1 (DimensionManager)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
