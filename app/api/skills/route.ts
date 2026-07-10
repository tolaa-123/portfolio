import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Skill from '@/models/Skill'

export async function GET() {
  try {
    await dbConnect()
    const skills = await Skill.find({}).sort({ order: 1 }).lean()
    return NextResponse.json(skills)
  } catch (error) {
    console.error('Skills fetch error:', error)
    return NextResponse.json([], { status: 200 })
  }
}
