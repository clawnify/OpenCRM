---
version: alpha
name: OpenCRM
description: >-
  OpenCRM's own design layer. It sets only what is particular to this app;
  everything else follows the Clawnify app design system, which every build
  brings in fresh, so an improvement to the platform's design reaches this
  app on its next build.

colors:
  accent: "#DF3656"   # coral, oklch(0.6 0.204 15.7): the app icon. Never a button.
---

# OpenCRM design

OpenCRM follows the Clawnify app design system for everything this file does
not mention: white surfaces, an ink primary button (one per screen), a 40px
toolbar with its title in 14px / 600, 28px buttons at an 8px corner,
inset-ring edges instead of painted card borders, Inter at 15px body and 13px
in tables and pills, sentence-case labels, and the status and category colour
families. The tokens live in `src/client/styles.css` (light and `.dark`), and
components use only those tokens.

## What is particular to this app

- **Accent: coral**, the platform default (`--accent-brand`). It colours the
  app icon in the sidebar's brand row and nothing else in the chrome.
- **Record types own a colour** in the navigation: Contacts blue, Companies
  violet, Deals green, Customers orange (`app.tsx`).
- **A list opens a record beside it.** Contacts, Companies and Deals open the
  clicked record in a side panel (`?record=<id>`), whose 40px header meets the
  toolbar's line; its expand button opens the record's own page
  (`/contacts/<id>`), which has the details column, the tab strip and the
  sections of the design system's record page.
- **Colour is data.** A badge (status, industry), an avatar or a company tag
  takes a category family by hashing its value, so the same value always gets
  the same colour (`categoryToken` in `src/client/lib/utils.ts`). Custom-field
  badges first map common words to the status families (`won`, `hot`,
  `active` to success; `pending`, `warm` to warning; `lost`, `churned` to
  danger; `lead`, `new`, `open` to info) and hash the rest
  (`src/client/lib/custom-fields.tsx`).
- **Integrations show as one pill** in the Contacts toolbar: an icon per connection
  (Gmail, Google Calendar, Slack), dimmed when not connected, and a green dot
  once all are connected, never a warning colour. Inside the Clawnify
  dashboard it is not drawn, because the dashboard's own top bar shows it. An
  action that needs a missing connection stays visible, disabled, with a title
  saying what to connect.
- **Email is written in a docked composer**, bottom right like a mail client,
  that can be minimised or expanded and never covers an open record panel. An
  email is read in a dialog. Both have a 40px header with the title in
  14px / 600.
- **The sidebar folds to icons** with the button at the right of its brand
  row; on a phone the brand row stays as the strip's first stop, so the way
  home is always there.
