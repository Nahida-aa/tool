import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/tools/search/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/tools/search/"!</div>
}
