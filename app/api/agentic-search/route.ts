import { NextRequest, NextResponse } from 'next/server'

const ANAKIN_API_KEY = process.env.ANAKIN_API_KEY
const ANAKIN_BASE_URL = process.env.ANAKIN_BASE_URL || 'https://api.anakin.io'

export async function POST(request: NextRequest) {
  try {
    const { prompt, use_browser = true } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    if (!ANAKIN_API_KEY) {
      return NextResponse.json(
        { error: 'ANAKIN_API_KEY not configured' },
        { status: 500 }
      )
    }

    // Submit agentic search job
    const submitResponse = await fetch(`${ANAKIN_BASE_URL}/v1/agentic-search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': ANAKIN_API_KEY,
      },
      body: JSON.stringify({
        prompt,
        useBrowser: use_browser,
      }),
    })

    if (!submitResponse.ok) {
      const error = await submitResponse.json()
      throw new Error(error.message || 'Failed to submit agentic search')
    }

    const { job_id, jobId } = await submitResponse.json()
    const actualJobId = job_id || jobId

    // Poll for completion
    const maxAttempts = 120 // 10 minutes max
    const pollInterval = 5000 // 5 seconds

    for (let i = 0; i < maxAttempts; i++) {
      await new Promise(resolve => setTimeout(resolve, pollInterval))

      const statusResponse = await fetch(
        `${ANAKIN_BASE_URL}/v1/agentic-search/${actualJobId}`,
        {
          headers: {
            'X-API-Key': ANAKIN_API_KEY,
          },
        }
      )

      if (!statusResponse.ok) {
        throw new Error('Failed to check job status')
      }

      const status = await statusResponse.json()

      if (status.status === 'completed') {
        return NextResponse.json({
          success: true,
          operation: 'agenticSearch',
          job_id: actualJobId,
          prompt,
          ...status,
        })
      }

      if (status.status === 'failed' || status.status === 'error') {
        throw new Error(status.message || status.error || 'Agentic search failed')
      }
    }

    throw new Error('Agentic search timed out')
  } catch (error: any) {
    console.error('Agentic search error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
