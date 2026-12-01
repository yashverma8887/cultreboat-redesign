# Cultre Boat — Website Redesign (Task 1)

Rebuilt **2 core pages** of [cultreboat.com](https://cultreboat.com) (`index.html` and `contact.html`) as a fast, accessible, responsive studio experience using semantic HTML5, CSS3, and modular Vanilla JavaScript.

## What Changed & Why
- **Replaced opaque 3D scroll homepage:** Removed the blocking preloader and `100,000px` virtual scroll so visitors immediately see Cultre Boat's Delhi positioning, `10+ Years / 50+ Brands` proof, and clear CTAs.
- **Fixed mobile header overlap & contrast:** Added a sticky frosted-glass header with proper spacing and an accessible mobile drawer (`aria-expanded`, `Escape` support), eliminating the header collision on mobile `/contact`.
- **Interactive capabilities & working case studies:** Added a `Design / PR / Social` service explorer, category-filterable case study cards, and a keyboard-accessible lightbox modal with bundled local photography (no `404`s).
- **Readable typography & global footer:** Paired editorial serif headings with clean sans-serif body copy and added a consistent `<footer>` across all pages.
- **Smart inquiry form:** Added multi-select service chips (supporting `?service=` URL prefill), budget chips, client-side validation, and live confirmation feedback.

## Project Structure
```text
cultreboat-redesign/
├── index.html
├── contact.html
├── vercel.json
└── assets/
    ├── css/styles.css
    ├── js/app.js
    └── images/
```
