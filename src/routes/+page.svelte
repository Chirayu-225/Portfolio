<script lang="ts">
  import { onMount } from 'svelte';
  import ContactIcon from '#lib/components/ContactIcon.svelte';
  import TileIcon from '#lib/components/TileIcon.svelte';
  import { about, additional, caseStudies, profile, projects, skills, ui } from '#lib/content';
  import type { Image } from '#lib/content';

  const builtWith = (slug: string) => caseStudies.find((study) => study.slug === slug)?.builtWith ?? [];

  const { clock } = ui.contact;

  const contactTiles = [
    {
      id: 'email',
      title: ui.contact.emailLabel,
      handle: profile.email,
      href: `mailto:${profile.email}`
    },
    {
      id: 'linkedin',
      title: ui.contact.linkedinLabel,
      handle: ui.contact.linkedinHandle,
      href: profile.linkedin
    },
    {
      id: 'github',
      title: ui.contact.githubLabel,
      handle: ui.contact.githubHandle,
      href: profile.github
    }
  ] as const;

  // The page is prerendered, so the time is only filled in once it runs in a browser.
  let time = $state(clock.placeholder);

  onMount(() => {
    const format = new Intl.DateTimeFormat('en-US', {
      timeZone: clock.timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
    // Some browsers put a narrow no-break space before AM/PM.
    const tick = () => (time = format.format(new Date()).replace(/\u202f/g, ' '));
    tick();
    const timer = setInterval(tick, 20_000);
    return () => clearInterval(timer);
  });
</script>

<svelte:head>
  <title>{ui.siteTitle}</title>
  <meta name="description" content={ui.siteDescription} />
</svelte:head>

<section class="wrap hero grid12" id="top" aria-labelledby="hero-title">
  <div class="span7">
    <h1 id="hero-title">{ui.hero.title}</h1>
    <p class="lead">{ui.hero.lead}</p>
    <div class="btn-row">
      <a class="btn btn-fill" href={ui.hero.primary.href}>{ui.hero.primary.label}</a>
    </div>
  </div>
  <div class="span5">
    <div class="card">
      <ul class="tiles">
        {#each ui.tiles as tile}
          <li class="tile">
            <TileIcon id={tile.id} />
            <span class="tile-label">{tile.label}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>

{#snippet side(slug: string, image: Image | undefined, tags: string[])}
  <div class="span5 proofs">
    {#if image}
      <a class="thumb" href={`/projects/${slug}`}>
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
        />
      </a>
    {/if}
    <div>
      <h4 class="tag-title">{ui.project.builtWithTitle}</h4>
      <ul class="tags">
        {#each tags as tag}
          <li class="tag">{tag}</li>
        {/each}
      </ul>
    </div>
  </div>
{/snippet}

<section class="wrap section" id="projects" aria-labelledby="projects-title">
  <div class="section-head">
    <h2 id="projects-title">{ui.projects.title}</h2>
    <p>{ui.projects.lead}</p>
  </div>
  {#each projects as project}
    <article class="row grid12">
      <div class="span7">
        <h3>{project.name}</h3>
        <ul class="card-bullets">
          {#each project.highlights as item}
            <li>{item}</li>
          {/each}
        </ul>
        <div class="row-links">
          {#each project.links as link}
            <a href={link.href}>{link.label}</a>
          {/each}
        </div>
      </div>
      {@render side(project.slug, project.image, project.stack.split(', '))}
    </article>
  {/each}
</section>

<section class="wrap section" id="additional" aria-labelledby="additional-title">
  <div class="section-head">
    <h2 id="additional-title">{ui.additional.title}</h2>
    <p>{ui.additional.lead}</p>
  </div>
  {#each additional as item}
    <article class="row grid12">
      <div class="span7">
        <h3>{item.name}</h3>
        <p class="add-context">{item.context}</p>
        {#if item.highlights}
          <ul class="card-bullets">
            {#each item.highlights as highlight}
              <li>{highlight}</li>
            {/each}
          </ul>
        {:else}
          <p class="add-body">{item.body}</p>
          <span class="pill pill-{item.tone}">{item.fact}</span>
        {/if}
        {#if item.links}
          <div class="row-links">
            {#each item.links as link}
              <a href={link.href}>{link.label}</a>
            {/each}
          </div>
        {/if}
      </div>
      {#if item.slug}
        {@render side(item.slug, item.image, builtWith(item.slug))}
      {/if}
    </article>
  {/each}
</section>

<section class="about" id="about" aria-labelledby="about-title">
  <div class="wrap about-grid">
    <div class="about-text">
      <h2 id="about-title">{ui.about.title}</h2>
      {#each about.paragraphs as paragraph}
        <p>{paragraph}</p>
      {/each}
      <div class="edu">
        <h3>{ui.about.educationTitle}</h3>
        <p>{about.education.degree}</p>
        <p class="edu-school">{about.education.school}</p>
        <p class="edu-meta">{about.education.place}, {about.education.period}</p>
      </div>
    </div>
    <div class="skills">
      <h3>{ui.about.skillsTitle}</h3>
      <dl style="margin:0">
        {#each skills as skill}
          <div class="skill">
            <dt>{skill.group}</dt>
            <dd>
              <ul class={skill.group === 'Certifications' ? 'stack' : 'inline'}>
                {#each skill.items as item}
                  <li>{item}</li>
                {/each}
              </ul>
            </dd>
          </div>
        {/each}
      </dl>
    </div>
  </div>
</section>

<section class="wrap contact" id="contact" aria-labelledby="contact-title">
  <div class="contact-intro">
    <h2 id="contact-title">{ui.contact.title}</h2>
    <p class="contact-lead">{ui.contact.lead}</p>
    <div class="clock">
      <ContactIcon id="clock" />
      <div>
        <p class="clock-place">{clock.place}</p>
        <p class="clock-time">{time} {clock.zoneLabel}</p>
      </div>
    </div>
  </div>
  <ul class="contact-tiles">
    {#each contactTiles as tile}
      <li>
        <a class="contact-tile" href={tile.href}>
          <span class="contact-icon"><ContactIcon id={tile.id} /></span>
          <span class="contact-text">
            <span class="contact-name">{tile.title}</span>
            <!-- A long email address wraps before the @, not mid-word. -->
            <span class="contact-handle">
              {#each tile.handle.split('@') as part, i}{#if i}<wbr />@{/if}{part}{/each}
            </span>
          </span>
          <ContactIcon id="chevron" />
        </a>
      </li>
    {/each}
  </ul>
</section>
