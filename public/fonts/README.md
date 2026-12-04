# Vankis Webfont Setup

Archex Craft is configured to use **Vankis** (weights `400`, `500`, `600`, `700`) as its single typeface.

Once you have the licensed Vankis webfont files from Zeenesia Studio:

1. Place the `.woff2` files in this `public/fonts/` directory:
   - `Vankis-Regular.woff2` (400)
   - `Vankis-Medium.woff2` (500)
   - `Vankis-SemiBold.woff2` (600)
   - `Vankis-Bold.woff2` (700)
2. Uncomment the `@font-face` rules in `src/app/globals.css` (or switch to `next/font/local` in `src/app/layout.tsx`).

Until the `.woff2` files are added, the site uses a clean geometric sans-serif fallback (`Plus Jakarta Sans` at weights 400, 500, 600, 700) and `local("Vankis")` if installed locally.
