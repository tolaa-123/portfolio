import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/mongodb'
import Visitor from '@/models/Visitor'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()
    
    const totalVisitors = await Visitor.countDocuments()
    const uniqueVisitors = await Visitor.distinct('ip').then(ips => ips.length)
    const recentVisitors = await Visitor.find({})
      .sort({ timestamp: -1 })
      .limit(10)
      .select('ip userAgent timestamp')
      .lean()

    return NextResponse.json({
      totalVisitors,
      uniqueVisitors,
      recentVisitors: recentVisitors.map(v => ({
        ip: v.ip,
        userAgent: v.userAgent,
        timestamp: v.timestamp
      }))
    })
  } catch (error) {
    console.error('Analytics error:', error)
    return NextResponse.json({ 
      totalVisitors: 0,
      uniqueVisitors: 0,
      recentVisitors: []
    })
  }
}
