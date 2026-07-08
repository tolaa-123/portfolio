import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getAllContacts } from '@/lib/file-storage'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    let visitors = 0
    let messages = 0
    let projects = 0
    let blogPosts = 0

    // Get contacts from file storage (always works)
    try {
      const contacts = getAllContacts()
      messages = contacts.length
    } catch (error) {
      console.error('Failed to get contacts from file storage:', error)
    }

    // Try to get data from MongoDB if configured
    if (process.env.MONGODB_URI && process.env.MONGODB_URI.startsWith('mongodb')) {
      try {
        const dbConnect = (await import('@/lib/mongodb')).default
        await dbConnect()

        const Visitor = (await import('@/models/Visitor')).default
        const Contact = (await import('@/models/Contact')).default
        const Project = (await import('@/models/Project')).default
        const BlogPost = (await import('@/models/BlogPost')).default

        const [dbVisitors, dbContacts, dbProjects, dbBlogPosts] = await Promise.all([
          Visitor.countDocuments(),
          Contact.countDocuments(),
          Project.countDocuments(),
          BlogPost.countDocuments({ published: true })
        ])

        visitors = dbVisitors
        // Add database contacts to file storage count
        messages = Math.max(messages, dbContacts)
        projects = dbProjects
        blogPosts = dbBlogPosts
      } catch (dbError) {
        console.log('MongoDB not available, using file storage only:', dbError instanceof Error ? dbError.message : 'Unknown error')
      }
    }

    // Fetch GitHub stats (optional - requires GitHub token)
    let githubStars = 0
    try {
      if (process.env.GITHUB_TOKEN && process.env.GITHUB_USERNAME) {
        const response = await fetch(
          `https://api.github.com/users/${process.env.GITHUB_USERNAME}/repos`,
          {
            headers: {
              Authorization: `Bearer ${process.env.GITHUB_TOKEN}`
            },
            next: { revalidate: 3600 } // Cache for 1 hour
          }
        )
        if (response.ok) {
          const repos = await response.json()
          githubStars = repos.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0)
        }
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
