import { createRouter as createTanStackRouter, ErrorComponent } from '@tanstack/solid-router'
import { routeTree } from './routeTree.gen'
import { ErrorCard } from '@repo/ui/app/error';
import { NotFound } from '@repo/ui/app/NotFound';
import { getQueryClient } from '@repo/shared/integrations/tanstack-query/provider';
import { setupRouterSsrQueryIntegration } from '@tanstack/solid-router-ssr-query';

export function getRouter() {
  const queryClient = getQueryClient();
  const router = createTanStackRouter({
    routeTree,

    context: {queryClient},
    defaultErrorComponent: ErrorCard,
    defaultNotFoundComponent: () => <NotFound />,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  })
	setupRouterSsrQueryIntegration({
		router,
		queryClient,
	});
  return router
}

declare module '@tanstack/solid-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
