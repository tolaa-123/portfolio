import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/mongodb'
import Skill from '@/models/Skill'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()
    const skills = await Skill.find({}).sort({ order: 1 }).lean()
    return NextResponse.json(skills)
  } catch (error) {
    console.error('Skills fetch error:', error)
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
    
    const skill = await Skill.create(body)
    return NextResponse.json(skill, { status: 201 })
  } catch (error) {
    console.error('Skill create error:', error)
    return NextResponse.json({ error: 'Failed to create skill' }, { status: 500 })
  }
}
