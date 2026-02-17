---
description: Styling guidelines for UI consistency
---

# UI Styling Guidelines

To maintain a clean, modern, and readable user interface, follow these styling rules:

1.  **Text Case**:
    *   Use **Sentence case** for headers, labels, buttons, and badges.
    *   Avoid `uppercase` and `tracking-wider` classes.
    *   Example: Use "Total Revenue" instead of "TOTAL REVENUE".

2.  **Badges**:
    *   Keep badges compact and legible.
    *   Use sentence case for status text (e.g., "Active", "Pending").
    *   Avoid excessive letter spacing.

3.  **Font Weight**:
    *   Use `font-bold` for emphasis, but rely on color and size hierarchy rather than capitalization.
    *   `text-xs` or `text-sm` is preferred for secondary labels.

4.  **Buttons**:
    *   Button text should be in Sentence case.
    *   Primary actions should be prominent but not shouting.

## Checking for Regressions

When reviewing code or adding new features, search for `uppercase` and `tracking-wider` to ensure they are not being reintroduced unnecessarily.

```bash
grep -r "uppercase" packages/frontend/src/pages
grep -r "tracking-wider" packages/frontend/src/pages
```
