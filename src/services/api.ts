import { API_BASE_URL } from '../config'

// A single shared place to make API calls once the backend exists.
// Other features (auth, score, etc.) will import and use this.

// When the backend fails, FastAPI sends { "detail": "a message" }.
// Use that message if there is one, so the user sees the real reason.
async function throwApiError(res: Response, fallback: string): Promise<never> {
  let message = fallback
  try {
    const body = await res.json()
    if (typeof body?.detail === 'string') message = body.detail
  } catch {
    // body was not JSON: keep the fallback message
  }
  throw new Error(message)
}

// fetch() only throws when the server can't be reached at all (backend not running, no internet).
async function safeFetch(url: string, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init)
  } catch {
    throw new Error('Cannot reach the server. Please check that the backend is running.')
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await safeFetch(`${API_BASE_URL}${path}`)
  if (!res.ok) await throwApiError(res, `GET ${path} failed`)
  return res.json()
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await safeFetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) await throwApiError(res, `POST ${path} failed`)
  return res.json()
}

// Sends a file as multipart form data (like an HTML <form> upload).
// No Content-Type header here: the browser sets it, with the boundary.
export async function apiUpload<T>(path: string, file: File): Promise<T> {
  const formData = new FormData()
  formData.append('file', file)   // 'file' must match the backend parameter name

  const res = await safeFetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    body: formData,
  })
  if (!res.ok) await throwApiError(res, `Upload to ${path} failed`)
  return res.json()
}
