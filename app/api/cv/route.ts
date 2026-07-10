import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import CV from '@/models/CV'

export async function GET() {
  try {
    await dbConnect()
    const activeCV = await CV.findOne({ isActive: true }).lean()
    return NextResponse.json(activeCV)
  } catch (error) {
    console.error('CV fetch error:', error)
    return NextResponse.json(null, { status: 200 })
  }
}
