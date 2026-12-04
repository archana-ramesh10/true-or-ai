import { ACCEPTED_EXTENSIONS, ACCEPTED_TYPES, MAX_FILE_SIZE } from '../data/constants.js'
import { formatBytes } from './format.js'

// Checks the first bytes of the file, so a renamed text file is rejected.
async function detectFormat(file) {
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  const text = String.fromCharCode(...b)
  if (b[0] === 0x89 && text.slice(1, 4) === 'PNG') return 'PNG'
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'JPEG'
  if (text.slice(0, 4) === 'RIFF' && text.slice(8, 12) === 'WEBP') return 'WEBP'
  return null
}

function canDecode(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => { URL.revokeObjectURL(url); resolve({ width: img.naturalWidth, height: img.naturalHeight }) }
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null) }
    img.src = url
  })
}

// Returns { error } or { format, width, height }.
// The Flask backend must repeat these checks: browser checks can be bypassed.
export async function validateImage(file) {
  const extension = file.name.split('.').pop().toLowerCase()
  if (!ACCEPTED_EXTENSIONS.includes(extension) || (file.type && !ACCEPTED_TYPES.includes(file.type))) {
    return { error: 'Unsupported file type. Choose a PNG, JPG, JPEG or WebP image.' }
  }
  if (file.size === 0) return { error: 'This file is empty.' }
  if (file.size > MAX_FILE_SIZE) {
    return { error: `This file is ${formatBytes(file.size)}. The maximum size is 10 MB.` }
  }
  try {
    const format = await detectFormat(file)
    const size = format && (await canDecode(file))
    if (!size) return { error: 'This file is damaged or is not really a PNG, JPEG or WebP image.' }
    return { format, ...size }
  } catch {
    return { error: 'The file could not be read. Please choose it again.' }
  }
}

// Small preview used by the report when the backend does not return an image URL.
export function makeThumbnail(file, maxSide = 480) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/webp', 0.8))
    }
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null) }
    img.src = url
  })
}
