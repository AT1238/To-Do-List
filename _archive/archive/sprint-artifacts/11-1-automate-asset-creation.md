# Story 11.1: Automate Asset Creation

Status: done

## Story

As a developer,
I want the Game Data (PlantDefs, DimensionDefs) to be automatically created from the Art Assets,
so that I don't have to manually assign sprites in the Inspector.

## Acceptance Criteria

1.  **Script:** `ContentIntegrator.cs` editor script.
2.  **Functionality:**
    *   Finds sprites in `_Project/Art/Sprites`.
    *   Creates/Updates `PlantDef` for "Void Orchid" and "Chronos Fern".
    *   Creates/Updates `DimensionDef` for "Desert", "Crystal".
3.  **Result:** Assets exist in `_Project/Resources`.

## Tasks / Subtasks

- [ ] Scripting
    - [ ] Create `ContentIntegrator.cs`.
    - [ ] Implement `GenerateAssets()` menu item.

## Dev Agent Record

### Context Reference
*   Final Polish.

### Agent Model Used
*   Antigravity
