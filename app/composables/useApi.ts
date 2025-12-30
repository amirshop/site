const API_BASE_URL = 'http://localhost:3000'

export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public?.apiBase || API_BASE_URL

  const request = async <T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> => {
    const response = await $fetch<T>(`${baseURL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    })
    return response
  }

  const get = <T>(endpoint: string) => request<T>(endpoint, { method: 'GET' })

  const post = <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body)
    })

  return { request, get, post }
}

