---
description: How to customize the idle (non-hover) stance of the AuthDoorIcon
---

This workflow describes how to modify the default static pose of the person in the `AuthDoorIcon` component (e.g., to make them stand in a "Walking Stance" instead of vertically).

1.  **Locate the Component**:
    Open `packages/frontend/src/components/ui/AuthDoorIcon.tsx`.

2.  **Define Idle State CSS**:
    Inside the `<style>` block, locate or add default rules for the limb classes (`.leg-left`, `.leg-right`, `.arm-left`, `.arm-right`). These rules apply when the `.group:hover` state is *not* active.

    Example for "Walking Stance":
    ```css
    /* IDLE STATE (Default) */
    .leg-left { transform: rotate(25deg); }
    .leg-right { transform: rotate(-25deg); }
    .arm-left { transform: rotate(-30deg); }
    .arm-right { transform: rotate(30deg); }
    ```

3.  **Update Animation Start Keyframes**:
    Ensure the `0%` keyframe of every animation (`legLeftAnim`, `armRightSequence`, etc.) matches these idle values. This prevents the character from "snapping" to a different position when the hover animation begins.

    Example:
    ```css
    @keyframes legLeftAnim {
        0% { transform: rotate(25deg); } /* Must match Idle State */
        10% { transform: rotate(-10deg); } /* Next frame of animation */
        /* ... rest of animation */
    }
    ```

4.  **Verify Transitions**:
    Check that the animation flows smoothly from the `0%` state into the rest of the sequence (e.g., walking towards the door).
