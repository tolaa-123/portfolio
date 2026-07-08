import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import dbConnect from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  await dbConnect()
  const post = await BlogPost.findOne({ slug: params.slug, published: true }).lean()
  
  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: `${post.title} - Dereje Ayele`,
    description: post.excerpt
  }
}

async function getPost(slug: string) {
  await dbConnect()
  const post = await BlogPost.findOne({ slug, published: true }).lean()
  
  if (!post) return null
  
  // Increment views
  await BlogPost.updateOne({ slug }, { $inc: { views: 1 } })
  
  return JSON.parse(JSON.stringify(post))
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Link>
        </Button>

        <article>
          {post.coverImage && (
            <div className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden mb-8">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="flex items-center gap-3 mb-4">
            <Badge variant="secondary">{post.category}</Badge>
            <span className="text-sm text-muted-foreground">
              {formatDate(post.createdAt)}
            </span>
            <span className="text-sm text-muted-foreground">
              {post.views} views
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>

          <div className="flex items-center gap-4 mb-8 pb-8 border-b">
            <div>
              <p className="font-semibold">{post.author}</p>
              <p className="text-sm text-muted-foreground">Full Stack Developer</p>
            </div>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

          <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t">
            {post.tags.map((tag: string) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </article>
      </div>
    </div>
  )
}
