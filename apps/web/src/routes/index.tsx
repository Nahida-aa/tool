import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div class="p-8">
      <h1 class="text-4xl font-bold">Welcome to TanStack Start</h1>
      <p class="mt-4 text-lg">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>
      <a href="/tools/image" class="mt-4 block text-primary hover:underline">
        图片处理工具
      </a>
    </div>
  )
}
