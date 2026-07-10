import { Metadata } from 'next'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import dbConnect from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog - Dereje Ayele',
  description: 'Read articles about web development, software engineering, and technology'
}

export const revalidate = 0 // Always fresh

async function getBlogPosts() {
  await dbConnect()
  const posts = await BlogPost.find({ published: true })
    .sort({ publishedAt: -1 })
    .lean()
  
  return JSON.parse(JSON.stringify(posts))
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            <span className="text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Technical Blog
            </span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Latest <span className="gradient-text">Articles</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Insights on full-stack development, system architecture, and software engineering best practices
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground text-lg">No blog posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post: any, index: number) => (
              <Link key={post._id} href={`/blog/${post.slug}`}>
                <div className="group glass rounded-xl overflow-hidden hover:bg-slate-800/50 transition-all h-full flex flex-col">
                  {/* Gradient Header */}
                  <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                  
                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    {/* Meta Info */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(post.publishedAt || post.createdAt)}</span>
                      </div>
                      {post.readTime && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>

                    {/* Author */}
                    {post.author && (
                      <div className="flex items-center gap-2 mb-4 text-sm">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                          {post.author.charAt(0)}
                        </div>
                        <span className="text-gray-300">{post.author}</span>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag: string) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-slate-800 text-xs rounded text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="px-2 py-1 bg-slate-800 text-xs rounded text-gray-400">
                          +{post.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Read More Button */}
                    <Button
                      size="sm"
                      className="w-full bg-blue-600 hover:bg-blue-700 group-hover:bg-blue-700 transition-colors"
                    >
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
