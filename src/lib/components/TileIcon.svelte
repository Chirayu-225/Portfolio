<script lang="ts">
  let { id }: { id: string } = $props();
</script>

<svg
  width="52"
  height="52"
  viewBox="0 0 56 56"
  fill="none"
  stroke="var(--accent)"
  stroke-width="2.5"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  {#if id === 'software'}
    <rect x="6" y="9" width="44" height="38" rx="4" />
    <path d="M6 19h44" />
    <path d="M16 27l7 6-7 6" />
    <path d="M28 40h12" />
  {:else if id === 'ai'}
    <circle cx="10" cy="14" r="4" />
    <circle cx="10" cy="28" r="4" />
    <circle cx="10" cy="42" r="4" />
    <circle cx="28" cy="21" r="4" />
    <circle cx="28" cy="35" r="4" />
    <circle cx="46" cy="28" r="4" />
    <path d="M14 14l10 7M14 28l10-7M14 28l10 7M14 42l10-7M32 21l10 7M32 35l10-7" />
  {:else}
    <path d="M8 48h40" />
    <rect x="12" y="30" width="8" height="18" rx="1" />
    <rect x="24" y="18" width="8" height="30" rx="1" />
    <rect x="36" y="8" width="8" height="40" rx="1" />
  {/if}
</svg>
