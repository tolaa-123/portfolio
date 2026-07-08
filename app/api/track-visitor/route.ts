import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Visitor from '@/models/Visitor'

export async function POST(request: NextRequest) {
  try {
    const { page } = await request.json()
    
    const ipAddress = request.headers.get('x-forwarded-for') || 
                     request.headers.get('x-real-ip') || 
                     'unknown'
    
    const userAgent = request.headers.get('user-agent') || 'unknown'

    await dbConnect()

    await Visitor.create({
      ipAddress,
      userAgent,
      page: page || '/'
    })

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error('Visitor tracking error:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
