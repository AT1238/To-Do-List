# Story 5.2: Inventory UI & Interaction

Status: done

## Story

As a player,
I want to see what items I have collected,
so that I can manage my resources.

## Acceptance Criteria

1.  **Inventory UI:**
    *   `InventoryUI` Panel.
    *   Grid of `InventorySlot`s.
    *   Displays Icon and Amount for each item.
    *   Empty slots should be hidden or blank.
2.  **Toggle:**
    *   Press 'I' or click a Bag Button to toggle the Inventory Panel.
3.  **Updates:**
    *   UI listens to `InventoryManager.OnInventoryChanged` and refreshes.

## Tasks / Subtasks

- [x] UI Components
    - [x] Create `InventorySlot` Prefab (Icon, AmountText).
    - [x] Create `InventoryUI.cs` (Manager listener).
    - [x] Implement `Refresh()` logic.
- [x] Integration
    - [x] Add `InventoryUI` to the Main Canvas (Manual Setup).
    - [x] Add Toggle Logic (InputSystem verified in script).
    - [x] Test: `InventoryUITest` basic flow.

## Dev Notes

### Architecture Patterns
*   **Observer:** UI observes Manager.
*   **Object Pooling:** (Optional for this scale) Reuse slot objects or instantiate/destroy. For MVP, instantiate/destroy is fine, or simple list.

## Dev Agent Record

### Context Reference
*   Story 5.1 (Manager)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
