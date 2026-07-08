import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IVisitor extends Document {
  ipAddress: string
  userAgent: string
  page: string
  country?: string
  city?: string
  timestamp: Date
}

const VisitorSchema = new Schema<IVisitor>({
  ipAddress: {
    type: String,
    required: true
  },
  userAgent: {
    type: String,
    required: true
  },
  page: {
    type: String,
    required: true
  },
  country: String,
  city: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
})

VisitorSchema.index({ timestamp: 1 })
VisitorSchema.index({ page: 1 })

const Visitor: Model<IVisitor> = mongoose.models.Visitor || mongoose.model<IVisitor>('Visitor', VisitorSchema)

export default Visitor
