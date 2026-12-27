# MLS site editing

The Motion, Logic & Structure site uses GitHub Pages and Jekyll. Its content is edited in Markdown. MathJax loads on posts to display equations.

## Where to edit

- `site.md` is the central source for the site name, logo text, navigation, page titles and descriptions, empty-state text, and post interface labels. Update the Markdown front matter there.
- `_includes/content/home.md`, `research.md`, `projects.md`, `nio.md`, `services.md`, `about.md`, and `contact.md` are ordinary Markdown page content. Edit the relevant file to change what the page says. Contact email is in `contact.md`.
- `_layouts/default.html` and `_layouts/post.html` provide structure only; `assets/css/site.css` controls presentation. Keep all user-facing wording in `site.md`, page Markdown, or post Markdown/front matter.
- `_config.yml` contains the GitHub Pages base path (`/mls-research`) and Markdown settings.

## Add a project or NIO note

Create `posts/<slug>/article.md`. Example: `posts/heat-transfer-study/article.md`. Use front matter like this:

```yaml
---
layout: post
permalink: /posts/heat-transfer-study/
is_post: true
kind: project
title: A factual title
description: A short factual summary.
category: Research note
date: 2026-12-27
zip_path: /assets/files/heat-transfer-study.zip
---

Write the article in Markdown.
```

`kind: project` lists the entry on Projects. Use `kind: writing` to list it under NIO. Entries marked `is_post: true` without `kind` remain project entries for compatibility. `zip_path` is optional; when present, it creates a project-file link. Omit it when there is no download. The `title`, `description`, `category`, `date`, and article body belong to that Markdown file and are editable there.

## Preview and checks

From this directory, run `bundle exec jekyll serve` if Jekyll is installed. A normal GitHub Pages build can also be used. Changes committed to the main branch are published by GitHub Pages.
