<script lang="ts">
  import ProofList from '#lib/components/ProofList.svelte';
  import { ui } from '#lib/content';

  let { data } = $props();
  const study = $derived(data.study);
  const project = $derived(data.project);
  const github = $derived(project.links.find((link) => link.label === 'GitHub'));
</script>

<svelte:head>
  <title>{project.name} | {ui.siteTitle}</title>
  <meta name="description" content={study.summary} />
</svelte:head>

<div class="wrap crumb"><a href="/#projects">{ui.allProjects}</a></div>

<section class="wrap project-hero grid12" aria-labelledby="project-title">
  <div class="span7">
    <h1 id="project-title">{project.name}</h1>
    <p class="lead">{study.summary}</p>
    {#if github}
      <div class="btn-row">
        <a class="btn btn-fill" href={github.href}>View on GitHub</a>
      </div>
    {/if}
  </div>
  <div class="span5 proofs">
    <h2 class="sr-only">{ui.project.proofTitle}</h2>
    <ProofList items={project.proof} />
  </div>
</section>

<section class="wrap project-block" aria-labelledby="steps-title">
  <h2 id="steps-title">{ui.project.stepsTitle}</h2>
  <ol class="steps">
    {#each study.steps as step, i}
      <li class="step">
        <span class="step-num">Step {i + 1}</span>
        <h3>{step.label}</h3>
        <p>{step.note}</p>
      </li>
    {/each}
  </ol>
</section>

<section class="wrap project-block" aria-labelledby="shots-title">
  <h2 id="shots-title">{ui.project.screenshotsTitle}</h2>
  <div class="shots">
    {#each study.screenshots as shot}
      <figure style="margin:0">
        <img
          class="shot"
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
        />
        {#if shot.caption}<figcaption>{shot.caption}</figcaption>{/if}
      </figure>
    {/each}
  </div>
</section>

<section class="wrap project-block" aria-labelledby="built-title">
  <h2 id="built-title">{ui.project.builtWithTitle}</h2>
  <ul class="chips">
    {#each study.builtWith as item}
      <li class="chip">{item}</li>
    {/each}
  </ul>
</section>

<div class="wrap">
  <section class="warn-block" aria-labelledby="nv-title">
    <h2 id="nv-title">{ui.project.notVerifiedTitle}</h2>
    <ul>
      {#each study.notVerified as item}
        <li>{item}</li>
      {/each}
    </ul>
  </section>
</div>
