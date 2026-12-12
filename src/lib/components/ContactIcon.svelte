<script lang="ts">
  let { id }: { id: 'clock' | 'email' | 'linkedin' | 'github' | 'chevron' } = $props();
</script>

<svg
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  {#if id === 'clock'}
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  {:else if id === 'email'}
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  {:else if id === 'linkedin'}
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M8 11v6M12 17v-6M12 14a2.500 2.500 0 0 1 5 0v3" />
    <path d="M8 7.500v.01" />
  {:else if id === 'github'}
    <path
      d="M9 21v-3.500c-4 1-4-2-6-2.500M15 21v-4c0-1-.3-1.700-.8-2.200 2.800-.3 5.800-1.400 5.800-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.100s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 1.700 5.400 2 5.400 2a4.200 4.200 0 0 0-.1 3.100A4.600 4.600 0 0 0 4 8.300c0 4.600 3 5.700 5.800 6-.5.500-.8 1.200-.8 2.200"
    />
  {:else}
    <path d="M9 6l6 6-6 6" />
  {/if}
</svg>
