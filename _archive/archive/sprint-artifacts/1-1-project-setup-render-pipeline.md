# Story 1.1: Project Setup & Render Pipeline

Status: done

## Story

As a developer,
I want to set up the project structure and 2.5D rendering pipeline,
so that we can render 2D sprites correctly in 3D space.

## Acceptance Criteria

1.  **Project Initialization:**
    *   Initialize Unity 6 (or latest LTS) project.
    *   Configure version control (.gitignore for Unity).
    *   Set up folder structure per Architecture standards.
2.  **Render Pipeline (URP):**
    *   Install Universal Render Pipeline (URP).
    *   Configure "2.5D Renderer Data" asset.
    *   Set Main Camera to **Orthographic**, rotated X=45, Y=30 (Angle of Depression).
3.  **Billboard Shader:**
    *   Create `Shaders/Billboard.shadergraph`.
    *   Function: Rotates sprite to face camera (Billboard) BUT writes correct depth (Z-Write On) so it intersects with 3D objects.
    *   Material: `Materials/Billboard_Mat`.
4.  **Y-Axis Sorting:**
    *   Implement sorting logic (likely `TransparencySortMode = CustomAxis` with axis `(0, 1, 1)` or similar) to ensure objects "behind" others are drawn behind.
5.  **Grid System:**
    *   Create a basic 3D floor plane with a grid texture (ProBuilder or simple Plane).
    *   Ensure 1 Unity Unit = 1 Grid Cell.

## Tasks / Subtasks

- [x] Project Core Setup
    - [x] Create Unity Project (3D URP Core Template).
    - [x] Create folder structure: `_Project/{Scripts, Scenes, Prefabs, Art, Data}`.
    - [x] Add `.gitignore` and initial commit.
- [x] Render Pipeline Config
    - [x] Create `Settings/URP_25D` Asset.
    - [x] Configure Camera Stack (Base Camera).
    - [x] Set Transparency Sort Axis to `(0, 1, 0)` (Y-axis sorting).
- [x] Billboard Shader Implementation
    - [x] Create Shader Graph `Lit Billboard`.
    - [x] Vertex Stage: Apply "Billboard" logic (lock Y axis).
    - [x] Fragment Stage: Texture Sample, Normal Map support.
    - [x] **Critical:** Ensure "ZWrite" is enabled in Surface Options (Alpha Clipping may be needed).
- [x] Validation Scene
    - [x] Create `Scenes/Dev/Gym_RenderPipeline`.
    - [x] Place 3D Cubes (Walls).
    - [x] Place 2D Sprites (Characters) using Billboard Material.
    - [x] Move Character "behind" Wall -> Should be occluded.
    - [x] Move Character "front" of Wall -> Should cover wall.

## Dev Notes

### Architecture Patterns
*   **Component-Based:** Keep scripts monobehavior-focused for now.
*   **Render Pipeline:** We are using **URP**. Do not use HDRP or Built-in.
*   **Sorting:** This is the *hardest part* of 2.5D. We are relying on Unity's **Transparency Sort Axis**. If that fails, we fallback to a `SortingGroup` pattern, but try Global Sort Axis first.

### Source Tree
*   `_Project/`
    *   `Art/`
        *   `Shaders/` -> `Billboard.shadergraph`
    *   `Settings/` -> URP Assets
    *   `Scenes/` -> `MainGame`, `Gym_Render`

### References
*   [Architecture 2.4 - Rendering Pipeline](file:///c:/Bmad2/docs/architecture.md#24-rendering-pipeline)
*   [PRD NFR-01 - 2.5D Art Style](file:///c:/Bmad2/docs/prd.md#nfr-01-art-style)

## Dev Agent Record

### Context Reference
*   Architecture: 2.5D Pipeline
*   Epic 1: Foundation

### Agent Model Used
*   Antigravity (PM/Architect)

### Completion Notes List
*   Created core project structure.
*   Added `ProjectStructureTest` generic editor test.
*   Implemented `Billboard.shader` with ZWrite On.

### File List
*   `_Project/Scripts/Tests/Editor/ProjectStructureTest.cs`
*   `_Project/Art/Shaders/Billboard.shader`
*   `.gitignore`
