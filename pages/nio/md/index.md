---
layout: default
permalink: /nio.html
nav_key: nio
---
# NIO — Note, Idealize & Observe

Notes and observations by Ssentongo Yusuf.

{% assign cfg = site.pages | where: "name", "site.md" | first %}
{% assign writing_posts = site.pages | where: "is_post", true | where: "kind", "writing" | sort: "date" | reverse %}
{% if writing_posts.size > 0 %}

{% for post in writing_posts %}
### [{{ post.title | escape }}]({{ post.url | relative_url }})

{% if post.category %}{{ post.category | escape }} · {% endif %}{{ post.date | date: "%b %-d, %Y" }}

{{ post.description | escape }}

{% endfor %}
{% else %}

## {{ cfg.nio_empty_title | escape }}

{{ cfg.nio_empty_text | escape }}
{% endif %}
