# Portfolio website: how to fill it in and put it online

The whole site is one file, `index.html`. No builder, no monthly fee.

## 1. Add your work
- Put images in `images/<project-id>/` (for example `images/futurehaus/mockup.jpg`). JPG or WebP, about 2000 px on the long side, under 500 KB each.
- In `index.html`, find the block marked `EDIT HERE`. For each project:
  - `cover:"images/futurehaus/cover.jpg"` sets the tall index thumbnail and the lead image.
  - In `imgs`, add `s:"images/futurehaus/mockup.jpg"` to a slot. `w:1` makes it full width. Add or delete slots freely.
  - Rewrite `lede` and `body` in your own words. The current text is a starting draft.
- Drop `portfolio.pdf`, `work-sample.pdf` and `resume.pdf` next to `index.html`.
- Replace `you@example.com` and the LinkedIn link in the Contact block, and add a portrait in About.

## 2. Put it online free (GitHub Pages)
1. Create a free GitHub account, then a public repository named `<username>.github.io`.
2. Upload the folder's contents (Add file → Upload files).
3. Settings → Pages → Deploy from branch `main`, folder `/root`. The site goes live at `https://<username>.github.io` within a few minutes.

## 3. Optional free custom domain
With the GitHub Student Developer Pack (free with your VT email) you can claim a free domain for one year, for example `shivangmadaan.me` from Namecheap or a `.studio`/`.design`-style name from Name.com. Then add it under Settings → Pages → Custom domain and tick Enforce HTTPS. After year one it renews at normal price (roughly $10–20/yr), or you can drop back to the free github.io address.

## Updating later
Edit `index.html` on github.com (pencil icon) or upload new images; the site updates in about a minute.
