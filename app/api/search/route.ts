import { NextRequest, NextResponse } from 'next/server'

const ANAKIN_API_KEY = process.env.ANAKIN_API_KEY
const ANAKIN_BASE_URL = process.env.ANAKIN_BASE_URL || 'https://api.anakin.io'

export async function POST(request: NextRequest) {
  try {
    const { query, limit = 5 } = await request.json()

    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    if (!ANAKIN_API_KEY) {
      return NextResponse.json(
        { error: 'ANAKIN_API_KEY not configured' },
        { status: 500 }
      )
    }

    // Call search API
    const response = await fetch(`${ANAKIN_BASE_URL}/v1/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': ANAKIN_API_KEY,
      },
      body: JSON.stringify({
        prompt: query,
        limit,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Search failed')
    }

    const data = await response.json()

    return NextResponse.json({
      success: true,
      operation: 'search',
      query,
      ...data,
    })
  } catch (error: any) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
