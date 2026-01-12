# The Void's Conservatory - Epic Breakdown

**Author:** Antigravity (PM)
**Date:** 2026-01-08
**Project Level:** Green Field
**Target Scale:** 2.5D Component-Based

---

## Overview

This document provides the complete epic and story breakdown for The Void's Conservatory, decomposing the requirements from the [PRD](./prd.md) into implementable stories.

**Living Document Notice:** This is the initial version. It incorporates decisions from UX Design and Architecture.

---

## Functional Requirements Inventory

*   **FR-01 Scavenging:** Collect resources from Reality Tears.
*   **FR-02 Grafting Table:** Combine plants/items with logic tables.
*   **FR-03 Growing:** Growth stages (Seed -> Sprout -> Bloom).
*   **FR-04 Stabilization:** Aether generation to push back Void.
*   **FR-05 Tools:** Watering Can, Shears, Tape, Chronometer.
*   **FR-06 Compendium:** Track species/lore.
*   **FR-07 Dimensional Expeditions:** Travel to past eras.
*   **FR-08 Dimensional Puzzles:** Logic puzzles in dioramas.
*   **NFR-01 Art Style:** 2.5D Billboards + 3D Env.
*   **NFR-02 VFX:** High fidelity particles.

---

## Epic 1: Foundation & The Glasshouse
**Goal:** Establish the technical framework and the core 2.5D environments, allowing the player to walk and interact with the world.

### Story 1.1: Project Setup & Render Pipeline
As a developer, I want to set up the project structure and 2.5D rendering pipeline, So that we can render 2D sprites correctly in 3D space.

**Acceptance Criteria:**
*   Project initialized (Unity/Godot).
*   **Render Pipeline:** Configured for 2.5D (Orthographic Camera @ 45 deg).
*   **Billboard Shader:** Created custom shader that billboards sprites to camera but writes to Z-buffer for correct intersection.
*   **Y-Axis Sorting:** Implemented sorting logic (either via shader or sorting group) so characters stand "behind" or "in front" of objects correctly based on Y position.
*   **Grid System:** Basic 3D grid layout established for the Glasshouse floor.

**Technical Notes:** Refer to Architecture 2.4 (Rendering Pipeline).

### Story 1.2: Player Movement & Interaction Controller
As a player, I want to move my character around the glasshouse and highlight interactable objects, So that I can navigate the world.

**Acceptance Criteria:**
*   **Player Controller:** Point-and-click (NavMesh) or WASD movement implemented.
*   **Animation:** 4-directional sprite states (Idle/Walk) hooked up to Animator.
*   **Interaction Raycast:** System to detect "Interactable" components on plants/items.
*   **Juice:** On Hover, interactable sprites glow white and "Squash" slightly (UX 3.1).

**Technical Notes:** Architecture 2.2 (Garden Manager interaction layer).

### Story 1.3: The Void Manager (Visuals)
As a player, I want to see the Void visual effects outside the glass, So that I feel the atmospheric threat.

**Acceptance Criteria:**
*   **Void Manager:** Script creating a singleton `EntropyValue` (0-1000).
*   **External Shader:** A scrolling "Static/Glitch" shader applied to a skybox or planes outside windows.
*   **Reactive:** Shader intensity (alpha/speed) link to `EntropyValue`. Higher entropy = darker/faster glitch.

**Technical Notes:** Architecture 2.3 (Void Manager).

---

## Epic 2: The Core Look (Green Thumb)
**Goal:** Implement the farming cycle: Planting, Watering, Growing, and Harvesting.

### Story 2.1: The Pot & Growth FSM
As a player, I want to plant a seed and watch it change stages, So that I can grow resources.

**Acceptance Criteria:**
*   **Pot Prefab:** Placeable grid object.
*   **State Machine:** Implements `Seed -> Sprout -> Juvenile -> Mature` states.
*   **Visuals:** Different sprite for each stage.
*   **Time:** Growth advances based on `TimeManager` ticks (debug speed controls).

**Technical Notes:** Architecture 2.2 (Plant State Machine).

### Story 2.2: Tool Interactions (Water & Shears)
As a player, I want to use tools on plants, So that I can care for them.

**Acceptance Criteria:**
*   **Toolbelt UI:** Diegetic scroll/select (UX 3.1).
*   **Watering:** Clicking with Can plays water particle FX and advances growth condition.
*   **Shears:** Clicking with Shears on varying growth stages produces different "Clippings" (Items).
*   **Feedback:** Sound effect for snippet/splash.

### Story 2.3: Aether Generation logic
As a player, I want my plants to generate Aether, So that the Void is pushed back.

**Acceptance Criteria:**
*   **System:** Every X seconds, calculate sum of `Stability` trait of all Mature plants.
*   **Feedback:** "Pulse" VFX from plants (Teal ripple) (UX 4).
*   **Effect:** Reduce `EntropyValue` in VoidManager.

---

## Epic 3: The Alchemist (Genetics & Grafting)
**Goal:** The complex UI and Logic systems for creating new species.

### Story 3.1: Genetics Logic Core
As a developer, I want to implement the deterministic breeding logic, So that the game can calculate hybrid results.

**Acceptance Criteria:**
*   **Genome Class:** Data structure (ID, Trait A, Trait B, Stability).
*   **Combination Function:** `Combine(Genome A, Genome B)` returns new Genome.
*   **Logic Table:** ScriptableObject defining valid "Synergy" pairs (e.g., Fire+Ice=Steam ID).
*   **Fallback:** If no synergy, result is parent A or B with mutated stats.

**Technical Notes:** Architecture 2.1 (Genetics System). (Unit Tests required).

### Story 3.2: The Grafting Table UI
As a player, I want to physically drag-and-drop plants to combine them, So that I can discover new species.

**Acceptance Criteria:**
*   **View:** Transition to 2D close-up of desk (UX 3.3).
*   **Slots:** Two input slots for "Clippings", one center "Binding Area".
*   **Tape Mechanic:** Player must drag mouse across the center to apply "Tape".
*   **Result:** Visual flash (Gold sparks) and output Item spawns.

**Technical Notes:** Architecture 2.1. This is a UI-heavy task involving 2D physics or masking for the tape effect.

---

## Epic 4: Expeditions (Dimensional Travel)
**Goal:** The integration of the DimensionManager and the Travel mechanics.

### Story 4.1: Dimension Manager & Scene Loading
As a developer, I want to load "Diorama" scenes additively, So that the player can travel to the past without reloading the whole game.

**Acceptance Criteria:**
*   **DimensionManager:** Methods `LoadDimension(EraID)` and `ReturnToGarden()`.
*   **Scene Architecture:** Main Garden stays loaded (suspended). Diorama loads on top.
*   **Transition:** Fade to white/mask transition effect.

**Technical Notes:** Architecture 2.5 (Dimension Manager).

### Story 4.2: Map of Moments UI
As a player, I want to select a past era to visit, So that I can find new plants.

**Acceptance Criteria:**
*   **UI Object:** "Map Table" in the glasshouse interactable.
*   **View:** Top level timeline view (UX 3.5).
*   **Nodes:** Clickable eras (Clockwork, Crystal).
*   **Cost Check:** logic to check if player has "Void Dust".

### Story 4.3: Puzzle Mechanism Framework
As a developer, I want a base system for interactive environmental puzzles, So that we can build unique challenges for each era.

**Acceptance Criteria:**
*   **Puzzle Base Class:** `Interaction`, `SolveState`, `OnSolve` event.
*   **Example Implementation:** A simple "Rotate to align" puzzle (Clockwork era style).
*   **Reward:** On solve, instantiate the "Ancestral Plant" item.

---

## Summary
The project is broken down into **4 Major Epics** covering 11 Stories.
*   **Epic 1:** Sets the visual and movement foundation.
*   **Epic 2:** Builds the cozy farming loop.
*   **Epic 3:** Adds the deep puzzle/genetics layer.
*   **Epic 4:** Adds the adventure/exploration layer.

This structure allows us to have a walkable, playable "Walking Sim" by end of Epic 1, a "Farming Sim" by Epic 2, and the full game loop by Epic 3.
