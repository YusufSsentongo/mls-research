---
layout: default
permalink: /nio.html
nav_key: nio
---
# Posts

Notes and observations by Ssentongo Yusuf.

{% assign cfg = site.pages | where: "name", "site.md" | first %}
{% assign writing_posts = site.pages | where: "is_post", true | where: "kind", "writing" | sort: "date" | reverse %}
{% if writing_posts.size > 0 %}
<div class="entry-list">
{% for post in writing_posts %}
  <article class="entry-card{% if post.thumbnail %} entry-card-has-image{% endif %}">
    {% if post.thumbnail %}<a class="entry-card-image" href="{{ post.url | relative_url }}" aria-label="{{ post.title | escape }}"><img src="{{ post.thumbnail | relative_url }}" alt="{{ post.title | escape }}" loading="lazy"></a>{% endif %}
    <div class="entry-card-copy">
      <h2><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h2>
      <p class="entry-card-meta">{% if post.category %}{{ post.category | escape }} · {% endif %}{{ post.date | date: cfg.post_card_date_format }}</p>
      <p class="entry-card-description">{{ post.description | escape }}</p>
    </div>
  </article>
{% endfor %}
</div>
{% else %}

## {{ cfg.nio_empty_title | escape }}

{{ cfg.nio_empty_text | escape }}
{% endif %}
