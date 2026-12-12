<script lang="ts">
  import type { DiagramRow } from '#lib/content';

  let { rows }: { rows: DiagramRow[] } = $props();
</script>

<ol class="diagram">
  {#each rows as row, i}
    <li>
      {#if i > 0}
        <span class="diagram-link">
          <span aria-hidden="true">↓</span>
          {#if row.link}<span>{row.link}</span>{/if}
        </span>
      {/if}
      <ul class="diagram-row">
        {#each row.nodes as node, n}
          {#if n > 0 && row.between}
            <li class="diagram-between">{row.between}</li>
          {/if}
          <li class="diagram-node">{node}</li>
        {/each}
      </ul>
    </li>
  {/each}
</ol>
