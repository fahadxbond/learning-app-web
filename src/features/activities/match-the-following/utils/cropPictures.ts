import type { PictureMatchPair } from '../types'

// Keeps a 0-1000 value inside the allowed range (Gemini is sometimes a little off).
const clamp = (value: number) => Math.min(1000, Math.max(0, value))

// Cuts each box out of the uploaded image and returns the pieces as small images
// (data URLs), in the same order as `boxes`. Usable directly as <img src>.
export async function cropPictures(
  file: File,
  boxes: PictureMatchPair['box'][],
): Promise<string[]> {
  const url = URL.createObjectURL(file)   // a temporary link to the file in memory
  try {
    const img = new Image()
    img.src = url
    await img.decode()                    // wait until the image is loaded

    const W = img.naturalWidth
    const H = img.naturalHeight

    return boxes.map(([ymin, xmin, ymax, xmax]) => {
      // 0-1000 scale → real pixels
      const x = (clamp(xmin) / 1000) * W
      const y = (clamp(ymin) / 1000) * H
      const width = Math.max(1, ((clamp(xmax) - clamp(xmin)) / 1000) * W)
      const height = Math.max(1, ((clamp(ymax) - clamp(ymin)) / 1000) * H)

      // draw just that part of the image onto a small canvas
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      canvas.getContext('2d')?.drawImage(img, x, y, width, height, 0, 0, width, height)
      return canvas.toDataURL('image/jpeg', 0.9)
    })
  } finally {
    URL.revokeObjectURL(url)              // free the temporary link
  }
}
