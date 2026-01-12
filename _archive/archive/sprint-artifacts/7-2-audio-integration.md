# Story 7.2: Integration (SFX & Music)

Status: done

## Story

As a player,
I want the game to respond with sounds when I interact with it,
so that I receive auditory feedback for my actions.

## Acceptance Criteria

1.  **UI Sounds:**
    *   Clicking buttons (Inventory, Map, System) plays a "Click" SFX.
2.  **Gameplay Sounds:**
    *   Farming: Watering plant, Harvesting plant.
    *   Travel: Teleport sequence.
3.  **Music:**
    *   Background music starts when the game loads.

## Tasks / Subtasks

- [x] Data Setup
    *   [x] Create `AudioConfig` or just properties on Manager/Scripts for Clips.
    *   *Decision:* For MVP, add public `AudioClip` fields to the component scripts directly.
- [x] Logic Integration
    *   [x] Update `SystemMenuUI` / `InventoryUI` (Click SFX).
    *   [x] Update `PlantContainer` (Grow/Harvest SFX).
    *   [x] Update `DimensionManager` (Warp SFX).
- [x] Verification
    *   [x] `AudioIntegrationTest`: Verify components have references to AudioClips (static check) and Logic calls Manager.

## Dev Notes

### Architecture
*   Decentralized triggering: Each component knows *when* to play a sound, Manager knows *how*.

## Dev Agent Record

### Context Reference
*   Story 7.1 (Manager)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
