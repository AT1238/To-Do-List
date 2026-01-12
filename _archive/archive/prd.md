# Product Requirements Document (PRD): The Void's Conservatory
**Version:** 1.0
**Status:** Approved for Implementation
**Date:** 2026-01-08
**Related Documents:** [Product Brief](file:///C:/Users/HP/.gemini/antigravity/brain/8ad80f63-951c-4e5f-8c46-2733f07cc808/product-brief.md)

## 1. Introduction
**The Void's Conservatory** is a cozy, narrative-driven 2.5D simulation game where players manage a Victorian glasshouse at the end of time. The core loop involves breeding entropy-resistant flora to hold back the encroaching "Void."

**Goal:** Create an emotionally resonant, visually stunning experience that blends "cozy" farming mechanics with a "brain-scratching" genetics puzzle system.

## 2. User Personas
*   **The Cozy Gamer:** Loves *Stardew Valley* and *Animal Crossing*. Wants relaxation, aesthetics, and low-stress loops.
*   **The Optimizer:** Loves *Factorio* and genetics sims. Wants deep systems, efficient combos, and discovery.
*   **The Aesthete:** Drawn to high-fidelity 2.5D art and ASMR audio. Plays for the "vibes" and visual satisfaction.

## 3. Functional Requirements

### 3.1 Core Loop: Scavenge → Expedition → Graft → Stabilize
*   **FR-01 Scavenging:** Players collect basic resources from Reality Tears.
*   **FR-07 Dimensional Expeditions (NEW):** Players travel to "Memory Echoes" (Past Eras) to harvest unique Ancestral Plants.
    *   *Travel:* Requires "Void Dust" fuel.
    *   *Gameplay:* Exploration of small, contained dioramas of the past.
    *   *Harvesting:* Requires solving environmental logic puzzles (see FR-08).
*   **FR-02 Grafting Table:** Combine Ancestral Plants to create hybrids.
*   **FR-03 Growing:** Standard growth loop.
*   **FR-04 Stabilization:** Aether generation.

### 3.2 Inventory & Management
*   **FR-05 Tools:** Watering Can, Shears, Tape, *Chronometer* (for travel).
*   **FR-06 Compendium:** Tracks species and Dimension lore.
*   **FR-08 Dimensional Puzzles:**
    *   Each dimension has a unique puzzle mechanic to "unlock" the plant.
    *   *Example:* Creating a shadow puppet path, repairing a steam mechanism, tuning a crystal logic gate.

## 4. Non-Functional Requirements (NFRs)

### 4.1 Visuals (Critical)
*   **NFR-01 Art Style:** 2.5D implementation.
    *   3D Backgrounds: The Glasshouse structure, external Void.
    *   2D Sprites: Plants, Tools, UI, Character (Billboard style).
*   **NFR-02 VFX:** High-fidelity particle effects.
    *   "Glitch" effects for the Void.
    *   Bioluminescent glow for plants.
    *   Liquid/Magic particles for grafting success.

### 4.2 Audio
*   **NFR-03 Diegetic Sound:** All UI interactions must sound physical (paper crinkle, glass cling, scissor snip).
*   **NFR-04 Adaptive Music:** Background track layers (stems) fade in/out based on the number of "singing" plants in the garden.

### 4.3 Technical
*   **NFR-05 Platform:** PC (Windows).
*   **NFR-06 Input:** Mouse & Keyboard (Primary), Controller support (Secondary).

## 5. User Stories

### Epic 1: The Garden
*   **US-1.1:** As a player, I want to plant a seed in a pot so that it begins to grow.
*   **US-1.2:** As a player, I want to water my plant so that it advances to the next growth stage.
*   **US-1.3:** As a player, I want to harvest a bloom to get more seeds/resources.

### Epic 2: The Laboratory (Grafting)
*   **US-2.1:** As a player, I want to open the Grafting Interface to combine two different plant cuttings.
*   **US-2.2:** As a player, I want to see a preview of the "success chance" before I commit resources.
*   **US-2.3:** As a player, I want a satisfying visual effect when a new hybrid is created so I feel accomplished.

### Epic 3: The Void
*   **US-3.1:** As a player, I want to see the Void visually encroaching on the windows if I don't generate Aether.
*   **US-3.2:** As a player, I want to collect Glitch objects from the Void to use as rare crafting materials.

### Epic 4: Expeditions (Dimensional Travel)
*   **US-4.1:** As a player, I want to enter a "Reality Tear" to travel to a specific past era (e.g., The Clockwork Age).
*   **US-4.2:** As a player, I want to explore a small diorama to find a hidden Ancestral Plant.
*   **US-4.3:** As a player, I want to solve a logic puzzle (e.g., aligning gears) to free the plant for harvest.
*   **US-4.4:** As a player, I want to bring the plant back to the Glasshouse (Present) to use in grafting.

## 6. UX/UI Requirements
*   **Diegetic UI:** Menus should look like objects in the world (Clipboards, Books).
*   **Juice:** Buttons should squash/stretch on hover. Tooltips should fade in/out smoothly.

## 7. Risks & Open Questions
*   **Risk:** 2.5D physics/depth sorting can be tricky with 2D sprites. *Mitigation:* Prototype camera angle and billboard shaders early.
*   **Question:** How punishing is the Void? *Decision:* It should never destroy progress, only pause growth or reduce efficiency (Cozy > Stress).
