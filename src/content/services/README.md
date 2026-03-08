# Services Content Structure

Each service file in this folder follows the same structure so one reusable page component can render all service detail pages.

## Required base fields

- `slug`
- `order`
- `title.en` / `title.el`
- `summary.en` / `summary.el`
- `body.en` / `body.el`
- `bullets.en[]` / `bullets.el[]`

## Extended detail fields

- `hero`
  - `image`
  - `alt.en` / `alt.el`
- `sections[]`
  - `eyebrow` (localized)
  - `title` (localized)
  - `paragraphs` (localized arrays)
  - `tone` (`surface`, `cream`, `sand`)
  - `images[]` (with localized `alt`, optional `caption`)
    - Optional caption style:
      - `captionBgColor`: `red | yellow | green | blue | orange | black | white | gray` or hex (`#f59e0b`)
      - `captionTextColor`: same options as above
  - `actions[]` (localized `label`, localized/string `href`, optional `variant`)
- `importance`
  - `title` / `intro` / `points` (localized)
  - `icon`
- `gallery[]`
  - `image`
  - `alt` (localized)

## Image folder convention

Service images are stored in:

- `src/assets/images/services/<service-slug>/hero/`
- `src/assets/images/services/<service-slug>/sections/`
- `src/assets/images/services/<service-slug>/gallery/`

## Notes

- Keep image references relative to each YAML file (for example `../../assets/images/services/...`).
- Caption color fields are optional and only apply when `caption` is set on an image.
- Prefer unique images per service page to keep each service visually distinct.
- Current downloaded media uses CC0 results gathered via Openverse from `rawpixel`, `wikimedia`, and `wordpress` image providers.
