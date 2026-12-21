# KiKollektive Website

A lightweight, zero-build, modular static website for **KiKollektive**, designed to deploy directly to Netlify via Git.

## Project Structure

```text
kikollektive_website/
├── index.html          # Main landing page (Hero, Featured, Gallery, Mailing List, Socials)
├── page-template.html  # Copy this file to create any new page
├── netlify.toml        # Netlify publish & security header config
├── assets/
│   └── images/
│       ├── konvergence-cover.png
│       └── gallery/    # Studio & live session photos
├── css/
│   ├── tokens.css      # Brand colors, fonts, spacing (edit to restyle globally)
│   ├── base.css        # Reset, typography, buttons, layout containers
│   └── components.css  # Header, hero, spotlight, gallery, lightbox, mailing list, footer
└── js/
    ├── site-config.js  # Single source of truth for nav, featured releases, gallery & socials
    └── components.js   # Shared <site-header>, <featured-spotlight>, <media-gallery>, <site-footer>
```

## Quick Setup

1. **Update your Instagram & Facebook links**: Open `js/site-config.js` and update the `url` and `handle` fields inside `socials`. That updates both the Connect section and the footer across every page.
2. **Preview locally**: Double-click `index.html` to open it in your browser (no build step or local server required).
3. **Deploy**: Commit and push to `main` — Netlify will automatically publish the site and register the `mailing-list` form.

## Highlighting Releases & Events

Featured releases and events are driven by the `featured` array in `js/site-config.js`:
- Drop your artwork or poster into `assets/images/`.
- Add a new object to `featured` with `active: true` (or set `active: false` on older highlights to archive them without deleting them).
- Include `date: "YYYY-MM-DD"`, `ctaLabelPre`, and `ctaLabelLive` — the card automatically switches from pre-release ("Releasing ...") to live ("Out Now ...") on release day.
- Multiple active entries stack cleanly; if no entries are active, the Featured section hides itself automatically.

## Managing the Photo Gallery

- Drop new photos into `assets/images/gallery/` and add entries to the `gallery` array in `js/site-config.js`.
- Category filter pills (`All`, `At Rest`, `In Action`, `Live`, etc.) appear automatically as soon as you have two or more distinct `category` values.
- If the gallery grows large later, you can move the full gallery onto its own `gallery.html` page (duplicated from `page-template.html` with `<media-gallery></media-gallery>`) and optionally keep a compact preview on the home page using `<media-gallery limit="4"></media-gallery>`.

## Mailing List (Netlify Forms)

The signup form in `index.html` is pre-configured with `data-netlify="true"`, a hidden `form-name` input, and a `bot-field` spam honeypot. Once deployed:
- Submissions appear under **Netlify Dashboard → Forms → `mailing-list`**.
- You can export subscribers as CSV anytime or connect Netlify Forms to Mailchimp, Kit, Zapier, or email notifications.

## Adding a New Page (2 Steps)

1. Duplicate `page-template.html` and rename it (for example, `shows.html` or `music.html`). Update the `<title>`, heading, content, and `<site-header current="shows">`.
2. Open `js/site-config.js` and add/uncomment the entry in `navigation`:
   ```js
   { id: "shows", label: "Shows", href: "shows.html" }
   ```
   The new link will automatically appear in the navigation bar on every page.
