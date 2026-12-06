---
name: Bhavesh Patil
description: A profile-first letter on warm ink, set in serif, with a circular portrait and a quiet work list.
colors:
  ink: "#171310"
  ivory: "#f3e7d6"
  burnt-orange: "#c4622d"
  hover-fill: "#d0723a"
  peach: "#e7a06a"
  about-surface: "#221c17"
  mute: "#cbb8a4"
  line: "rgba(243, 231, 214, 0.28)"
  danger: "#ffb3b8"
  resume-paper: "#ffffff"
  resume-ink: "#16181b"
typography:
  display:
    fontFamily: "Literata, Iowan Old Style, Palatino, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(2.15rem, 1.45rem + 2.2vw, 3.35rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Literata, Iowan Old Style, Palatino, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.7rem, 1.35rem + 1.15vw, 2.55rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "0"
  body:
    fontFamily: "Literata, Iowan Old Style, Palatino, Palatino Linotype, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0"
  lead:
    fontFamily: "Literata, Iowan Old Style, Palatino, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.2rem, 1.05rem + 0.55vw, 1.55rem)"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0"
  admin:
    fontFamily: "Bricolage Grotesque, Avenir Next, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0"
---

# Design System: Bhavesh Patil

## Overview

The public site is one reading column. The ground is warm ink `#171310`. Type is ivory `#f3e7d6`. Burnt orange `#c4622d` is the action fill, the portrait ring, and the short rules. Peach `#e7a06a` is focus and hover. The home page is a letter: circular portrait, name, italic role, the locked lead, two actions, an About block, then the real project archive as titles. Other public pages sit in the same column, type, and controls.

Admin, sign-in, sign-up, and the unauthorized screen use the same tokens in a compact sans layout. They are not a second brand.

Locked public copy lives in `src/lib/profile.ts`. Employer names, internal project names, and semester details stay off the public letter. Project titles and descriptions are scrubbed at render in `src/lib/public-copy.ts`. The catalog itself is unchanged.

Source of the public reading order: `.impeccable/mocks/profile-options/profile-prototype.html`.

## Colors

### Primary

- **Burnt orange** `#c4622d` — filled actions, portrait ring, rules, selection.
- **Hover fill** `#d0723a` — filled control hover.
- **Peach** `#e7a06a` — focus ring, link hover, carets.

### Neutral

- **Ink** `#171310` — page ground and filled-button text.
- **Ivory** `#f3e7d6` — text and quiet links.
- **About surface** `#221c17` — the About block and hover cards.
- **Mute** `#cbb8a4` — secondary meta.
- **Line** `rgba(243, 231, 214, 0.28)` — full borders.
- **Record rose** `#ffb3b8` — form errors only.

### Named Rules

The column is ink. Orange is a fill and a short rule, not a page wash. The About block is the about surface plus a full border. It does not use a one-sided bar. Links rest in ivory and shift to peach. The résumé PDF stays a light native viewer.

## Typography

Public display and body are Literata, with Iowan Old Style, Palatino, and Georgia behind it. The role line and the About heading are italic. Admin and auth are Bricolage Grotesque.

### Hierarchy

The name is the only large line. The lead is larger than body and shorter than the name. About is an italic heading. Work is a smaller heading over a list. Page titles on the archive use the About heading size.

### Named Rules

The reading column stops at `46rem`. Prose inside it does not get a second, narrower measure except the lead, which stops at `38rem`. No small uppercase kickers.

## Layout

Home order: mast (portrait, name, role, navigation), lead, Get in touch, Résumé, About, Work, Contact. Navigation is one list. It sits inline when the row fits and becomes a Menu popover when it does not. Archive pages keep their filters, featured exhibits, and indexes inside the same column.

## Elevation & Depth

Surfaces are flat. The sheet carries one restrained orange wash at the top corner. The About block and hover cards are the about surface with a full border. Nothing floats on a shadow.

### Named Rules

Separate list rows with a hairline. Do not add a second card around every project. The résumé frame is a border, not a shadow.

## Shapes

The portrait is a circle with a 2px orange ring. Actions use a 0.7rem radius. The About block uses a 1rem radius. Admin controls use the existing shadcn radius.

## Components

### Buttons

Get in touch is a burnt-orange fill with ink text. Résumé is ivory type with a full inset line. Hover fills move to `#d0723a`. The line button’s border moves to peach. Admin buttons use the same primary and outline tokens through `src/components/ui/button.tsx`.

### Cards / Containers

The About block is the only editorial container. Project previews are hint popovers: screenshot, or “No screenshot on record.”, plus a short public description. On a fine pointer, hovering or focusing the title opens the hint. On a coarse pointer, a separate Preview control opens it. The title still navigates.

### Inputs / Fields

Public fields are underline inputs on ink, caret peach. Admin fields use the shared Input and Textarea primitives on the warm tokens.

### Navigation

One `nav` in the header. The button’s accessible name is Menu. The current route gets `aria-current="page"`. Hash links (About, Work, Contact) do not. Admin uses the shadcn sidebar. Confirmations is the label for `/admin/backdoors`.

### Selection and scrollbar

Selection is burnt orange with ink text. The scrollbar is orange on ink.

### Work list

Each row is the public project title. Descriptions that mention an internship, a semester, an employer, or an internal project are omitted. Parenthetical internship, semester, localhost, internal, or employer notes are stripped from titles.

### Resume frame

`/resume` embeds `/resume.pdf` with `color-scheme: only light`.

## Do's and Don'ts

### Do:

- Keep the public page a single serif column on ink.
- Use the locked lead, About heading, and three About paragraphs.
- Show the real project archive, with private parentheticals removed at render.
- Open a project preview on hover and keyboard focus, and give touch a separate Preview control.
- Keep admin compact, sans, and on the same tokens.
- Leave each admin route and action behind its own admin check.

### Don't:

- Don’t publish an employer name, an internal project name, or semester details.
- Don’t add a How I Work section or a duplicated kicker.
- Don’t use a one-sided inset bar on About.
- Don’t replace the archive with the prototype’s provisional project list.
- Don’t put screenshots, skills, or mock files in the public bundle.
- Don’t bypass auth to reach admin.
