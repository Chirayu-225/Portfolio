<script lang="ts">
  import type { Proof } from '#lib/content';

  let { items }: { items: Proof[] } = $props();
</script>

<ul class="proofs-list">
  {#each items as item}
    <li>
      <span class="proof-value">{item.value}</span>
      <span class="proof-label">{item.label}</span>
    </li>
  {/each}
</ul>
