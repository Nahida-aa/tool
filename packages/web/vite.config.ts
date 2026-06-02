import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import tailwindcss from '@tailwindcss/vite'
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { tanstackStart } from '@tanstack/solid-start/plugin/vite'
import { cloudflare } from '@cloudflare/vite-plugin'
import solidPlugin from 'vite-plugin-solid'
// import { nitro } from 'nitro/vite'

export default defineConfig({
  plugins: [
    devtools({ removeDevtoolsOnBuild: true }),
		paraglideVitePlugin({
			project: '../../packages/shared/i18n/project.inlang',
			outdir: '../../packages/shared/i18n/paraglide',
			strategy: ['cookie', 'preferredLanguage', 'baseLocale'],
		}),
    cloudflare({ viteEnvironment: { name: 'ssr' },
      
     }),
    tailwindcss(),
    tanstackStart({
            prerender: {
        // Switch to true to enable prerendering
        enabled: true,
                // Whether to extract links from the HTML and prerender them also
        crawlLinks: true
            }
    }),
    solidPlugin({ ssr: true }),
    
  ],
    // resolve: {
    // // 排除在 SSR bundle 外（不打包，运行时直接加载）
    // external: ["@tanstack/solid-devtools"],
    // }
})
