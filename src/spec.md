# Specification

## Summary
**Goal:** Build a single-page anniversary-themed month counter and timeline from March 2023 through March 2026 (inclusive), showing progress based on the user’s local date and pairing each month with a cute couple quote.

**Planned changes:**
- Display the start month (March 2023) and end month (March 2026), the total inclusive month count, and the current month position (or an outside-range status).
- Render a month-by-month timeline from Mar 2023 to Mar 2026, with each month labeled and showing an embedded cute couple quote (>=12 unique quotes, repeating as needed).
- Add navigation to jump to any month (e.g., select + previous/next), auto-scroll/focus the chosen entry, and visually distinguish the selected/current month.
- Apply a coherent romantic theme (no blue/purple), ensuring readable typography, consistent styling, and responsive layout.
- Add and render static generated images from `frontend/public/assets/generated` as part of the page design (responsive, no layout shift, no backend calls).

**User-visible outcome:** Users can view a romantic 3-year anniversary timeline, see how many months are in the full Mar 2023–Mar 2026 range, see which month they are currently in (or whether it hasn’t started/has completed), browse all months with cute couple quotes, and jump directly to any month.
