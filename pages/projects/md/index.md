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
<div class="entry-list">
{% for post in project_posts %}{% unless post.kind == "writing" %}
  <article class="entry-card{% if post.thumbnail %} entry-card-has-image{% endif %}">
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
