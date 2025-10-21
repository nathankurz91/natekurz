import { NextResponse } from 'next/server'

type RequestBody = {
  prompt: string
}

export async function POST(req: Request) {
  try {
    const { prompt } = (await req.json()) as RequestBody

    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 })
    }

    // Use Chat Completions API
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a helpful Spanish tutor. Respond briefly and clearly in Spanish or English as appropriate.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 512,
      }),
    })

    if (!resp.ok) {
      const text = await resp.text()
      return NextResponse.json({ error: 'OpenAI API error', details: text }, { status: 502 })
    }

    const data = await resp.json()

    // Extract assistant reply
    const reply = data?.choices?.[0]?.message?.content ?? null

    return NextResponse.json({ reply })
  } catch (err: any) {
    return NextResponse.json({ error: err.message ?? String(err) }, { status: 500 })
  }
}
