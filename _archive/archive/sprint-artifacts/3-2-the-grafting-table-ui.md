# Story 3.2: The Grafting Table UI

Status: done

## Story

As a player,
I want a dedicated interface to combine plants,
so that I can experiment with breeding new species.

## Acceptance Criteria

1.  **UI Layout:**
    *   Create `GraftingUI` Canvas/Panel.
    *   **Slots:** Two Input Slots (A & B) and one Output Slot.
    *   **Drag & Drop:** Ability to drag Plant Items (from Inventory mockup) into slots.
    *   **Action:** A "Graft" button (or Tape Mechanic) to trigger combination.
2.  **Integration:**
    *   On Action: Call `GeneticsManager.Combine(InputA, InputB)`.
    *   Display the result in the Output Slot.
3.  **Visual Feedback:**
    *   Slots highlight when valid items are dragged over.
    *   Particle/Flash effect on successful graft.
    *   Clear inputs after success.

## Tasks / Subtasks

- [x] UI Setup
    - [x] Create `GraftingPanel` Prefab (Managed by scripts).
    - [x] Create `DraggableItem` script (Basic Drag/Drop Handler).
    - [x] Create `ItemSlot` script (GraftingSlot).
- [x] Logic Implementation
    - [x] Create `GraftingController.cs` (GraftingUI).
    - [x] Implement `OnGraftClicked()`:
        - [x] Verify A and B are present.
        - [x] Call `GeneticsManager.Combine`.
        - [x] Update Output Slot Visuals.
- [x] Validation
    - [x] Gym Scene: UI Test (Simulated in Editor Test).
    - [x] Manual Test: Drag two items, click Graft, verify Output matches SynergyTable.

## Dev Notes

### Architecture Patterns
*   **Mock Inventory:** Since full Grid Inventory isn't built, we'll create a "Source Panel" with infinite debug items to drag from.
*   **Event Driven:** Slots should notify Controller when changed.

### References
*   [Epic 3 - Story 3.2](file:///c:/Bmad2/docs/epics.md#story-32-the-grafting-table-ui)

## Dev Agent Record

### Context Reference
*   Story 3.1 (Genetics Logic)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
