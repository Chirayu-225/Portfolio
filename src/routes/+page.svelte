<script lang="ts">
  import { onMount } from 'svelte';
  import ContactIcon from '#lib/components/ContactIcon.svelte';
  import TileIcon from '#lib/components/TileIcon.svelte';
  import ProofList from '#lib/components/ProofList.svelte';
  import { about, additional, profile, projects, skills, ui } from '#lib/content';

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
      <a class="btn btn-line" href={ui.hero.secondary.href}>{ui.hero.secondary.label}</a>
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
      <p class="notice">{ui.notice}</p>
    </div>
  </div>
</section>

<section class="wrap section" id="projects" aria-labelledby="projects-title">
  <div class="section-head">
    <h2 id="projects-title">{ui.projects.title}</h2>
    <p>{ui.projects.lead}</p>
  </div>
  {#each projects as project}
    <article class="row grid12">
      <div class="span7">
        <h3>{project.name}</h3>
        <p class="row-outcome">{project.outcome}</p>
        <p class="row-stack">{project.stack}</p>
        <div class="row-links">
          {#each project.links as link}
            <a href={link.href}>{link.label}</a>
          {/each}
        </div>
      </div>
      <div class="span5 proofs">
        <ProofList items={project.proof} />
        {#if project.image}
          <img
            class="shot"
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
          />
        {/if}
      </div>
    </article>
  {/each}
</section>

<section class="wrap section" id="additional" aria-labelledby="additional-title">
  <div class="section-head">
    <h2 id="additional-title">{ui.additional.title}</h2>
    <p>{ui.additional.lead}</p>
  </div>
  <div class="add-grid">
    {#each additional as item}
      <article class="add-item">
        <h3>{item.name}</h3>
        <p class="add-context">{item.context}</p>
        <p class="add-body">{item.body}</p>
        <span class="pill pill-{item.tone}">{item.fact}</span>
        {#if item.links}
          <div class="row-links">
            {#each item.links as link}
              <a href={link.href}>{link.label}</a>
            {/each}
          </div>
        {/if}
        {#if item.image}
          <img
            class="shot"
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            loading="lazy"
            decoding="async"
          />
        {/if}
      </article>
    {/each}
  </div>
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
    <a class="btn btn-fill" href={profile.resume}>{ui.contact.resumeLabel}</a>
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
