---
type: document
status: active
created: 2026-12-30
updated: 2026-12-30
summary: Kanopy's visual direction, colors, type and interface rules
---

# UI design

Plain, list-first layout for scanning records: ruled rows, no cards or decoration.

- **Font:** Public Sans, the typeface made for US government sites.
- **Colors:** semantic tokens in `src/app/globals.css`, light and dark. Leaf green is for actions and government projects, indigo for software. Text pairs measure at least 6:1, control borders at least 3:1. Use the tokens, not raw hex values.
- **Shared styles:** `button-primary`, `field` and `text-link` utilities in the same file.
- **Search:** runs on submit. The URL holds the query and type filter, so links and the back button work.
- **Targets:** controls are at least 44px high. Project type is always written out, never shown by color alone.
- The `ui-ux-pro-max` suggestion (mint background, orange accent) was not used: too decorative for long lists.
