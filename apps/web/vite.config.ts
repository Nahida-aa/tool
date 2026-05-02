import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import tailwindcss from '@tailwindcss/vite'
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { tanstackStart } from '@tanstack/solid-start/plugin/vite'

import solidPlugin from 'vite-plugin-solid'
import { nitro } from 'nitro/vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/paraglide',
			strategy: ['cookie', 'preferredLanguage', 'baseLocale'],
			// routeStrategies: [{ match: '/api/:path(.*)?', exclude: true }],
			// urlPatterns: [
			// 	{
			// 		pattern: '/:path(.*)?',
			// 		localized: [
			// 			['zh', '/zh/:path(.*)?'],
			// 			['en', '/en/:path(.*)?'],
			// 			['de', '/de/:path(.*)?'],
			// 		],
			// 	},
			// ],
		}),
    nitro(),
    tailwindcss(),
    tanstackStart(),
    solidPlugin({ ssr: true }),
  ],
})
