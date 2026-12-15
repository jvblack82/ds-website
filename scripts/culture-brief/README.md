# Culture brief PDFs (since 15 Dec 2026)

The culture brief PDFs are printed from these HTML pages by Chrome, so the
diagrams are plain HTML and CSS. This replaces `scripts/build_culture_brief_pdf.py`
(ReportLab), which is retired.

| Source | Published as |
|---|---|
| `Culture brief - standard (2 pages).html` | `public/Dreamscope_Brief_Culture.pdf` (linked from /brief/culture) |
| `Culture brief - long (4 pages).html` | `public/Dreamscope_Brief_Culture_Long.pdf` (linked from /brief/culture) |
| `Culture brief - short (1 page).html` | not on the site; the sendable one-pager |

Fonts come from `assets/fonts/` through `brief.css`, so every PDF embeds the brand fonts.

Print one (PowerShell, from the repo root):

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --print-to-pdf="public\Dreamscope_Brief_Culture.pdf" "file:///$((Resolve-Path 'scripts\culture-brief\Culture brief - standard (2 pages).html') -replace '\\','/')"
```

These pages and the site are kept in step by hand. When the copy changes, change every place it lives:

- `src/pages/BriefCulture.tsx` (hero, phase tiles via `PHASE_LINES`, proof, places, operator)
- `src/components/BigPicture.tsx` (the big-picture cards), plus its lead paragraph in `BriefCulture.tsx` and `src/pages/CulturePractice.tsx`
- `src/components/EnpsWhy.tsx` (the eNPS question, the two contrast cards, the steps)
- `src/data/framework.ts` (phase names and "You get" lines)

Before printing, check that nothing overflows a page: each `.page` is a fixed A4 box with `overflow: hidden`, so text that runs long is cut off without an error. Open the HTML in Chrome and confirm the footer and CTA show on every page.
Sendable copies also go to `C:\DS Local\Branding & Marketing\Generic Deck & Brief\`.
