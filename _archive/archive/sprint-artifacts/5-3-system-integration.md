# Story 5.3: System Integration (Harvest & Craft)

Status: done

## Story

As a developer,
I want to connect the Farming and Crafting systems to the Inventory,
so that harvested plants become items and crafting consumes/produces items.

## Acceptance Criteria

1.  **Harvesting Integration:**
    *   When `PlantContainer` is harvested (Scissors), it should call `InventoryManager.AddItem(produceItem)`.
    *   PlantDef needs a reference to the `ItemDef` it produces.
2.  **Crafting Integration:**
    *   `GraftingUI` should drag items FROM Inventory (or check if player has them).
    *   *Simplification for MVP:* We might just drag from a "Creative Menu" or existing Inventory Slots into the Grafting Slots.
    *   Let's focus on **Harvesting** first as it's the primary loop.
    *   Grafting integration: `GraftingSlot` should accept data from `InventorySlot` drag.

## Tasks / Subtasks

- [x] Data Updates
    - [x] Update `PlantDef` to include `ItemDef produce`.
    - [x] Update `PlantDef` to include `ItemDef seed` (Skipping seed logic for MVP instant plant).
- [x] Logic Integration
    - [x] Modify `PlantContainer.Harvest()` to Add Item.
    - [x] Modify `PlantInteraction` (Tool) logic if needed (Already calls Harvest).
- [x] Verification
    - [x] `HarvestIntegrationTest`: Grow -> Harvest -> Check Inventory.

## Dev Notes

### Architecture Patterns
*   **Dependency Injection:** PlantContainer might need reference to InventoryManager (or use Singleton).

## Dev Agent Record

### Context Reference
*   Story 2.1 (PlantContainer), Story 5.1 (Inventory)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
