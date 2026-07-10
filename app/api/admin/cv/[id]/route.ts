import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/mongodb'
import CV from '@/models/CV'

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    await dbConnect()
    
    const cv = await CV.findByIdAndUpdate(
      params.id,
      body,
      { new: true, runValidators: true }
    )
    
    if (!cv) {
      return NextResponse.json({ error: 'CV not found' }, { status: 404 })
    }
    
    return NextResponse.json(cv)
  } catch (error) {
    console.error('CV update error:', error)
    return NextResponse.json({ error: 'Failed to update CV' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()
    await CV.findByIdAndDelete(params.id)
    return NextResponse.json({ message: 'CV deleted' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete CV' }, { status: 500 })
  }
}
