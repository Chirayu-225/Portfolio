<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import '@fontsource-variable/newsreader';
  import '#lib/app.css';
  import ThemeToggle from '#lib/components/ThemeToggle.svelte';
  import { profile, ui } from '#lib/content';

  let { children } = $props();
</script>

<a class="skip" href="#main">{ui.skipLink}</a>

<header class="wrap site-header">
  <a class="brand" href="/">
    <img src="/favicon.svg" alt="" width="28" height="28" />
    {profile.name}
  </a>
  <nav class="site-nav" aria-label={ui.navLabel}>
    {#each ui.nav as item}
      <a href={item.href}>{item.label}</a>
    {/each}
  </nav>
  <ThemeToggle />
</header>

<main id="main">
  {@render children()}
</main>
