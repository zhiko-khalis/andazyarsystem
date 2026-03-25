import axios, {
  type AxiosInstance,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios'

// ── Shared response envelope ──────────────────────────────────────────────────

export interface ApiSuccessResponse<T> {
  success: true
  data: T
}

export interface ApiErrorResponse {
  success: false
  error: string
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse

// ── Class-based client ────────────────────────────────────────────────────────

class ApiClient {
  private readonly http: AxiosInstance

  constructor() {
    this.http = axios.create({
      // Empty baseURL → all paths are relative (same origin /api/*)
      baseURL: '',
      headers: { 'Content-Type': 'application/json' },
      timeout: 15_000,
    })

    this.http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
      // Auth headers can be injected here once auth is implemented
      return config
    })

    this.http.interceptors.response.use(
      (res) => res,
      (err: AxiosError<ApiErrorResponse>) => {
        const message = err.response?.data?.error ?? err.message
        return Promise.reject(new Error(message))
      },
    )
  }

  async get<T>(url: string): Promise<ApiSuccessResponse<T>> {
    const { data } = await this.http.get<ApiSuccessResponse<T>>(url)
    return data
  }

  async post<T>(url: string, body: unknown): Promise<ApiSuccessResponse<T>> {
    const { data } = await this.http.post<ApiSuccessResponse<T>>(url, body)
    return data
  }

  async put<T>(url: string, body: unknown): Promise<ApiSuccessResponse<T>> {
    const { data } = await this.http.put<ApiSuccessResponse<T>>(url, body)
    return data
  }

  async delete<T>(url: string): Promise<ApiSuccessResponse<T>> {
    const { data } = await this.http.delete<ApiSuccessResponse<T>>(url)
    return data
  }
}

export const apiClient = new ApiClient()
