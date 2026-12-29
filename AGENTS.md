# CSV Desk frontend instructions

- Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.
- Never invent testimonials, logos, user counts or stats.
- Prioritize original, purposeful visual design, clear hierarchy, accessibility, and responsive craftsmanship. Read DESIGN.md before changing the interface; update it when design decisions change.
- Preserve a workspace-first utility. Keep client-side processing, file formats, search, sort, editing, undo, exports, and mobile usability intact. The deployed UI is bundled in index.html; avoid creating competing copies.
- Before calling a page done, validate DESIGN.md with Google's CLI when available, run Design Slop Cop against a local preview, fix genuine issues and rerun. Keep useful affordances when a flag is a false positive; disclose any skipped automated check.
- Test the real empty and populated states, keyboard focus and editing, phone layout, and CSV/JSON exports. Never upload real user CSV data to an external scanner.
- Ask Ashok before installing or upgrading skills, checkers, dependencies or browser binaries.
- Main automatically deploys to GitHub Pages. Make UI changes in a reviewable branch and PR; don't merge or publish without Ashok's approval.
