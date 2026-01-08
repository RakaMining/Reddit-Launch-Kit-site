# Reddit Research Helper

Single-page Reddit research helper with collapsible panels, wide insight cards, and a separate kit page. Also includes a standalone prompt card page.

## What It Does

- Shows **Beginners** and **Advanced** collapsible panels with wide insight cards and arrow navigation.
- Includes a “Reality check” callout + a CTA block on the main page.
- Provides a dedicated kit page (`kit.html`) with pricing, FAQ, and purchase info.
- Provides a standalone prompt card page (`research.html`) with editable prompts + copy buttons.

## Files

- `index.html`: Main page
- `styles.css`: Styling for all pages
- `app.js`: Copy behavior + insight card navigation
- `kit.html`: Kit landing page
- `research.html`: Prompt card page

## How To Edit

- Update slide content in `app.js`:
  - `insightSteps` → Beginners
  - `advancedSteps` → Advanced
- Edit CTA and callout copy in `index.html`.
- Edit kit content and FAQ in `kit.html`.
- Edit prompt cards in `research.html`.
- Adjust layout/typography/colors in `styles.css`.

## Current State

- Main page headline: “Launched your app. Got crickets? Use Reddit without getting removed or ignored.”
- Beginners slide set is 01–04; Advanced slide set is 01–04.
- Reality check block includes “Launched → crickets (common traps)” list.
- CTA includes a “You’ll leave with” bullet list and “GET THE KIT” link to `kit.html`.
