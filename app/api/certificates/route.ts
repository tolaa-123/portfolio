import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Certificate from '@/models/Certificate'

export async function GET() {
  try {
    await dbConnect()
    const certificates = await Certificate.find({}).sort({ issueDate: -1 }).lean()
    return NextResponse.json(certificates)
  } catch (error) {
    console.error('Certificates fetch error:', error)
    return NextResponse.json([], { status: 200 })
  }
}
