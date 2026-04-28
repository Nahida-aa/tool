import { describe, expect, it } from 'vitest'
import { createIcoBlob, parseIcoSizes } from './ico'

describe('ico', () => {
  it('createIcoBlob and parseIcoSizes should be reciprocal', async () => {
    const inputImages = [
      { width: 16, height: 16, data: new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]) },
      { width: 32, height: 32, data: new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]) },
      { width: 256, height: 256, data: new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]) },
    ]

    const blob = await createIcoBlob(inputImages)
    const buffer = await blob.arrayBuffer()
    const sizes = parseIcoSizes(new Uint8Array(buffer))

    expect(sizes).toEqual([16, 32, 256])
  })
})