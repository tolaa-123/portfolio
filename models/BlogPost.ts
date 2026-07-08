import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IBlogPost extends Document {
  title: string
  slug: string
  content: string
  excerpt: string
  coverImage?: string
  category: string
  tags: string[]
  author: string
  published: boolean
  views: number
  createdAt: Date
  updatedAt: Date
}

const BlogPostSchema = new Schema<IBlogPost>({
  title: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  content: {
    type: String,
    required: true
  },
  excerpt: {
    type: String,
    required: true
  },
  coverImage: String,
  category: {
    type: String,
    required: true
  },
  tags: [{
    type: String
  }],
  author: {
    type: String,
    default: 'Dereje Ayele'
  },
  published: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
})

BlogPostSchema.index({ slug: 1 })
BlogPostSchema.index({ category: 1 })
BlogPostSchema.index({ tags: 1 })

const BlogPost: Model<IBlogPost> = mongoose.models.BlogPost || mongoose.model<IBlogPost>('BlogPost', BlogPostSchema)

export default BlogPost
