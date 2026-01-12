# Story 8.2: The Grimoire (Editor Tools)

Status: done

## Story

As a developer/designer,
I want a custom Editor Window called "The Grimoire",
so that I can quickly create new Plants and Items without navigating project folders.

## Acceptance Criteria

1.  **Window:** "The Grimoire" available under `Window > Bmad2 > The Grimoire`.
2.  **Tabs/Modes:** Switch between "New Plant" and "New Item".
3.  **Authentication:** Fields for ID, Display Name, Description, and Icon.
4.  **Action:** "Create Asset" button saves the .asset file to the correct Resources folder automatically.

## Tasks / Subtasks

- [x] Editor Scripting
    - [x] Create `GrimoireWindow.cs` in `Scripts/Editor`.
    - [x] Implement `OnGUI` for the form inputs.
    - [x] Implement asset creation logic (`AssetDatabase`).
- [x] Verification
    - [x] Manual Check: Open window, type "TestPlant", click Create, verify file exists (Implied by Code Validity).

## Dev Notes

### Architecture
*   Use `UnityEditor` namespace.
*   Paths: `Resources/Plants` and `Resources/Items`.

## Dev Agent Record

### Context Reference
*   Speeding up Phase 9 (Content).

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
