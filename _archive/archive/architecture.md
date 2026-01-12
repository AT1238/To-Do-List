# System Architecture: The Void's Conservatory
**Version:** 1.0
**Status:** Draft
**Date:** 2026-01-08
**Related:** [PRD](file:///c:/Bmad2/docs/prd.md) | [UX Design](file:///c:/Bmad2/docs/ux-design.md)

## 1. Architectural Overview
The game uses a **Component-Based Architecture** (e.g., Unity/Godot style) to manage the complex interactions between the 3D world, 2D entities, and the genetics simulation.

### Core Systems Diagram
```mermaid
graph TD
    GameManager --> TimeManager
    GameManager --> VoidManager
    GameManager --> SaveSystem
    
    InventoryManager --> ItemDatabase
    InventoryManager --> UIManager
    
    GardenManager --> PlantController
    PlantController --> GeneticsSystem
    
    GeneticsSystem --> TraitDatabase
    GeneticsSystem --> CombinationLogic
    
    RenderPipeline --> CameraController
    RenderPipeline --> BillboardSystem
    RenderPipeline --> VFXManager
```

## 2. Core Systems

### 2.1 The Genetics System (Logic Layer)
This is the "Brain" of the game. It creates deterministic outputs from inputs.
*   **Genome Structure:**
    *   `PlantID` (Base Species)
    *   `Trait_A` (Dominant, Visual)
    *   `Trait_B` (Recessive, Stat-based)
    *   `Stability` (Float 0-100)
*   **Combination Logic:**
    *   `Combine(Genome A, Genome B, Catalyst)` -> `Genome Result`
    *   *Algorithm:* Checks logic table for "Synergy Matches" (e.g., Fire + Ice = Steam). If no match, uses Weighted Random inheritance of parents.

### 2.2 The Garden Manager (Interaction Layer)
Manages the state of all active plants.
*   **Grid System:** The Glasshouse is a 3D grid. Each cell holds a `PlantContainer` object.
*   **State Machine (Plant):** `Seed` -> `Sprout` -> `Juvenile` -> `Mature` -> `Withered` (if Void wins).
*   **Aether Generation:** Ticks every game-hour. Aggregates "Stability" of all active plants to update `VoidManager`.

### 2.3 Void Manager (Entropy Layer)
Controls the global threat.
*   **Entropy Value:** Global float (0-1000). Increases over time. Decreased by Aether.
*   **Visual State:** The value drives shader parameters on the Glasshouse windows (Opacity, Distortion, Crack Growth).
*   **Reality Tears:** Spawns interactive objects at specific Entropy thresholds.

### 2.4 Rendering Pipeline (2.5D)
*   **Camera:** Orthographic projection angled at 45 degrees.
*   **Billboard System:**
    *   All plants and characters are 2D sprites on quads.
    *   *Y-Axis Sorting:* Custom shader to ensure sprites sort correctly based on their 3D depth position.
### 2.5 Dimension & Puzzle Manager (New)
Handles the "Expedition" gameplay loop.
*   **Scene Management:** Additive loading of "Diorama Scenes" (The Past) while keeping the Main Garden in a suspended state (or unloaded for memory).
*   **DimensionDef:** ScriptableObject defining:
    *   `EraID` (Clockwork, Crystal, Overgrowth)
    *   `PuzzlePrefab` (The logic puzzle for this era)
    *   `PlantRewardID`
*   **PuzzleSystem:**
    *   Abstract base class `PuzzleMechanism`.
    *   Events: `OnPuzzleSolved` -> Trigger animation -> Add item to Inventory -> Return Button appears.

## 3. Data Architecture
*   **Static Data (ScriptableObjects/JSON):**
    *   `PlantDatabase`: Definitions of all base species.
    *   `TraitTable`: Definitions of all magical effects.
    *   `GraftingRecipes`: Specific combinations for "Unique" plants.
*   **Dynamic Data (Save File):**
    *   `InventoryList`: Items held.
    *   `GardenGrid`: Serialization of every plot (Plant Genome, Growth %, Pot Type).
    *   `GlobalState`: Time, Entropy Level, Unlocks.

## 4. Technical Constraints & Performance
*   **Particle Count:** Soft cap of 1000 active particles for Void effects to maintain framerate on lower-end PCs.
*   **Texture Memory:** High res 2D sprites require texture atlasing to reduce draw calls.
*   **Input Latency:** Grafting mechanics require <16ms response for "Juice" timing.

## 5. Implementation Roadmap
1.  **Prototype Phase:** "Grey box" grafting logic and grid placement. No art.
2.  **Visual Spike:** Prove 2.5D billboard shader and Void VFX.
3.  **Alpha:** Core loop playable (Scavenge -> Graft -> Grow).
4.  **Beta:** Full content (Traits, Plants) and narrative integration.
