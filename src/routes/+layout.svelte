<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import '@fontsource-variable/newsreader';
  import '#lib/app.css';
  import ThemeToggle from '#lib/components/ThemeToggle.svelte';
  import { profile, ui } from '#lib/content';

  let { children } = $props();
</script>

<svelte:head>
  <meta name="description" content={ui.siteDescription} />
</svelte:head>

<a class="skip" href="#main">{ui.skipLink}</a>

<header class="wrap site-header">
  <a class="brand" href="/">{profile.name}</a>
  <nav class="site-nav" aria-label={ui.navLabel}>
    {#each ui.nav as item}
      <a href={item.href}>{item.label}</a>
    {/each}
    <ThemeToggle />
  </nav>
</header>

<main id="main">
  {@render children()}
</main>

<footer class="wrap site-footer">{ui.footer}</footer>
