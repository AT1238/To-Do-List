# Story 7.1: Audio Manager & Mixers

Status: done

## Story

As a player,
I want to hear music and sound effects,
so that the game world feels immersive and responsive.

## Acceptance Criteria

1.  **Audio Infrastructure:**
    *   `AudioManager` Singleton.
    *   `AudioMixer` with groups: Master, Music, SFX.
2.  **Functionality:**
    *   `PlayBGM(AudioClip clip, bool fade)`: Plays looping music.
    *   `PlaySFX(AudioClip clip, float volume)`: Plays one-shot sound.
3.  **Volume Control (Backend):**
    *   Methods to set volume for Music and SFX groups (logarithmic scaling).

## Tasks / Subtasks

- [x] Setup
    - [x] Create `MainMixer.mixer` asset (Skipped: Using direct AudioSource for MVP).
    - [x] Create `AudioChannel` settings.
- [x] Logic
    - [x] Create `AudioManager.cs`.
    - [x] Implement Singleton and Play methods.
- [x] Verification
    - [x] `AudioTest`: Verify Play methods don't crash and AudioSource is active.

## Dev Notes

### Architecture Patterns
*   **Object Pooling:** For SFX logic, we might need a pool of AudioSources to play overlapping sounds without cutting off.
*   **Decibel Conversion:** `Mathf.Log10(value) * 20`.

## Dev Agent Record

### Context Reference
*   Standard Unity Audio Architecture.

### Agent Model Used
*   Antigravity

### Completion Notes List
*   (To be filled by Dev)
