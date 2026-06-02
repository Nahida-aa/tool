import { type Component, type JSX, Show } from 'solid-js'

interface ImagePreviewProps {
  src: string
  alt?: string
  fileName: string
  width: number
  height?: number
  format?: string
  fileSize?: string
  sizes?: number[]
  class?: string
  extraInfo?: JSX.Element
}

export const ImagePreview: Component<ImagePreviewProps> = (props) => {
  return (
    <div class="flex gap-8 mt-4">
      <div class={props.class || 'w-48'}>
        <img
          src={props.src}
          alt={props.alt || 'Preview'}
          class="max-w-full border rounded"
        />
      </div>
      <div class="grid gap-2 text-sm">
        <div>
          <span class="text-muted-foreground">文件名：</span>
          {props.fileName}
        </div>
        <Show when={props.width && props.format !== 'image/x-icon'}>
          <div>
            <span class="text-muted-foreground">宽度：</span>
            {props.width} px
          </div>
          <Show when={props.height}>
            <div>
              <span class="text-muted-foreground">高度：</span>
              {props.height} px
            </div>
          </Show>
        </Show>
        <Show when={props.sizes && props.sizes!.length > 0}>
          <div>
            <span class="text-muted-foreground">包含尺寸：</span>
            {props.sizes!.join(', ')} px
          </div>
        </Show>
        <Show when={props.extraInfo}>
          {props.extraInfo}
        </Show>
        <Show when={props.format}>
          <div>
            <span class="text-muted-foreground">格式：</span>
            {props.format}
          </div>
        </Show>
        <Show when={props.fileSize}>
          <div>
            <span class="text-muted-foreground">大小：</span>
            {props.fileSize}
          </div>
        </Show>
      </div>
    </div>
  )
}