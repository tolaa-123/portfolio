import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ICertificate extends Document {
  title: string
  issuer: string
  date: Date
  credentialUrl?: string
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
  date: {
    type: Date,
    required: true
  },
  credentialUrl: String,
  imageUrl: String,
  order: {
    type: Number,
    default: 0
  }
})

const Certificate: Model<ICertificate> = mongoose.models.Certificate || mongoose.model<ICertificate>('Certificate', CertificateSchema)

export default Certificate
