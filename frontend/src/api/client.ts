const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').trim()

export const isApiConfigured = API_BASE_URL.length > 0

export interface HealthResponse {
  status: string
  service: string
  version: string
}

async function request<T>(path: string): Promise<T> {
  if (!isApiConfigured) {
    throw new Error('API base URL is not configured')
  }

  const response = await fetch(`${API_BASE_URL}${path}`)

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`)
  }

  return response.json() as Promise<T>
}

export function getHealth(): Promise<HealthResponse> {
  return request<HealthResponse>('/health')
}
