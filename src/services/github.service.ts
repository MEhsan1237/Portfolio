import { siteConfig } from '@/config/site.config'
import type { GitHubProfileSummary, GitHubRepoSummary } from '@/types/api.types'

interface RawGitHubUser {
  public_repos?: number
  followers?: number
  following?: number
  html_url?: string
}

interface RawGitHubRepo {
  name: string
  description: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string | null
  updated_at: string
  fork?: boolean
}

const FALLBACK_SUMMARY: GitHubProfileSummary = {
  username: siteConfig.githubUsername,
  publicRepos: 0,
  followers: 0,
  following: 0,
  profileUrl: siteConfig.socials.github,
  source: 'fallback',
  topRepos: [],
}

export async function fetchGitHubSummary(
  username = siteConfig.githubUsername,
): Promise<GitHubProfileSummary> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ehsan-portfolio-app',
  }

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=8`,
        {
          headers,
          next: { revalidate: 3600 },
        },
      ),
    ])

    if (!userRes.ok || !reposRes.ok) {
      return FALLBACK_SUMMARY
    }

    const userJson = (await userRes.json()) as RawGitHubUser
    const reposJson = (await reposRes.json()) as RawGitHubRepo[]

    const topRepos: GitHubRepoSummary[] = reposJson
      .filter((repo) => !repo.fork)
      .slice(0, 4)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        htmlUrl: repo.html_url,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        updatedAt: repo.updated_at,
      }))

    return {
      username,
      publicRepos: userJson.public_repos ?? 0,
      followers: userJson.followers ?? 0,
      following: userJson.following ?? 0,
      profileUrl: userJson.html_url ?? FALLBACK_SUMMARY.profileUrl,
      topRepos,
      source: 'live',
    }
  } catch {
    return FALLBACK_SUMMARY
  }
}
