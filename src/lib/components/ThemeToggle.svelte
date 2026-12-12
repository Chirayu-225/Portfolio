<script lang="ts">
  import { ui } from '#lib/content';

  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }
</script>

<button type="button" class="toggle" onclick={toggle}>
  <span class="to-dark">{ui.themeToDark}</span>
  <span class="to-light">{ui.themeToLight}</span>
</button>
