const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1').replace(/\/$/, '')

export class ApiRequestError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
  }
}

export async function apiRequest(path, { method = 'GET', body, headers = {}, signal } = {}) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
      signal,
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiRequestError(`Tidak dapat terhubung ke API di ${API_BASE_URL}. Pastikan backend Express sedang berjalan.`)
  }

  const payload = await response.json().catch(() => null)
  if (!response.ok || payload?.success === false) {
    throw new ApiRequestError(
      payload?.message || `Permintaan API gagal (HTTP ${response.status}).`,
      response.status,
    )
  }
  return payload
}

export function apiGet(path, options = {}) {
  return apiRequest(path, { ...options, method: 'GET' })
}

export function getList(payload) {
  const value = payload?.data ?? payload
  if (Array.isArray(value)) return value
  if (Array.isArray(value?.data)) return value.data
  if (Array.isArray(value?.items)) return value.items
  if (Array.isArray(value?.rows)) return value.rows
  return []
}

export function getApiBaseUrl() {
  return API_BASE_URL
}
