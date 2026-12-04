// All communication with the Flask backend lives here.
import axios from 'axios'
import { normalizeAnalysis } from './normalize.js'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000'

const client = axios.create({ baseURL: API_BASE_URL, timeout: 15000 })

export class ApiError extends Error {
  constructor(message, { offline = false, status } = {}) {
    super(message)
    this.name = 'ApiError'
    this.offline = offline // true when the backend could not be reached at all
    this.status = status
  }
}

function toApiError(error) {
  if (axios.isCancel(error)) return error
  if (error.response) {
    const { status, data } = error.response
    const message = data?.error || data?.message ||
      (status === 404 ? 'Not found on the server.' : `The server returned an error (${status}).`)
    return new ApiError(message, { status })
  }
  if (error.code === 'ECONNABORTED') return new ApiError('The server took too long to respond.')
  if (error.request) return new ApiError(`Cannot reach the backend at ${API_BASE_URL}.`, { offline: true })
  return new ApiError(error.message)
}

// POST /api/analyze  (multipart/form-data, field name "image")
export async function analyzeImage(file, { signal, onProgress } = {}) {
  const form = new FormData()
  form.append('image', file)
  try {
    const { data } = await client.post('/api/analyze', form, {
      signal,
      timeout: 120000,
      onUploadProgress: (e) => e.total && onProgress?.(Math.round((e.loaded / e.total) * 100)),
    })
    return normalizeAnalysis(data, API_BASE_URL)
  } catch (error) {
    throw toApiError(error)
  }
}

// GET /api/history  -> an array, or { "items": [...] }
export async function getHistory({ signal } = {}) {
  try {
    const { data } = await client.get('/api/history', { signal })
    const items = Array.isArray(data) ? data : data?.items
    if (!Array.isArray(items)) throw new Error('The history response is not a list.')
    return items.map((item) => normalizeAnalysis(item, API_BASE_URL))
  } catch (error) {
    throw toApiError(error)
  }
}

// GET /api/analysis/:id
export async function getAnalysis(id, { signal } = {}) {
  try {
    const { data } = await client.get(`/api/analysis/${encodeURIComponent(id)}`, { signal })
    return normalizeAnalysis(data, API_BASE_URL)
  } catch (error) {
    throw toApiError(error)
  }
}
