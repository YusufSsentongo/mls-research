# MLS — Motion, Logic & Structure

A responsive, Markdown-driven Jekyll site for an independent, founder-led applied R&D practice in Uganda. It keeps the existing five page URLs, adds a project index, and publishes no invented project examples or downloads.

## Site map

- `/` — home
- `/research.html` — research themes
- `/services.html` — service areas
- `/about.html` — practice overview
- `/contact.html` — contact message
- `/projects.html` — automatically generated project index
- `/projects/<slug>/` — individual project notes

The shared visual style uses text branding and CSS-only neutral panels. It has no image assets, external fonts, external scripts or external services. The header stays visible while scrolling.

## Edit all site text

### Shared labels, links and metadata

Edit the YAML front matter in `site.md`. It contains the site name and description; browser titles and descriptions; the logo text; the skip-link and navigation labels; all navigation and footer links; copyright and footer text; project-index headings and empty-state text; article labels and the default publication name; and the exact contact message.

Navigation links are listed under `nav_items` and `footer_items`. Each item has a `label`, a site-relative `url` and (for the main navigation) a `key`. Keep the leading slash in paths. Update the `*_title` and `*_description` fields when changing page topics. Keep YAML indentation and quote text containing YAML punctuation when needed.

### Page copy

Edit the matching Markdown include in `_includes/content/`:

- `home.md`
- `research.md`
- `services.md`
- `about.md`
- `contact.md`
- `projects.md`

The small root HTML files only select a layout, navigation key and content include. Shared structure and styling live in `_layouts/` and `assets/css/site.css`; edit those only for layout or visual changes. The contact copy is controlled by `contact_message` in `site.md` and currently reads exactly: **Contact details will be added soon.** No email address or contact channel is assumed.

## Add a project note

1. Create a folder `posts/<slug>/` using a short, URL-safe slug.
2. Add `posts/<slug>/article.md` with front matter like this, replacing every bracketed value with verified information:

   ```yaml
   ---
   layout: post
   nav_key: post
   title: "[Verified project title]"
   category: "[Category]"
   description: "[Short factual summary for the project list]"
   is_post: true
   date: YYYY-MM-DD
   permalink: /projects/<slug>/
   author: "[Author or publication name]"
   ---
   ```

3. Write the article body below the second `---` in Markdown. The projects page automatically finds pages marked `is_post: true` and sorts them by date. Only real notes you add are listed; there is no sample post.
4. Article pages show the category, an estimated read time (200 words per minute, rounded up, minimum one minute), title, publication date and author, plus a link back to projects. If `author` is omitted, the displayed name comes from `default_author` in `site.md`.

### Optional project ZIP

Only add a download when the archive exists and is ready to share. Put the real archive in the post folder, for example `posts/<slug>/project.zip`, then add this front matter field:

```yaml
zip_path: /posts/<slug>/project.zip
```

The ZIP link appears only when `zip_path` is present. Do not add a path for a file that is not present.

## Local build and preview

GitHub Pages uses native Jekyll with `baseurl: /mls-research`; no plugins or JavaScript packages are needed. If the repository or hosting path changes, update `baseurl` in `_config.yml`.

With Ruby and Bundler available, run Jekyll from this directory using the GitHub Pages-compatible environment, then preview the generated `_site` output. A simple local static preview can also be served with `python3 -m http.server 8000`, but that does not apply the Jekyll templates or the `/mls-research` prefix.

For publishing, copy these files into the site repository and let GitHub Pages build them with Jekyll. Do not include a `.nojekyll` file in the published root: Jekyll must process the Markdown, layouts and configuration. Changes pushed to the main branch are published by GitHub Pages.
