# Story 6.1: Game Data Serialization (Inventory)

Status: done

## Story

As a player,
I want my inventory and progress to be saved when I quit,
so that I can resume playing later.

## Acceptance Criteria

1.  **Data Model:**
    *   Create `GameData` class (Serializable).
    *   Should hold `List<SerializedItemStack>` (since ScriptableObjects don't serialize directly, we save IDs).
2.  **Save Manager:**
    *   `SaveManager` (Singleton).
    *   `SaveGame()`: Serializes `InventoryManager` state to JSON and writes to `Application.persistentDataPath`.
    *   `LoadGame()`: Reads JSON, reconstructs Inventory state (Look up ItemDefs by ID).
3.  **Auto-Save:**
    *   Save on `OnApplicationQuit` or specific checkpoints (e.g., Scene Change).

## Tasks / Subtasks

- [x] Data Setup
    - [x] Create `GameData.cs` [Serializable].
    - [x] Create `InventoryData` helper struct.
- [x] Logic Implementation
    - [x] Create `SaveManager.cs`.
    - [x] Implement `Save()` (Inventory -> Data -> JSON).
    - [x] Implement `Load()` (JSON -> Data -> Inventory).
- [x] Integration
    - [x] Bind `SaveManager` to Inventory (Implicit via Singleton access).
    - [x] Test: `SaveLoadTest` verifies File I/O and JSON logic.

## Dev Notes

### Architecture Patterns
*   **DTO (Data Transfer Object):** Separate runtime objects from saved data structures.
*   **Registry:** need a way to find `ItemDef` by string ID. `Resources.Load` or a `ItemDatabase`.

## Dev Agent Record

### Context Reference
*   Story 5.1 (Inventory)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
