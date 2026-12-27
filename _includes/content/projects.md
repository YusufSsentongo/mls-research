{% assign cfg = site.pages | where: "name", "site.md" | first %}
<section class="page-hero wrap"><p class="eyebrow"><span class="eyebrow-dot"></span> Projects / Published notes</p><h1>{{ cfg.projects_heading | escape }}</h1><p class="page-lede">{{ cfg.projects_intro | escape }}</p><div class="page-meta"><span>02 / PROJECTS</span><span>Only published notes appear here</span></div></section>
<section class="wrap section-block project-listing">
  {% assign project_posts = site.pages | where: "is_post", true | sort: "date" | reverse %}
  {% if project_posts.size > 0 %}
  <div class="project-grid">
    {% for post in project_posts %}
    <article class="project-card">
      <a class="project-panel" href="{{ post.url | relative_url }}" aria-label="{{ post.title | escape }}"><span>{{ post.category | escape }}</span><strong>MLS</strong></a>
      <p class="card-number">{{ post.category | escape }} · {{ post.date | date: "%b %-d, %Y" }}</p>
      <h2><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h2>
      <p>{{ post.description | escape }}</p>
      <a class="project-read" href="{{ post.url | relative_url }}">Read note <span aria-hidden="true">↗</span></a>
    </article>
    {% endfor %}
  </div>
  {% else %}
  <div class="empty-state"><span class="empty-mark" aria-hidden="true">MLS</span><h2>{{ cfg.projects_empty_title | escape }}</h2><p>{{ cfg.projects_empty_text | escape }}</p></div>
  {% endif %}
</section>
