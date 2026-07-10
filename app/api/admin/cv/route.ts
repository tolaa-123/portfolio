import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/mongodb'
import CV from '@/models/CV'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()
    const cvs = await CV.find({}).sort({ uploadedAt: -1 }).lean()
    return NextResponse.json(cvs)
  } catch (error) {
    console.error('CV fetch error:', error)
    return NextResponse.json([], { status: 200 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    await dbConnect()
    
    const cv = await CV.create(body)
    return NextResponse.json(cv, { status: 201 })
  } catch (error) {
    console.error('CV create error:', error)
    return NextResponse.json({ error: 'Failed to create CV' }, { status: 500 })
  }
}
