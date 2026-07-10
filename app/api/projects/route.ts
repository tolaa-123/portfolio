import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Project from '@/models/Project'

export async function GET() {
  try {
    await dbConnect()
    const projects = await Project.find({}).sort({ order: 1, createdAt: -1 }).lean()
    return NextResponse.json(projects)
  } catch (error) {
    console.error('Projects fetch error:', error)
    return NextResponse.json([], { status: 200 })
  }
}
