import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { SvelteKitPWA } from '@vite-pwa/sveltekit';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit(),
		SvelteKitPWA({
			manifest: {
				name: 'Jacky Robin - Modern SvelteKit PWA',
				short_name: 'Jacky Robin',
				description:
					'A modern SvelteKit PWA template with install prompts, responsive design, and production-ready setup',
				theme_color: '#9333ea',
				background_color: '#ffffff',
				display: 'standalone',
				orientation: 'portrait',
				scope: '/',
				start_url: '/',
				icons: [
					{
						src: 'icon-192x192.png',
						sizes: '192x192',
						type: 'image/png'
					},
					{
						src: 'icon.svg',
						sizes: 'any',
						type: 'image/svg+xml'
					}
				]
			},
			strategies: 'generateSW',
			devOptions: {
				enabled: true,
				type: 'module'
			},
			// Use default glob patterns for SvelteKit
			globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,webmanifest}']
		})
	]
});
