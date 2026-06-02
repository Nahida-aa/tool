export async function createIcoBlob(
  images: Array<{ width: number; height: number; data: Uint8Array }>
): Promise<Blob> {
  const sizeCount = images.length
  const headerSize = 6
  const entrySize = 16
  const dataOffset = headerSize + entrySize * sizeCount

  let currentOffset = dataOffset

  const totalSize = currentOffset + images.reduce((sum, img) => sum + img.data.length, 0)
  const buffer = new ArrayBuffer(totalSize)
  const view = new DataView(buffer)
  const bytes = new Uint8Array(buffer)

  view.setUint16(0, 0, true)
  view.setUint16(2, 1, true)
  view.setUint16(4, sizeCount, true)

  let pos = headerSize
  for (const img of images) {
    const w = img.width >= 256 ? 0 : img.width
    const h = img.height >= 256 ? 0 : img.height
    bytes[pos] = w
    bytes[pos + 1] = h
    bytes[pos + 2] = 0
    bytes[pos + 3] = 0
    view.setUint16(pos + 4, 1, true)
    view.setUint16(pos + 6, 32, true)
    view.setUint32(pos + 8, img.data.length, true)
    view.setUint32(pos + 12, currentOffset, true)
    pos += entrySize
    currentOffset += img.data.length
  }

  pos = dataOffset
  for (const img of images) {
    bytes.set(img.data, pos)
    pos += img.data.length
  }

  return new Blob([buffer], { type: 'image/x-icon' })
}

export function getIcoSizes(targetSize: number): number[] {
  if (targetSize >= 256) return [16, 32, 48, 64, 128, 256]
  if (targetSize >= 128) return [16, 32, 48, 64, 128]
  if (targetSize >= 64) return [16, 32, 48, 64]
  if (targetSize >= 32) return [16, 32]
  return [16]
}

export function formatIcoSizes(size: number): string {
  const sizes = getIcoSizes(size)
  return sizes.join(', ')
}

export function parseIcoSizes(data: Uint8Array): number[] {
  if (data.length < 6) return []
  const view = new DataView(data.buffer, data.byteOffset)
  const sizeCount = view.getUint16(4, true)
  if (sizeCount === 0 || data.length < 6 + sizeCount * 16) return []

  const sizes: number[] = []
  for (let i = 0; i < sizeCount; i++) {
    const pos = 6 + i * 16
    let w = data[pos]
    let h = data[pos + 1]
    if (w === 0) w = 256
    if (h === 0) h = 256
    sizes.push(w)
  }
  return sizes
}

export async function renderToPngData(
  img: HTMLImageElement,
  width: number,
  height: number
): Promise<Uint8Array> {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0, width, height)

  const blob = await new Promise<Blob>((resolve) => {
    canvas.toBlob((b) => resolve(b!)!, 'image/png')
  })

  return new Uint8Array(await blob.arrayBuffer())
}