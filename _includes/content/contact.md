{% assign cfg = site.pages | where: "name", "site.md" | first %}
<section class="page-hero wrap contact-hero"><p class="eyebrow"><span class="eyebrow-dot"></span> Contact</p><h1>Start a <em>conversation.</em></h1><div class="page-meta"><span>05 / CONTACT</span><span>MLS</span></div></section>
<section class="wrap contact-layout"><div class="contact-card"><span class="card-number">CONTACT</span><h2>{{ cfg.contact_message | escape }}</h2></div></section>
