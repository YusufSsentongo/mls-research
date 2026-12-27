# MLS site editing

The Motion, Logic & Structure site uses GitHub Pages and Jekyll without plugins. Each page’s visible copy is in its own Markdown file under `pages/<page>/md/`; its local assets belong under that page’s `assets/`. `site.md` remains the global source for site metadata, navigation labels, titles, descriptions, and shared interface labels. Layouts provide structure; `assets/css/site.css` controls presentation.

## Page folders and preserved URLs

- `pages/home/md/index.md` → `/`
- `pages/research/md/index.md` → `/research.html`
- `pages/projects/md/index.md` → `/projects.html`
- `pages/nio/md/index.md` → `/nio.html`
- `pages/about/md/index.md` → `/about.html`
- `pages/contact/md/index.md` → `/contact.html`
- `pages/services/md/index.md` → `/services.html` (not in the main navigation)

Keep each page’s Markdown and assets in those respective folders. All visible page wording, post text, example labels, and alt text are Markdown-editable. `site.md` remains intentionally global.

## Posts and project entries

Each entry lives in its own folder with `md/index.md` and `assets/images/`. NIO posts are under `pages/nio/posts/<slug>/`; project entries are under `pages/projects/projects/<slug>/`. Every entry uses `layout: post`, `is_post: true`, an explicit `kind`, permalink, title, description, category, date, and author. The sample entries use titles beginning with “Example” and `author: Example content`; retain those clear labels or replace the example with genuine content before presenting it as personal work.

An image is embedded in the body with an accessible description, for example:

```markdown
![Describe the image for readers who cannot see it.]({{ '/pages/nio/posts/<slug>/assets/images/illustration.svg' | relative_url }})
```

The four image files expected for the supplied example entries are:

- `pages/nio/posts/understanding-a-mathematical-model/assets/images/illustration.svg`
- `pages/nio/posts/notes-on-heat-transfer/assets/images/illustration.svg`
- `pages/projects/projects/one-dimensional-heat-model/assets/images/illustration.svg`
- `pages/projects/projects/comparing-optimization-methods/assets/images/illustration.svg`

Replace the `<slug>` in the Markdown image reference when making a new entry. Images should be optimized images (the supplied examples use SVG) and have an accurate alt description.

## About-page downloads and privacy

The resume, transcripts, and certificates are intentionally marked “Not yet available”; no files or placeholder links are included. If you choose to publish a document, put only a reviewed, redacted public copy in `pages/about/assets/downloads/` (suggested filenames: `resume.pdf`, `transcripts.pdf`, `certificates.pdf`) and add ordinary Markdown links in `pages/about/md/index.md`. GitHub Pages files are public to anyone who can reach the site: do not upload private/unredacted records, contact details you do not want public, or documents you are not authorized to share.

## Preview and checks

From this directory, run `bundle exec jekyll serve` when Jekyll and the GitHub Pages dependencies are installed. Changes committed to the publishing branch may become public through GitHub Pages; the website is published from the main branch.
