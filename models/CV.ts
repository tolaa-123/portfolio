import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ICV extends Document {
  fileName: string
  fileUrl: string
  version: string
  description?: string
  uploadedAt: Date
  isActive: boolean
}

const CVSchema = new Schema<ICV>({
  fileName: {
    type: String,
    required: true
  },
  fileUrl: {
    type: String,
    required: true
  },
  version: {
    type: String,
    required: true
  },
  description: String,
  uploadedAt: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: false
  }
})

const CV: Model<ICV> = mongoose.models.CV || mongoose.model<ICV>('CV', CVSchema)

export default CV
