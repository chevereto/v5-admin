---
title: Home
layout: home

hero:
  name: Chevereto
  text: Admin Manual
  tagline: Documentation for administrators of Chevereto V5 based systems. Everything you need to know about running your Chevereto website.
  image:
    src: /logo.svg
    alt: Chevereto
  actions:
    - theme: brand
      text: Get started
      link: /account/
    - theme: alt
      text: User manual
      link: https://v5-user.chevereto.com/

features:
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
    title: Account
    details: Manage admin accounts, user roles, account security and access recovery.
    link: /account/
    linkText: Account
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>'
    title: Dashboard
    details: Overview activity and manage files, albums, tags and users from one place.
    link: /dashboard/home
    linkText: Dashboard
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>'
    title: Settings
    details: Configure your website, uploads, storage, users, theme, languages and more.
    link: /settings/api
    linkText: Settings
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>'
    title: Storage providers
    details: Store uploads on Amazon S3, Backblaze B2, SFTP and other external storage providers.
    link: /integrations/storage-providers
    linkText: Storage providers
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>'
    title: Login providers
    details: Let users sign in or register with Google, GitHub, Apple and other providers.
    link: /integrations/login-providers
    linkText: Login providers
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/></svg>'
    title: Bulk importer
    details: Import large collections of files, albums and users from your server.
    link: /dashboard/bulk-importer
    linkText: Bulk importer
---

<section class="home-guides">
<div class="home-guides-intro">
<p class="home-guides-eyebrow">Reference</p>
<p class="home-guides-heading">Integrations</p>
<p class="home-guides-lead">Connect your website to external services for email delivery, bot protection, comments and spam prevention.</p>
<p class="home-guides-lead">Need something tailored? We build custom features, integrations and themes, and we can take care of your installation for you.</p>
<div class="home-guides-actions">
<a class="home-guides-btn home-guides-btn--brand" href="https://chevereto.com/contact">Get customizations</a>
<a class="home-guides-btn" href="https://chevereto.com/panel/support">Extra support</a>
</div>
</div>
<div class="home-guides-list">
<a class="home-guide" href="/integrations/email-providers">
<span class="home-guide-text">
<span class="home-guide-title">Email providers</span>
<span class="home-guide-details">Deliver emails with SMTP or the HTTP API of Amazon SES, Brevo, Mailgun and more.</span>
</span>
<svg class="home-guide-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
</a>
<a class="home-guide" href="/integrations/captcha-providers">
<span class="home-guide-text">
<span class="home-guide-title">CAPTCHA providers</span>
<span class="home-guide-details">Stop bots with reCAPTCHA, hCaptcha or Cloudflare Turnstile.</span>
</span>
<svg class="home-guide-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
</a>
<a class="home-guide" href="/integrations/comments">
<span class="home-guide-text">
<span class="home-guide-title">Comments</span>
<span class="home-guide-details">Add a comment section to file pages with Disqus or any embeddable service.</span>
</span>
<svg class="home-guide-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
</a>
<a class="home-guide" href="/integrations/akismet">
<span class="home-guide-text">
<span class="home-guide-title">Spam and abuse</span>
<span class="home-guide-details">Block spam and harmful content with Akismet, StopForumSpam and Project Arachnid.</span>
</span>
<svg class="home-guide-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
</a>
</div>
</section>

<div class="home-cards">
<div class="home-card">

### Not an admin?

Check the [Chevereto V5 user manual](https://v5-user.chevereto.com/).

</div>
<div class="home-card">

### <svg class="home-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> Links

* [Website](https://chevereto.com)
* [Docs](https://v5-docs.chevereto.com)
* [Releases](https://releases.chevereto.com)
* [All resources](https://v5-docs.chevereto.com/introduction/get-started/links)

</div>
</div>
