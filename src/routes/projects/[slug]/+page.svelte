<script lang="ts">
  import FlowDiagram from '#lib/components/FlowDiagram.svelte';
  import ProofList from '#lib/components/ProofList.svelte';
  import { ui } from '#lib/content';

  let { data } = $props();
  const study = $derived(data.study);
</script>

<svelte:head>
  <title>{data.title} | {ui.siteTitle}</title>
  <meta property="og:title" content="{data.title} | {ui.siteTitle}" />
  <meta name="description" content={data.description} />
</svelte:head>

<div class="wrap crumb"><a href="/#projects">{ui.allProjects}</a></div>

<section class="wrap project-hero grid12" aria-labelledby="project-title">
  <div class="span7">
    <h1 id="project-title">{data.title}</h1>
    <ul class="bullets">
      {#each study.bullets as bullet}
        <li>{bullet}</li>
      {/each}
    </ul>
    {#if data.github}
      <div class="btn-row">
        <a class="btn btn-fill" href={data.github}>View on GitHub</a>
      </div>
    {/if}
  </div>
  <div class="span5 proofs">
    <h2 class="sr-only">{ui.project.proofTitle}</h2>
    <ProofList items={data.proof} />
  </div>
</section>

<section class="wrap project-block" aria-labelledby="steps-title">
  <h2 id="steps-title">{study.flowTitle ?? ui.project.stepsTitle}</h2>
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

{#snippet diagram()}
  {#if study.diagram}
    <section class="wrap project-block" aria-labelledby="diagram-title">
      <h2 id="diagram-title">{ui.project.diagramTitle}</h2>
      <FlowDiagram rows={study.diagram} />
    </section>
  {/if}
{/snippet}

{#snippet shots()}
  {#if study.screenshots.length}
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
  {/if}
{/snippet}

{#if study.screenshotsFirst}
  {@render shots()}
  {@render diagram()}
{:else}
  {@render diagram()}
  {@render shots()}
{/if}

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
