import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit(),
		{
			name: 'build-date',
			transform(code, id) {
				if (id.endsWith('buildInfo.ts')) {
					// DATA_REFRESHED (e.g. 2025-07-15) pins the credit date for code-only rebuilds.
					const refreshed = process.env.DATA_REFRESHED
						? new Date(`${process.env.DATA_REFRESHED}T12:00:00`)
						: new Date();
					return {
						code: code.replace('__BUILD_DATE__', refreshed.toLocaleDateString('en-US', {
							year: 'numeric',
							month: 'long',
							day: 'numeric'
						}))
					};
				}
			}
		}
	],
});
