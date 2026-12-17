# ELYSÉ — Contemporary Streetwear

A responsive front-end e-commerce storefront for **ELYSÉ**, a contemporary streetwear brand built with HTML, CSS, and vanilla JavaScript.

**Live Demo:** https://timely-florentine-d8b0b8.netlify.app

## Features

- **Hero Slideshow** — Cross-fading hero banner with an automatic slide counter (`01 — 03`).
- **Scroll-Reveal Animations** — Subtle fade-and-rise reveals powered by `IntersectionObserver` (with `prefers-reduced-motion` support).
- **Men's & Women's Collections** — Category filtering, price sorting (`Featured`, `Low to High`, `High to Low`), and dynamic product counts that update as you filter.
- **Dynamic Product Pages** — Colour and size selectors, quantity controls, thumbnail gallery support, and fabric/fit details loaded by URL query parameter (`product.html?id=...`).
- **Persistent Shopping Bag** — Cart powered by `localStorage` with live navbar badge syncing, quantity updates, item removal, toast notifications, and complimentary shipping calculation on orders over Rs. 10,000.
- **Responsive Navigation** — Sticky header, automatic active page highlighting, and a mobile hamburger menu across all pages.
- **Brand & Support Pages** — Dedicated About and Contact pages with form validation.

## Tech Stack

- **HTML5**
- **CSS3** (custom properties, Grid, Flexbox, media queries)
- **JavaScript (ES6+)** (`localStorage`, `IntersectionObserver`, `URLSearchParams`)
- **Typography:** Playfair Display & DM Sans (Google Fonts)
- **Hosting:** Netlify

## Project Structure

```text
ELYSE_webpage/
├── index.html          # Home page (hero slideshow, collections, featured pieces)
├── men.html            # Men's collection with filters & sorting
├── women.html          # Women's collection with filters & sorting
├── product.html        # Dynamic product detail page
├── cart.html           # Shopping bag & order summary
├── about.html          # Brand story & values
├── contact.html        # Contact details & enquiry form
├── css/
│   └── style.css       # Global styles, layout & responsive rules
├── js/
│   └── script.js       # Cart, filtering, sorting, slideshow & animations
└── images/
    ├── hero/
    ├── collections/
    ├── compaign/
    └── products/
