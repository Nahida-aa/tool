import { createFileRoute } from '@tanstack/solid-router'
import { createSignal, Show } from 'solid-js'
import { createForm } from '@tanstack/solid-form'
import { createIcoBlob, getIcoSizes, formatIcoSizes, parseIcoSizes, renderToPngData } from './-lib/ico'
import { Button } from '#/components/ui/button.tsx';
import { useAppForm } from '#/components/uix/form/useAppForm.tsx';
import { Form, SubmitButton } from '#/components/uix/form/form.tsx';

export const Route = createFileRoute('/tools/image/convert')({ component: ImageTool })

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function ImageTool() {
  const [imageUrl, setImageUrl] = createSignal<string | null>(null)
  const [fileName, setFileName] = createSignal('')
  const [fileSize, setFileSize] = createSignal(0)
  const [sourceWidth, setSourceWidth] = createSignal(0)
  const [sourceHeight, setSourceHeight] = createSignal(0)
  const [sourceFormat, setSourceFormat] = createSignal('')
  const [sourceIcoSizes, setSourceIcoSizes] = createSignal<number[]>([])
  const [outputUrl, setOutputUrl] = createSignal<string | null>(null)
  const [sourceImage, setSourceImage] = createSignal<HTMLImageElement | null>(null)

  const form = createForm(() => ({
    defaultValues: {
      width: 800,
      height: 600,
      format: 'image/webp',
      cornerRadius: 0,
    },
    onSubmit: async ({ value }) => {
      if (!sourceImage()) return

      const { width: w, height: h, format: fmt, cornerRadius: cr } = value

      if (fmt === 'image/x-icon') {
        const targetSize = Math.min(w, h)
        const sizes = getIcoSizes(targetSize)
        const images = []
        for (const size of sizes) {
          const data = await renderToPngData(sourceImage()!, size, size)
          images.push({ width: size, height: size, data })
        }
        const blob = await createIcoBlob(images)
        setOutputUrl(URL.createObjectURL(blob))
      } else {
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')!

        if (cr > 0) {
          const radius = Math.min(cr, w / 2, h / 2)
          ctx.beginPath()
          ctx.moveTo(radius, 0)
          ctx.lineTo(w - radius, 0)
          ctx.arcTo(w, 0, w, radius, radius)
          ctx.arcTo(w, h, w - radius, h, radius)
          ctx.arcTo(0, h, 0, h - radius, radius)
          ctx.arcTo(0, 0, radius, 0, radius)
          ctx.closePath()
          ctx.clip()
        }

        ctx.drawImage(sourceImage()!, 0, 0, w, h)
        const blob = await new Promise<Blob>((resolve) => {
          canvas.toBlob((b) => resolve(b!)!, fmt, 0.92)
        })
        setOutputUrl(URL.createObjectURL(blob))
      }
    },
  }))

  const width = () => form.getFieldValue('width') as number
  const height = () => form.getFieldValue('height') as number
  const formatValue = () => form.getFieldValue('format') as string
  const cornerRadius = () => form.getFieldValue('cornerRadius') as number

  const formatExt = () => {
    if (formatValue() === 'image/x-icon') return 'ico'
    return formatValue()!.split('/')[1]
  }

  const handleFileChange = async (e: Event) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setImageUrl(url)
      setFileName(file.name)
      setFileSize(file.size)
      setOutputUrl(null)
      setSourceIcoSizes([])

      const isIco =
        file.type === 'image/x-icon' ||
        file.name.toLowerCase().endsWith('.ico')

      if (isIco) {
        const buffer = await file.arrayBuffer()
        const sizes = parseIcoSizes(new Uint8Array(buffer))
        setSourceIcoSizes(sizes)
      }

      const fmt = isIco ? 'image/x-icon' : file.type || 'image/png'
      setSourceFormat(fmt)

      const img = new Image()
      img.onload = () => {
        setSourceWidth(img.width)
        setSourceHeight(img.height)
        form.setFieldValue('width', img.width)
        form.setFieldValue('height', img.height)
        form.setFieldValue('format', fmt)
        setSourceImage(img)
      }
      img.src = url
    }
  }

  const handleDownload = () => {
    if (!outputUrl()) return
    const a = document.createElement('a')
    a.href = outputUrl()!
    const baseName = fileName().replace(/\.[^.]+$/, '')
    const suffix = cornerRadius() > 0 ? '-cropped' : ''
    a.download = `${baseName}${suffix}.${formatExt()}`
    a.click()
  }

  return (
    <div class="p-8 max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-6">图片格式转换</h1>
      <div class="grid gap-6">
        <div class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            class="hidden"
            id="image-input"
          />
          <label
            for="image-input"
            class="cursor-pointer text-primary hover:underline"
          >
            {imageUrl() ? '更换图片' : '点击上传图片'}
          </label>
        </div>

        <Show when={imageUrl()}>
          <div class="flex gap-8 mt-4">
            <div class="w-48">
              <img
                src={imageUrl()!}
                alt="Preview"
                class="max-w-full border rounded"
              />
            </div>
            <div class="grid gap-2 text-sm">
              <div>
                <span class="text-muted-foreground">文件名：</span>
                {fileName()}
              </div>
              <Show when={sourceFormat() !== 'image/x-icon'}>
                <div>
                  <span class="text-muted-foreground">宽度：</span>
                  {sourceWidth()} px
                </div>
                <div>
                  <span class="text-muted-foreground">高度：</span>
                  {sourceHeight()} px
                </div>
              </Show>
              <Show when={sourceFormat() === 'image/x-icon' && sourceIcoSizes().length > 0}>
                <div>
                  <span class="text-muted-foreground">包含尺寸：</span>
                  {sourceIcoSizes().join(', ')} px
                </div>
              </Show>
              <div>
                <span class="text-muted-foreground">格式：</span>
                {sourceFormat()}
              </div>
              <div>
                <span class="text-muted-foreground">大小：</span>
                {formatSize(fileSize())}
              </div>
            </div>
          </div>
            <Form onSubmit={form.handleSubmit}>
          <div class="flex gap-4 my-4">
            <form.Field
              name="width"
              children={(field) => (
                <div class="flex gap-1 items-center">
                  <label >宽度:</label>
                  <input
                    type="number"
                    value={field().state.value}
                    onInput={(e) => field().handleChange(Number(e.target.value))}
                    onBlur={field().handleBlur}
                    class="border rounded px-3 py-2 w-24"
                  />
                </div>
              )}
            />
            <form.Field
              name="height"
              children={(field) => (
                <div class="flex gap-1 items-center">
                  <label >高度:</label>
                  <input
                    type="number"
                    value={field().state.value}
                    onInput={(e) => field().handleChange(Number(e.target.value))}
                    onBlur={field().handleBlur}
                    class="border rounded px-3 py-2 w-24"
                  />
                </div>
              )}
            />
            <form.Field
              name="format"
              children={(field) => (
                <div class="flex gap-1 items-center">
                  <label >格式:</label>
                  <select
                    value={field().state.value}
                    onChange={(e) => field().handleChange(e.target.value)}
                    onBlur={field().handleBlur}
                    class="border rounded px-3 py-2 text-foreground bg-background"
                  >
                    <option value="image/webp">WebP</option>
                    <option value="image/jpeg">JPEG</option>
                    <option value="image/png">PNG</option>
                    <option value="image/x-icon">ICO</option>
                  </select>
                </div>
              )}
            />
            <form.Field
              name="cornerRadius"
              children={(field) => (
                <div class="flex gap-1 items-center">
                  <label >圆角:</label>
                  <input
                    type="number"
                    value={field().state.value}
                    onInput={(e) => field().handleChange(Number(e.target.value))}
                    onBlur={field().handleBlur}
                    class="border rounded px-3 py-2 w-24"
                    min="0"
                  />
                  <span class="text-sm text-muted-foreground">px</span>
                </div>
              )}
            />
          </div>
          		<form.Subscribe
			selector={(state) => {
				return {
					canSubmit: state.canSubmit,
					isSubmitting: state.isSubmitting,
				};
			}}
		>
			{(state) => (
				<SubmitButton
					label="转换"
					type="submit"
					disabled={
						(state().isSubmitting || !state().canSubmit )
					}
          isPending={state().isSubmitting}
				/>)
			}
		</form.Subscribe>
            </Form>
        </Show>

        <Show when={outputUrl()}>
          <div class="mt-6 border-t pt-4">
            <h2 class="text-xl font-semibold mb-4">目标信息</h2>
            <div class="flex gap-8">
              <div class="w-48">
                <img src={outputUrl()!} alt="Output" class="max-w-full border rounded" />
              </div>
              <div class="grid gap-2 text-sm">
                <div>
                  <span class="text-muted-foreground">文件名：</span>
                  {fileName().replace(/\.[^.]+$/, '')}{cornerRadius() > 0 ? '-cropped' : ''}.{formatExt()}
                </div>
                <Show when={formatValue() !== 'image/x-icon'}>
                  <div>
                    <span class="text-muted-foreground">宽度：</span>
                    {width()} px
                  </div>
                  <div>
                    <span class="text-muted-foreground">高度：</span>
                    {height()} px
                  </div>
                </Show>
                <Show when={cornerRadius() > 0}>
                  <div>
                    <span class="text-muted-foreground">圆角：</span>
                    {cornerRadius()} px
                  </div>
                </Show>
                <Show when={formatValue() === 'image/x-icon'}>
                  <div>
                    <span class="text-muted-foreground">包含尺寸：</span>
                    {formatIcoSizes(Math.min(width(), height()))} px
                  </div>
                </Show>
                <div>
                  <span class="text-muted-foreground">格式：</span>
                  {formatValue()}
                </div>
              </div>
            </div>
            <button
              onClick={handleDownload}
              class="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:opacity-90"
            >
              下载图片
            </button>
          </div>
        </Show>
      </div>
    </div>
  )
}