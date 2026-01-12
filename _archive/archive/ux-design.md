# UX Design: The Void's Conservatory
**Version:** 1.0
**Status:** Draft
**Date:** 2026-01-08
**Related:** [PRD](file:///c:/Bmad2/docs/prd.md)

## 1. Design Philosophy
**"Tactile Melancholy"**
Every interaction should feel physical and grounded to contrast with the abstract, glitching Void outside.
*   **Diegetic:** No floating menus. Interfaces are objects in the world.
*   **Juicy:** Inputs have immediate, exaggerated feedback (squash/stretch, particles).
*   **Reading Ease:** While fonts are "handwritten," readability is paramount. Tooltips are clean sans-serif overlays.

## 2. Visual Hierarchy (2.5D)
*   **Layer 1 (Background):** The Void. 3D swirling particle effects. Grey/White static.
*   **Layer 2 (Midground):** The Glasshouse Structure. 3D Victorian ironwork.
*   **Layer 3 (Playground):** The Plants and Character. 2D Billboards (sprites that always face camera or rotate).
*   **Layer 4 (Foreground UI):** The "Lens" - Vignette, dust motes, and UI elements placed *on* the screen glass (rarely used, mostly diegetic).

## 3. Key Screens & Interactions

### 3.1 Main Gameplay (The Conservatory)
**View:** Isometric or High-Angle 3D.
**Elements:**
*   **The Player:** Moves via point-and-click or WASD.
*   **Plants:** Interactive objects.
    *   *Hover:* Mild white outline glow + "Squash" animation.
    *   *Click:* Character walks to plant.
    *   *Interaction:* Progress bar is a "filling liquid" graphic near the plant, not a floating colorful bar.
*   **Inventory (The Toolbelt):**
    *   Visible on character model or bottom center.
    *   *Tools:* Watering Can, Shears, Tape.
    *   *Selection:* Mouse wheel scrolls through tools physically popping up.

### 3.2 The Scavenge View (The Window)
**Transition:** Camera zooms from isometric to First-Person looking out a specific window.
**Interaction:**
*   **Reality Tears:** Glowing cracks in the air outside.
*   **Action:** Click and drag to "pull" the tear open.
*   **Feedback:** Screen shake, breaking glass sound, and a "Glitch Seed" object physically falls onto the window sill.

### 3.3 The Grafting Table (Close-Up UI)
**View:** Static 2D Close-up of a wooden desk.
**Layout:**
*   **Left Slot:** Plant Cutting A (Paper sketch style that turns real).
*   **Right Slot:** Plant Cutting B.
*   **Center:** The Binding Area.
*   **Mechanic:**
    *   Drag Tool (Tape) across the two cuttings.
    *   *Visual:* Tape physically appears where you drag. Use logic to determine "quality" of graft based on how straight/clean the drag was (Game feel).
    *   *Success:* Explosion of gold sparks (Kintsugi style). The new Hybrid Plant appears.

### 3.4 The Compendium
**View:** An open book taking up 80% of screen.
**Interaction:**
*   **Page Turning:** Drag corner to turn. Satisfying paper weight.
*   **Entries:** Hand-drawn botanical illustrations that animate slightly on hover.
### 3.5 The Map of Moments (Travel UI)
**Transition:** Activated by placing the *Chronometer* on the map table.
**View:** Top-down view of a "Timeline" represented as a tree ring or constellation map.
**Interaction:**
*   **Nodes:** Glowing points represent accessible "Memory Echoes."
*   **Cost:** Hovering highlights the "Void Dust" fuel cost.
*   **Travel:** Long-press to channel Aether and warp.

### 3.6 Puzzle Interfaces (Diegetic)
**Context:** When attempting to harvest an Ancestral Plant in an Expedition.
**View:** Extreme Close-up (like The Room series).
**Mechanics:**
*   **Clockwork Age:** Rotating gears to align a symbol. Mouse drag to rotate.
*   **Crystal Age:** Rotating lenses to refract a light beam onto the plant.
*   **Feedback:** Mechanical clicks, humming lights. On solve, the mechanism physically opens to reveal the plant.

## 4. Feedback & FX ("Juice")
*   **Planting:** Dirt particles fly up. Pot shakes.
*   **Watering:** Water stream bends with physics. Soil darkens instantly.
*   **Aether Pulse:** When a plant stabilizes, a wave of teal distortion pushes the background Void static away, clarifying the view for a few seconds.

## 5. Input Map
| Action | Mouse | Gamepad |
| :--- | :--- | :--- |
| Move | Left Click (Point) | Left Stick |
| Interact | Left Click | A / Cross |
| Tool Select | Scroll Wheel | Bumpers (L1/R1) |
| Cancel/Back | Right Click | B / Circle |
| Menu (Compendium) | Tab / Icon Click | Select / Back |

## 6. Accessibility
*   **Dyslexia Font:** Option to toggle handwritten text to standard sans-serif.
*   **Colorblind Mode:** Critical for grafting logic (colors often denote traits). Use patterns/shapes in addition to color for all trait indicators.
*   **Screen Shake:** Slider 0-100%.
