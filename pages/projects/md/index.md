---
layout: default
permalink: /projects.html
nav_key: projects
---
# Projects

Published project notes.

{% assign cfg = site.pages | where: "name", "site.md" | first %}
{% assign project_posts = site.pages | where: "is_post", true | sort: "title" %}
{% assign has_projects = false %}
{% for post in project_posts %}{% unless post.kind == "writing" %}{% assign has_projects = true %}{% endunless %}{% endfor %}
{% if has_projects %}
<div class="entry-search" data-entry-search hidden>
  <label for="project-search">{{ cfg.projects_search_label | escape }}</label>
  <input id="project-search" type="search" name="search" placeholder="{{ cfg.search_placeholder | escape }}" autocomplete="off" aria-controls="project-results" data-entry-filter>
  <p class="entry-search-empty" data-entry-empty role="status" aria-live="polite" hidden>{{ cfg.projects_search_empty | escape }}</p>
</div>
<div class="entry-list" id="project-results" data-entry-results>
{% for post in project_posts %}{% unless post.kind == "writing" %}
  <article class="entry-card{% if post.thumbnail %} entry-card-has-image{% endif %}" data-entry-card>
    {% if post.thumbnail %}<a class="entry-card-image" href="{{ post.url | relative_url }}" aria-label="{{ post.title | escape }}"><img src="{{ post.thumbnail | relative_url }}" alt="{{ post.title | escape }}" loading="lazy"></a>{% endif %}
    <div class="entry-card-copy">
      <h2><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h2>
      <p class="entry-card-meta">{% if post.category %}{{ post.category | escape }} · {% endif %}{{ post.date | date: cfg.post_card_date_format }}</p>
      <p class="entry-card-description">{{ post.description | escape }}</p>
    </div>
  </article>
{% endunless %}{% endfor %}
</div>
{% else %}

## {{ cfg.projects_empty_title | escape }}

{{ cfg.projects_empty_text | escape }}
{% endif %}
