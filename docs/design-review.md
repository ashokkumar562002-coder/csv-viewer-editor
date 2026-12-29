# CSV Desk design review

## Workflow

This project uses the [Google DESIGN.md specification](https://github.com/google-labs-code/design.md). Keep the design tokens and rationale in DESIGN.md consistent with the implemented UI. The project follows the two anti-slop guidance rules in AGENTS.md.

The [daily.dev Slop Bench](https://daily.dev/slop-bench.md) reported the Google DESIGN.md write/lint/build workflow as the best of the tested GPT-6.2 Sol (Codex) setups: slop score 7.3 versus 18.8 for the one-line rule and 19.0 for no skill (lower is better). This result is model- and task-specific, not a guarantee of good design.

Run the following from the repository only **after Ashok approves any required installs**:

```bash
# Validate design tokens
npx @google/design.md@0.5.0 lint DESIGN.md

# Serve the candidate locally; use a second terminal for the audit.
python -m http.server 8765
npx github:AdrianKrebs/design-slop-cop#e2fab6ce71ac5aef06663205d245a5b7ed96da75 http://127.0.0.1:8765/ --json
```

The detector is one part of the review, not a substitute for human judgment. Do not feed actual private CSV contents into an external service. It must run again after fixing genuine findings. Inspect desktop and mobile, check contrast/focus, and exercise the real file workflow before merging.

## Review results — 29 December 2026

- Google DESIGN.md CLI 0.5.0: zero errors, zero warnings.
- Design Slop Cop: current source snapshot **14/100 (2/14 patterns)**, revised source **0/100 (0/14 patterns)**. The two before flags were mixed hero colors and a generic FAQ accordion. The redesign uses a single-color headline and ordinary explanatory documentation while preserving the information.
- Tool version: AdrianKrebs/design-slop-cop commit `e2fab6ce71ac5aef06663205d245a5b7ed96da75`. Both snapshots were served locally and scored using the same upstream detector and analyzePage implementation with a compatible headless Chromium binary because the regular Playwright browser download was blocked.
- Browser smoke test passed: initial empty state, sample load, cross-column search, numeric sort, keyboard and mouse cell editing, Escape cancel, undo, CSV and JSON downloaded file content, TSV upload, and clearing. No page errors observed.
- Reviewed desktop 1440px and mobile 375px in both empty and populated states; no document overflow at 320, 375 or 768px. Data table horizontal scrolling is intentional.
- No runtime libraries or remote font requests were introduced. Existing SEO metadata and schema remain; live deployment and `main` were not changed.

The coding environment's global Codex instructions path was read-only, so the persistent guidance is in this repository's AGENTS.md. To apply the two rules across all local Codex projects, add them to your own writable global `~/.codex/AGENTS.md` as well.
