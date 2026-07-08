import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IProject extends Document {
  title: string
  category: string
  description: string
  techStack: string[]
  features: string[]
  metrics: string[]
  githubUrl: string
  liveUrl?: string
  imageUrl?: string
  isFeatured: boolean
  order: number
  createdAt: Date
  updatedAt: Date
}

const ProjectSchema = new Schema<IProject>({
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  techStack: [{
    type: String
  }],
  features: [{
    type: String
  }],
  metrics: [{
    type: String
  }],
  githubUrl: {
    type: String,
    required: true
  },
  liveUrl: String,
  imageUrl: String,
  isFeatured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
})

const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema)

export default Project
