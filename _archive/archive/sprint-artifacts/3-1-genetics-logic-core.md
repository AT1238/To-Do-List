# Story 3.1: Genetics Logic Core

Status: done

## Story

As a developer,
I want to implement the deterministic breeding logic,
so that the game can calculate hybrid results from two input plants.

## Acceptance Criteria

1.  **Genome Data Structure:**
    *   Create `Genome` class/struct.
    *   Properties: `PlantID` (Parent Species), `Traits` (List of Strings/Enums), `StabilityMod` (Float).
    *   **Note:** `PlantDef` acts as the base "Species", but `Genome` represents the specific instance data potentially mutating.
2.  **Combination Logic:**
    *   Implement `GeneticsManager` (Static or Singleton).
    *   Method `Combine(PlantDef parentA, PlantDef parentB) -> PlantDef result`.
3.  **Synergy Table:**
    *   Create `SynergyTable` ScriptableObject.
    *   List of rules: `(ID_A + ID_B) = ID_Result`.
    *   Example: `FirePlant + IcePlant = SteamPlant`.
4.  **Fallback Logic:**
    *   If no synergy found in table: Randomly return Parent A or Parent B.
    *   (Optional for now) Apply a mutation chance (stat change).

## Tasks / Subtasks

- [x] Data Structures
    - [x] Create `SynergyDef` (Struct: InputA, InputB, Result).
    - [x] Create `SynergyTable` (ScriptableObject holding list of SynergyDefs).
- [x] Core Managers
    - [x] Create `GeneticsManager.cs`.
    - [x] Implement `GetHybrid(PlantDef a, PlantDef b)`.
    - [x] Logic: Check Table -> Return Match OR Return Random Parent.
- [x] Validation
    - [x] Unit Test `GeneticsTest.cs`:
        - [x] Verify A + B = C (Synergy).
        - [x] Verify A + C = A or C (No Synergy).

## Dev Notes

### Architecture Patterns
*   **Data Driven:** The "Recipes" must be in the SO, not hardcoded in C#.
*   **Deterministic:** The lookups should be reliable.

### References
*   [Epic 3 - The Alchemist](file:///c:/Bmad2/docs/epics.md#epic-3-the-alchemist-genetics--grafting)

## Dev Agent Record

### Context Reference
*   Story 2.1 (PlantDef)

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
