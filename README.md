# MLS — Motion, Logic & Structure

A responsive, text-first static site for a founder-led, independent applied R&D practice. The site describes research themes, service areas, working principles and an honest contact placeholder without inventing people, credentials, clients, projects or results.

## Pages

- `index.html` — Home and overview
- `research.html` — Research themes and investigation process
- `services.html` — Practical service areas and engagement outline
- `about.html` — Practice identity, purpose and status
- `contact.html` — Contact guidance with a clearly marked details-to-be-added block

Shared styling is in `assets/css/site.css`; the small local SVG mark is `assets/mls-mark.svg`. The pages use no external fonts, image hosts, scripts or JavaScript-dependent navigation. All links are relative for straightforward static hosting (including GitHub Pages).

## Before publishing

Add a real, preferred contact channel in `contact.html` and update the contact page description if useful. No form is included because no working destination or backend was provided. Review the wording and any future contact details before publishing.

## Local preview

From this directory, run `python3 -m http.server 8000`, then open `http://localhost:8000/` in a browser.
