import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/solid-router'
import { TanStackRouterDevtools } from '@tanstack/solid-router-devtools'
import {
	getLocale,
} from '@repo/shared/i18n/paraglide/runtime.js';
import '@fontsource/inter/400.css'

import { HydrationScript } from 'solid-js/web'
import { Suspense } from 'solid-js'

import styleCss from '../styles.css?url'
import { ThemeProvider, themeScript } from '@repo/ui/theme';
import { Devtools } from '@repo/ui-solid/app/devtools';

export const Route = createRootRouteWithContext()({
  head: () => ({
    links: [{ rel: 'stylesheet', href: styleCss }],
    scripts: [{ children: themeScript }],
  }),
  shellComponent: RootComponent,
})

function RootComponent() {
  return (
    <html lang={getLocale()}>
      <head>
        <HydrationScript />
        <HeadContent />
      </head>
      <body class="h-svh">
        <Suspense>
          <ThemeProvider>
          <Outlet />
          </ThemeProvider>
          <Devtools />
        </Suspense>
        <Scripts />
      </body>
    </html>
  )
}
