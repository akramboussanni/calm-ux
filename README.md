# calm-ux

A Claude skill for fixing and designing the UX of a screen so it is calm,
legible and predictable: easy to take in at a glance, and easy to stay on.

It covers what a person actually experiences:

- **Structure**: one item at a time, or one page per thing, and what to cut.
- **Placement**: inline, fold, menu, popover, side panel, sheet, dialog or page.
- **Interaction**: act on the thing itself. Click to edit, hover for actions,
  drag to move, click empty space to add, type to search.
- **Scrolling**: decided by what it costs in attention, not by habit.
- **Hierarchy**: a ladder of type sizes and tones, one primary action.
- **Colour and surfaces**: colours that agree, fewer outlines, and how to avoid
  the generic, machine-made look.
- **Consistency and balance**: shared components, one scale each, even spacing.
- **Predictability**: nothing moves under you, undo over confirm, warn don't block.

It works from the rendered screen, not the code: screenshots first, then blind
critic subagents who are shown only the picture, then a countable audit.

## Install

Clone it into your skills folder:

```bash
git clone https://github.com/akramboussanni/calm-ux ~/.claude/skills/calm-ux
```

Then ask Claude to review or fix a screen, or to build one.

## What's inside

| File | What it is |
|---|---|
| `SKILL.md` | The method and the rules, each with its reason |
| `references/principles.md` | The common principles underneath (Gestalt, Hick, Fitts, Nielsen, colour, WCAG) |
| `references/reference-apps.md` | Two apps the rules were drawn from, with real numbers |
| `references/author-notes.md` | The corrections that shaped the rules |
| `scripts/audit.js` | Paste into a browser console on any page for a countable report |
| `assets/` | A made-up bad and good version of the same screen, as HTML and PNG |

## The audit script on its own

Open any page, paste `scripts/audit.js` into the console, and read the `flags`:
page length, nested scrollers, font sizes, contrast, hues, radii, outlined
boxes, shadows, gradients, blur, emoji, filled buttons and small targets.

## Licence

MIT
