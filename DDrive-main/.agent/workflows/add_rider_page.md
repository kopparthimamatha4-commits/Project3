---
description: How to add a new page to the Rider App
---

1.  **Create the Page Component**:
    -   Create a new file in `packages/frontend/src/pages/rider/` (e.g., `newPage.tsx`).
    -   Use the `RiderLayout` component to wrap your page content.
    -   Ensure consistent styling by using Tailwind CSS classes like `p-4 lg:p-8`, `bg-slate-50`, and `max-w-7xl`.

2.  **Add to Sidebar**:
    -   Open `packages/frontend/src/components/rider/layout/RiderSidebar.tsx`.
    -   Import an appropriate icon from `lucide-react`.
    -   Add a new object to the `menuItems` array with `icon`, `label`, and `href` (pointing to your new page route).

3.  **Test Navigation**:
    -   Run the development server (`npm run dev`).
    -   Verify that the new link appears in the sidebar and navigates correctly to your new page.
