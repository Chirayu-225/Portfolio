<script lang="ts">
  import ProofList from '#lib/components/ProofList.svelte';
  import { about, additional, profile, projects, skills, ui } from '#lib/content';
</script>

<svelte:head>
  <title>{ui.siteTitle}</title>
</svelte:head>

<section class="wrap hero grid12" aria-labelledby="hero-title">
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
      <div class="card-head">
        <h2>{ui.chart.title}</h2>
        <span class="card-tag">{ui.chart.tag}</span>
      </div>
      <ul class="bars">
        {#each ui.chart.bars as bar}
          <li class="bar">
            <span>{bar.label}</span>
            <span class="bar-track" aria-hidden="true">
              <span class="bar-fill" style:width="{bar.value}%" style:display="block"></span>
            </span>
            <span class="bar-value">{bar.value}%</span>
          </li>
        {/each}
      </ul>
      <p class="notice">{ui.chart.notice}</p>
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
        {#if item.link}
          <div class="row-links"><a href={item.link.href}>{item.link.label}</a></div>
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
  <h2 id="contact-title">{ui.contact.title}</h2>
  <div class="contact-links">
    <a href="mailto:{profile.email}">{profile.email}</a>
    <a href={profile.linkedin}>{ui.contact.linkedinLabel}</a>
    <a href={profile.github}>{ui.contact.githubLabel}</a>
  </div>
</section>
