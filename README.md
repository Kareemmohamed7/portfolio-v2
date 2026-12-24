# kareem — portfolio

My portfolio site. Near-black, big type, one lime accent, and collaborator cursors that move around the hero the way they do in a shared Figma file.

**Live:** https://kareemmohamed7.github.io/portfolio-v2/

## Pages

| file | what it is |
| --- | --- |
| `index.html` | hero, statement, how a screen gets built, stats, selected work, contact |
| `work.html` | all seven projects as rows, each linking to its case page |
| `projects/*.html` | one case page per project: role, stack, year, live link, challenge, approach, build log, result |
| `about.html` | the short version: portrait, principles, timeline, tools |
| `contact.html` | email, links, and a form that posts straight to my inbox |
| `404.html` | not-found page (GitHub Pages serves it for any missing path) |

## Stack

No framework, no build step. Hand-written HTML, one CSS file, one JS file, three self-hosted variable fonts (Archivo, Inter Tight, JetBrains Mono — latin subsets, ~110 KB total).

- `assets/css/style.css` — the whole design system: tokens, layout, responsive rules, reveal animation.
- `assets/js/site.js` — Cairo clock, mobile drawer, scroll reveal, the hero cursor choreography and the typed intro, copy-email button, contact form.
- `assets/img/` — the portrait cut-out plus one real screenshot of each live project (WebP).

## Responsive rules

- Desktop nav collapses into a hamburger + side drawer at **786px** and below.
- No horizontal scroll at any width; checked at 390, 430, 768, 786, 1024, 1440.
- The hero cursors keep out of the copy block and the portrait at every size, and the set drops to four on phones.
- Everything respects `prefers-reduced-motion`: cursors hold still and the intro is shown already typed.

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Swapping the portrait

Drop a new cut-out over `assets/img/portrait.webp` (3:4, transparent PNG or WebP, chest-up) and the hero picks it up. If the file is missing, the page falls back to a labelled dashed slot instead of a broken image.

## Contact form

The form posts to FormSubmit (`https://formsubmit.co/ajax/kareemmoohamedd@gmail.com`), which delivers to my inbox without opening a mail client. The address is activated on the first submission.
