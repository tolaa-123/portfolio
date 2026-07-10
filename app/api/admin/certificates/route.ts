import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/mongodb'
import Certificate from '@/models/Certificate'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()
    const certificates = await Certificate.find({}).sort({ issueDate: -1 }).lean()
    return NextResponse.json(certificates)
  } catch (error) {
    console.error('Certificates fetch error:', error)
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
    
    const certificate = await Certificate.create(body)
    return NextResponse.json(certificate, { status: 201 })
  } catch (error) {
    console.error('Certificate create error:', error)
    return NextResponse.json({ error: 'Failed to create certificate' }, { status: 500 })
  }
}
