# Story 5.1: Inventory Data & Manager

Status: done

## Story

As a player,
I want to collect and store items (Seeds, Clippings, Artifacts),
so that I can use them later for Planting or Grafting.

## Acceptance Criteria

1.  **Item Definition:**
    *   Create `ItemDef` ScriptableObject (Base class for PlantDef? Or Wrapper?).
    *   For simplicity, let's make `ItemDef` the base, and `PlantDef` acts as an Item, or we have a `PlantItem` wrapper.
    *   Decision: `ItemDef` is the base. `PlantDef` contains an `ItemDef` reference or inherits. Let's make `ItemDef` the data for inventory.
2.  **Inventory Manager:**
    *   `InventoryManager` (Singleton).
    *   Properties: `Dictionary<ItemDef, int>` (Item counts) or `List<ItemStack>`.
    *   Methods: `AddItem(ItemDef, amount)`, `RemoveItem(ItemDef, amount)`, `HasItem(ItemDef, amount)`.
3.  **Persistence (Basic):**
    *   Data should persist between scene loads (DontDestroyOnLoad).

## Tasks / Subtasks

- [x] Data Setup
    - [x] Create `ItemDef` (ScriptableObject). Properties: ID, Name, Icon, Description.
    - [x] Update `PlantDef` to link to an Item (Logic will be in Harvesting update later).
- [x] Core Logic
    - [x] Create `InventoryManager.cs`.
    - [x] Implement Add/Remove/Has logic.
    - [x] Create Unit Test `InventoryTest.cs`.

## Dev Notes

### Architecture Patterns
*   **Singleton:** `InventoryManager` needs to be accessible globally (UI, Harvesting, Grafting).
*   **Data Separation:** Plants are logical entities. Items are the physical representation in pockets.

## Dev Agent Record

### Context Reference
*   Story 2.2 (Harvesting)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
