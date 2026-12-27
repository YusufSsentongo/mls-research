---
layout: default
permalink: /projects.html
nav_key: projects
---
# Projects

Published project notes.

{% assign cfg = site.pages | where: "name", "site.md" | first %}
{% assign project_posts = site.pages | where: "is_post", true | sort: "date" | reverse %}
{% assign has_projects = false %}
{% for post in project_posts %}{% unless post.kind == "writing" %}{% assign has_projects = true %}{% endunless %}{% endfor %}
{% if has_projects %}

{% for post in project_posts %}{% unless post.kind == "writing" %}
### [{{ post.title | escape }}]({{ post.url | relative_url }})

{% if post.category %}{{ post.category | escape }} · {% endif %}{{ post.date | date: cfg.post_card_date_format }}

{{ post.description | escape }}

{% endunless %}{% endfor %}
{% else %}

## {{ cfg.projects_empty_title | escape }}

{{ cfg.projects_empty_text | escape }}
{% endif %}
