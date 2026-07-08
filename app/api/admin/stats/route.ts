import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/mongodb'
import Visitor from '@/models/Visitor'
import Contact from '@/models/Contact'
import Project from '@/models/Project'
import BlogPost from '@/models/BlogPost'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()

    const [visitors, messages, projects, blogPosts] = await Promise.all([
      Visitor.countDocuments(),
      Contact.countDocuments(),
      Project.countDocuments(),
      BlogPost.countDocuments({ published: true })
    ])

    // Fetch GitHub stats (optional - requires GitHub token)
    let githubStars = 0
    try {
      if (process.env.GITHUB_TOKEN && process.env.GITHUB_USERNAME) {
        const response = await fetch(
          `https://api.github.com/users/${process.env.GITHUB_USERNAME}/repos`,
          {
            headers: {
              Authorization: `Bearer ${process.env.GITHUB_TOKEN}`
            }
          }
        )
        const repos = await response.json()
        githubStars = repos.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0)
      }
    } catch (error) {
      console.error('Failed to fetch GitHub stats:', error)
    }

    return NextResponse.json({
      visitors,
      messages,
      projects,
      blogPosts,
      githubStars
    })
  } catch (error) {
    console.error('Stats error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
