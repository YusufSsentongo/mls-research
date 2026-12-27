---
layout: default
permalink: /nio.html
nav_key: nio
---
# Posts

Notes and observations by Ssentongo Yusuf.

{% assign cfg = site.pages | where: "name", "site.md" | first %}
{% assign writing_posts = site.pages | where: "is_post", true | where: "kind", "writing" | sort: "title" %}
{% if writing_posts.size > 0 %}
<div class="entry-search" data-entry-search hidden>
  <label for="post-search">{{ cfg.nio_search_label | escape }}</label>
  <input id="post-search" type="search" name="search" placeholder="{{ cfg.search_placeholder | escape }}" autocomplete="off" aria-controls="post-results" data-entry-filter>
  <p class="entry-search-empty" data-entry-empty role="status" aria-live="polite" hidden>{{ cfg.nio_search_empty | escape }}</p>
</div>
<div class="entry-list" id="post-results" data-entry-results>
{% for post in writing_posts %}
  <article class="entry-card{% if post.thumbnail %} entry-card-has-image{% endif %}" data-entry-card>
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
