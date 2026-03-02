# Specification

## Summary
**Goal:** Make the published draft ready to share by adding a simple share control and verifying it works cleanly when deployed publicly.

**Planned changes:**
- Add a visible in-app “Share” button that copies the current page URL (`window.location.href`) to the clipboard when supported.
- Provide clear English success feedback on copy success and a clear English fallback message (optionally revealing the URL in a selectable field) when clipboard copy is unavailable or fails.
- Run a production-readiness pass to ensure the app boots without console errors and all referenced static assets load correctly when served from an IC asset canister (including `./assets/generated/*` images and `./assets/sfx/wheel-spin.mp3`).

**User-visible outcome:** Users can click “Share” to copy the current link (or see instructions/URL to copy manually), and the deployed app loads reliably with no broken assets or console errors during core interactions.
