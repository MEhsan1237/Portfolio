export interface ApiSuccessResponse<T> {
  ok: true
  data: T
  message?: string
}

export interface ApiErrorResponse {
  ok: false
  error: string
  fieldErrors?: Record<string, string[]>
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse

export interface GitHubRepoSummary {
  name: string
  description: string | null
  htmlUrl: string
  stars: number
  forks: number
  language: string | null
  updatedAt: string
}

export interface GitHubProfileSummary {
  username: string
  publicRepos: number
  followers: number
  following: number
  profileUrl: string
  topRepos: GitHubRepoSummary[]
  source: 'live' | 'fallback'
}
