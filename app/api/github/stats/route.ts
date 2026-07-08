import { NextResponse } from 'next/server'

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'tolaa-123'
const GITHUB_TOKEN = process.env.GITHUB_TOKEN

export async function GET() {
  try {
    const headers: HeadersInit = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'Portfolio-App'
    }

    if (GITHUB_TOKEN) {
      headers['Authorization'] = `token ${GITHUB_TOKEN}`
    }

    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      { 
        headers,
        next: { revalidate: 3600 } // Cache for 1 hour
      }
    )

    if (!response.ok) {
      console.error('GitHub API error:', response.status, response.statusText)
      throw new Error('Failed to fetch GitHub data')
    }

    const repos = await response.json()

    const totalRepos = repos.length
    const totalStars = repos.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0)

    // Calculate language percentages
    const languageCounts: { [key: string]: number } = {}
    repos.forEach((repo: any) => {
      if (repo.language) {
        languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1
      }
    })

    const totalLangRepos = Object.values(languageCounts).reduce((a: number, b: number) => a + b, 0)
    const topLanguages = Object.entries(languageCounts)
      .map(([name, count]) => ({
        name,
        percentage: (count / totalLangRepos) * 100
      }))
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 5)

    return NextResponse.json({
      totalRepos,
      totalStars,
      topLanguages
    })
  } catch (error) {
    console.error('GitHub API error:', error)
    // Return default data if API fails
    return NextResponse.json(
      { 
        totalRepos: 10,
        totalStars: 50,
        topLanguages: [
          { name: 'JavaScript', percentage: 35 },
          { name: 'TypeScript', percentage: 25 },
          { name: 'PHP', percentage: 20 },
          { name: 'Python', percentage: 15 },
          { name: 'Java', percentage: 5 }
        ]
      },
      { status: 200 }
    )
  }
}
