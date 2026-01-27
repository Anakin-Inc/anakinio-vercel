import { NextRequest, NextResponse } from 'next/server'

const ANAKIN_API_KEY = process.env.ANAKIN_API_KEY
const ANAKIN_BASE_URL = process.env.ANAKIN_BASE_URL || 'https://api.anakin.io'

export async function POST(request: NextRequest) {
  try {
    const { url, country = 'us', force_fresh = false } = await request.json()

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      )
    }

    if (!ANAKIN_API_KEY) {
      return NextResponse.json(
        { error: 'ANAKIN_API_KEY not configured' },
        { status: 500 }
      )
    }

    // Submit scraping job
    const submitResponse = await fetch(`${ANAKIN_BASE_URL}/v1/request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': ANAKIN_API_KEY,
      },
      body: JSON.stringify({
        job_type: 'url_scraper',
        url,
        country,
        force_fresh,
      }),
    })

    if (!submitResponse.ok) {
      const error = await submitResponse.json()
      throw new Error(error.message || 'Failed to submit scraping job')
    }

    const { jobId } = await submitResponse.json()

    // Poll for completion
    const maxAttempts = 60 // 3 minutes max
    const pollInterval = 3000 // 3 seconds

    for (let i = 0; i < maxAttempts; i++) {
      await new Promise(resolve => setTimeout(resolve, pollInterval))

      const statusResponse = await fetch(`${ANAKIN_BASE_URL}/v1/request/${jobId}`, {
        headers: {
          'X-API-Key': ANAKIN_API_KEY,
        },
      })

      if (!statusResponse.ok) {
        throw new Error('Failed to check job status')
      }

      const status = await statusResponse.json()

      if (status.status === 'completed' || status.status === 'success') {
        return NextResponse.json({
          success: true,
          operation: 'scrapeUrl',
          request_id: jobId,
          url,
          ...status,
        })
      }

      if (status.status === 'failed' || status.status === 'error') {
        throw new Error(status.error || 'Scraping job failed')
      }
    }

    throw new Error('Scraping job timed out')
  } catch (error: any) {
    console.error('Scraping error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
