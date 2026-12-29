---
version: alpha
name: CSV Desk
description: "A browser-based data desk: a calm, precise utility built around the working table."
colors:
  primary: "#1B574A"
  on-primary: "#FFFFFF"
  primary-hover: "#124237"
  ink: "#202D29"
  muted: "#52635B"
  surface: "#FFFFFF"
  canvas: "#F4F5F1"
  line: "#CAD2CB"
  selection: "#E9F3ED"
typography:
  display:
    fontFamily: "system-ui, sans-serif"
    fontSize: 2.5rem
    fontWeight: 650
    lineHeight: 1.15
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: 1rem
    lineHeight: 1.6
  data:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: 0.8125rem
    lineHeight: 1.5
rounded:
  control: 5px
  workspace: 9px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  quiet-text:
    textColor: "{colors.muted}"
  column-header:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
  cell-edit:
    backgroundColor: "{colors.selection}"
    textColor: "{colors.ink}"
  divider:
    backgroundColor: "{colors.line}"
  workspace:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.workspace}"
    padding: 16px
---
## Overview
CSV Desk is a utility, not a sales site. The real workspace is the first substantial object on the page; visitors should open a file without scrolling on desktop. Use an understated, paper-like surface and deep botanical ink. The visual identity comes from the working grid, careful alignment, and readable typography, not illustrations or decoration.

## Colors
Use a quiet warm-neutral canvas, white working surfaces, charcoal ink, and a single deep green action color. Reserve pale green for active selection and file-drop feedback. Border color defines the tool's structure. Keep normal text at WCAG AA contrast.

## Typography
Use the installed system sans stack for fast rendering and a single coherent voice. Apply tabular numerals or monospace to data, filenames, column positions, and file status where useful. Keep ordinary headings short and sentence case; never color an isolated headline word for effect.

## Layout
The desktop content is centered at a maximum of 1200px with 24px gutters. The introduction is concise and left-aligned. Keep file controls, table status, search, and exports in one visual workspace. On mobile, stack or wrap tools; the data table alone may scroll horizontally. Guide content is a quiet two-column editorial section on wide screens and a single column on smaller screens.

## Elevation
Use fine borders and solid surfaces. No gradients, fake windows, glass, decorative glows, or raised cards competing with the data.

## Shapes
Controls have 5px corners. The workspace has 9px corners. No decorative pills.

## Motion
Use short, restrained feedback for focus and drag-and-drop. Respect reduced-motion preferences.

## Voice & Content Strategy
Direct action labels: Open file, Try sample, Search rows, Undo, Export CSV, Export JSON. Explain only supported formats, local processing, how to edit, and how to save. Examples must be identified as sample data. Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining. Never invent testimonials, logos, user counts or stats.

## Components
- Primary button: creates the next obvious task, opening a local file.
- Workspace: toolbar, empty drop target, editable grid, and real status.
- Data table: sticky headers, visible sort direction, accessible keyboard edit entry, numeric alignment for row numbers, legible overflow.
- Guide: plain, readable documentation with real answers to common questions.

## Do's and Don'ts
- Inspect both the empty and populated workspace on desktop and phone.
- Keep file handling local and avoid introducing a runtime dependency.
- Do not replace a useful UI state with a fake promotional preview.
- Do not sacrifice accessibility or usability to obtain a lower detector score.
