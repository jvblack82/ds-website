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

The page copy in `src/pages/BriefCulture.tsx` and these pages are kept in step by hand: change both.
Sendable copies also go to `C:\DS Local\Branding & Marketing\Generic Deck & Brief\`.
