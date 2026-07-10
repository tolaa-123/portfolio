import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ICertificate extends Document {
  title: string
  issuer: string
  issueDate: Date
  credentialId?: string
  credentialUrl?: string
  description?: string
  imageUrl?: string
  order: number
}

const CertificateSchema = new Schema<ICertificate>({
  title: {
    type: String,
    required: true
  },
  issuer: {
    type: String,
    required: true
  },
  issueDate: {
    type: Date,
    required: true
  },
  credentialId: String,
  credentialUrl: String,
  description: String,
  imageUrl: String,
  order: {
    type: Number,
    default: 0
  }
})

const Certificate: Model<ICertificate> = mongoose.models.Certificate || mongoose.model<ICertificate>('Certificate', CertificateSchema)

export default Certificate
