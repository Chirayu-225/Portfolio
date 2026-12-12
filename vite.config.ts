import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// SvelteKit 3 reads its config here. svelte.config.js is no longer supported.
export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter({ pages: 'build', assets: 'build', precompress: false, strict: true }),
      prerender: {
        // static/resume.pdf is added by hand. Until it exists, do not fail the build on that one link.
        handleHttpError: ({ path, message }) => {
          if (path === '/resume.pdf') return;
          throw new Error(message);
        }
      }
    })
  ]
});
